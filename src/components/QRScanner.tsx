import React, { useState } from 'react';
import { QrCode, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface QRScannerProps {
  onScanComplete: (tableNumber: string) => void;
}

export function QRScanner({ onScanComplete }: QRScannerProps) {
  const [scanning, setScanning] = useState(false);

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      onScanComplete('12');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <Card className="w-full max-w-md bg-black border border-white/10">
        <CardHeader className="text-center pb-12">
          <div className="mx-auto mb-8 w-24 h-24 border-2 border-primary/30 flex items-center justify-center">
            <QrCode className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-white tracking-[0.2em] uppercase text-lg mb-4">
            Scanner votre table
          </CardTitle>
          <div className="w-16 h-px bg-primary/50 mx-auto mb-4"></div>
          <CardDescription className="text-white/40 tracking-wider text-xs uppercase">
            Positionnez le QR code dans le cadre
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="bg-white/5 border border-white/10 p-8 aspect-square flex items-center justify-center">
            {scanning ? (
              <div className="text-center">
                <div className="relative">
                  <QrCode className="w-32 h-32 text-primary mx-auto mb-6" />
                  <div className="absolute inset-0 border-2 border-primary animate-pulse"></div>
                </div>
                <p className="text-sm text-white/60 tracking-wider uppercase">Analyse en cours...</p>
              </div>
            ) : (
              <QrCode className="w-40 h-40 text-white/10" />
            )}
          </div>
          
          <Button 
            onClick={simulateScan}
            disabled={scanning}
            className="w-full bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs py-6"
          >
            {scanning ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-3" />
                Analyse...
              </>
            ) : (
              <>
                <QrCode className="mr-3 h-5 w-5" />
                Lancer le scan
              </>
            )}
          </Button>

          <div className="border border-white/10 p-6 text-center">
            <div className="space-y-3">
              <p className="text-white/60 text-xs tracking-widest uppercase">
                <Check className="w-4 h-4 inline mr-2 text-primary" />
                Commande instantanée
              </p>
              <p className="text-white/60 text-xs tracking-widest uppercase">
                <Check className="w-4 h-4 inline mr-2 text-primary" />
                Points de fidélité
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}