import { useState, type SyntheticEvent } from 'react';
import {
  Smartphone,
  ShieldCheck,
  Clock,
  Wrench,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Radio,
  Building2,
  Lock,
  Send,
} from 'lucide-react';
import { KeyFlowLogo } from './components/KeyFlowLogo';

type RoomStatus = 'FREE' | 'DIRTY' | 'CLEANING' | 'MAINTENANCE';

interface DemoRoom {
  number: string;
  type: string;
  status: RoomStatus;
  staff?: string;
  note?: string;
}

const INITIAL_ROOMS: DemoRoom[] = [
  { number: '101', type: 'Suite Prestige', status: 'FREE' },
  { number: '102', type: 'Chambre Deluxe', status: 'CLEANING', staff: 'Sarah M. (12 min)' },
  { number: '103', type: 'Chambre Supérieure', status: 'DIRTY' },
  { number: '104', type: 'Chambre Deluxe', status: 'MAINTENANCE', note: 'Climatisation - Ticket #42' },
  { number: '105', type: 'Suite Junior', status: 'FREE' },
  { number: '106', type: 'Chambre Supérieure', status: 'FREE' },
];

const STATUS_META: Record<
  RoomStatus,
  { label: string; badge: string; border: string; dot: string; nextAction: string }
> = {
  FREE: {
    label: 'Libre & Contrôlée',
    badge: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30',
    border: 'border-emerald-500/40 bg-emerald-50/40',
    dot: 'bg-emerald-500',
    nextAction: 'Simuler départ client (À nettoyer)',
  },
  DIRTY: {
    label: 'À nettoyer',
    badge: 'bg-amber-500/10 text-amber-700 border-amber-500/30',
    border: 'border-amber-500/40 bg-amber-50/40',
    dot: 'bg-amber-500',
    nextAction: 'Scan NFC Entrée (Démarrer ménage)',
  },
  CLEANING: {
    label: 'En cours de nettoyage',
    badge: 'bg-sky-500/10 text-sky-700 border-sky-500/30',
    border: 'border-sky-500/40 bg-sky-50/40',
    dot: 'bg-sky-500',
    nextAction: 'Scan NFC Sortie (Valider chambre)',
  },
  MAINTENANCE: {
    label: 'En maintenance',
    badge: 'bg-rose-500/10 text-rose-700 border-rose-500/30',
    border: 'border-rose-500/40 bg-rose-50/40',
    dot: 'bg-rose-500',
    nextAction: 'Scan NFC Technicien (Résoudre incident)',
  },
};

export function App() {
  const [rooms, setRooms] = useState<DemoRoom[]>(INITIAL_ROOMS);
  const [selectedRoom, setSelectedRoom] = useState<string>('102');
  const [lastScanLog, setLastScanLog] = useState<string>(
    '14:22 — Chambre 102 : Scan entrée NFC validé (Sarah M.)'
  );
  const [contactSent, setContactSent] = useState(false);

  const cycleRoomStatus = (roomNumber: string) => {
    setRooms((prev) =>
      prev.map((room) => {
        if (room.number !== roomNumber) return room;
        const order: RoomStatus[] = ['DIRTY', 'CLEANING', 'FREE', 'MAINTENANCE'];
        const nextStatus = order[(order.indexOf(room.status) + 1) % order.length];
        const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        setLastScanLog(
          `${now} — Chambre ${room.number} : Passage au statut « ${STATUS_META[nextStatus].label} » via tag NFC`
        );
        return {
          ...room,
          status: nextStatus,
          staff: nextStatus === 'CLEANING' ? 'Agent démo (01 min)' : undefined,
          note: nextStatus === 'MAINTENANCE' ? 'Incident signalé sur mobile' : undefined,
        };
      })
    );
  };

  const handleContact = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => setContactSent(false), 4000);
  };

  const activeRoom = rooms.find((r) => r.number === selectedRoom) ?? rooms[0];

  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <KeyFlowLogo />
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#solution" className="hover:text-[#1E1B4B] transition">La Solution</a>
            <a href="#demo" className="hover:text-[#1E1B4B] transition">Supervision 2D</a>
            <a href="#securite" className="hover:text-[#1E1B4B] transition">Sécurité NFC</a>
            <a href="#offres" className="hover:text-[#1E1B4B] transition">Offres</a>
          </nav>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 bg-[#1E1B4B] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-900 transition border border-sky-400/30"
          >
            Tester la démo
            <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white py-24 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0284C735,transparent_55%)]" />
        <div className="max-w-6xl mx-auto relative grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E1B4B] border border-sky-400/30 text-xs font-semibold text-[#38BDF8]">
              <Radio className="w-3.5 h-3.5" />
              Traçabilité hôtelière par NFC &amp; Supervision Temps Réel
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              L&apos;excellence opérationnelle à chaque <span className="text-[#38BDF8]">passage de porte.</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              Réduisez de <strong className="text-white">20 % le temps de rotation des chambres</strong> et
              éliminez les oublis de maintenance grâce à une traçabilité NFC sans friction dédiée aux équipes
              d&apos;étage et techniques.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#demo"
                className="inline-flex items-center gap-2 bg-[#0284C7] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-sky-500 transition shadow-lg shadow-sky-950/50"
              >
                Tester le plan d&apos;étage live
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-slate-900 text-slate-200 font-medium px-6 py-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition"
              >
                Demander un déploiement pilote
              </a>
            </div>
          </div>

          {/* KPI CARD */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-7 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Impact mesuré en hôtel 4★</span>
              <span className="text-xs font-bold text-[#38BDF8]">ROI &lt; 3 mois</span>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <div className="text-3xl font-extrabold text-[#38BDF8]">-20 %</div>
                <div className="text-xs text-slate-400 mt-1">Temps de rotation des chambres</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <div className="text-3xl font-extrabold text-emerald-400">0</div>
                <div className="text-xs text-slate-400 mt-1">Oubli de ticket maintenance</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <div className="text-3xl font-extrabold text-white">&lt; 1 sec</div>
                <div className="text-xs text-slate-400 mt-1">Scan NFC à l&apos;entrée / sortie</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <div className="text-3xl font-extrabold text-indigo-400">100 %</div>
                <div className="text-xs text-slate-400 mt-1">Visibilité gouvernante &amp; accueil</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section id="solution" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">Workflow terrain</span>
          <h2 className="text-3xl font-extrabold mt-2 text-slate-900">
            Trois gestes simples, zéro saisie papier
          </h2>
          <p className="text-slate-600 mt-3">
            Une pastille NFC discrète sur le montant de chaque porte suffit à synchroniser les étages et la réception.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#1E1B4B] text-[#38BDF8] flex items-center justify-center">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">1. Scan d&apos;entrée NFC</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              L&apos;agent d&apos;entretien approche son smartphone du tag de la porte. Un signal sonore confirme la prise
              en charge et passe la chambre en <strong>« En cours de nettoyage »</strong>.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#1E1B4B] text-[#38BDF8] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">2. Libération instantanée</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              En sortant, un second scan valide la fin de prestation. La réception voit immédiatement la chambre passer
              en <strong>« Libre »</strong> pour l&apos;attribution des check-ins anticipés.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#1E1B4B] text-[#38BDF8] flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">3. Alerte maintenance ciblée</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Clim en panne ou manque de fournitures ? Le personnel sélectionne l&apos;anomalie sur
              l&apos;appli et scanne la chambre : elle bascule en <strong>« Maintenance »</strong> avec alerte immédiate.
            </p>
          </div>
        </div>
      </section>

      {/* DÉMO INTERACTIVE PLAN 2D */}
      <section id="demo" className="py-20 px-6 bg-slate-100 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Centre de supervision
              </span>
              <h2 className="text-3xl font-extrabold mt-2 text-slate-900">
                Cartographie 2D en temps réel
              </h2>
              <p className="text-slate-600 mt-2">
                Cliquez sur une chambre du plan ci-dessous pour simuler un scan NFC sur le terrain.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-medium">
              {(['FREE', 'DIRTY', 'CLEANING', 'MAINTENANCE'] as RoomStatus[]).map((st) => (
                <span
                  key={st}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200"
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${STATUS_META[st].dot}`} />
                  {STATUS_META[st].label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* PLAN D'ÉTAGE 2D */}
            <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
                <span className="font-semibold text-slate-800 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#0284C7]" />
                  1er Étage — Aile Principale
                </span>
                <span>Couloir Nord / Sud</span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {rooms.slice(0, 3).map((room) => {
                  const meta = STATUS_META[room.status];
                  return (
                    <button
                      key={room.number}
                      onClick={() => {
                        setSelectedRoom(room.number);
                        cycleRoomStatus(room.number);
                      }}
                      className={`text-left p-4 rounded-xl border-2 transition cursor-pointer hover:shadow-md ${meta.border} ${
                        selectedRoom === room.number ? 'ring-2 ring-[#1E1B4B]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-extrabold text-slate-900">Ch. {room.number}</span>
                        <span className={`w-3 h-3 rounded-full ${meta.dot}`} />
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{room.type}</div>
                      <div className={`inline-block mt-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${meta.badge}`}>
                        {meta.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="my-4 py-2.5 px-4 rounded-lg bg-slate-100 border border-dashed border-slate-300 text-center text-xs tracking-widest uppercase text-slate-400">
                Couloir d&apos;étage • Ascenseurs &amp; Office
              </div>

              <div className="grid grid-cols-3 gap-4">
                {rooms.slice(3, 6).map((room) => {
                  const meta = STATUS_META[room.status];
                  return (
                    <button
                      key={room.number}
                      onClick={() => {
                        setSelectedRoom(room.number);
                        cycleRoomStatus(room.number);
                      }}
                      className={`text-left p-4 rounded-xl border-2 transition cursor-pointer hover:shadow-md ${meta.border} ${
                        selectedRoom === room.number ? 'ring-2 ring-[#1E1B4B]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-extrabold text-slate-900">Ch. {room.number}</span>
                        <span className={`w-3 h-3 rounded-full ${meta.dot}`} />
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{room.type}</div>
                      <div className={`inline-block mt-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${meta.badge}`}>
                        {meta.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span className="font-mono">{lastScanLog}</span>
              </div>
            </div>

            {/* PANNEAU INSPECTEUR */}
            <div className="lg:col-span-4 bg-[#1E1B4B] text-white p-6 rounded-2xl border border-indigo-900 space-y-5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">Inspecteur chambre</span>
                <span className="text-xs text-indigo-300">Tag NTAG215</span>
              </div>
              <div>
                <div className="text-2xl font-extrabold">Chambre {activeRoom.number}</div>
                <div className="text-sm text-indigo-300">{activeRoom.type}</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-indigo-900/80 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-indigo-300">Statut actuel :</span>
                  <span className="font-semibold text-white">{STATUS_META[activeRoom.status].label}</span>
                </div>
                {activeRoom.staff && (
                  <div className="flex justify-between">
                    <span className="text-indigo-300">Intervenant :</span>
                    <span className="text-[#38BDF8]">{activeRoom.staff}</span>
                  </div>
                )}
                {activeRoom.note && (
                  <div className="flex justify-between">
                    <span className="text-indigo-300">Alerte :</span>
                    <span className="text-rose-400">{activeRoom.note}</span>
                  </div>
                )}
              </div>
              <button
                onClick={() => cycleRoomStatus(activeRoom.number)}
                className="w-full py-3 px-4 rounded-xl bg-[#0284C7] text-white font-semibold text-sm hover:bg-sky-500 transition cursor-pointer"
              >
                {STATUS_META[activeRoom.status].nextAction}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SÉCURITÉ */}
      <section id="securite" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="bg-[#0F172A] text-white rounded-3xl p-8 md:p-12 border border-slate-800 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              <ShieldCheck className="w-4 h-4" />
              Sécurité &amp; Gouvernance
            </div>
            <h2 className="text-3xl font-extrabold">
              Une architecture pensée pour protéger vos opérations
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Aucun accès public : les pastilles NFC sont strictement réservées aux terminaux mobiles authentifiés de
              vos collaborateurs.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                title: 'Contrôle d’accès par rôle (RBAC)',
                desc: 'Droits distincts entre personnel d’étage, techniciens maintenance, réceptionnistes et administrateurs.',
              },
              {
                title: 'Tags NFC signés & anti-anomalie',
                desc: 'Vérification de l’UID matériel et détection automatique des temps d’intervention incohérents.',
              },
              {
                title: 'Journal d’audit horodaté',
                desc: 'Traçabilité complète des interventions pour le suivi qualité et la résolution d’incidents.',
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3.5 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <Lock className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm">{item.title}</div>
                  <div className="text-xs text-slate-400 mt-1">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFRES B2B */}
      <section id="offres" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">Tarification SaaS</span>
          <h2 className="text-3xl font-extrabold mt-2 text-slate-900">
            Adapté à la taille de votre établissement
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Boutique Hôtel',
              price: '149 €',
              desc: 'Jusqu’à 40 chambres • Idéal hôtels indépendants',
              features: ['40 pastilles NFC incluses', 'Appli mobile staff Android/iOS', 'Plan 2D temps réel'],
              featured: false,
            },
            {
              name: 'Grand Hôtel & Resort',
              price: '349 €',
              desc: 'Jusqu’à 150 chambres • Multi-étages & équipes',
              features: [
                '150 pastilles NFC haute résistance',
                'Module maintenance & alertes instantanées',
                'Statistiques de rotation & export audit',
              ],
              featured: true,
            },
            {
              name: 'Groupe Hôtelier',
              price: 'Sur mesure',
              desc: 'Multi-sites • Intégration PMS & SSO',
              features: ['Supervision centralisée multi-hôtels', 'API connectée à votre PMS', 'Support dédié 24/7'],
              featured: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col justify-between ${
                plan.featured
                  ? 'bg-[#1E1B4B] text-white border-2 border-[#38BDF8] shadow-xl'
                  : 'bg-white text-slate-900 border border-slate-200'
              }`}
            >
              <div>
                <div className="text-lg font-bold">{plan.name}</div>
                <p className={`text-xs mt-1 ${plan.featured ? 'text-indigo-300' : 'text-slate-500'}`}>{plan.desc}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold">{plan.price}</span>
                  {plan.price !== 'Sur mesure' && (
                    <span className={`text-xs ${plan.featured ? 'text-indigo-300' : 'text-slate-500'}`}>/ mois</span>
                  )}
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className={`mt-8 block text-center py-3 rounded-xl font-semibold text-sm transition ${
                  plan.featured
                    ? 'bg-[#0284C7] text-white hover:bg-sky-500'
                    : 'bg-[#1E1B4B] text-white hover:bg-indigo-900'
                }`}
              >
                Choisir cette offre
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT / PILOTE */}
      <section id="contact" className="py-20 px-6 max-w-3xl mx-auto w-full">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">Déploiement pilote</span>
            <h2 className="text-2xl font-extrabold mt-1 text-slate-900">
              Équipez votre hôtel avec KeyFlow
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Planifiez une démonstration sur site ou demandez un devis selon votre nombre de chambres.
            </p>
          </div>

          {contactSent ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center gap-3 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Demande reçue. Un conseiller KeyFlow vous recontacte sous 24h.
            </div>
          ) : (
            <form onSubmit={handleContact} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Nom de l'hôtel / Groupe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0284C7]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email direction / gouvernante"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Précisez votre nombre de chambres et vos besoins (ménage, maintenance, multi-étages...)"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0284C7]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#1E1B4B] text-white font-semibold text-sm hover:bg-indigo-900 transition inline-flex items-center justify-center gap-2 cursor-pointer border border-sky-400/30"
              >
                <Send className="w-4 h-4 text-[#38BDF8]" />
                Demander une démonstration KeyFlow
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto bg-[#0F172A] text-slate-400 py-12 px-6 border-t border-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <KeyFlowLogo darkText={false} />
          <p className="text-xs text-slate-500">
            © 2026 KeyFlow — Solution SaaS &amp; NFC de pilotage hôtelier.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;