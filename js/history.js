// Undo entries are either a height snapshot or {notes}.
export function step(from,to,state){if(!from.length)return false;const s=from.pop();if(s.notes){to.push({notes:state.notes});state.notes=s.notes}else{to.push(state.h.slice());state.h.set(s)}return true}
