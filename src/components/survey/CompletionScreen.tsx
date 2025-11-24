// En src/components/survey/CompletionScreen.tsx

import { PartyPopper } from 'lucide-react';
import AppStoreIcon from '@/components/icons/AppStoreIcon';
import GooglePlayIcon from '@/components/icons/GooglePlayIcon';
import { Card } from '@/components/ui/card';

export default function CompletionScreen() {
    const discountCode = "ENCSAC28";
    
    return (
        <div className="text-center animate-fade-in w-full max-w-2xl mx-auto">
            <Card className="p-8 md:p-12 shadow-xl shadow-primary/5 border-primary/20">
                <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-1">
                    <PartyPopper className="w-20 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold font-headline mb-1 text-foreground">¡Gracias!</h2>
                <p className="text-1xl font-headline mb-0 text-foreground">Tu opinión es invaluable para nosotros.</p>
                
                <div className="mb-0">
                    <p className="text-1xl font-bold font-headline mb-4 text-foreground">Aquí tienes un código de descuento para tu próxima compra:</p>
                    <div className="inline-block border-2 border-dashed border-accent p-3 rounded-lg bg-background">
                        <p className="text-4xl font-bold text-accent tracking-widest">{discountCode}</p>
                    </div>
                </div>
                
                <div className="space-y-6 pt-8 border-t">
    <p className="font-semibold text-foreground text-lg">¡Continúa tu viaje con nuestra app!</p>
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        
        {/* Botón de App Store - SIN ÍCONO */}
        <a 
            href="https://apps.apple.com/us/app/puntos-adoc/id1636628003" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-48 h-14 bg-black text-white hover:bg-gray-800 hover:text-white shadow-md transition duration-200 
                       inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 
                       disabled:pointer-events-none disabled:opacity-50"
        >
            {/* ELIMINAMOS <AppStoreIcon ... /> */}
            <div className="text-center flex flex-col justify-center"> {/* Centramos el texto */}
                <p className="text-xs">DISPONIBLE EN</p>
                <p className="text-lg font-bold leading-tight">App Store</p>
            </div>
        </a>

        {/* Botón de Google Play - SIN ÍCONO */}
        <a 
            href="https://play.google.com/store/apps/details?id=com.intelik.appadoc" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-48 h-14 bg-[#232323] text-white hover:bg-[#343434] hover:text-white shadow-md transition duration-200
                       inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 
                       disabled:pointer-events-none disabled:opacity-50"
        >
            {/* ELIMINAMOS <GooglePlayIcon ... /> */}
            <div className="text-center flex flex-col justify-center"> {/* Centramos el texto */}
                <p className="text-xs">DISPONIBLE EN</p>
                <p className="text-lg font-bold leading-tight">Google Play</p>
            </div>
        </a>
    </div>
</div>
            </Card>
        </div>
    );
}





