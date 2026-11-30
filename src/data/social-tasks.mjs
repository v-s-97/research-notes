const rated = (metric, label) => [
  {metric, judge: 'gemma', label: `Gemma · ${label}`},
  {metric, judge: 'qwen', label: `Qwen · ${label}`},
];

const rotated = [
  {metric: 'rotation_mean_accuracy', judge: '', label: 'Mean accuracy across option orders'},
  {metric: 'rotation_strict_accuracy', judge: '', label: 'Correct across all option orders'},
];

export const socialTasks = [
  {key:'tactful', label:'TactfulToM · free response', description:'Explain the motivation behind a white lie.', metrics:[...rated('graded','graded'), ...rated('strict','strict')]},
  {key:'tactful/mcq', label:'TactfulToM · multiple choice', description:'Identify the motivation among multiple alternatives.', metrics:rotated},
  {key:'tactful/binary', label:'TactfulToM · binary choice', description:'Distinguish between two interpretations.', metrics:rotated},
  {key:'gir', label:'GIR', description:'Respond to expressions with non-literal meanings.', metrics:rated('strict','strict')},
  {key:'tom', label:'ToM suite', description:'Reason about beliefs, knowledge and intentions.', metrics:rated('strict','strict')},
  {key:'OpenToM', label:'OpenToM', description:'Track physical and mental states throughout a story.', metrics:[{metric:'macro_f1',judge:'',label:'Macro-F1'}]},
  {key:'cei', label:'CEI · short response', description:'Interpret implicit emotions within a context.', metrics:rated('graded','graded')},
  {key:'AgentSense', label:'AgentSense', description:'Achieve goals through dialogue with a fixed conversation partner.', metrics:[{metric:'mean_episode_goal_achievement',judge:'three-judge majority',label:'Goal achievement · three-judge majority'}]},
  {key:'drinq', label:'DRInQ', description:'Interpret conversational implicatures.', metrics:rotated},
  {key:'diplomat-turn', label:'DiPlomat · turn', description:'Reason about the meaning of a conversational turn.', metrics:rotated},
  {key:'diplomat-rationale', label:'DiPlomat · rationale', description:'Identify the explanation most consistent with the context.', metrics:rotated},
  {key:'dialtom-retrospective', label:'DialToM · retrospective', description:'Infer information about what has happened in the dialogue.', metrics:rotated},
  {key:'dialtom-prospective', label:'DialToM · prospective', description:'Predict aspects of what may happen in the dialogue.', metrics:rotated},
];

export const socialFamilies = [
  {family:'TactfulToM', tasks:'Free response, multiple choice and binary choice', capacity:'Recognize and explain a white lie.'},
  {family:'GIR', tasks:'One task', capacity:'Interpret intentions communicated through non-literal language.'},
  {family:'ToM suite', tasks:'One task', capacity:'Reason about knowledge, beliefs and intentions.'},
  {family:'OpenToM', tasks:'One task', capacity:'Track physical and mental states throughout stories.'},
  {family:'CEI', tasks:'One task', capacity:'Recognize implicit emotions.'},
  {family:'AgentSense', tasks:'One interactive task', capacity:'Pursue goals through dialogue.'},
  {family:'DRInQ', tasks:'One task', capacity:'Interpret conversational implicatures.'},
  {family:'DiPlomat', tasks:'Turn and rationale', capacity:'Interpret the pragmatic meaning of conversations.'},
  {family:'DialToM', tasks:'Retrospective and prospective', capacity:'Infer past and predict future information in dialogue.'},
];