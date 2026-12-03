import{TRACK,TAU}from'./config.js';
export function pointAt(progress,lane=0){const angle=progress*TAU-Math.PI/2;const rx=TRACK.rx+lane,ry=TRACK.ry+lane*.68;return{x:TRACK.cx+Math.cos(angle)*rx,y:TRACK.cy+Math.sin(angle)*ry,angle:angle+Math.PI/2};}
export function nearestTrack(x,y){const dx=x-TRACK.cx,dy=y-TRACK.cy;return Math.hypot(dx,dy);}
export function lanePoint(progress,lane){return pointAt(progress,lane);}