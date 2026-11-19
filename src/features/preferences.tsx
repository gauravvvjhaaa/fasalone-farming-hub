import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translate, type Language, type TextKey } from '@/i18n/strings';
const PreferencesContext=createContext<{language:Language;district:string;setLanguage:(l:Language)=>void;setDistrict:(d:string)=>void;t:(k:TextKey)=>string}>({language:'hi',district:'Karnal',setLanguage:()=>{},setDistrict:()=>{},t:k=>translate('hi',k)});
export function PreferencesProvider({children}:{children:ReactNode}) { const [language,setLanguage]=useState<Language>('hi');const [district,setDistrict]=useState('Karnal'); const [ready,setReady]=useState(false);
useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem('fasalone-preferences')??'null');if(saved?.language==='en'||saved?.language==='hi')setLanguage(saved.language);if(typeof saved?.district==='string')setDistrict(saved.district);}catch{}setReady(true);},[]);
useEffect(()=>{document.documentElement.lang=language;if(ready)try{localStorage.setItem('fasalone-preferences',JSON.stringify({language,district}));}catch{}},[language,district,ready]);
return <PreferencesContext.Provider value={{language,district,setLanguage,setDistrict,t:k=>translate(language,k)}}>{ready?children:<div className="app-shell"><div className="page-content"><div className="skeleton"/></div></div>}</PreferencesContext.Provider>;
}
export const usePreferences=()=>useContext(PreferencesContext);
