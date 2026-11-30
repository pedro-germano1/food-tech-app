/**
 * Substitui, só nos testes em Node, os módulos nativos do celular por versões em memória.
 * Uso: node --require ./tests/stubs-nativos.cjs ... (o script "npm test" já faz isso).
 */
const Module = require('node:module');

const memoria = new Map();
const AsyncStorage = {
  getItem: async (k) => (memoria.has(k) ? memoria.get(k) : null),
  setItem: async (k, v) => void memoria.set(k, String(v)),
  removeItem: async (k) => void memoria.delete(k),
  clear: async () => void memoria.clear(),
};

const seguro = new Map();
const stubs = {
  '@react-native-async-storage/async-storage': { __esModule: true, default: AsyncStorage },
  'expo-secure-store': {
    getItemAsync: async (k) => (seguro.has(k) ? seguro.get(k) : null),
    setItemAsync: async (k, v) => void seguro.set(k, String(v)),
    deleteItemAsync: async (k) => void seguro.delete(k),
  },
  'react-native': { Platform: { OS: 'ios', select: (o) => o.ios ?? o.default } },
};

const carregarOriginal = Module._load;
Module._load = function (pedido, ...resto) {
  if (Object.prototype.hasOwnProperty.call(stubs, pedido)) return stubs[pedido];
  return carregarOriginal.call(this, pedido, ...resto);
};
