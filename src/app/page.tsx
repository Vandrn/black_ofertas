// En src/app/page.tsx

import SurveyForm from '@/components/survey/SurveyForm';
import Image from 'next/image'; // <--- AÑADIR esta importación

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-2 md:p-1">
        <div className="w-full max-w-5xl">
            <header className="text-center mb-0">
                {/* REEMPLAZAR h1 POR EL LOGO */}
                <Image 
                    src="/ADOC_logo.png" // Ruta a la carpeta public
                    alt="Logo ADOC"
                    width={350} // Tamaño optimizado
                    height={200} 
                    className="mx-auto mb-0" 
                />
                {/* TEXTO: "Tu opinión es muy valiosa para nosotros." */}
                {/* ESTILOS MODIFICADOS: text-2xl, font-headline, font-bold */}
                <div className="text-foreground mt-0 text-2xl font-headline font-bold"> 
                  <p>Tu opinión es muy valiosa para nosotros.</p>
                </div>
            </header>
            <SurveyForm />
        </div>
    </main>
  );
}
