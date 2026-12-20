import React, { useEffect, useRef } from 'react';
import { getSong } from './data';
import { useQQMusicStore } from './state';

/** Actual media time is the source of truth for playback, including background audio. */
export function AudioEngine() {
  const audio=useRef<HTMLAudioElement>(null);
  const id=useQQMusicStore(s=>s.currentSongId),playing=useQQMusicStore(s=>s.playing),position=useQQMusicStore(s=>s.position),repeat=useQQMusicStore(s=>s.repeat);
  const song=getSong(id);
  useEffect(()=>{useQQMusicStore.setState({downloading:[]});},[]);
  useEffect(()=>{
    const element=audio.current;if(!element)return;
    let cancelled=false;
    if(playing&&song?.audio)void element.play().catch(()=>{if(!cancelled)useQQMusicStore.getState().failPlayback();});
    else element.pause();
    return()=>{cancelled=true;};
  },[id,playing,song?.audio]);
  useEffect(()=>{
    const element=audio.current;if(!element||!song?.audio)return;
    if(Math.abs(element.currentTime-position)>.6)element.currentTime=position;
  },[id,position,song?.audio]);
  return <audio key={id} ref={audio} data-qqmusic-audio src={song?.audio} preload="metadata" loop={repeat}
    onLoadedMetadata={()=>{if(audio.current&&useQQMusicStore.getState().currentSongId===id)audio.current.currentTime=useQQMusicStore.getState().position;}}
    onTimeUpdate={()=>{const element=audio.current;if(element&&element.readyState>=1&&useQQMusicStore.getState().currentSongId===id&&Number.isFinite(element.currentTime))useQQMusicStore.getState().syncPosition(element.currentTime);}}
    onError={()=>{if(song?.audio)useQQMusicStore.getState().failPlayback();}}
    onEnded={()=>{if(useQQMusicStore.getState().currentSongId!==id)return;useQQMusicStore.getState().syncPosition(0);useQQMusicStore.getState().skip(1);}}/>;
}
