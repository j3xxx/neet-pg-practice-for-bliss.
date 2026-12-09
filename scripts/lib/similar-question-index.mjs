// Indexed candidate selection; identical 0.7 Jaccard match rule to legacy validator.
export class SimilarQuestionIndex {
  constructor(){this.groups=new Map();this.comparisons=0;this.possibleComparisons=0;}
  add(subject,answer,stem,at){
    const terms=new Set(stem.split(" ").filter(term=>term.length>2));
    if(terms.size<6||!answer)return [];
    const key=JSON.stringify([subject,answer]);
    let group=this.groups.get(key);
    if(!group){group={entries:[],postings:new Map()};this.groups.set(key,group);}
    this.possibleComparisons+=group.entries.length;
    // Jaccard >= 0.7 implies at least ceil(0.7 * query size) shared terms.
    // Therefore at least one of the query's rarest prefix terms must match.
    const prefixSize=terms.size-Math.ceil(7*terms.size/10)+1;
    const prefix=[...terms].sort((a,b)=>(group.postings.get(a)?.length??0)-(group.postings.get(b)?.length??0)).slice(0,prefixSize);
    const candidates=new Set();
    for(const term of prefix)for(const i of group.postings.get(term)??[])candidates.add(i);
    const matches=[];
    for(const i of [...candidates].sort((a,b)=>a-b)){
      const previous=group.entries[i];
      if(stem===previous.stem)continue;
      if(10*Math.min(terms.size,previous.terms.size)<7*Math.max(terms.size,previous.terms.size))continue;
      this.comparisons++;
      let overlap=0;
      for(const term of terms)if(previous.terms.has(term))overlap++;
      if(overlap/(previous.terms.size+terms.size-overlap)>=0.7)matches.push(previous.at);
    }
    const id=group.entries.length;
    group.entries.push({at,stem,terms});
    for(const term of terms){
      let list=group.postings.get(term);
      if(!list){list=[];group.postings.set(term,list);}
      list.push(id);
    }
    return matches;
  }
}
