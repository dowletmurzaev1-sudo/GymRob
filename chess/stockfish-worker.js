// Stockfish browser worker wrapper for the Chess page.
try { importScripts('https://cdn.jsdelivr.net/npm/stockfish@16.0.0/stockfish.js'); }
catch (e) { try { importScripts('https://unpkg.com/stockfish@16.0.0/stockfish.js'); }
catch (e2) { self.postMessage('ENGINE_LOAD_ERROR: Stockfish could not be loaded'); } }
