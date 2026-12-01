import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "jwtToken";
const RESPOSTAS_KEY = "respostas";

let cachedToken = null;

// Decodifica o payload do JWT também em ambientes nativos sem `atob`.
function decodeBase64(str) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }

  if (typeof atob === "function") {
    try {
      return atob(base64);
    } catch {
      // continua para o fallback
    }
  }

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  let output = "";
  base64 = String(base64).replace(/=+$/, "");

  for (
    let bc = 0, bs = 0, buffer, idx = 0;
    (buffer = base64.charAt(idx++));
    ~buffer && ((bs = bc % 4 ? bs * 64 + buffer : buffer), bc++ % 4)
      ? (output += String.fromCharCode(255 & (bs >> ((-2 * bc) & 6))))
      : 0
  ) {
    buffer = chars.indexOf(buffer);
  }
  return output;
}

// Inicializa o cache em memória com o token persistido.
export async function initToken() {
  try {
    cachedToken = await AsyncStorage.getItem(TOKEN_KEY);
    return cachedToken;
  } catch {
    cachedToken = null;
    return null;
  }
}

// Retorna imediatamente o token já carregado no cache.
export function getToken() {
  return cachedToken;
}

// Lê o token persistido e atualiza o cache para acessos síncronos posteriores.
export async function getTokenAsync() {
  try {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    cachedToken = token;
    return token;
  } catch {
    return cachedToken;
  }
}

// Mantém o cache e o armazenamento persistente sincronizados com o novo token.
export async function setToken(token) {
  cachedToken = token;
  try {
    if (token) {
      await AsyncStorage.setItem(TOKEN_KEY, token);
    } else {
      await AsyncStorage.removeItem(TOKEN_KEY);
    }
  } catch (error) {
    console.warn("Erro ao salvar token no AsyncStorage:", error);
  }
}

// Apaga o token tanto do cache em memória quanto do armazenamento persistente.
export async function removeToken() {
  cachedToken = null;
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    console.warn("Erro ao remover token do AsyncStorage:", error);
  }
}

// Verifica o formato e a validade temporal do JWT pelo campo `exp`.
export function isTokenExpired(token) {
  if (!token) return true;

  const parts = token.split(".");
  if (parts.length !== 3) return true;

  try {
    const jsonStr = decodeBase64(parts[1]);
    const payload = JSON.parse(jsonStr);
    if (!payload || typeof payload.exp !== "number") {
      return true;
    }
    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

// Lê as respostas salvas localmente; retorna uma lista vazia se não houver dados válidos.
export async function getRespostas() {
  try {
    const stored = await AsyncStorage.getItem(RESPOSTAS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Substitui a resposta anterior da questão e registra o instante da nova tentativa.
export async function salvarResposta({ questaoId, letra, acertou }) {
  const respostas = await getRespostas();
  const atualizadas = respostas.filter((item) => item.questaoId !== questaoId);
  atualizadas.push({ questaoId, letra, acertou, timestamp: Date.now() });
  await AsyncStorage.setItem(RESPOSTAS_KEY, JSON.stringify(atualizadas));
  return atualizadas;
}

// Remove a sessão e o histórico de respostas do armazenamento local.
export async function clearStorage() {
  cachedToken = null;
  try {
    await AsyncStorage.multiRemove([TOKEN_KEY, RESPOSTAS_KEY]);
  } catch (error) {
    console.warn("Erro ao limpar storage:", error);
  }
}
