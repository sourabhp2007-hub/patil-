var re=Object.defineProperty;var b=(t,e)=>re(t,"name",{value:e,configurable:!0});import{t as ae}from"./chunk-XXDRQBXY-DrQOSlg2.js";import{t as ne}from"./chunk-KQW6MTUR-650B4iFQ.js";import{i as oe,r as le}from"./mermaid.core-DPL96IHA.js";import{t as ce}from"./chunk-7TKQ45FW-nWz9W6B3.js";import"./chunk-NTY3LDVX-CpGJ8Ru2.js";import"./chunk-2BW5OAIV-vLHVjq4J.js";import"./chunk-DBDB3WZW-Dq5lo0Bw.js";import"./chunk-XC4XBNZT-4HVPh3u8.js";import"./chunk-4EA7E6EY-D1g2Ytqm.js";import"./chunk-E2ZNV5FY-Dp-hmOMz.js";import"./chunk-HJ2JQQFS-BjYMcbGx.js";import{a as he,i as de,o as ue,r as fe}from"./chunk-J5ZVWO5B-ClU583ja.js";import{_ as pe,s as ge}from"./chunk-3YJQHVM4-VnBLGWuh.js";import{C as Se,H as ye,U as me,_ as Te,a as Ee,b as $,et as _e,q as be,s as H,v as ke}from"./chunk-VPRB5NB3-S6YmNy7I.js";import{m as k,p as vt}from"./src-D2GQHPN8.js";import{n as u}from"./chunk-Y2CYZVJY-OvsAdhaO.js";var xt=(function(){var t=u(function(o,f,c,p){for(c=c||{},p=o.length;p--;c[o[p]]=f);return c},"o"),e=[1,2],r=[1,3],s=[1,4],h=[2,4],n=[1,9],g=[1,11],y=[1,16],a=[1,17],m=[1,18],_=[1,19],v=[1,33],A=[1,20],Y=[1,21],O=[1,22],d=[1,23],I=[1,24],x=[1,26],B=[1,27],C=[1,28],P=[1,29],G=[1,30],rt=[1,31],at=[1,32],nt=[1,35],ot=[1,36],lt=[1,37],ct=[1,38],z=[1,34],S=[1,4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,41,45,48,51,52,53,54,57],ht=[1,4,5,14,15,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,39,40,41,45,48,51,52,53,54,57],Nt=[4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,41,45,48,51,52,53,54,57],Tt={trace:u(b(function(){},"trace"),"trace"),yy:{},symbols_:{error:2,start:3,SPACE:4,NL:5,SD:6,document:7,line:8,statement:9,classDefStatement:10,styleStatement:11,cssClassStatement:12,idStatement:13,DESCR:14,"-->":15,HIDE_EMPTY:16,scale:17,WIDTH:18,COMPOSIT_STATE:19,STRUCT_START:20,STRUCT_STOP:21,STATE_DESCR:22,AS:23,ID:24,FORK:25,JOIN:26,CHOICE:27,CONCURRENT:28,note:29,notePosition:30,NOTE_TEXT:31,direction:32,acc_title:33,acc_title_value:34,acc_descr:35,acc_descr_value:36,acc_descr_multiline_value:37,CLICK:38,STRING:39,HREF:40,classDef:41,CLASSDEF_ID:42,CLASSDEF_STYLEOPTS:43,DEFAULT:44,style:45,STYLE_IDS:46,STYLEDEF_STYLEOPTS:47,class:48,CLASSENTITY_IDS:49,STYLECLASS:50,direction_tb:51,direction_bt:52,direction_rl:53,direction_lr:54,eol:55,";":56,EDGE_STATE:57,STYLE_SEPARATOR:58,left_of:59,right_of:60,$accept:0,$end:1},terminals_:{2:"error",4:"SPACE",5:"NL",6:"SD",14:"DESCR",15:"-->",16:"HIDE_EMPTY",17:"scale",18:"WIDTH",19:"COMPOSIT_STATE",20:"STRUCT_START",21:"STRUCT_STOP",22:"STATE_DESCR",23:"AS",24:"ID",25:"FORK",26:"JOIN",27:"CHOICE",28:"CONCURRENT",29:"note",31:"NOTE_TEXT",33:"acc_title",34:"acc_title_value",35:"acc_descr",36:"acc_descr_value",37:"acc_descr_multiline_value",38:"CLICK",39:"STRING",40:"HREF",41:"classDef",42:"CLASSDEF_ID",43:"CLASSDEF_STYLEOPTS",44:"DEFAULT",45:"style",46:"STYLE_IDS",47:"STYLEDEF_STYLEOPTS",48:"class",49:"CLASSENTITY_IDS",50:"STYLECLASS",51:"direction_tb",52:"direction_bt",53:"direction_rl",54:"direction_lr",56:";",57:"EDGE_STATE",58:"STYLE_SEPARATOR",59:"left_of",60:"right_of"},productions_:[0,[3,2],[3,2],[3,2],[7,0],[7,2],[8,2],[8,1],[8,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,3],[9,4],[9,1],[9,2],[9,1],[9,4],[9,3],[9,6],[9,1],[9,1],[9,1],[9,1],[9,4],[9,4],[9,1],[9,2],[9,2],[9,1],[9,5],[9,5],[10,3],[10,3],[11,3],[12,3],[32,1],[32,1],[32,1],[32,1],[55,1],[55,1],[13,1],[13,1],[13,3],[13,3],[30,1],[30,1]],performAction:u(b(function(f,c,p,T,E,i,M){var l=i.length-1;switch(E){case 3:return T.setRootDoc(i[l]),i[l];case 4:this.$=[];break;case 5:i[l]!="nl"&&(i[l-1].push(i[l]),this.$=i[l-1]);break;case 6:case 7:this.$=i[l];break;case 8:this.$="nl";break;case 12:this.$=i[l];break;case 13:const ut=i[l-1];ut.description=T.trimColon(i[l]),this.$=ut;break;case 14:this.$={stmt:"relation",state1:i[l-2],state2:i[l]};break;case 15:const ft=T.trimColon(i[l]);this.$={stmt:"relation",state1:i[l-3],state2:i[l-1],description:ft};break;case 19:this.$={stmt:"state",id:i[l-3],type:"default",description:"",doc:i[l-1]};break;case 20:var W=i[l],K=i[l-2].trim();if(i[l].match(":")){var Q=i[l].split(":");W=Q[0],K=[K,Q[1]]}this.$={stmt:"state",id:W,type:"default",description:K};break;case 21:this.$={stmt:"state",id:i[l-3],type:"default",description:i[l-5],doc:i[l-1]};break;case 22:this.$={stmt:"state",id:i[l],type:"fork"};break;case 23:this.$={stmt:"state",id:i[l],type:"join"};break;case 24:this.$={stmt:"state",id:i[l],type:"choice"};break;case 25:this.$={stmt:"state",id:T.getDividerId(),type:"divider"};break;case 26:this.$={stmt:"state",id:i[l-1].trim(),note:{position:i[l-2].trim(),text:i[l].trim()}};break;case 29:this.$=i[l].trim(),T.setAccTitle(this.$);break;case 30:case 31:this.$=i[l].trim(),T.setAccDescription(this.$);break;case 32:this.$={stmt:"click",id:i[l-3],url:i[l-2],tooltip:i[l-1]};break;case 33:this.$={stmt:"click",id:i[l-3],url:i[l-1],tooltip:""};break;case 34:case 35:this.$={stmt:"classDef",id:i[l-1].trim(),classes:i[l].trim()};break;case 36:this.$={stmt:"style",id:i[l-1].trim(),styleClass:i[l].trim()};break;case 37:this.$={stmt:"applyClass",id:i[l-1].trim(),styleClass:i[l].trim()};break;case 38:T.setDirection("TB"),this.$={stmt:"dir",value:"TB"};break;case 39:T.setDirection("BT"),this.$={stmt:"dir",value:"BT"};break;case 40:T.setDirection("RL"),this.$={stmt:"dir",value:"RL"};break;case 41:T.setDirection("LR"),this.$={stmt:"dir",value:"LR"};break;case 44:case 45:this.$={stmt:"state",id:i[l].trim(),type:"default",description:""};break;case 46:this.$={stmt:"state",id:i[l-2].trim(),classes:[i[l].trim()],type:"default",description:""};break;case 47:this.$={stmt:"state",id:i[l-2].trim(),classes:[i[l].trim()],type:"default",description:""}}},"anonymous"),"anonymous"),table:[{3:1,4:e,5:r,6:s},{1:[3]},{3:5,4:e,5:r,6:s},{3:6,4:e,5:r,6:s},t([1,4,5,16,17,19,22,24,25,26,27,28,29,33,35,37,38,41,45,48,51,52,53,54,57],h,{7:7}),{1:[2,1]},{1:[2,2]},{1:[2,3],4:n,5:g,8:8,9:10,10:12,11:13,12:14,13:15,16:y,17:a,19:m,22:_,24:v,25:A,26:Y,27:O,28:d,29:I,32:25,33:x,35:B,37:C,38:P,41:G,45:rt,48:at,51:nt,52:ot,53:lt,54:ct,57:z},t(S,[2,5]),{9:39,10:12,11:13,12:14,13:15,16:y,17:a,19:m,22:_,24:v,25:A,26:Y,27:O,28:d,29:I,32:25,33:x,35:B,37:C,38:P,41:G,45:rt,48:at,51:nt,52:ot,53:lt,54:ct,57:z},t(S,[2,7]),t(S,[2,8]),t(S,[2,9]),t(S,[2,10]),t(S,[2,11]),t(S,[2,12],{14:[1,40],15:[1,41]}),t(S,[2,16]),{18:[1,42]},t(S,[2,18],{20:[1,43]}),{23:[1,44]},t(S,[2,22]),t(S,[2,23]),t(S,[2,24]),t(S,[2,25]),{30:45,31:[1,46],59:[1,47],60:[1,48]},t(S,[2,28]),{34:[1,49]},{36:[1,50]},t(S,[2,31]),{13:51,24:v,57:z},{42:[1,52],44:[1,53]},{46:[1,54]},{49:[1,55]},t(ht,[2,44],{58:[1,56]}),t(ht,[2,45],{58:[1,57]}),t(S,[2,38]),t(S,[2,39]),t(S,[2,40]),t(S,[2,41]),t(S,[2,6]),t(S,[2,13]),{13:58,24:v,57:z},t(S,[2,17]),t(Nt,h,{7:59}),{24:[1,60]},{24:[1,61]},{23:[1,62]},{24:[2,48]},{24:[2,49]},t(S,[2,29]),t(S,[2,30]),{39:[1,63],40:[1,64]},{43:[1,65]},{43:[1,66]},{47:[1,67]},{50:[1,68]},{24:[1,69]},{24:[1,70]},t(S,[2,14],{14:[1,71]}),{4:n,5:g,8:8,9:10,10:12,11:13,12:14,13:15,16:y,17:a,19:m,21:[1,72],22:_,24:v,25:A,26:Y,27:O,28:d,29:I,32:25,33:x,35:B,37:C,38:P,41:G,45:rt,48:at,51:nt,52:ot,53:lt,54:ct,57:z},t(S,[2,20],{20:[1,73]}),{31:[1,74]},{24:[1,75]},{39:[1,76]},{39:[1,77]},t(S,[2,34]),t(S,[2,35]),t(S,[2,36]),t(S,[2,37]),t(ht,[2,46]),t(ht,[2,47]),t(S,[2,15]),t(S,[2,19]),t(Nt,h,{7:78}),t(S,[2,26]),t(S,[2,27]),{5:[1,79]},{5:[1,80]},{4:n,5:g,8:8,9:10,10:12,11:13,12:14,13:15,16:y,17:a,19:m,21:[1,81],22:_,24:v,25:A,26:Y,27:O,28:d,29:I,32:25,33:x,35:B,37:C,38:P,41:G,45:rt,48:at,51:nt,52:ot,53:lt,54:ct,57:z},t(S,[2,32]),t(S,[2,33]),t(S,[2,21])],defaultActions:{5:[2,1],6:[2,2],47:[2,48],48:[2,49]},parseError:u(b(function(f,c){if(c.recoverable)this.trace(f);else{var p=new Error(f);throw p.hash=c,p}},"parseError"),"parseError"),parse:u(b(function(f){var c=this,p=[0],T=[],E=[null],i=[],M=this.table,l="",W=0,K=0,Q=0,ut=2,ft=1,ee=i.slice.call(arguments,1),D=Object.create(this.lexer),j={yy:{}};for(var Et in this.yy)Object.prototype.hasOwnProperty.call(this.yy,Et)&&(j.yy[Et]=this.yy[Et]);D.setInput(f,j.yy),j.yy.lexer=D,j.yy.parser=this,typeof D.yylloc>"u"&&(D.yylloc={});var _t=D.yylloc;i.push(_t);var se=D.options&&D.options.ranges;typeof j.yy.parseError=="function"?this.parseError=j.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function ie(R){p.length=p.length-2*R,E.length=E.length-R,i.length=i.length-R}b(ie,"popStack"),u(ie,"popStack");function Rt(){var R=T.pop()||D.lex()||ft;return typeof R!="number"&&(R instanceof Array&&(T=R,R=T.pop()),R=c.symbols_[R]||R),R}b(Rt,"lex"),u(Rt,"lex");for(var L,bt,U,N,kt,X={},pt,F,Ot,gt;;){if(U=p[p.length-1],this.defaultActions[U]?N=this.defaultActions[U]:((L===null||typeof L>"u")&&(L=Rt()),N=M[U]&&M[U][L]),typeof N>"u"||!N.length||!N[0]){var Dt="";gt=[];for(pt in M[U])this.terminals_[pt]&&pt>ut&&gt.push("'"+this.terminals_[pt]+"'");D.showPosition?Dt="Parse error on line "+(W+1)+`:
`+D.showPosition()+`
Expecting `+gt.join(", ")+", got '"+(this.terminals_[L]||L)+"'":Dt="Parse error on line "+(W+1)+": Unexpected "+(L==ft?"end of input":"'"+(this.terminals_[L]||L)+"'"),this.parseError(Dt,{text:D.match,token:this.terminals_[L]||L,line:D.yylineno,loc:_t,expected:gt})}if(N[0]instanceof Array&&N.length>1)throw new Error("Parse Error: multiple actions possible at state: "+U+", token: "+L);switch(N[0]){case 1:p.push(L),E.push(D.yytext),i.push(D.yylloc),p.push(N[1]),L=null,bt?(L=bt,bt=null):(K=D.yyleng,l=D.yytext,W=D.yylineno,_t=D.yylloc,Q>0&&Q--);break;case 2:if(F=this.productions_[N[1]][1],X.$=E[E.length-F],X._$={first_line:i[i.length-(F||1)].first_line,last_line:i[i.length-1].last_line,first_column:i[i.length-(F||1)].first_column,last_column:i[i.length-1].last_column},se&&(X._$.range=[i[i.length-(F||1)].range[0],i[i.length-1].range[1]]),kt=this.performAction.apply(X,[l,K,W,j.yy,N[1],E,i].concat(ee)),typeof kt<"u")return kt;F&&(p=p.slice(0,-1*F*2),E=E.slice(0,-1*F),i=i.slice(0,-1*F)),p.push(this.productions_[N[1]][0]),E.push(X.$),i.push(X._$),Ot=M[p[p.length-2]][p[p.length-1]],p.push(Ot);break;case 3:return!0}}return!0},"parse"),"parse")};Tt.lexer=(function(){return{EOF:1,parseError:u(b(function(f,c){if(this.yy.parser)this.yy.parser.parseError(f,c);else throw new Error(f)},"parseError"),"parseError"),setInput:u(function(o,f){return this.yy=f||this.yy||{},this._input=o,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},"setInput"),input:u(function(){var o=this._input[0];return this.yytext+=o,this.yyleng++,this.offset++,this.match+=o,this.matched+=o,o.match(/(?:\r\n?|\n).*/g)?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),o},"input"),unput:u(function(o){var f=o.length,c=o.split(/(?:\r\n?|\n)/g);this._input=o+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-f),this.offset-=f;var p=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),c.length-1&&(this.yylineno-=c.length-1);var T=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:c?(c.length===p.length?this.yylloc.first_column:0)+p[p.length-c.length].length-c[0].length:this.yylloc.first_column-f},this.options.ranges&&(this.yylloc.range=[T[0],T[0]+this.yyleng-f]),this.yyleng=this.yytext.length,this},"unput"),more:u(function(){return this._more=!0,this},"more"),reject:u(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:u(function(o){this.unput(this.match.slice(o))},"less"),pastInput:u(function(){var o=this.matched.substr(0,this.matched.length-this.match.length);return(o.length>20?"...":"")+o.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:u(function(){var o=this.match;return o.length<20&&(o+=this._input.substr(0,20-o.length)),(o.substr(0,20)+(o.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:u(function(){var o=this.pastInput(),f=new Array(o.length+1).join("-");return o+this.upcomingInput()+`
`+f+"^"},"showPosition"),test_match:u(function(o,f){var c,p,T;if(this.options.backtrack_lexer&&(T={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(T.yylloc.range=this.yylloc.range.slice(0))),p=o[0].match(/(?:\r\n?|\n).*/g),p&&(this.yylineno+=p.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:p?p[p.length-1].length-p[p.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+o[0].length},this.yytext+=o[0],this.match+=o[0],this.matches=o,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(o[0].length),this.matched+=o[0],c=this.performAction.call(this,this.yy,this,f,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),c)return c;if(this._backtrack){for(var E in T)this[E]=T[E];return!1}return!1},"test_match"),next:u(function(){if(this.done)return this.EOF;this._input||(this.done=!0);var o,f,c,p;this._more||(this.yytext="",this.match="");for(var T=this._currentRules(),E=0;E<T.length;E++)if(c=this._input.match(this.rules[T[E]]),c&&(!f||c[0].length>f[0].length)){if(f=c,p=E,this.options.backtrack_lexer){if(o=this.test_match(c,T[E]),o!==!1)return o;if(this._backtrack){f=!1;continue}else return!1}else if(!this.options.flex)break}return f?(o=this.test_match(f,T[p]),o!==!1?o:!1):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:u(b(function(){var f=this.next();return f||this.lex()},"lex"),"lex"),begin:u(b(function(f){this.conditionStack.push(f)},"begin"),"begin"),popState:u(b(function(){return this.conditionStack.length-1>0?this.conditionStack.pop():this.conditionStack[0]},"popState"),"popState"),_currentRules:u(b(function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},"_currentRules"),"_currentRules"),topState:u(b(function(f){return f=this.conditionStack.length-1-Math.abs(f||0),f>=0?this.conditionStack[f]:"INITIAL"},"topState"),"topState"),pushState:u(b(function(f){this.begin(f)},"pushState"),"pushState"),stateStackSize:u(b(function(){return this.conditionStack.length},"stateStackSize"),"stateStackSize"),options:{"case-insensitive":!0},performAction:u(b(function(f,c,p,T){function E(){const i=c.yytext.indexOf("%%");if(i===0)return!1;if(i>0){const M=c.yytext.slice(0,i),l=c.yytext.slice(i);l&&f.lexer.unput(l),c.yytext=M}return!0}switch(b(E,"processId"),u(E,"processId"),p){case 0:return 38;case 1:return 40;case 2:return 39;case 3:return 44;case 4:return 51;case 5:return 52;case 6:return 53;case 7:return 54;case 8:return 5;case 9:break;case 10:break;case 11:break;case 12:break;case 13:return this.pushState("SCALE"),17;case 14:return 18;case 15:this.popState();break;case 16:return this.begin("acc_title"),33;case 17:return this.popState(),"acc_title_value";case 18:return this.begin("acc_descr"),35;case 19:return this.popState(),"acc_descr_value";case 20:this.begin("acc_descr_multiline");break;case 21:this.popState();break;case 22:return"acc_descr_multiline_value";case 23:return this.pushState("CLASSDEF"),41;case 24:return this.popState(),this.pushState("CLASSDEFID"),"DEFAULT_CLASSDEF_ID";case 25:return this.popState(),this.pushState("CLASSDEFID"),42;case 26:return this.popState(),43;case 27:return this.pushState("CLASS"),48;case 28:return this.popState(),this.pushState("CLASS_STYLE"),49;case 29:return this.popState(),50;case 30:return this.pushState("STYLE"),45;case 31:return this.popState(),this.pushState("STYLEDEF_STYLES"),46;case 32:return this.popState(),47;case 33:return this.pushState("SCALE"),17;case 34:return 18;case 35:this.popState();break;case 36:this.pushState("STATE");break;case 37:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),25;case 38:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),26;case 39:return this.popState(),c.yytext=c.yytext.slice(0,-10).trim(),27;case 40:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),25;case 41:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),26;case 42:return this.popState(),c.yytext=c.yytext.slice(0,-10).trim(),27;case 43:return 51;case 44:return 52;case 45:return 53;case 46:return 54;case 47:this.pushState("STATE_STRING");break;case 48:return this.pushState("STATE_ID"),"AS";case 49:return E()?(this.popState(),"ID"):void 0;case 50:this.popState();break;case 51:return"STATE_DESCR";case 52:throw new Error('Error: State name must be a single word. Found: "'+c.yytext.trim()+'"');case 53:return 19;case 54:this.popState();break;case 55:return this.popState(),this.pushState("struct"),20;case 56:return this.popState(),21;case 57:break;case 58:return this.begin("NOTE"),29;case 59:return this.popState(),this.pushState("NOTE_ID"),59;case 60:return this.popState(),this.pushState("NOTE_ID"),60;case 61:this.popState(),this.pushState("FLOATING_NOTE");break;case 62:return this.popState(),this.pushState("FLOATING_NOTE_ID"),"AS";case 63:break;case 64:return"NOTE_TEXT";case 65:return E()?(this.popState(),"ID"):void 0;case 66:return E()?(this.popState(),this.pushState("NOTE_TEXT"),24):void 0;case 67:return this.popState(),c.yytext=c.yytext.substr(2).trim(),31;case 68:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),31;case 69:return 6;case 70:return 6;case 71:return 16;case 72:return 57;case 73:return E()?24:void 0;case 74:return c.yytext=c.yytext.trim(),14;case 75:return 15;case 76:return 28;case 77:return 58;case 78:return 5;case 79:return"INVALID"}},"anonymous"),"anonymous"),rules:[/^(?:click\b)/i,/^(?:href\b)/i,/^(?:"[^"]*")/i,/^(?:default\b)/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:[\n]+)/i,/^(?:[\s]+)/i,/^(?:((?!\n)\s)+)/i,/^(?:#[^\n]*)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:classDef\s+)/i,/^(?:DEFAULT\s+)/i,/^(?:\w+\s+)/i,/^(?:[^\n]*)/i,/^(?:class\s+)/i,/^(?:(\w+)+((,\s*\w+)*))/i,/^(?:[^\n]*)/i,/^(?:style\s+)/i,/^(?:[\w,]+\s+)/i,/^(?:[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:state\s+)/i,/^(?:.*<<fork>>)/i,/^(?:.*<<join>>)/i,/^(?:.*<<choice>>)/i,/^(?:.*\[\[fork\]\])/i,/^(?:.*\[\[join\]\])/i,/^(?:.*\[\[choice\]\])/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:["])/i,/^(?:\s*as\s+)/i,/^(?:[^\n\{]*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:\w+\s+\w+.*?\{)/i,/^(?:[^\n\s\{]+)/i,/^(?:\n)/i,/^(?:\{)/i,/^(?:\})/i,/^(?:[\n])/i,/^(?:note\s+)/i,/^(?:left of\b)/i,/^(?:right of\b)/i,/^(?:")/i,/^(?:\s*as\s*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n]*)/i,/^(?:\s*[^:\n\s\-]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:[\s\S]*?\n\s*end note\b)/i,/^(?:stateDiagram\s+)/i,/^(?:stateDiagram-v2\s+)/i,/^(?:hide empty description\b)/i,/^(?:\[\*\])/i,/^(?:[^:\n\s\-\{]+)/i,/^(?:\s*:(?:[^:\n;]|:[^:\n;])+)/i,/^(?:-->)/i,/^(?:--)/i,/^(?::::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{LINE:{rules:[10,11,12],inclusive:!1},struct:{rules:[10,11,12,23,27,30,36,43,44,45,46,56,57,58,72,73,74,75,76,77],inclusive:!1},FLOATING_NOTE_ID:{rules:[65],inclusive:!1},FLOATING_NOTE:{rules:[62,63,64],inclusive:!1},NOTE_TEXT:{rules:[67,68],inclusive:!1},NOTE_ID:{rules:[66],inclusive:!1},NOTE:{rules:[59,60,61],inclusive:!1},STYLEDEF_STYLEOPTS:{rules:[],inclusive:!1},STYLEDEF_STYLES:{rules:[32],inclusive:!1},STYLE_IDS:{rules:[],inclusive:!1},STYLE:{rules:[31],inclusive:!1},CLASS_STYLE:{rules:[29],inclusive:!1},CLASS:{rules:[28],inclusive:!1},CLASSDEFID:{rules:[26],inclusive:!1},CLASSDEF:{rules:[24,25],inclusive:!1},acc_descr_multiline:{rules:[21,22],inclusive:!1},acc_descr:{rules:[19],inclusive:!1},acc_title:{rules:[17],inclusive:!1},SCALE:{rules:[14,15,34,35],inclusive:!1},ALIAS:{rules:[],inclusive:!1},STATE_ID:{rules:[49],inclusive:!1},STATE_STRING:{rules:[50,51],inclusive:!1},FORK_STATE:{rules:[],inclusive:!1},STATE:{rules:[10,11,12,37,38,39,40,41,42,47,48,52,53,54,55],inclusive:!1},ID:{rules:[10,11,12],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,8,9,11,12,13,16,18,20,23,27,30,33,36,55,58,69,70,71,72,73,74,75,77,78,79],inclusive:!0}}}})();function dt(){this.yy={}}return b(dt,"Parser"),u(dt,"Parser"),dt.prototype=Tt,Tt.Parser=dt,new dt})();xt.parser=xt;var De=xt,ve="TB",Vt="TB",$t="dir",q="state",J="root",Lt="relation",Ce="classDef",Ae="style",xe="applyClass",st="default",Mt="divider",Wt="fill:none",jt="fill: #333",Ut="c",Ht="markdown",zt="normal",Ct="rect",At="rectWithTitle",Le="stateStart",we="stateEnd",wt="divider",Pt="roundedWithTitle",Ie="note",Ne="noteGroup",it="statediagram",Re=`${it}-state`,Kt="transition",Oe="note",$e=`${Kt} note-edge`,Pe=`${it}-${Oe}`,Be=`${it}-cluster`,Fe=`${it}-cluster-alt`,Xt="parent",Jt="note",Ye="state",It="----",Ge=`${It}${Jt}`,Bt=`${It}${Xt}`,yt=new Map,V=0,qt=0,Z=new Map,Ve=u((t,e,r,s)=>{if(t===wt&&r?.id!==void 0&&Z.has(r.id)){const g=Z.get(r.id);return Z.set(e,g),g}const h=qt++,n=s?void 0:h;return Z.set(e,n),n},"colorSlotFor");function mt(t="",e=0,r="",s=It){return`${Ye}-${t}${r!==null&&r.length>0?`${s}${r}`:""}-${e}`}b(mt,"stateDomId");u(mt,"stateDomId");var Me=u((t,e,r,s,h,n,g,y)=>{k.trace("items",e),e.forEach(a=>{switch(a.stmt){case q:et(t,a,r,s,h,n,g,y);break;case st:et(t,a,r,s,h,n,g,y);break;case Lt:{et(t,a.state1,r,s,h,n,g,y),et(t,a.state2,r,s,h,n,g,y);const m=g==="neo",_={id:"edge"+V,start:a.state1.id,end:a.state2.id,arrowhead:"normal",arrowTypeEnd:m?"arrow_barb_neo":"arrow_barb",style:Wt,labelStyle:"",label:H.sanitizeText(a.description??"",$()),arrowheadStyle:jt,labelpos:Ut,labelType:Ht,thickness:zt,classes:Kt,look:g};h.push(_),V++}}})},"setupDoc"),Ft=u((t,e=Vt)=>{let r=e;if(t.doc)for(const s of t.doc)s.stmt==="dir"&&(r=s.value);return r},"getDir");function tt(t,e,r){if(!e.id||e.id==="</join></fork>"||e.id==="</choice>")return;e.cssClasses&&(Array.isArray(e.cssCompiledStyles)||(e.cssCompiledStyles=[]),e.cssClasses.split(" ").forEach(h=>{const n=r.get(h);n&&(e.cssCompiledStyles=[...e.cssCompiledStyles??[],...n.styles])}));const s=t.find(h=>h.id===e.id);s?Object.assign(s,e):t.push(e)}b(tt,"insertOrUpdateNode");u(tt,"insertOrUpdateNode");function Qt(t){return t?.classes?.join(" ")??""}b(Qt,"getClassesFromDbInfo");u(Qt,"getClassesFromDbInfo");function Zt(t){return t?.styles??[]}b(Zt,"getStylesFromDbInfo");u(Zt,"getStylesFromDbInfo");var et=u((t,e,r,s,h,n,g,y)=>{const a=e.id,m=r.get(a),_=Qt(m),v=Zt(m),A=$(),Y=_.trim()!==""||v.length>0;if(k.info("dataFetcher parsedItem",e,m,v),a!=="root"){let O=Ct;e.start===!0?O=Le:e.start===!1&&(O=we),e.type!==st&&(O=e.type),yt.get(a)||yt.set(a,{id:a,shape:O,description:H.sanitizeText(a,A),cssClasses:`${_} ${Re}`,cssStyles:v});const d=yt.get(a);e.description&&(Array.isArray(d.description)?(d.shape=At,d.description.push(e.description)):d.description?.length&&d.description.length>0?(d.shape=At,d.description===a?d.description=[e.description]:d.description=[d.description,e.description]):(d.shape=Ct,d.description=e.description),d.description=H.sanitizeTextOrArray(d.description,A)),d.description?.length===1&&d.shape===At&&(d.type==="group"?d.shape=Pt:d.shape=Ct),!d.type&&e.doc&&(k.info("Setting cluster for XCX",a,Ft(e)),d.type="group",d.isGroup=!0,d.dir=Ft(e),d.shape=e.type===Mt?wt:Pt,d.colorIndex=Ve(d.shape,a,t,Y),d.cssClasses=`${d.cssClasses} ${Be} ${n?Fe:""}`);const I={labelStyle:"",shape:d.shape,label:d.description,cssClasses:d.cssClasses,cssCompiledStyles:[],cssStyles:d.cssStyles,id:a,dir:d.dir,domId:mt(a,V),type:d.type,isGroup:d.type==="group",colorIndex:d.colorIndex,padding:8,rx:10,ry:10,look:g,labelType:"markdown"};if(I.shape===wt&&(I.label=""),t&&t.id!=="root"&&(k.trace("Setting node ",a," to be child of its parent ",t.id),I.parentId=t.id),I.centerLabel=!0,e.note){const x={labelStyle:"",shape:Ie,label:e.note.text,labelType:"markdown",cssClasses:Pe,cssStyles:[],cssCompiledStyles:[],id:a+Ge+"-"+V,domId:mt(a,V,Jt),type:"node",isGroup:!1,padding:A.flowchart?.padding,look:g,position:e.note.position},B=a+Bt,C={labelStyle:"",shape:Ne,label:e.note.text,cssClasses:d.cssClasses,cssStyles:[],id:a+Bt,domId:mt(a,V,Xt),type:"group",isGroup:!0,padding:16,look:g,position:e.note.position};V++,C.id=B,x.parentId=B,tt(s,C,y),tt(s,x,y),tt(s,I,y);let P=a,G=x.id;e.note.position==="left of"&&(P=x.id,G=a),h.push({id:P+"-"+G,start:P,end:G,arrowhead:"none",arrowTypeEnd:"",style:Wt,labelStyle:"",classes:$e,pattern:"dashed",arrowheadStyle:jt,labelpos:Ut,labelType:Ht,thickness:zt,look:g})}else tt(s,I,y)}e.doc&&(k.trace("Adding nodes children "),Me(e,e.doc,r,s,h,!n,g,y))},"dataFetcher"),We=u(()=>{yt.clear(),V=0,qt=0,Z.clear()},"reset"),te=u((t,e=Vt)=>{if(!t.doc)return e;let r=e;for(const s of t.doc)s.stmt==="dir"&&(r=s.value);return r},"getDir"),je={getClasses:u(function(t,e){return e.db.getClasses()},"getClasses"),draw:u(async function(t,e,r,s){k.info("REF0:"),k.info("Drawing state diagram (v2)",e);const{securityLevel:h,state:n,layout:g}=$();s.db.extract(s.db.getRootDocV2());const y=s.db.getData(),a=ae(e,h);y.type=s.type,y.layoutAlgorithm=le(g),y.nodeSpacing=n?.nodeSpacing||50,y.rankSpacing=n?.rankSpacing||50,$().look==="neo"?y.markers=["barbNeo"]:y.markers=["barb"],y.diagramId=e,await oe(y,a);const m=8;try{(typeof s.db.getLinks=="function"?s.db.getLinks():new Map).forEach((_,v)=>{const A=typeof v=="string"?v:typeof v?.id=="string"?v.id:"",Y=y.nodes.find(C=>C.id===A);if(!A){k.warn("⚠️ Invalid or missing stateId from key:",JSON.stringify(v));return}const O=a.node()?.querySelectorAll("g.node, g.rough-node");let d;if(O?.forEach(C=>{const P=C.textContent?.trim();(C.id===Y?.domId||P===A)&&(d=C)}),!d){k.warn("⚠️ Could not find node matching text:",A);return}const I=d.parentNode;if(!I){k.warn("⚠️ Node has no parent, cannot wrap:",A);return}const x=document.createElementNS("http://www.w3.org/2000/svg","a"),B=_.url.replace(/^"+|"+$/g,"");if(x.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",B),x.setAttribute("target","_blank"),_.tooltip){const C=_.tooltip.replace(/^"+|"+$/g,"");x.setAttribute("title",C),d.setAttribute("title",C)}I.replaceChild(x,d),x.appendChild(d),k.info("🔗 Wrapped node in <a> tag for:",A,_.url)})}catch(_){k.error("❌ Error injecting clickable links:",_)}pe.insertTitle(a,"statediagramTitleText",n?.titleTopMargin??25,s.db.getDiagramTitle()),ne(a,m,it,n?.useMaxWidth??!0)},"draw"),getDir:te},w={START_NODE:"[*]",START_TYPE:"start",END_NODE:"[*]",END_TYPE:"end",COLOR_KEYWORD:"color",FILL_KEYWORD:"fill",BG_FILL:"bgFill",STYLECLASS_SEP:","},Yt=u(()=>new Map,"newClassesList"),Gt=u(()=>({relations:[],states:new Map,documents:{}}),"newDoc"),St=u(t=>JSON.parse(JSON.stringify(t)),"clone"),Ue=class{static{b(this,"StateDB")}constructor(t){this.version=t,this.nodes=[],this.edges=[],this.rootDoc=[],this.classes=Yt(),this.documents={root:Gt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.dividerCnt=0,this.links=new Map,this.funs=[],this.getAccTitle=ke,this.setAccTitle=me,this.getAccDescription=Te,this.setAccDescription=ye,this.setDiagramTitle=be,this.getDiagramTitle=Se,this.clear(),this.setRootDoc=this.setRootDoc.bind(this),this.getDividerId=this.getDividerId.bind(this),this.setDirection=this.setDirection.bind(this),this.trimColon=this.trimColon.bind(this),this.bindFunctions=this.bindFunctions.bind(this)}static{u(this,"StateDB")}static{this.relationType={AGGREGATION:0,EXTENSION:1,COMPOSITION:2,DEPENDENCY:3}}extract(t){this.clear(!0);for(const s of Array.isArray(t)?t:t.doc)switch(s.stmt){case q:this.addState(s.id.trim(),s.type,s.doc,s.description,s.note);break;case Lt:this.addRelation(s.state1,s.state2,s.description);break;case Ce:this.addStyleClass(s.id.trim(),s.classes);break;case Ae:this.handleStyleDef(s);break;case xe:this.setCssClass(s.id.trim(),s.styleClass);break;case"click":this.addLink(s.id,s.url,s.tooltip)}const e=this.getStates(),r=$();We(),et(void 0,this.getRootDocV2(),e,this.nodes,this.edges,!0,r.look,this.classes);for(const s of this.nodes)if(Array.isArray(s.label)){if(s.description=s.label.slice(1),s.isGroup&&s.description.length>0)throw new Error(`Group nodes can only have label. Remove the additional description for node [${s.id}]`);s.label=s.label[0]}}handleStyleDef(t){const e=t.id.trim().split(","),r=t.styleClass.split(",");for(const s of e){let h=this.getState(s);if(!h){const n=s.trim();this.addState(n),h=this.getState(n)}h&&(h.styles=r.map(n=>n.replace(/;/g,"")?.trim()))}}setRootDoc(t){k.info("Setting root doc",t),this.rootDoc=t,this.version===1?this.extract(t):this.extract(this.getRootDocV2())}docTranslator(t,e,r){if(e.stmt===Lt){this.docTranslator(t,e.state1,!0),this.docTranslator(t,e.state2,!1);return}if(e.stmt===q&&(e.id===w.START_NODE?(e.id=t.id+(r?"_start":"_end"),e.start=r):e.id=e.id.trim()),e.stmt!==J&&e.stmt!==q||!e.doc)return;const s=[];let h=[];for(const n of e.doc)if(n.type===Mt){const g=St(n);g.doc=St(h),s.push(g),h=[]}else h.push(n);if(s.length>0&&h.length>0){const n={stmt:q,id:ge(),type:"divider",doc:St(h)};s.push(St(n)),e.doc=s}e.doc.forEach(n=>this.docTranslator(e,n,!0))}getRootDocV2(){return this.docTranslator({id:J,stmt:J},{id:J,stmt:J,doc:this.rootDoc},!0),{id:J,doc:this.rootDoc}}addState(t,e=st,r=void 0,s=void 0,h=void 0,n=void 0,g=void 0,y=void 0){const a=t?.trim();if(!this.currentDocument.states.has(a))k.info("Adding state ",a,s),this.currentDocument.states.set(a,{stmt:q,id:a,descriptions:[],type:e,doc:r,note:h,classes:[],styles:[],textStyles:[]});else{const m=this.currentDocument.states.get(a);if(!m)throw new Error(`State not found: ${a}`);m.doc||(m.doc=r),m.type||(m.type=e)}if(s&&(k.info("Setting state description",a,s),(Array.isArray(s)?s:[s]).forEach(m=>this.addDescription(a,m.trim()))),h){const m=this.currentDocument.states.get(a);if(!m)throw new Error(`State not found: ${a}`);m.note=h,m.note.text=H.sanitizeText(m.note.text,$())}n&&(k.info("Setting state classes",a,n),(Array.isArray(n)?n:[n]).forEach(m=>this.setCssClass(a,m.trim()))),g&&(k.info("Setting state styles",a,g),(Array.isArray(g)?g:[g]).forEach(m=>this.setStyle(a,m.trim()))),y&&(k.info("Setting state styles",a,g),(Array.isArray(y)?y:[y]).forEach(m=>this.setTextStyle(a,m.trim())))}clear(t){this.nodes=[],this.edges=[],this.funs=[this.setupToolTips.bind(this)],this.documents={root:Gt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.classes=Yt(),t||(this.links=new Map,Ee())}getState(t){return this.currentDocument.states.get(t)}getStates(){return this.currentDocument.states}logDocuments(){k.info("Documents = ",this.documents)}getRelations(){return this.currentDocument.relations}addLink(t,e,r){this.links.set(t,{url:e,tooltip:r}),k.warn("Adding link",t,e,r)}getLinks(){return this.links}startIdIfNeeded(t=""){return t===w.START_NODE?(this.startEndCount++,`${w.START_TYPE}${this.startEndCount}`):t}startTypeIfNeeded(t="",e=st){return t===w.START_NODE?w.START_TYPE:e}endIdIfNeeded(t=""){return t===w.END_NODE?(this.startEndCount++,`${w.END_TYPE}${this.startEndCount}`):t}endTypeIfNeeded(t="",e=st){return t===w.END_NODE?w.END_TYPE:e}addRelationObjs(t,e,r=""){const s=this.startIdIfNeeded(t.id.trim()),h=this.startTypeIfNeeded(t.id.trim(),t.type),n=this.startIdIfNeeded(e.id.trim()),g=this.startTypeIfNeeded(e.id.trim(),e.type);this.addState(s,h,t.doc,t.description,t.note,t.classes,t.styles,t.textStyles),this.addState(n,g,e.doc,e.description,e.note,e.classes,e.styles,e.textStyles),this.currentDocument.relations.push({id1:s,id2:n,relationTitle:H.sanitizeText(r,$())})}addRelation(t,e,r){if(typeof t=="object"&&typeof e=="object")this.addRelationObjs(t,e,r);else if(typeof t=="string"&&typeof e=="string"){const s=this.startIdIfNeeded(t.trim()),h=this.startTypeIfNeeded(t),n=this.endIdIfNeeded(e.trim()),g=this.endTypeIfNeeded(e);this.addState(s,h),this.addState(n,g),this.currentDocument.relations.push({id1:s,id2:n,relationTitle:r?H.sanitizeText(r,$()):void 0})}}addDescription(t,e){const r=this.currentDocument.states.get(t),s=e.startsWith(":")?e.replace(":","").trim():e;r?.descriptions?.push(H.sanitizeText(s,$()))}cleanupLabel(t){return t.startsWith(":")?t.slice(2).trim():t.trim()}getDividerId(){return this.dividerCnt++,`divider-id-${this.dividerCnt}`}addStyleClass(t,e=""){this.classes.has(t)||this.classes.set(t,{id:t,styles:[],textStyles:[]});const r=this.classes.get(t);e&&r&&e.split(w.STYLECLASS_SEP).forEach(s=>{const h=s.replace(/([^;]*);/,"$1").trim();if(RegExp(w.COLOR_KEYWORD).exec(s)){const n=h.replace(w.FILL_KEYWORD,w.BG_FILL).replace(w.COLOR_KEYWORD,w.FILL_KEYWORD);r.textStyles.push(n)}r.styles.push(h)})}getClasses(){return this.classes}setupToolTips(t){const e=ce();vt(t).select("svg").selectAll("g.node, g.rough-node").on("mouseover",r=>{const s=vt(r.currentTarget),h=s.attr("title");if(h===null)return;const n=r.currentTarget?.getBoundingClientRect();e.transition().duration(200).style("opacity",".9"),e.style("left",window.scrollX+n.left+(n.right-n.left)/2+"px").style("top",window.scrollY+n.bottom+"px"),e.html(_e.sanitize(h)),s.classed("hover",!0)}).on("mouseout",r=>{e.transition().duration(500).style("opacity",0),vt(r.currentTarget).classed("hover",!1)})}setCssClass(t,e){t.split(",").forEach(r=>{let s=this.getState(r);if(!s){const h=r.trim();this.addState(h),s=this.getState(h)}s?.classes?.push(e)})}setStyle(t,e){this.getState(t)?.styles?.push(e)}setTextStyle(t,e){this.getState(t)?.textStyles?.push(e)}bindFunctions(t){this.funs.forEach(e=>{e(t)})}getDirectionStatement(){return this.rootDoc.find(t=>t.stmt===$t)}getDirection(){return this.getDirectionStatement()?.value??ve}setDirection(t){const e=this.getDirectionStatement();e?e.value=t:this.rootDoc.unshift({stmt:$t,value:t})}trimColon(t){return t.startsWith(":")?t.slice(1).trim():t.trim()}getData(){const t=$();for(const e of this.nodes)e.wrappingWidth??=t.state?.wrappingWidth,e.isGroup||(e.minWidth??=t.state?.minNodeWidth);return{nodes:this.nodes,edges:this.edges,other:{},config:t,direction:te(this.getRootDocV2())}}getConfig(){return $().state}},He=u(t=>{const{theme:e,bkgColorArray:r,borderColorArray:s}=t;if(!de(e,s))return"";const h=ue(t.look),n=fe(r);let g="";for(let y=0;y<he(s);y++){const a=s[y],m=n?`fill: ${r[y%r.length]};`:"",_=`[data-look="${h}"][data-color-id="color-${y}"]`;g+=`

    /* The title strip: \`rect.outer\` spans the whole composite and \`rect.inner\` covers
       the body, so what stays visible of \`outer\` is the band behind the label. */
    ${_}.statediagram-cluster rect.outer {
      stroke: ${a};
      ${m}
    }

    ${_}.statediagram-cluster rect.inner {
      stroke: ${a};
    }

    /* Concurrency regions. Siblings of one composite share a slot, so a divided composite
       reads as one thing split into parts rather than as several composites. */
    ${_}.statediagram-cluster rect.divider {
      stroke: ${a};
      ${m}
    }

    /* handDrawn draws the same container as roughjs shapes rather than plain rects, so it
       needs its own rules. \`roundedWithTitle\` and \`divider\` name those groups \`outer\`,
       \`inner\` and \`divider\` to match the classic branch, which is what lets these
       discriminate -- a bare \`.statediagram-cluster path\` rule reached the body as well and
       tinted the whole composite, losing \`compositeBackground\` and diverging from what
       classic and neo do.

       roughjs emits two paths per shape and marks them: the filled shape carries
       \`stroke="none"\` and the sketched outline carries \`fill="none"\`. Splitting on that is
       what keeps \`fill\` off the outline -- a rough outline is open squiggles, not a closed
       region, so filling it produces smears -- and keeps \`stroke\` off the fill shape, which
       would otherwise gain an edge it was drawn without. */
    ${_}.statediagram-cluster .outer path[stroke='none'] {
      ${m}
    }

    ${_}.statediagram-cluster .outer path[fill='none'] {
      stroke: ${a};
    }

    /* No \`.inner\` rule on purpose. The body shape is left entirely alone under handDrawn,
       where a rect's \`inner\` counterpart cannot be recoloured safely: roughjs draws a
       hachure fill as *stroked* lines, so its fill paths carry \`fill="none"\` exactly like
       the outline and no selector separates them. An \`.inner\` stroke rule therefore
       repainted the hatching of every alt composite in the palette colour instead of
       leaving it on \`altBackground\`. The container still reads as palette-coloured: the
       \`outer\` shape spans the whole composite, so its outline already frames the body. */

    /* Regions split the same way, which is why \`divider\` fills solid rather than taking
       roughjs's default hachure -- see the note on that call. Hatched, both of its paths
       carried \`fill="none"\` and these two rules degenerated: the tint matched nothing and
       the border rule repainted the hatching. */
    ${_}.statediagram-cluster .divider path[stroke='none'] {
      ${m}
    }

    ${_}.statediagram-cluster .divider path[fill='none'] {
      stroke: ${a};
    }
    `}return g},"genColor"),hs={parser:De,get db(){return new Ue(2)},renderer:je,styles:u(t=>`
${He(t)}
defs [id$="-barbEnd"] {
    fill: ${t.transitionColor};
    stroke: ${t.transitionColor};
  }
g.stateGroup text {
  fill: ${t.nodeBorder};
  stroke: none;
  font-size: 10px;
}
g.stateGroup text {
  fill: ${t.textColor};
  stroke: none;
  font-size: 10px;

}
g.stateGroup .state-title {
  font-weight: bolder;
  fill: ${t.stateLabelColor};
}

g.stateGroup rect {
  fill: ${t.mainBkg};
  stroke: ${t.nodeBorder};
}

g.stateGroup line {
  stroke: ${t.lineColor};
  stroke-width: ${t.strokeWidth||1};
}

.transition {
  stroke: ${t.transitionColor};
  stroke-width: ${t.strokeWidth||1};
  fill: none;
}

.stateGroup .composit {
  fill: ${t.background};
  border-bottom: 1px
}

.stateGroup .alt-composit {
  fill: #e0e0e0;
  border-bottom: 1px
}

.state-note {
  stroke: ${t.noteBorderColor};
  fill: ${t.noteBkgColor};

  text {
    fill: ${t.noteTextColor};
    stroke: none;
    font-size: 10px;
  }
}

.stateLabel .box {
  stroke: none;
  stroke-width: 0;
  fill: ${t.mainBkg};
  opacity: 0.5;
}

.edgeLabel .label rect {
  fill: ${t.labelBackgroundColor};
  opacity: 0.5;
}
.edgeLabel {
  background-color: ${t.edgeLabelBackground};
  p {
    background-color: ${t.edgeLabelBackground};
  }
  rect {
    opacity: 0.5;
    background-color: ${t.edgeLabelBackground};
    fill: ${t.edgeLabelBackground};
  }
  text-align: center;
}
.edgeLabel .label text {
  fill: ${t.transitionLabelColor||t.tertiaryTextColor};
}
.label div .edgeLabel {
  color: ${t.transitionLabelColor||t.tertiaryTextColor};
}

.stateLabel text {
  fill: ${t.stateLabelColor};
  font-size: 10px;
  font-weight: bold;
}

.node circle.state-start {
  fill: ${t.specialStateColor};
  stroke: ${t.specialStateColor};
}

.node .fork-join {
  fill: ${t.specialStateColor};
  stroke: ${t.specialStateColor};
}

.node circle.state-end {
  fill: ${t.innerEndBackground};
  stroke: ${t.background};
  stroke-width: 1.5
}
.end-state-inner {
  fill: ${t.compositeBackground||t.background};
  // stroke: ${t.background};
  stroke-width: 1.5
}

.node rect {
  fill: ${t.stateBkg||t.mainBkg};
  stroke: ${t.stateBorder||t.nodeBorder};
  stroke-width: ${t.strokeWidth||1}px;
}
.node polygon {
  fill: ${t.mainBkg};
  stroke: ${t.stateBorder||t.nodeBorder};;
  stroke-width: ${t.strokeWidth||1}px;
}
[id$="-barbEnd"] {
  fill: ${t.lineColor};
}

.statediagram-cluster rect {
  fill: ${t.compositeTitleBackground};
  stroke: ${t.stateBorder||t.nodeBorder};
  stroke-width: ${t.strokeWidth||1}px;
}

.cluster-label, .nodeLabel {
  color: ${t.stateLabelColor};
  // line-height: 1;
}

.statediagram-cluster rect.outer {
  rx: 5px;
  ry: 5px;
}
.statediagram-state .divider {
  stroke: ${t.stateBorder||t.nodeBorder};
}

.statediagram-state .title-state {
  rx: 5px;
  ry: 5px;
}
.statediagram-cluster.statediagram-cluster .inner {
  fill: ${t.compositeBackground||t.background};
}
.statediagram-cluster.statediagram-cluster-alt .inner {
  fill: ${t.altBackground?t.altBackground:"#efefef"};
}

.statediagram-cluster .inner {
  rx:0;
  ry:0;
}

.statediagram-state rect.basic {
  rx: 5px;
  ry: 5px;
}
.statediagram-state rect.divider {
  stroke-dasharray: 10,10;
  fill: ${t.altBackground?t.altBackground:"#efefef"};
}

.note-edge {
  stroke-dasharray: 5;
}

.statediagram-note rect {
  fill: ${t.noteBkgColor};
  stroke: ${t.noteBorderColor};
  stroke-width: 1px;
  rx: 0;
  ry: 0;
}
.statediagram-note rect {
  fill: ${t.noteBkgColor};
  stroke: ${t.noteBorderColor};
  stroke-width: 1px;
  rx: 0;
  ry: 0;
}

.statediagram-note text {
  fill: ${t.noteTextColor};
}

.statediagram-note .nodeLabel {
  color: ${t.noteTextColor};
}
.statediagram .edgeLabel {
  color: red; // ${t.noteTextColor};
}

[id$="-dependencyStart"], [id$="-dependencyEnd"] {
  fill: ${t.lineColor};
  stroke: ${t.lineColor};
  stroke-width: ${t.strokeWidth||1};
}

.statediagramTitleText {
  text-anchor: middle;
  font-size: 18px;
  fill: ${t.textColor};
}

[data-look="neo"].statediagram-cluster rect {
  fill: ${t.mainBkg};
  stroke: ${t.useGradient?"url("+t.svgId+"-gradient)":t.stateBorder||t.nodeBorder};
  stroke-width: ${t.strokeWidth??1};
}
[data-look="neo"].statediagram-cluster rect.outer {
  rx: ${t.radius}px;
  ry: ${t.radius}px;
  filter: ${t.dropShadow?t.dropShadow.replace("url(#drop-shadow)",`url(${t.svgId}-drop-shadow)`):"none"}
}
`,"getStyles"),init:u(t=>{t.state||(t.state={}),t.state.arrowMarkerAbsolute=t.arrowMarkerAbsolute},"init")};export{hs as diagram};
