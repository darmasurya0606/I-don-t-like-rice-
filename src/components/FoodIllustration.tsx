import React from 'react';
import { FoodId } from '../types/learning';

interface FoodIllustrationProps {
  id: FoodId;
  className?: string;
}

export const FoodIllustration: React.FC<FoodIllustrationProps> = ({
  id,
  className = 'w-20 h-20',
}) => {
  switch (id) {
    case 'rice':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Fluffy white rice mound */}
          <path
            d="M24 62 C24 34, 96 34, 96 62 Z"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="3"
          />
          {/* Subtle rice grains */}
          <ellipse cx="45" cy="48" rx="4" ry="2.2" fill="#E2E8F0" transform="rotate(-15 45 48)" />
          <ellipse cx="62" cy="42" rx="4.5" ry="2.2" fill="#E2E8F0" transform="rotate(10 62 42)" />
          <ellipse cx="76" cy="50" rx="4" ry="2.2" fill="#E2E8F0" transform="rotate(-8 76 50)" />
          <ellipse cx="55" cy="54" rx="4" ry="2.2" fill="#CBD5E1" transform="rotate(15 55 54)" />
          {/* Cute cheerful bowl */}
          <path
            d="M18 60 H102 C102 88, 84 98, 60 98 C36 98, 18 88, 18 60 Z"
            fill="#F97316"
            stroke="#C2410C"
            strokeWidth="3"
          />
          <rect x="40" y="96" width="40" height="8" rx="4" fill="#EA580C" stroke="#C2410C" strokeWidth="2.5" />
          {/* Bowl stripe */}
          <path d="M24 71 Q60 77 96 71" fill="none" stroke="#FDBA74" strokeWidth="4" strokeLinecap="round" />
          {/* Steam */}
          <path d="M44 26 Q40 19 46 13" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 23 Q56 16 62 10" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M76 26 Q72 19 78 13" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'noodles':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Chopsticks */}
          <line x1="68" y1="16" x2="105" y2="38" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="64" y1="26" x2="105" y2="46" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
          {/* Noodle mound */}
          <path
            d="M25 60 C25 36, 95 36, 95 60 Z"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="3"
          />
          <path d="M35 55 Q48 42 60 53 T85 52" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 47 Q52 38 66 46 T82 47" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          {/* Egg & green onion garnish */}
          <circle cx="46" cy="48" r="8" fill="#FFFFFF" stroke="#FACC15" strokeWidth="2" />
          <circle cx="46" cy="48" r="4" fill="#F97316" />
          <circle cx="72" cy="49" r="3" fill="#22C55E" />
          <circle cx="78" cy="53" r="2.5" fill="#16A34A" />
          {/* Bowl */}
          <path
            d="M18 58 H102 C102 88, 84 98, 60 98 C36 98, 18 88, 18 58 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth="3"
          />
          <rect x="42" y="96" width="36" height="8" rx="4" fill="#DC2626" stroke="#B91C1C" strokeWidth="2.5" />
          <path d="M26 70 H94" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'fried-chicken':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Plate */}
          <ellipse cx="60" cy="84" rx="46" ry="18" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="60" cy="83" rx="34" ry="11" fill="#FFFFFF" />
          {/* Bone handle */}
          <path
            d="M72 62 L94 42"
            stroke="#FEF3C7"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="96" cy="39" r="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <circle cx="91" cy="46" r="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          {/* Crispy drumstick */}
          <path
            d="M25 68 C22 50, 44 36, 65 44 C78 49, 82 64, 72 74 C60 85, 30 85, 25 68 Z"
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="3"
          />
          <path
            d="M32 60 C34 50, 48 44, 62 49"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Crispy texture dots */}
          <circle cx="44" cy="64" r="2.5" fill="#92400E" />
          <circle cx="56" cy="68" r="2" fill="#92400E" />
          <circle cx="62" cy="58" r="2.2" fill="#92400E" />
        </svg>
      );

    case 'meatball':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Soup broth */}
          <ellipse cx="60" cy="56" rx="40" ry="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          {/* Three juicy meatballs */}
          <circle cx="44" cy="53" r="13" fill="#92400E" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="40" cy="49" r="3" fill="#B45309" />
          <circle cx="72" cy="52" r="13" fill="#92400E" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="68" cy="48" r="3" fill="#B45309" />
          <circle cx="58" cy="43" r="12" fill="#A16207" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="54" cy="39" r="2.8" fill="#CA8A04" />
          {/* Leaf garnish */}
          <ellipse cx="80" cy="44" rx="5" ry="2.5" fill="#22C55E" transform="rotate(-25 80 44)" />
          <ellipse cx="34" cy="45" rx="4.5" ry="2.2" fill="#22C55E" transform="rotate(20 34 45)" />
          {/* Bowl */}
          <path
            d="M18 56 H102 C102 86, 84 98, 60 98 C36 98, 18 86, 18 56 Z"
            fill="#0EA5E9"
            stroke="#0369A1"
            strokeWidth="3"
          />
          <rect x="42" y="96" width="36" height="8" rx="4" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <circle cx="46" cy="74" r="3.5" fill="#BAE6FD" />
          <circle cx="60" cy="76" r="3.5" fill="#BAE6FD" />
          <circle cx="74" cy="74" r="3.5" fill="#BAE6FD" />
        </svg>
      );

    case 'bread':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Back slice */}
          <path
            d="M32 45 C24 32, 40 20, 64 20 C88 20, 102 32, 94 45 L92 84 C92 89, 88 92, 83 92 H43 C38 92, 34 89, 34 84 Z"
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="3"
          />
          {/* Front slice */}
          <path
            d="M25 53 C17 40, 34 28, 57 28 C80 28, 95 40, 87 53 L85 90 C85 95, 81 98, 76 98 H36 C31 98, 27 95, 27 90 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="3"
          />
          {/* Inner crumb */}
          <path
            d="M33 55 C27 46, 39 36, 57 36 C75 36, 85 46, 79 55 L78 86 C78 89, 75 91, 72 91 H40 C37 91, 34 89, 34 86 Z"
            fill="#FEF3C7"
          />
          {/* Butter pat */}
          <rect x="46" y="56" width="22" height="16" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" transform="rotate(-8 57 64)" />
        </svg>
      );

    case 'soup':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Spoon */}
          <path d="M84 22 L96 54" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          {/* Broth */}
          <ellipse cx="60" cy="58" rx="40" ry="13" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          {/* Carrots & peas */}
          <circle cx="44" cy="56" r="5" fill="#F97316" />
          <circle cx="64" cy="54" r="4.5" fill="#22C55E" />
          <circle cx="76" cy="59" r="5" fill="#F97316" />
          <rect x="50" y="59" width="8" height="6" rx="2" fill="#FEF08A" />
          {/* Green bowl */}
          <path
            d="M18 58 H102 C102 88, 84 98, 60 98 C36 98, 18 88, 18 58 Z"
            fill="#10B981"
            stroke="#047857"
            strokeWidth="3"
          />
          <rect x="42" y="96" width="36" height="8" rx="4" fill="#059669" stroke="#047857" strokeWidth="2.5" />
          {/* Steam */}
          <path d="M46 34 Q42 26 48 18" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 31 Q58 23 64 15" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'cake':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Plate */}
          <ellipse cx="60" cy="94" rx="46" ry="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" />
          {/* Cake sponge */}
          <path
            d="M28 52 L92 42 L92 86 L28 92 Z"
            fill="#FDE68A"
            stroke="#B45309"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Jam middle layer */}
          <path d="M28 72 L92 64" stroke="#F43F5E" strokeWidth="6" />
          {/* Pink frosting top */}
          <path
            d="M26 52 L60 32 L94 42 L92 54 Q78 62 72 52 Q60 62 50 53 Q38 64 26 52 Z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Strawberry on top */}
          <path
            d="M52 34 C52 24, 68 24, 68 34 C68 42, 60 46, 60 46 C60 46, 52 42, 52 34 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="2.5"
          />
          <path d="M55 24 L60 28 L65 24" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'banana':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Back banana */}
          <path
            d="M34 32 C22 58, 38 92, 82 88 C94 87, 98 78, 86 74 C56 72, 46 52, 44 32 Z"
            fill="#EAB308"
            stroke="#A16207"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Front bright banana */}
          <path
            d="M42 26 C30 56, 48 92, 92 82 C102 80, 102 70, 90 68 C62 68, 52 48, 52 26 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Stem */}
          <rect x="42" y="18" width="10" height="10" rx="3" fill="#78350F" />
          {/* Highlight */}
          <path d="M48 44 Q52 66 76 74" fill="none" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'ice-cream':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Waffle cone */}
          <path
            d="M40 58 L80 58 L60 106 Z"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="47" y1="68" x2="73" y2="68" stroke="#B45309" strokeWidth="2" />
          <line x1="52" y1="80" x2="68" y2="80" stroke="#B45309" strokeWidth="2" />
          {/* Bottom scoops */}
          <circle cx="46" cy="50" r="16" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="74" cy="50" r="16" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          {/* Top scoop */}
          <circle cx="60" cy="34" r="17" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          {/* Cherry */}
          <circle cx="60" cy="17" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M60 11 Q66 6 70 10" fill="none" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'milk':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Glass */}
          <path
            d="M36 26 H84 L78 98 C78 102, 74 104, 70 104 H50 C46 104, 42 102, 42 98 Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* White milk */}
          <path
            d="M39 44 H81 L76 96 C76 98, 73 100, 70 100 H50 C47 100, 44 98, 44 96 Z"
            fill="#FFFFFF"
          />
          <ellipse cx="60" cy="44" rx="21" ry="5" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="2" />
          {/* Happy label */}
          <circle cx="60" cy="70" r="10" fill="#BAE6FD" />
          <path d="M55 70 L59 74 L66 66" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'tea':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Saucer */}
          <ellipse cx="58" cy="94" rx="40" ry="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Cup handle */}
          <path
            d="M84 56 C100 56, 100 78, 82 78"
            fill="none"
            stroke="#0F766E"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Tea cup */}
          <path
            d="M28 48 H88 C88 80, 76 92, 58 92 C40 92, 28 80, 28 48 Z"
            fill="#14B8A6"
            stroke="#0F766E"
            strokeWidth="3"
          />
          {/* Tea surface */}
          <ellipse cx="58" cy="48" rx="30" ry="7" fill="#B45309" stroke="#0F766E" strokeWidth="2.5" />
          {/* Tea bag tag */}
          <line x1="68" y1="48" x2="72" y2="70" stroke="#F8FAFC" strokeWidth="2" />
          <rect x="66" y="68" width="12" height="12" rx="2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          {/* Steam */}
          <path d="M46 34 Q42 26 48 18" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 32 Q58 24 64 16" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'orange-juice':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Straw */}
          <path d="M70 16 L62 46" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          <path d="M70 16 L84 14" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          {/* Glass */}
          <path
            d="M36 32 H84 L78 98 C78 102, 74 104, 70 104 H50 C46 104, 42 102, 42 98 Z"
            fill="#FFF7ED"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Orange juice */}
          <path
            d="M39 46 H81 L76 96 C76 98, 73 100, 70 100 H50 C47 100, 44 98, 44 96 Z"
            fill="#F97316"
          />
          <ellipse cx="60" cy="46" rx="21" ry="5" fill="#FB923C" />
          {/* Orange slice on rim */}
          <circle cx="84" cy="36" r="12" fill="#F97316" stroke="#EA580C" strokeWidth="2" />
          <circle cx="84" cy="36" r="9" fill="#FDBA74" />
        </svg>
      );
  }
};
