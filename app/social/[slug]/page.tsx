import data from '../../../data/chapters.json';
import Link from 'next/link';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
type Contact={linkedin?:string};
type Holiday={holidayGreeting?:string};
const stubs=data.chapters.flatMap(c=>{const k=(c as unknown as {contact?:Contact}).contact;return k?.linkedin&&c.id!=='virginia-commonwealth'?[{slug:k.linkedin.split('/').pop() as string,name:c.name,id:c.id}]:[]});
export function generateStaticParams(){return stubs.map(s=>({slug:s.slug}))}
export default async function Stub({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=stubs.find(x=>x.slug===slug);if(!s)notFound();return <main style={{maxWidth:640,margin:'80px auto',padding:'0 24px'}}><h1 style={{fontSize:40}}>{s.name} on LinkedIn</h1>{(()=>{const g=(data.chapters.find(x=>x.id===s.id) as unknown as Holiday).holidayGreeting;return g?<p style={{fontSize:22}}>{g}</p>:null})()}<p>Illustrative placeholder page for the fictional {s.name} chapter. No external service is connected.</p><p><Link href={'/chapters/'+s.id}>Back to the {s.name} chapter</Link></p></main>}
