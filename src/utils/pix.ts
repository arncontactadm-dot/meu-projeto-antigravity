export function formatStr(id: string, value: string): string {
  const length = value.length.toString().padStart(2, '0');
  return `${id}${length}${value}`;
}

export function generatePixPayload(
  pixKey: string,
  merchantName: string,
  merchantCity: string,
  txid: string,
  amount: number
): string {
  const payloadFormat = formatStr('00', '01');
  
  const gui = formatStr('00', 'br.gov.bcb.pix');
  const key = formatStr('01', pixKey);
  const merchantAccountInformation = formatStr('26', gui + key);

  const merchantCategoryCode = formatStr('52', '0000');
  const transactionCurrency = formatStr('53', '986');
  
  const transactionAmount = formatStr('54', amount.toFixed(2));
  const countryCode = formatStr('58', 'BR');
  
  const name = formatStr('59', merchantName.substring(0, 25));
  const city = formatStr('60', merchantCity.substring(0, 15));
  
  const refLabel = formatStr('05', txid || '***');
  const additionalDataField = formatStr('62', refLabel);

  const payloadStr = payloadFormat + merchantAccountInformation + merchantCategoryCode + transactionCurrency + transactionAmount + countryCode + name + city + additionalDataField + '6304';
  
  const crc = crc16(payloadStr);
  return payloadStr + crc;
}

function crc16(str: string): string {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc = (crc << 1);
      }
    }
  }
  return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
}

export function generateTxId(orderId: string | number): string {
  // O txid deve ter entre 1 e 25 caracteres alfanuméricos
  // Removendo caracteres especiais e espaços
  const cleanOrderId = String(orderId).replace(/[^a-zA-Z0-9]/g, '');
  const prefix = 'TX';
  const timestamp = Date.now().toString(36).toUpperCase();
  const txid = `${prefix}${cleanOrderId}${timestamp}`;
  return txid.substring(0, 25);
}
