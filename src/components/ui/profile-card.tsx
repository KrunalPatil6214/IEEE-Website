import { Mail, Linkedin } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// ─── Role badge colour mapping ────────────────────────────────────────────────

const ROLE_BADGE: Record<string, string> = {
  'Chair':             'bg-[#002855] text-white',
  'Vice Chair':        'bg-[#00629B] text-white',
  'Secretary':         'bg-[#009CA6] text-white',
  'Treasurer':         'bg-[#00843D] text-white',
  'Counselor':         'bg-[#981D97] text-white',
  'Faculty Counselor': 'bg-[#981D97] text-white',
  'Team Lead':         'bg-[#FFA300] text-white',
};

function roleBadgeClass(role: string): string {
  return ROLE_BADGE[role] ?? 'bg-slate-200 text-slate-700';
}

// ─── Props ────────────────────────────────────────────────────────────────────

export interface ProfileCardProps {
  name: string;
  role: string;
  /** Base64 data-URI or URL for photo. If absent, initials are shown. */
  photoSrc?: string | null;
  initials: string;
  email?: string;
  linkedin?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ProfileCard({
  name,
  role,
  photoSrc,
  initials,
  email,
  linkedin,
}: ProfileCardProps) {
  // Deterministic colour for initials fallback
  const hash = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const COLOURS = ['#00629B', '#009CA6', '#002855', '#FFA300', '#00843D'];
  const bgColour = COLOURS[hash % COLOURS.length];

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md
                 transition-all duration-700 ease-out
                 hover:shadow-xl hover:scale-[1.02]
                 focus-within:ring-2 focus-within:ring-[#00629B]"
      aria-label={`${name}, ${role}`}
    >
      {/* Photo strip */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '1 / 1' }}>
        {photoSrc ? (
          <img
            src={photoSrc}
            alt={`Portrait of ${name}`}
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top
                       transition-transform duration-700 ease-out
                       group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center select-none"
            style={{ backgroundColor: bgColour }}
            aria-hidden="true"
          >
            <span className="text-4xl font-bold text-white">{initials}</span>
          </div>
        )}

        {/* Gradient overlay at bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Name overlaid on photo */}
        <div className="absolute top-5 left-5">
          <h3 className="text-xl font-semibold text-white drop-shadow-lg leading-tight">
            {name}
          </h3>
        </div>
      </div>

      {/* Body — role badge + socials */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Mini avatar */}
          <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-slate-200
                          transition-transform duration-500 ease-out hover:scale-110">
            {photoSrc ? (
              <img src={photoSrc} alt="" className="h-full w-full object-cover" />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: bgColour }}
              >
                {initials}
              </div>
            )}
          </div>

          {/* Role badge */}
          {role && role !== 'Team Member' && (
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${roleBadgeClass(role)}`}
            >
              {role}
            </span>
          )}
          {role === 'Team Member' && (
            <span className="text-xs text-slate-500 font-medium">Member</span>
          )}
        </div>

        {/* Social links */}
        <TooltipProvider>
          <div className="flex items-center gap-1.5">
            {email && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={`mailto:${email}`}
                    aria-label={`Email ${name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500
                               transition-colors hover:bg-[#00629B] hover:text-white
                               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00629B]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="bottom">Email {name}</TooltipContent>
              </Tooltip>
            )}
            {linkedin && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} on LinkedIn`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500
                               transition-colors hover:bg-[#00629B] hover:text-white
                               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00629B]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="bottom">{name} on LinkedIn</TooltipContent>
              </Tooltip>
            )}
            {!email && !linkedin && (
              <span className="text-[10px] text-slate-300 italic">No contact</span>
            )}
          </div>
        </TooltipProvider>
      </div>
    </article>
  );
}

export default ProfileCard;
