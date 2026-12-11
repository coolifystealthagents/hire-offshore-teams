import examples from './scope-examples.json';
export default function ScopeExample({id}:{id:string}){const html=(examples as Record<string,string>)[id];return html?<div dangerouslySetInnerHTML={{__html:html}}/>:null}
