export const CHESS_CONFIG = {
    lichess: "ltharsh",
    chessCom: "colharshvardhan"
  };
  
  export async function fetchLichess() {
    const res = await fetch(`https://lichess.org/api/games/user/${CHESS_CONFIG.lichess}?max=1&moves=true`, {
      headers: { Accept: "application/x-ndjson" }
    });
    if (!res.ok) return null;
    const text = await res.text();
    return JSON.parse(text.split('\n')[0]);
  }
  
  export async function fetchChessCom() {
    const now = new Date();
    const res = await fetch(`https://api.chess.com/pub/player/${CHESS_CONFIG.chessCom}/games/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`);
    const data = await res.json();
    return data.games?.reverse()[0];
  }