import React from 'react';
import { PageTransition } from '@/components/PageTransition';
import { HudCard } from '@/components/ui/HudCard';
import { ShieldCheck, FileCheck, Star, ShieldAlert, ExternalLink } from 'lucide-react';
import { HudButton } from '@/components/ui/HudButton';
import RedBullCertificate from '/certifications/RedBullCertificate.webp';
import AICertificate from '/certifications/AIFundamentalsCertificate.webp';
import MLcertificate from '/certifications/MLcertificate.webp';
import NinjaSlayground from '/certifications/NinjaSlayground.webp';
import JavaCertificate from '/certifications/JavaCertificate.webp';
import Unnati from '/certifications/UnnatiCerti.webp';
import PyForDS from '/certifications/PyForDS.webp';


const imageSizes = new Map<string, { width: number; height: number }>([
  [RedBullCertificate, { width: 900, height: 633 }],
  [AICertificate, { width: 600, height: 600 }],
  [MLcertificate, { width: 680, height: 680 }],
  [PyForDS, { width: 900, height: 683 }],
  [NinjaSlayground, { width: 900, height: 617 }],
  [JavaCertificate, { width: 900, height: 657 }],
  [Unnati, { width: 900, height: 650 }],
]);

const credentials = [
  {
    title: 'Red Bull - Off-Premise Sales Job Simulation',
    issuer: 'Forage',
    date: 'Dec 2025',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: RedBullCertificate,
    certificateUrl: 'https://www.theforage.com/completion-certificates/P2whMfgG9v48cqWwx/nTAAtHcgiQddMMgo8_P2whMfgG9v48cqWwx_69346ec633ba3d7816115303_1765876108227_completion_certificate.pdf',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    date: 'October 2025',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: AICertificate ,
    certificateUrl: 'https://www.credly.com/badges/95c099ff-6678-4e2b-bd87-9b960ecde139/linked_in_profile',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  {
    title: 'Machine Learning with Python - Level 1',
    issuer: 'IBM',
    date: 'Aug 2024',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: MLcertificate ,
    certificateUrl: 'http://credly.com/badges/aa7ab73e-ef6e-4ebc-9e7e-e4970eb594af/linked_in_profile',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  {
    title: 'Python for Data Science',
    issuer: 'IBM',
    date: 'Aug 2024',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: PyForDS ,
    certificateUrl: 'https://www.credly.com/badges/ca55457d-af59-4359-a0ed-51f23412510e/linked_in_profile',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  {
    title: 'Ninja Slayground 2.0: 21 day Coding Challenge! 🏆',
    issuer: 'Coding Ninjas',
    date: 'Dec 2024',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: NinjaSlayground ,
    certificateUrl: 'https://drive.google.com/file/d/19UypFrZHBRdFRJStPX-V_oEfOr6tm9v3/view?usp=sharing',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  {
    title: 'Java Course - Mastering the Fundamentals',
    issuer: 'Scaler',
    date: 'Sep 2023',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: JavaCertificate ,
    certificateUrl: 'https://drive.google.com/file/d/18yGa3NPsw0u5mostxjoXMWVL6j10gLlT/view?usp=sharing',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  {
    title: 'UNXT Soft Skill Program',
    issuer: 'Unnati',
    date: 'Oct 2023',
    status: 'VERIFIED',
    icon: ShieldCheck,
    imageUrl: Unnati ,
    certificateUrl: 'https://drive.google.com/file/d/1dMSwcsm1eklxWhFyEbrwt3qTsDuQ7wGD/view?usp=sharing',
    colorClasses: {
      border: 'border-success/30',
      bg: 'bg-success/5',
      text: 'text-success'
    }
  },
  
];

const handleClick = (e: React.MouseEvent<HTMLElement>, path: string) => {
  e.preventDefault();
  window.open(path, "_blank", "noopener,noreferrer");
}
export function Credentials({ id }: { id?: string }) {
  return (
    <PageTransition id={id} className="min-h-screen flex flex-col justify-center space-y-8 pb-12 pt-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-danger/30 pb-4">
        <div>
          <h1 className="font-display font-bold text-4xl tracking-widest text-white uppercase flex items-center gap-3">
            // CLEARANCES & COMMENDATIONS
          </h1>
          <p className="text-text-muted font-mono text-sm mt-2">Verified certifications and professional awards.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {credentials.map((cred, i) => (
          <HudCard key={i} variant="default" className="group flex flex-col hover:border-white/30 transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 border ${cred.colorClasses.border} ${cred.colorClasses.bg} flex items-center justify-center shrink-0`}>
                  <cred.icon className={`w-6 h-6 ${cred.colorClasses.text}`} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-white tracking-widest group-hover:text-danger transition-colors leading-tight">{cred.title}</h2>
                  <p className="text-xs font-mono text-text-muted mt-2">{cred.issuer}</p>
                </div>
              </div>
            </div>

            {cred.imageUrl && (
              <div className="relative w-full h-100 mb-6 border border-white/10 overflow-hidden bg-surface flex-shrink-0">
                <div className="absolute inset-0 bg-danger/10 mix-blend-multiply z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-50" />
                <img
                  src={cred.imageUrl}
                  alt={cred.title}
                  width={imageSizes.get(cred.imageUrl)?.width ?? 900}
                  height={imageSizes.get(cred.imageUrl)?.height ?? 633}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity group-hover:mix-blend-normal"

                />

              </div>
            )}
            {cred.certificateUrl && (
              <HudButton onClick={(e) => { handleClick(e, cred.certificateUrl); }}>

                <ExternalLink className="w-4 h-4" />
                VIEW CERTIFICATE

              </HudButton>

            )}

            <div className="flex justify-between items-center text-xs font-mono border-t border-white/10 pt-4 mt-auto">
              <span className="text-text-muted flex items-center gap-2">
                <FileCheck className="w-4 h-4" /> ISSUED: {cred.date}
              </span>
              <span className={`${cred.colorClasses.text} tracking-widest`}>
                [{cred.status}]
              </span>
            </div>
          </HudCard>
        ))}
      </div>
    </PageTransition>
  );
}
