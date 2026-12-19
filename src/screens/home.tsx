import { Suspense } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight, BadgeIndianRupee, CloudSun, Landmark, ShieldCheck, Stethoscope, Store } from 'lucide-react';
import { usePreferences } from '@/features/preferences';
import { mandiQuery, weatherQuery } from '@/features/queries';
import { DataFooter, DemoNotice, Empty, Loading, WeatherPanel } from '@/components/fasalone/shared';
import { Button } from '@/components/ui/button';
import { fasaloneAssets } from '@/assets/fasalone';
import type { TextKey } from '@/i18n/strings';

function WelcomeHero() {
  const { t, language, district } = usePreferences();
  return (
    <section className="welcome-hero">
      <img className="welcome-background" src={fasaloneAssets.dashboardField} alt="" width="1280" height="640" fetchPriority="high" />
      <div className="welcome-copy">
        <p className="welcome-eyebrow">{t('welcome')}</p>
        <h1>{t('hello')}</h1>
        <p>{t('greeting')}</p>
        <span className="district-pill"><span aria-hidden="true">●</span> {district}, Haryana</span>
      </div>
      <img className="welcome-farmer" src={fasaloneAssets.farmer} alt="" width="280" height="300" />
    </section>
  );
}

function HomeData() {
  const { t, district, language } = usePreferences();
  const weather = useSuspenseQuery(weatherQuery(district));
  const mandi = useSuspenseQuery(mandiQuery(district));
  const features: { to: '/mandi' | '/compare' | '/msp' | '/alerts' | '/crop-doctor' | '/schemes'; title: TextKey; desc: TextKey; icon: typeof Store; image?: string; tone?: string }[] = [
    { to: '/mandi', title: 'mandiTitle', desc: 'mandiDesc', icon: Store, image: fasaloneAssets.mandiStall },
    { to: '/compare', title: 'priceTracker', desc: 'priceTrackerDesc', icon: BadgeIndianRupee, tone: 'amber' },
    { to: '/msp', title: 'mspShort', desc: 'mspDesc', icon: BadgeIndianRupee, tone: 'amber' },
    { to: '/alerts', title: 'weatherAlerts', desc: 'weatherDesc', icon: CloudSun, tone: 'info' },
    { to: '/crop-doctor', title: 'doctor', desc: 'doctorDesc', icon: Stethoscope, image: fasaloneAssets.cropDoctor },
    { to: '/schemes', title: 'schemes', desc: 'schemeCardDesc', icon: Landmark, image: fasaloneAssets.schemesBuilding, tone: 'info' },
  ];
  const commodities = [
    { key: 'wheat', image: fasaloneAssets.crops.wheat },
    { key: 'paddy', image: fasaloneAssets.crops.paddy },
    { key: 'mustard', image: fasaloneAssets.crops.mustard },
  ] as const;
  const reportedPrices = mandi.data.data.filter((row) => row.district === district);

  return (
    <>
      <div className="dashboard-grid">
        <div className="dashboard-main">
          <WeatherPanel data={weather.data.data} meta={weather.data.meta} />
          <div className="section-heading"><h2>{t('services')}</h2></div>
          <div className="feature-grid">
            {features.map(({ to, title, desc, icon: Icon, image, tone }) => (
              <Link to={to} key={to} className="feature-tile">
                {image ? <img className="feature-art" src={image} alt="" width="64" height="64" loading="lazy" /> : <span className={`feature-icon ${tone ?? ''}`}><Icon size={23} aria-hidden="true" /></span>}
                <strong>{t(title)}</strong>
                <small>{t(desc)}</small>
              </Link>
            ))}
          </div>
        </div>

        <aside className="dashboard-side">
          <section className="market-card" aria-labelledby="market-updates-title">
            <img className="market-scene" src={fasaloneAssets.mandiMarket} alt="" width="960" height="360" loading="lazy" />
            <div className="market-card-head">
              <h2 id="market-updates-title">{t('dashboardMarkets')}</h2>
              {mandi.data.meta.demo && <span className="badge">{t('demo')}</span>}
            </div>
            {commodities.map(({ key, image }) => {
              const row = reportedPrices.find((item) => item.commodity === key);
              return (
                <div className="crop-price-row" key={key}>
                  <img className="crop-price-art" src={image} alt="" width="42" height="42" loading="lazy" />
                  <div className="min-w-0"><span className="crop-price-name">{t(key)}</span><small className="crop-price-market">{row ? `${row.market} · ${row.arrival_date}` : t('notReported')}</small></div>
                  <span className="crop-price-value">{row?.modal_price ? `₹${Number(row.modal_price).toLocaleString(language === 'hi' ? 'en-IN' : 'en-IN')}` : '—'}</span>
                </div>
              );
            })}
            {reportedPrices.length === 0 && <Empty title="unavailable" message="notConnected" />}
            <DataFooter meta={mandi.data.meta} {...(reportedPrices[0]?.arrival_date ? { date: reportedPrices[0].arrival_date } : {})} />
          </section>
          {mandi.data.meta.demo && <DemoNotice />}
          <Link to="/sources" className="trust-band">
            <ShieldCheck size={26} aria-hidden="true" />
            <div><strong>{t('trust')}</strong><p>{t('trustDesc')}</p></div>
            <ArrowRight size={17} className="ml-auto" aria-hidden="true" />
          </Link>
          <Button variant="link" asChild className="mt-3 px-0 text-xs"><Link to="/compare">{t('compare')}<ArrowRight size={14} /></Link></Button>
        </aside>
      </div>
    </>
  );
}

export function HomeScreen() {
  return <><WelcomeHero /><Suspense fallback={<Loading />}><HomeData /></Suspense></>;
}