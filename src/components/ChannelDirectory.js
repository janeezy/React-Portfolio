import React from 'react';
import { ArrowDown, ArrowUpRight, Play, Youtube } from 'lucide-react';
import avatars from './channelAvatars.json';
import featured from './featuredVideos.json';
import './ChannelDirectory.css';

const channels = [
  {
    handle: 'iamjaneezy',
    name: 'Janeezy',
    description: 'I make short films and host Janeezy Unfiltered. If AI can do my job, can it do my life?'
  },
  {
    handle: 'theriddleplayground',
    name: 'The Riddle Playground',
    description: 'Big Head is sure he knows the answer. Side Eye has doubts. Can your family solve their animated riddles before time runs out?'
  },
  {
    handle: 'iaffirmitnow',
    name: 'I Affirm It Now',
    description: 'I turn affirmations into songs. Sing along for a little more confidence, a calmer morning or a fresh start.'
  }
];

function useUploads() {
  const [uploads, setUploads] = React.useState({});
  React.useEffect(() => {
    const controller = new AbortController();
    fetch('/api/youtube', { signal: controller.signal })
      .then(response => response.ok ? response.json() : {})
      .then(data => {
        if (!controller.signal.aborted && data) setUploads(data);
      })
      .catch(() => {}); // The verified selections and channel links stay available offline.
    return () => controller.abort();
  }, []);
  return uploads;
}

function Thumbnail({ id,handle }) {
  return <img loading="lazy" alt="" width="480" height="270"
    onError={e=>{if(!e.currentTarget.src.startsWith("data:"))e.currentTarget.src=avatars[handle]}} src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}/>;
}

function Channel({ channel, uploads, playing, onPlay }) {
  const { handle, name, description } = channel;
  const url = `https://www.youtube.com/@${handle}`;
  const live = Array.isArray(uploads) && uploads.length > 0;
  const [first, ...more] = live ? uploads : featured[handle];
  // Never interrupt a viewer if the refreshed list arrives during playback.
  const current = playing || first;
  return <article className="channelSection" id={handle} tabIndex={-1} aria-labelledby={`${handle}-title`}>
    <div className="channelIdentity">
      <img className="avatar" src={avatars[handle]} alt="" width="46" height="46"/>
      <div>
        <h3 id={`${handle}-title`}>{name}</h3>
        <a href={url} target="_blank" rel="noopener noreferrer">@{handle}</a>
      </div>
    </div>
    <p>{description}</p>
    <a className="related" href={handle==='theriddleplayground'?'#books':handle==='iamjaneezy'?'#classes':'#products-affirm'}>{handle==='theriddleplayground'?'Get the riddle books':handle==='iamjaneezy'?'Learn AI filmmaking':'Explore the project'} ↗</a>
    <a className="btn channelSubscribe" href={`${url}?sub_confirmation=1`}
      target="_blank" rel="noopener noreferrer" aria-label={`Subscribe to ${name} on YouTube`}>
      <Youtube aria-hidden="true"/> Subscribe <ArrowUpRight aria-hidden="true"/>
    </a>
    <div className="videoList">
      <small>{playing ? 'Now playing' : live ? 'Latest videos' : 'Featured videos'}</small>
      {playing ?
        <iframe className="channelScreen" title={current.title} allowFullScreen
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&playsinline=1`}/> :
        <button className="channelScreen" type="button" aria-label={`Play ${first.title}`}
          onClick={() => onPlay(first)}>
          <Thumbnail handle={handle} id={first.id}/>
          <span><Play aria-hidden="true" fill="currentColor"/></span>
        </button>}
      <a className="channelLead" href={`https://www.youtube.com/watch?v=${current.id}`} target="_blank" rel="noopener noreferrer">
        {current.title}<ArrowUpRight aria-hidden="true"/>
      </a>
      {(current.id === first.id ? more : [first, ...more]).filter(v => v.id !== current.id).map(video =>
        <a key={video.id} className="channelVideo" href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank" rel="noopener noreferrer">
          <Thumbnail handle={handle} id={video.id}/><span>{video.title}</span>
        </a>)}
      <div className="channelLinks">
        <a href={`${url}/videos`} target="_blank" rel="noopener noreferrer" aria-label={`All videos from ${name} on YouTube`}>
          All videos <ArrowUpRight aria-hidden="true"/>
        </a>
        {handle === 'theriddleplayground' &&
          <a href="https://www.tiktok.com/@theriddleplayground" target="_blank" rel="noopener noreferrer">
            TikTok <ArrowUpRight aria-hidden="true"/>
          </a>}
      </div>
    </div>
  </article>;
}

export default function ChannelDirectory() {
  const uploads = useUploads();
  const [playing, setPlaying] = React.useState({});
  return <>
    <small>Watch and subscribe</small>
    <h2>My YouTube channels</h2>
    <p className="channelIntro">Found a channel you love? Tap Subscribe, then confirm on YouTube.</p>
    <div className="channelJump" role="group" aria-label="Jump to a channel">
      {channels.map(({ handle, name }) =>
        <button type="button" key={handle} onClick={() => {
          const article = document.getElementById(handle);
          article.focus({ preventScroll: true });
          article.scrollIntoView({ block: 'start' });
        }}>{name} <ArrowDown aria-hidden="true"/></button>)}
    </div>
    <div className="channelGrid">
      {channels.map(channel =>
        <Channel key={channel.handle} channel={channel} uploads={uploads[channel.handle]}
          playing={playing[channel.handle]} onPlay={video => setPlaying({ [channel.handle]: video })}/>)}
    </div>
  </>;
}
