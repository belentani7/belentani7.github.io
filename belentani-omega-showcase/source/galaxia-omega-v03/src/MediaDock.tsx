import { useEffect, useRef, useState } from 'react'

type LocalAsset={name:string;url:string}

/** Browser-local media intake: the visitor decides what to load. No file is uploaded. */
export function MediaDock(){
  const [open,setOpen]=useState(false);const [images,setImages]=useState<LocalAsset[]>([]);const [audio,setAudio]=useState<LocalAsset|null>(null);const audioRef=useRef<HTMLAudioElement>(null);const urls=useRef(new Set<string>())
  const makeUrl=(file:File)=>{const url=URL.createObjectURL(file);urls.current.add(url);return url}
  const release=(url:string)=>{URL.revokeObjectURL(url);urls.current.delete(url)}
  useEffect(()=>()=>{urls.current.forEach(url=>URL.revokeObjectURL(url));urls.current.clear()},[])
  const addImages=(files:FileList|null)=>{if(!files)return;const available=Math.max(0,6-images.length);const next=[...files].filter(f=>f.type.startsWith('image/')).slice(0,available).map(f=>({name:f.name,url:makeUrl(f)}));setImages(old=>[...old,...next])}
  const removeImage=(asset:LocalAsset)=>{release(asset.url);setImages(old=>old.filter(item=>item.url!==asset.url))}
  const addAudio=(file:File|null)=>{if(!file||!file.type.startsWith('audio/'))return;if(audio)release(audio.url);setAudio({name:file.name,url:makeUrl(file)})}
  const removeAudio=()=>{audioRef.current?.pause();if(audio)release(audio.url);setAudio(null)}
  return <aside className="media-dock"><button className="media-trigger" onClick={()=>setOpen(!open)} aria-expanded={open}>◇ ASSET DOCK · LOCAL</button>{open&&<div className="media-panel"><header><b>VISUAL / MUSIC / VOICE</b><button onClick={()=>setOpen(false)} aria-label="cerrar">×</button></header><p>Zona privada de prueba: los archivos permanecen en este navegador y no se suben a ninguna plataforma.</p><label className="drop"><input type="file" accept="image/*" multiple onChange={e=>addImages(e.target.files)}/><span>+ CARGAR FOTOS / ARTE</span></label>{images.length>0&&<div className="thumbs">{images.map((image,i)=><figure key={image.url}><img src={image.url} alt={`Asset local ${i+1}: ${image.name}`}/><button onClick={()=>removeImage(image)} aria-label={`Retirar ${image.name}`}>×</button></figure>)}</div>}<label className="drop"><input type="file" accept="audio/*" onChange={e=>addAudio(e.target.files?.[0]||null)}/><span>+ PROBAR CANCIÓN / VOZ</span></label>{audio&&<div className="audio-local"><small>{audio.name}</small><audio ref={audioRef} controls src={audio.url}/><button onClick={removeAudio}>RETIRAR</button></div>}</div>}</aside>
}
