// /* eslint-disable no-bitwise */
// export const JWT_SECRET = 'jwt_access_token';
// export const JWT_EXPIRES_IN = 3600 * 24 * 2; // 2 days

// // Since we are unable to sign a JWT in a browser
// // because "jsonwebtoken" library is available on server side only, NodeJS environment
// // we simply simulate a signed token, no complex checks because on server side
// // you're using the library
// export const sign = (
//   payload: Record<string, any>,
//   privateKey: string,
//   header: Record<string, any>
// ) => {
//   const now = new Date();
//   header.expiresIn = new Date(now.getTime() + header.expiresIn);
//   const encodedHeader = btoa(JSON.stringify(header));
//   const encodedPayload = btoa(JSON.stringify(payload));
//   const signature = btoa(
//     Array.from(encodedPayload)
//       .map((item, key) =>
//         String.fromCharCode(item.charCodeAt(0) ^ privateKey[key % privateKey.length].charCodeAt(0))
//       )
//       .join('')
//   );

//   return `${encodedHeader}.${encodedPayload}.${signature}`;
// };

// // Since we create a fake signed token, we have to implement a fake jwt decode
// // platform to simulate "jwt-decode" library.
// export const decode = (token: string): any => {
//   const [encodedHeader, encodedPayload, signature] = token.split('.');
//   const header = JSON.parse(atob(encodedHeader));
//   const payload = JSON.parse(atob(encodedPayload));
//   const now = new Date();

//   if (now < header.expiresIn) {
//     throw new Error('Expired token');
//   }

//   const verifiedSignature = btoa(
//     Array.from(encodedPayload)
//       .map((item, key) =>
//         String.fromCharCode(item.charCodeAt(0) ^ JWT_SECRET[key % JWT_SECRET.length].charCodeAt(0))
//       )
//       .join('')
//   );

//   if (verifiedSignature !== signature) {
//     throw new Error('Invalid signature');
//   }

//   return payload;
// };

// export const verify = (token: string, privateKey: string): Record<string, any> => {
//   const [encodedHeader, encodedPayload, signature] = token.split('.');
//   const header = JSON.parse(atob(encodedHeader));
//   const payload = JSON.parse(atob(encodedPayload));
//   const now = new Date();

//   if (now < header.expiresIn) {
//     throw new Error('Expired token');
//   }

//   const verifiedSignature = btoa(
//     Array.from(encodedPayload)
//       .map((item, key) =>
//         String.fromCharCode(item.charCodeAt(0) ^ privateKey[key % privateKey.length].charCodeAt(0))
//       )
//       .join('')
//   );

//   if (verifiedSignature !== signature) {
//     throw new Error('Invalid signature');
//   }

//   return payload;
// };
export const JWT_SECRET = 'secret-key-anonymous';
export const JWT_EXPIRES_IN = 3600 * 24 * 2; // 2 days
import crypto from 'crypto';
// export const JWT_SECRET = 'jwt_access_token';
// export const JWT_EXPIRES_IN = 3600 * 24 * 2; // 2 days
function base64url(str: string | Buffer) {
  return Buffer.from(str).toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export const signJWT = (payload: Record<string, any>, secret: string, expiresInSeconds: number): string => {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };

  const now = Math.floor(Date.now() / 1000);
  const extendedPayload = {
    ...payload,
    iat: now,
    exp: now + expiresInSeconds
  };

  const encodedHeader = base64url(JSON.stringify(header));
  const encodedPayload = base64url(JSON.stringify(extendedPayload));

  const data = `${encodedHeader}.${encodedPayload}`;
  const signature = base64url(
    crypto.createHmac('sha256', secret).update(data).digest()
  );

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}
