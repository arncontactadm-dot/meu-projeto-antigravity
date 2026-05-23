import { QRCodeSVG } from 'qrcode.react';

interface PixQrCodeProps {
  payload: string;
}

export function PixQrCode({ payload }: PixQrCodeProps) {
  return (
    <div className="relative flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-200 w-fit mx-auto transition-all shadow-sm">
      <div className="bg-white p-2 rounded-lg border-2 border-dashed border-gray-100">
        <QRCodeSVG value={payload} size={180} level="M" includeMargin={false} className="w-40 h-40 sm:w-48 sm:h-48" />
      </div>
    </div>
  );
}
