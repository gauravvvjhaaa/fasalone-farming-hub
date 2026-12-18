import { Link } from '@tanstack/react-router'; import { AlertCircle, ArrowLeft, Info, MapPin, RefreshCw, Droplets, Wind, ArrowUpRight } from 'lucide-react'; import { Button } from '@/components/ui/button'; import { usePreferences } from '@/features/preferences'; import type { DataMeta, WeatherRecord } from '@/types/api'; import type { TextKey } from '@/i18n/strings'; import { isStale } from '@/features/settings'; import { fasaloneAssets } from '@/assets/fasalone';
export function PageTitle({title,sub}:{title:TextKey;sub?:TextKey}) {const {t}=usePreferences();return <><div className="page-back"><Button variant="ghost" asChild className="px-0"><Link to="/"><ArrowLeft size={17}/>{t('back')}</Link></Button></div><h1>{t(title)}</h1>{sub&&<p className="muted-copy mt-2">{t(sub)}</p>}</>;}
export function DemoNotice(){const{t}=usePreferences();return <div className="demo-strip"><Info size={16}/><div><strong>{t('demo')}</strong><p>{t('demoNote')}</p></div></div>;}
export function DataFooter({meta,date,kind='mandi'}:{meta:DataMeta;date?:string;kind?:'mandi'|'observation'|'forecast'}) {const{t}=usePreferences();const stale=!meta.demo&&(meta.stale||!!meta.source_date&&isStale(kind,meta.source_date));return <div className="data-footer">{stale&&<p className="text-warning">{t('stale')}</p>}<p>{t('source')}: {meta.demo?t('mockSource'):meta.source}</p><p>{t('reported')}: {meta.demo?t('sampleDate'):date??meta.source_date??'—'} · {t('fetched')}: {meta.fetched_at??'—'}</p></div>;}
export function Empty({title='unavailable',message='notConnected',retry}:{title?:TextKey;message?:TextKey;retry?:()=>void}){const{t}=usePreferences();return <div className="empty-state"><AlertCircle size={30}/><h3>{t(title)}</h3><p>{t(message)}</p>{retry&&<Button variant="outline" onClick={retry}><RefreshCw size={16}/>{t('retry')}</Button>}</div>;}
function conditionKey(condition: string): TextKey | undefined {
  const normalized = condition.toLowerCase();
  if (normalized.includes('thunder') || normalized.includes('storm') || normalized.includes('lightning')) return 'storm';
  if (normalized.includes('rain') || normalized.includes('shower')) return 'rainCondition';
  if (normalized.includes('partly') || normalized.includes('mostly cloudy')) return 'partlyCloudyCondition';
  if (normalized.includes('cloud') || normalized.includes('overcast')) return 'cloudyCondition';
  if (normalized.includes('sun') || normalized.includes('clear')) return 'clear';
  return undefined;
}

function weatherImage(condition: string) {
  const normalized = condition.toLowerCase();
  if (normalized.includes('thunder') || normalized.includes('storm')) return fasaloneAssets.weather.storm;
  if (normalized.includes('lightning')) return fasaloneAssets.weather.lightning;
  if (normalized.includes('rain') || normalized.includes('shower')) return fasaloneAssets.weather.rainy;
  if (normalized.includes('cloud')) return normalized.includes('partly') ? fasaloneAssets.weather.lightning : fasaloneAssets.weather.cloudy;
  return fasaloneAssets.weather.sunny;
}

export function WeatherPanel({data,meta}:{data:WeatherRecord;meta:DataMeta}){const{t,district}=usePreferences();const label=conditionKey(data.condition);return <section className="weather-panel"><div className="weather-top"><span className="weather-location"><MapPin size={15}/>{district}</span>{meta.demo&&<span className="badge badge-light">{t('demo')}</span>}</div><div className="weather-main"><div><div className="temperature">{data.temperature}°<small>C</small></div><p className="weather-condition">{label?t(label):data.condition}</p></div><img className="weather-icon-art" src={weatherImage(data.condition)} alt="" width="120" height="120" loading="lazy"/></div><div className="weather-stats"><span><Droplets size={14}/>{t('humidity')} {data.humidity}%</span><span><Wind size={14}/>{t('wind')} {data.wind_speed} km/h</span></div><div className="weather-bottom"><span>{t('current')}</span><Button variant="weather" size="sm" asChild><Link to="/weather">{t('viewWeather')}<ArrowUpRight size={14}/></Link></Button></div><DataFooter meta={meta} kind="observation" {...(meta.source_date ? {date:meta.source_date} : {})}/></section>;}
export function DistrictSelect(){const{district,setDistrict,t,language}=usePreferences();return <label><span className="form-label">{t('district')}</span><select className="form-select" value={district} onChange={e=>setDistrict(e.target.value)}>{districtList.map(([en,hi])=><option key={en} value={en}>{language==='hi'?hi:en}</option>)}</select></label>;}
import { districts as districtList } from '@/features/settings';
export function Loading(){return <div className="skeleton" role="status" aria-label="Loading"/>;}
