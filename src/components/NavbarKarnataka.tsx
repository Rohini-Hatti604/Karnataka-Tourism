import React from 'react';

interface MenuItem {
  label: string;
  href?: string;
}

interface NavGroup {
  label: string;
  items: MenuItem[];
}

const discover: NavGroup = {
  label: 'Discover',
  items: [
    { label: 'Destinations', href: '/destinations' },
    { label: 'Heritage Sites', href: '#experiences' },
    { label: 'Wildlife & National Parks', href: '/wildlife-parks' },
    { label: 'Hill Stations', href: '/hill-stations' },
    { label: 'Beaches & Coast', href: '/beaches-coast' },
  ],
};

const experience: NavGroup = {
  label: 'Experience',
  items: [
    { label: 'Fairs & Festivals', href: '/fairs-festivals' },
    { label: 'Adventures & Treks', href: '/experiences/adventures-treks' },
    { label: 'Heritage Stays', href: '/experiences/heritage-stays' },
    { label: 'Travel Stories', href: '/experiences/travel-stories' },
    { label: 'Food Trails', href: '/experiences/food-trails' },
  ],
};

const plan: NavGroup = {
  label: 'Plan',
  items: [
    { label: 'Best Time To Visit', href: '/plan/best-time-to-visit' },
    { label: 'How To Reach', href: '/plan/how-to-reach' },
    { label: 'Foreign Tourists', href: '/plan/foreign-tourists' },
    { label: 'Suggested Itineraries', href: '/plan/suggested-itineraries' },
    { label: 'Tour Packages', href: '/plan/tour-packages' },
  ],
};

const stay: NavGroup = {
  label: 'Stay',
  items: [
    { label: 'Hotels & Resorts', href: '/stay/hotels-resorts' },
    { label: 'Homestays', href: '/stay/homestays' },
  ],
};

const eticketing: NavGroup = {
  label: 'E-Ticketing',
  items: [
    { label: 'Online Bookings', href: '/e-ticketing/online-bookings' },
    { label: 'Events & Activities', href: '/e-ticketing/events-activities' },
  ],
};

const about: NavGroup = {
  label: 'About Us',
  items: [
    { label: 'About Karnataka Tourism', href: '/about' },
    { label: 'Contact & Helpdesk', href: '/about#contact-helpdesk' },
  ],
};

const groups: NavGroup[] = [discover, experience, plan, stay, eticketing, about];

export default function NavbarKarnataka() {
  const [openGroup, setOpenGroup] = React.useState<string | null>(null);
  const [openCities, setOpenCities] = React.useState(false);

  const handleLanguageSwitch = (lang: 'en' | 'kn') => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.location.href = url.toString();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-200/40 bg-amber-50/95 backdrop-blur-md shadow-sm">
      {/* Utility bar */}
      <div className="flex items-center justify-end border-b border-emerald-100/70 px-4 text-[11px] text-emerald-900/80 md:px-10">
        <div className="flex items-center gap-3 py-1">
          <span className="flex items-center gap-1">
            <button className="hover:underline">A-</button>
            <button className="text-xs font-semibold hover:underline">A</button>
            <button className="hover:underline">A+</button>
          </span>
          <span className="h-3 w-px bg-emerald-900/30" />
          <button
            className="text-xs font-semibold text-emerald-900 hover:underline"
            onClick={() => handleLanguageSwitch('en')}
          >
            EN
          </button>
          <button
            className="text-xs text-emerald-800/80 hover:underline"
            onClick={() => handleLanguageSwitch('kn')}
          >
            KN
          </button>
        </div>
      </div>

      {/* Main nav with dropdowns */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-10">
        {/* Logo / title */}
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-700 bg-emerald-600/90 text-xs font-bold text-emerald-50 shadow-md">
            KA
          </div>
          <div className="leading-tight">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-800">
              Karnataka Tourism
            </p>
            <p className="text-xs text-emerald-900/90">One State. Many Worlds.</p>
          </div>
        </a>

        {/* Desktop menu (click to open, state controlled) */}
        <div className="hidden items-stretch gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-900/90 md:flex">
          {groups.map((group) => {
            const isOpen = openGroup === group.label;

            return (
              <div key={group.label} className="relative">
                <button
                  className={`border-b-2 pb-2 transition ${
                    isOpen ? 'border-emerald-700 text-emerald-900' : 'border-transparent'
                  }`}
                  onClick={() => setOpenGroup(isOpen ? null : group.label)}
                >
                  {group.label}
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full mt-1 w-56 translate-y-2 rounded-sm border border-emerald-100 bg-amber-50/95 p-3 text-[11px] font-normal text-emerald-950 shadow-lg shadow-emerald-900/10 ring-1 ring-emerald-100/60">
                    <ul className="space-y-1 relative">
                      {group.items.map((item) => {
                        const isDiscoverDest = group.label === 'Discover' && item.label === 'Destinations';

                        if (isDiscoverDest) {
                          return (
                            <li
                              key={item.label}
                              className="relative"
                              onMouseEnter={() => setOpenCities(true)}
                              onMouseLeave={() => setOpenCities(false)}
                            >
                              <a
                                href={item.href}
                                className="block rounded px-2 py-1 bg-emerald-100 text-emerald-900 font-semibold hover:bg-emerald-100"
                              >
                                {item.label}
                              </a>
                              {/* Cities submenu, controlled by state */}
                              {openCities && (
                                <div className="absolute left-full top-0 ml-1 w-44 translate-y-0 rounded-sm border border-emerald-200 bg-emerald-600 text-amber-50 shadow-lg shadow-emerald-900/20">
                                  <div className="border-b border-emerald-400/60 px-3 py-2 text-[11px] uppercase tracking-[0.18em]">
                                    Cities
                                  </div>
                                  <div className="max-h-64 overflow-y-auto px-3 py-2 text-[11px] leading-relaxed space-y-1">
                                    <a href="/destinations/mysuru" className="block underline-offset-2 hover:underline">
                                      Mysuru
                                    </a>
                                    <a href="/destinations/bengaluru" className="block underline-offset-2 hover:underline">
                                      Bengaluru
                                    </a>
                                    <a href="/destinations/hampi" className="block underline-offset-2 hover:underline">
                                      Hampi
                                    </a>
                                    <a href="/destinations/badami" className="block underline-offset-2 hover:underline">
                                      Badami
                                    </a>
                                    <a href="/destinations/pattadakal" className="block underline-offset-2 hover:underline">
                                      Pattadakal
                                    </a>
                                    <a href="/destinations/bijapur" className="block underline-offset-2 hover:underline">
                                      Bijapur (Vijayapura)
                                    </a>
                                    <a href="/destinations/coorg" className="block underline-offset-2 hover:underline">
                                      Coorg (Kodagu)
                                    </a>
                                    <a href="/destinations/chikmagalur" className="block underline-offset-2 hover:underline">
                                      Chikmagalur
                                    </a>
                                    <a href="/destinations/jog-falls" className="block underline-offset-2 hover:underline">
                                      Jog Falls
                                    </a>
                                    <a href="/destinations/gokarna" className="block underline-offset-2 hover:underline">
                                      Gokarna
                                    </a>
                                    <a href="/destinations/udupi" className="block underline-offset-2 hover:underline">
                                      Udupi
                                    </a>
                                    <a href="/destinations/murudeshwar" className="block underline-offset-2 hover:underline">
                                      Murudeshwar
                                    </a>
                                    <a href="/destinations/belur" className="block underline-offset-2 hover:underline">
                                      Belur
                                    </a>
                                    <a href="/destinations/shravanabelagola" className="block underline-offset-2 hover:underline">
                                      Shravanabelagola
                                    </a>
                                  </div>
                                </div>
                              )}
                            </li>
                          );
                        }

                        return (
                          <li key={item.label}>
                            {item.href ? (
                              <a
                                href={item.href}
                                className="block rounded px-2 py-1 hover:bg-emerald-100/80 hover:text-emerald-900"
                              >
                                {item.label}
                              </a>
                            ) : (
                              <span className="block rounded px-2 py-1 hover:bg-emerald-100/80 hover:text-emerald-900">
                                {item.label}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}

          {/* Search pill */}
          <form
            action="/search"
            method="GET"
            className="ml-2 flex items-center rounded-full border border-emerald-200 bg-white/90 px-3 py-1 text-[11px] text-emerald-900 shadow-sm"
          >
            <span className="mr-2 text-xs">
              🔍
            </span>
            <input
              type="search"
              name="q"
              placeholder="Search"
              className="w-28 bg-transparent text-[11px] outline-none placeholder:text-emerald-900/50"
            />
          </form>

          {/* Mobile placeholder (simple for now) */}
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-700 bg-emerald-600 text-xs text-amber-50 shadow-md md:hidden">
            ☰
          </button>
        </div>

        {/* Mobile placeholder (simple for now) */}
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-700 bg-emerald-600 text-xs text-amber-50 shadow-md md:hidden">
          ☰
        </button>
      </nav>
    </header>
  );
}
