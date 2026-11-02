import data from '../../../data/chapters.json';
import Site from '../../site';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return data.chapters.map(c=>({slug:c.id}))}
export default async function Chapter({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const chapter=data.chapters.find(c=>c.id===slug);if(!chapter)notFound();return <Site chapter={chapter}/>}
