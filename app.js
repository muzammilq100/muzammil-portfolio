"use strict";(()=>{var pe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var t2=pe((PT,e2)=>{"use strict";var Ka=document.getElementById("loader"),F0=Ka&&Ka.querySelector(".loader-name"),rl=0,Uf=0,al=!1,P_=performance.now(),D0=.06,I0=0,kd=0,Xm=!1,I_=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function F_(e){if(!F0)return;let t=F0.offsetWidth||1,n=(t*(1.14-1.28*e)-t).toFixed(1)+"px 0";F0.style.webkitMaskPosition=n,F0.style.maskPosition=n}function Qm(e){let t=Math.min(.05,kd?(e-kd)/1e3:.016);kd=e;let o=al?.75:.22+(D0-I0)*1.2;if(I0=Math.min(D0,I0+Math.max(0,o)*t),I_&&(I0=D0),F_(I0),al&&I0>=.999){Xm||(Xm=!0,setTimeout(Zm,650));return}requestAnimationFrame(Qm)}F0&&requestAnimationFrame(Qm);function Ym(){let e=rl?Uf/Math.max(rl,24):0;D0=Math.max(D0,Math.min(.9,.06+e*.84))}function Zm(){Ka&&(Ka.classList.add("done"),setTimeout(()=>Ka.remove(),1400))}var Jm=[],D_=e=>{al?e():Jm.push(e)};function Md(){if(!al&&(al=!0,window.__galleryReady=!0,Jm.splice(0).forEach(e=>e()),!!Ka)){if(document.documentElement.classList.contains("returning")){Ka.classList.add("done"),Ka.remove();return}D0=1,F0||Zm()}}var Km=null;function G_(){clearTimeout(Km),Uf>=rl&&performance.now()-P_>600&&(Km=setTimeout(()=>{Uf>=rl&&Md()},450))}setTimeout(Md,2e4);var $_=e=>/(^|\/)(res|images)\//.test(e),jf=window.fetch.bind(window);async function q_(e,t){let o=await jf(e+".gz",t);if(!o.ok)throw new Error("no .gz");let n=new Uint8Array(await o.arrayBuffer());if(!(n[0]===31&&n[1]===139))return new Response(n);let r=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),a=await new Response(r).arrayBuffer();return new Response(a,{status:200,headers:{"Content-Type":"application/octet-stream"}})}window.fetch=function(e,t){let o=typeof e=="string"?e:e&&e.url||"";if(!$_(o))return jf(e,t);rl++,Ym();let n=a=>(Uf++,Ym(),G_(),a),r;return/\.bin$/.test(o)&&typeof DecompressionStream!="undefined"?r=q_(o,t).catch(()=>jf(e,t)):r=jf(e,t),r.then(n,a=>{throw n(),a})};e2.exports={finish:Md,whenReady:D_,isOpen:()=>!!(Ka&&!Ka.classList.contains("done"))}});var Td=pe((IT,s2)=>{"use strict";var Sd="blink",Ed="#020101",H_=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),Qa=null;function o2(e){if(Qa)return Qa;let t=document.createElement("div");t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;inset:0;z-index:"+e+";overflow:hidden;pointer-events:none;visibility:hidden";let o=i=>{let s=document.createElement("div");return s.style.cssText="position:absolute;left:-16%;right:-16%;height:62%;"+(i?"top:-5%":"bottom:-5%")+";background:"+Ed+";border-radius:"+(i?"0 0 50% 50% / 0 0 40% 40%":"50% 50% 0 0 / 40% 40% 0 0")+";box-shadow:0 0 46px 34px "+Ed+";will-change:transform;transform:translateY("+(i?-125:125)+"%)",t.appendChild(s),s},n=o(!0),r=o(!1),a=document.createElement("div");return a.style.cssText="position:absolute;inset:0;background:"+Ed+";opacity:0",t.appendChild(a),document.body.appendChild(t),Qa={box:t,top:n,bottom:r,dark:a},Qa}function n2(e,t){let o=Qa,n=e[e.length-1],r=c=>{o.top.style.transform="translateY("+-125*c+"%)",o.bottom.style.transform="translateY("+125*c+"%)",o.dark.style.opacity=c<.02?1:0,o.box.style.visibility=c>.98?"hidden":"visible"};if(o.box.style.visibility="visible",!o.top.animate)return r(n[1]),Promise.resolve();let a=H_(),i={duration:a?500:t,fill:"both"},s=a?[o.dark.animate([{opacity:1-e[0][1]},{opacity:1-n[1]}],i)]:[o.top.animate(e.map(c=>({offset:c[0],transform:"translateY("+-125*c[1]+"%)",easing:c[2]||"linear"})),i),o.bottom.animate(e.map(c=>({offset:c[0],transform:"translateY("+125*c[1]+"%)",easing:c[2]||"linear"})),i),o.dark.animate(n[1]<.5?[{opacity:0,offset:0},{opacity:0,offset:.7},{opacity:1,offset:1}]:[{opacity:1,offset:0},{opacity:0,offset:.1},{opacity:0,offset:1}],i)];return a&&(o.top.style.transform="translateY(-125%)",o.bottom.style.transform="translateY(125%)"),new Promise(c=>{let l=!1,f=()=>{l||(l=!0,r(n[1]),s.forEach(u=>u.cancel()),c())};s[0].onfinish=f,setTimeout(f,i.duration+260)})}function B_(e){o2(e===void 0?2147483e3:e),Qa.top.style.transform=Qa.bottom.style.transform="translateY(0%)",Qa.dark.style.opacity=1,Qa.box.style.visibility="visible"}function r2(){return o2(2147483e3).box.style.zIndex=2147483e3,n2([[0,1,"cubic-bezier(.5,0,.75,.6)"],[1,0]],420)}function a2(){return Qa?n2([[0,0,"cubic-bezier(.3,0,.4,1)"],[.24,.2,"cubic-bezier(.5,0,.5,1)"],[.4,.03,"cubic-bezier(.35,0,.2,1)"],[1,1]],1350):Promise.resolve()}var il=null;function i2(e){if(il===null)try{il=sessionStorage.getItem(Sd)||"",sessionStorage.removeItem(Sd)}catch(t){il=""}return il===e}var Ad=!1;function j_(e,t,o){Ad||(Ad=!0,r2().then(()=>{try{sessionStorage.setItem(Sd,t)}catch(r){}if(!o){location.href=e;return}let n=setTimeout(()=>{location.href=e},3e3);window.addEventListener("pagehide",()=>clearTimeout(n)),history.back()}))}window.addEventListener("pageshow",e=>{e.persisted&&(Ad=!1,il=null,i2(""),setTimeout(a2,180))});s2.exports={go:j_,shut:B_,open:a2,close:r2,cameFrom:i2}});var Ar=pe((FT,f2)=>{"use strict";var c2=typeof navigator!="undefined"&&navigator.userAgent||"",U_=typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(any-pointer: fine)").matches,Za=/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|webOS|BlackBerry|Opera Mini|IEMobile/i.test(c2)||/Macintosh/.test(c2)&&typeof navigator!="undefined"&&navigator.maxTouchPoints>1||U_,Wf=typeof window!="undefined"&&window.devicePixelRatio||1,W_=typeof location!="undefined"&&/[?&](studio|redroom)\b/.test(location.search),mo={isPhone:Za,noBake:(()=>{try{return/[?&]nobake\b/.test(location.search)}catch(e){return!1}})(),pixelRatio:W_?Za?Math.min(Wf,1.25):Math.min(Wf,1.5):Za?Math.min(Wf,1.5):Math.min(Wf,2),reflection:!Za,gardenDetail:Za?0:1,leafShare:Za?.65:1,motion:!Za,post:Za?1:2,level:Za?1:0};mo.scale=1;var V_=Za?.55:.6,sl=0,Vf=0,cl=0,ll=0,G0=1,fl=0,Xf=48,$0=null,Ld=0;function X_(e){$0={fps:e,scale:mo.scale},mo.scale>.86?mo.scale=.85:mo.reflection?mo.stepDown():mo.scale>.71?mo.scale=.7:mo.stepDown()||(mo.scale=Math.max(V_,mo.scale-.1))}var l2=!0;try{/[?&]noadapt\b/.test(location.search)&&(l2=!1)}catch(e){}mo.frame=e=>{if(!l2)return;if(!(e>0)||e>1){sl=0,Vf=0;return}if(sl+=e,Vf++,sl<.75)return;let t=Vf/sl;if(sl=0,Vf=0,fl>0&&(fl-=.75,fl<=0&&(G0=1)),$0){if(t<$0.fps*1.08&&$0.scale>mo.scale){if(++Ld>=2){mo.scale=1,G0=1,fl=0,Xf=Math.min(Xf,t*.85),Ld=0,cl=0,$0=null;return}}else Ld=0;$0=null}if(t<Xf){if(ll=0,++cl>=2){if(cl=0,mo.scale>.61&&mo.climbed){G0=mo.scale-.05,fl=40,mo.scale=G0,mo.climbed=!1;return}X_(t)}}else t>Math.max(Xf*1.15,55)?(cl=0,++ll>=6&&mo.scale<G0-.001?(mo.scale=Math.min(G0,mo.scale+.05),mo.climbed=!0,ll=0):ll>=6&&(mo.climbed=!1)):(cl=0,ll=0)};mo.stepDown=()=>{if(mo.reflection)mo.reflection=!1;else if(mo.gardenDetail>0||mo.motion)mo.gardenDetail=0,mo.motion=!1,mo.leafShare=Math.min(mo.leafShare,.65);else if(mo.post>0)mo.post--;else return!1;return mo.level++,!0};f2.exports=mo});var zd=pe((DT,h2)=>{"use strict";h2.exports=[{file:"IMG_20250717_102753.jpg",slug:"love-me-like-i-am-already-dead",title:"Love me like I am Already Dead",medium:"Oil on canvas",size:[61,91],description:`We live in a world soaked in hypocrisy. We\u2019re told not to \u201Cspeak ill of the dead,\u201D yet we spend lifetimes speaking ill of the living. We judge, ignore, neglect\u2014and then pretend to mourn with grace when it\u2019s too late. People say beautiful things at funerals, but only after burying a lifetime of cruelty or silence.

Why?

Because the dead are easier to love. They don\u2019t talk back. They don\u2019t disappoint. They don\u2019t challenge your beliefs or make demands of your time or empathy. The dead become perfect in memory\u2014flaws forgotten, expectations erased. To love someone who\u2019s no longer here is safe. You get to shape them however you want. You don\u2019t have to face the complexity of who they really were, or who you failed to be for them.

And this is what I\u2019ve seen, over and over. People rarely offer love when it matters. Parents, siblings, friends, partners\u2014their love is often conditional. Measured. Dependent on how useful, agreeable, or flawless you are. You can pour yourself out for them, break yourself trying to be enough, and still fall short. You can live your whole life waiting for a kind word that never comes.

But when you die, everything changes.

Suddenly, you were \u201Cthe kindest soul,\u201D \u201Ctoo good for this world,\u201D \u201Csomeone we didn\u2019t deserve.\u201D The same people who made you feel small now speak of you with reverence. They bring flowers. They cry. They whisper prayers. But none of it is for you anymore. The flowers don\u2019t heal what they broke. The prayers don\u2019t reach ears that have gone silent. These gestures are not for the dead\u2014they\u2019re for the living. For their guilt. For their comfort. For their image.

\u201CYou brought me flowers when I could no longer smell them.
You reached for my hand when it was already cold.\u201D

This work is not just about death\u2014it\u2019s about being noticed only when you\u2019re gone. It\u2019s about how easily people forget your flaws once you\u2019re no longer around to inconvenience them. How we wait for silence to speak love. How we mourn more for our comfort than for the person who\u2019s passed.

It asks one question, quietly but sharply:

Why must someone die before we finally decide they were worthy of love?`},{file:"lv_0_20260703041118.jpg",slug:"the-hardest-gift-i-gave",title:"The Hardest Gift I Gave",medium:"Oil on canvas",size:[91,61],description:`True love is an act of shelter, but it is incredibly easy for that shelter to quietly warp into a cage. We fall into the trap of believing that because we love someone deeply, they belong near us, that our affection is enough to justify keeping them close, even when their spirit is pulling toward a completely different horizon. But love isn't a possession. It isn't a debt or a contract of ownership. Realising that you are holding someone back against their will, and choosing to unlatch the door anyway, is perhaps the rawest, most devastating form of love there is. It is the moment you value their breathing room more than your own comfort.

But there is a second, heavier truth hidden in that departure, and it rests entirely in the feather left behind in her fingers. Freedom is rarely a clean break; it demands a physical toll. The bird didn't just fly away unharmed. It had to leave a part of itself behind in order to slip through the bars. That single feather is the currency of its flight. It means that when we finally let someone go, they don't leave whole, and we don't end up completely empty-handed. They leave a piece of their identity locked in our grasp, a permanent casualty of the time they spent confined. She is left holding the physical receipt of his freedom, a reminder that the hardest gift you can give someone always costs a piece of both of you.`},{file:"lv_0_20260707024023.jpg",slug:"a-private-eulogy",title:"A Private Eulogy",medium:"Oil on canvas",size:[91,61],description:`There is a unique kind of sorrow in mourning something you were never supposed to have, or holding onto a loss the world expects you to simply forget. When grief is disallowed by circumstances, society, or our own rigid rules, it cannot be shared. It becomes an isolated country.

In A Private Eulogy, the subject turns her back completely to the world. Her posture is not collapsed in defeat; it is held together with immense, quiet effort, the rigid stillness of someone delivering a final, silent tribute inside her own mind. Clad in a heavy black shroud of self-imposed composure, she creates a boundary that no one else can cross.

She sits alone, at the altar of her own thoughts, giving a beautiful, unauthorized goodbye to a memory that only she is left to honor. We will never know exactly what she is honoring. The viewer is left standing outside the door of her thoughts, witnessing the sheer gravity of a quiet, beautiful goodbye.`},{file:"lv_0_20260914002544.jpg",slug:"the-guardians-i-built-to-defend",title:"The Guardians I Built to Defend",medium:"Oil on canvas",size:[91,61],description:`I built them one at a time, though I don't remember choosing to. I only remember needing them.

The first stands above, where thought begins. It doesn't watch the world, it watches me: deciding, in silence, what takes root and what dissolves before it ever becomes belief. I never asked for a guardian of the mind. I just found myself with one, already old, already certain of its job.

The second lies across my mouth. Every word has to pass beneath it first: weighed, questioned, sometimes let through, sometimes swallowed whole. I built this one out of every "should I say this" I ever asked myself and answered wrong, out of every sentence I decided, halfway through, not to finish.

The third turns away, facing down, toward everything I've carried but never looked at directly. It doesn't guard my face or my words. It holds what's buried. And the second guardian leans back against it, quietly confessing what I already knew: my voice was never really mine alone. It rests on everything underneath it that I haven't processed yet.

Between the first guardian and the second, only one eye stays uncovered. Mind, contained. Voice, filtered. And still, I see.

I built these so carefully, so early, that I forgot they were built at all.

This isn't a portrait of a woman hiding behind her defenses. It's a portrait of the defenses themselves, raised by her for her so quietly that even she had to look twice to recognize it as her own.`},{file:"between-grief-and-acceptance.jpg",slug:"between-grief-and-acceptance",title:"Between Grief and Acceptance",medium:"Oil on canvas",size:[61,91],description:`Something has just finished. Not with a blow you could point to, not with any sound loud enough to call an ending. It simply stopped, the way a breath you've been holding without noticing finally has to let go on its own.

And what's left is this: a body that hasn't moved yet. Not because it can't. Moving would mean deciding what to call this, grief or relief, and right now it doesn't have to choose. It can be both at once, sitting in the same chest, breathing the same air.

The hand still curls around the shape of what it used to hold, even though there's nothing left in it. That's the strange part nobody warns you about, how long the hand keeps the memory of weight after the weight itself is gone. You open your fingers and they still won't lie flat. Something in you is still holding on, out of habit more than hope.

Somewhere close, a thin line of smoke keeps rising on its own, unbothered, indifferent to whatever you're feeling. Time doesn't pause to let you finish. It just keeps climbing upward while you're still sitting in the wreckage of the moment, and somehow that keeps going. Life continuing without asking your permission first.

This is what it looks like when you finally understand that something cannot be undone, and instead of breaking, you just go quiet. You sit with the absence like it's something you can still hold, even though it isn't, even though your hands are already empty. And underneath the ache of that, so faint you almost miss it, is a lightness. The kind that only shows up once you stop carrying something you were never meant to carry forever.

Not the fall. Not the healing. Just the long, still breath in between, where losing something and finally being free of it turn out to be the same exact feeling, wearing two different names.`},{file:"uncertainty.jpg",slug:"uncertainty",title:"Uncertainty",medium:"Oil on canvas",size:[91,61],description:`The moment right before the crown touches your head.
Not yet crowned.
Not yet forgotten.
Just suspended.

That's what uncertainty feels like. Like someone holding a version of your worth just above you, close enough to taste, far enough to keep you reaching. You have no idea if it'll be placed on your head or taken away the moment you start to believe you deserve it.

It's about the aching pause life holds you in the mid-air between "what is" and "what could have been."

It's about the people who make you feel like you're extraordinary, only to leave you questioning if you ever were.

It's about promises unspoken but implied, gestures that said everything but meant nothing.

And maybe that's what life is. A series of held crowns and hollow hands. Moments where you almost became something more. Moments where you almost believed.

Have you never wondered how life can take you from a high to a hollow in a moment. How the ground can vanish beneath your feet, and yet you learn to walk anyway.

Faiz once wrote:

\u062F\u0644 \u0646\u0627 \u0627\u0645\u06CC\u062F \u062A\u0648 \u0646\u06C1\u06CC\u06BA \u0646\u0627\u06A9\u0627\u0645 \u06C1\u06CC \u062A\u0648 \u06C1\u06D2
\u0644\u0645\u0628\u06CC \u06C1\u06D2 \u063A\u0645 \u06A9\u06CC \u0634\u0627\u0645 \u0645\u06AF\u0631 \u0634\u0627\u0645 \u06C1\u06CC \u062A\u0648 \u06C1\u06D2

(The heart is not hopeless\u2014just defeated a little,
The evening of sorrow is long, but just an evening still.)

Maybe that's the strange mercy in all this, that just as the good times don't last forever, maybe the bad ones won't either and we go on. Certain only of uncertainty.`},{file:"everything-else-was-easier-to-perform.jpg",slug:"everything-else-was-easier-to-perform",title:"Everything Else Was Easier To Perform",medium:"Oil on canvas",size:[91,61],description:`There is a kind of honesty the body can't help but give away, and a kind it learns to hold back. Hands can be taught to rest gently. Posture can settle into ease. Even fabric, draped just so, catching light in the right places, can be arranged to look like comfort. Almost everything about us can be practiced until it looks true, even when it isn't quite.

The face is different. It says things before we mean to say them. The flicker before a smile, the pause before composure, the small ache that shows up in the eyes when nothing else has moved. It is the one part of us that was never very good at lying. So maybe it makes sense that if any part of us needed protecting, it would be that one.

She looks completely at ease. The kind of comfort you can't fake, or so it seems. She is warm, present, close enough to reach. She offers almost everything a person can offer without saying a word, comfort, beauty, closeness, her hand resting easily like she has nothing to hide.

And that's exactly what makes it work. No one looking at her would think anything is missing. She isn't cold or distant. She isn't guarded in any way you could point to. That's the quiet part of it. The protection is so convincing that it doesn't even look like protection. People don't walk away feeling like they were kept out. They walk away thinking they saw her completely.

Only she knows they didn't.

That's the ache underneath all of it. Not that she hides, but that the hiding costs her nothing on the surface. She gets to be close to people, liked by people, comfortable in front of people, and still keep the one part of herself that actually could be hurt somewhere no one thinks to look. It isn't a wall anyone can see. It's just a very convincing kind of openness, one that gives everything except the one thing that was never really safe to give.

Maybe that's the most human thing about her. Not that she hides something, we all do that. But that she's learned how to hide it so well that even the people closest to her never notice there was a door there at all.`},{file:"longing.jpg",slug:"longing",title:"Longing",medium:"Oil on canvas",size:[91,61],description:`I was reading this book called On Earth We're Briefly Gorgeous, and there was this line that really hit me: "I miss you more than I remember you." And I guess it stuck with me, and while painting this, I immediately knew what I wanted to name it.

I think "longing" is such a weirdly beautiful word because it doesn't have a single meaning. It's like a mirror that reflects whatever is missing in you. Some people would say that longing means to want something. But I think longing is not just wanting; it's wanting while you're also losing hope. It's not just about missing someone it's about carrying them inside you even though you know that you might not see them again.

All our lives, we long for certain things: some long for a certain kind of love, some for a different life, and some long for a version of themselves they once were or hope to become. And sometimes, we do get all those things. But then life, being life, takes them away. And then we find ourselves at the bottom with not just longing but mourning, because longing, after all, is mourning in silence.

So one might wonder, wouldn't it be better if one had never gotten to experience that? Unfulfilled dreams leave behind the pain of "What could've been?" But the memory of a beautiful life once lived is more haunting than the absence of it ever was.

Bahadur Shah Zafar wrote in one of his poems:

\u0627\u0646 \u062D\u0633\u0631\u062A\u0648\u06BA \u0633\u06D2 \u06A9\u06C1\u06C1 \u062F\u0648 \u06A9\u06C1\u06CC\u06BA \u0627\u0648\u0631 \u062C\u0627 \u0628\u0633\u06CC\u06BA
\u0627\u062A\u0646\u06CC \u062C\u06AF\u06C1 \u06A9\u06C1\u0627\u06BA \u06C1\u06D2 \u062F\u0644 \u062F\u0627\u063A\u062F\u0627\u0631 \u0645\u06CC\u06BA

"Tell these longings to settle somewhere else,
For how much room remains in this scarred chest?"`},{file:"holding-on-to-what-never-was.jpg",slug:"holding-on-to-what-never-was",title:"Holding On To What Never Was",medium:"Oil on canvas",size:[91,61],description:`Sometimes we hold on to things, people, memories, and even places, not because we believe they\u2019ll return, but because the idea of letting them go feels like admitting they never mattered in the first place. As long as holding on isn\u2019t weighing us down, it reminds us of our capacity to love and how strong we are.

But sometimes, we hold on to what never truly existed and I believe that\u2019s one of the most painful forms of grief one can experience. Because in your mind, it all feels so real that it becomes your reality. I think it's human nature to stay in our comfort zones, and holding on to just the idea of something gives us comfort. Sometimes, fantasy feels safer than reality.

Yet fantasy often arises from something that was once real, a moment of connection, a kind word spoken at the right time and a right place, someone who made you feel seen or valued. It\u2019s not always about the event itself, but the spark it ignited within you. Because in the end, fantasy is a reflection of the reality you wished for.

The problem begins when reality no longer breathes life into that fantasy. With time, we come to realize that what we\u2019ve been holding on to, whether it\u2019s a person, a memory, a place, or a moment, is merely a possibility. And so we find ourselves asking:

"Was it ever real, or just beautiful enough to believe in?"`},{file:"but-i-gave-you-comfort.jpg",slug:"but-i-gave-you-comfort",title:"But I Gave You Comfort!",medium:"Oil on canvas",size:[91,61],description:`I wasn\u2019t looking, but these words found me and they stayed:

"\u062F\u06BE\u0648\u067E \u0633\u06C1\u06C1 \u06A9\u0631 \u062C\u0648 \u0633\u0627\u06CC\u06C1 \u062F\u06CC\u0627
\u0648\u06C1 \u0633\u0627\u06CC\u06C1 \u0632\u062E\u0645 \u0633\u0627 \u0644\u06AF\u062A\u0627 \u06C1\u06D2"

"The shade you offered after the scorching sun\u2014
now feels like a wound itself."

\u201CBut I gave you comfort\u201D is not a neutral statement rather a very defensive one.
It\u2019s something said to dismiss your pain.
It turns love into currency, care into justification, and ignores the sword entirely.

There\u2019s a certain kind of pain that doesn\u2019t come from strangers. It comes from people who were close, those who claimed love, friendship, care. And when you finally gather the strength to speak, to say, \u201CYou hurt me\u2026\u201D
they look at you, confused or angry, and say:
\u201CBut I gave you comfort.\u201D
As if that cancels everything.
As if kind gestures undo sharp words.
As if staying makes the silence less cruel.
As if buying gifts erases the control.
As if providing shelter means the home wasn\u2019t suffocating.
And somehow, you're left being the one who feels guilty.
For naming the pain.
For remembering the things they pretend never happened.
For bleeding in a place that looked like love.

It\u2019s the voice of a parent who says \u201CI gave you everything\u201D when reminded of emotional neglect.
The partner who says \u201CI loved you\u201D when reminded of how they made you feel small.
The friend who says \u201CI was there for you\u201D when they weren\u2019t, at least not in the way it mattered.

Sometimes the softest words leave the deepest wounds and the hardest part isn\u2019t the pain itself,
but the loneliness of having no one willing to admit it happened.`}]});var Yf=pe((GT,p2)=>{"use strict";var Tr={instagram:"muzammil_qureshi",email:"muzammilqureshi100@gmail.com"},u2='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',d2='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';Tr.instagramUrl="https://instagram.com/"+Tr.instagram;Tr.mailUrl="mailto:"+Tr.email+"?subject="+encodeURIComponent("Your paintings");Tr.icons=e=>`
	<a class="${e}" href="${Tr.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram: @${Tr.instagram}" title="Instagram">${u2}</a>
	<a class="${e}" href="${Tr.mailUrl}" aria-label="Email ${Tr.email}" title="Email">${d2}</a>`;Tr.line=e=>`
	<span class="${e}">
		<a href="${Tr.instagramUrl}" target="_blank" rel="noopener">${u2}<span>@${Tr.instagram}</span></a>
		<a href="${Tr.mailUrl}">${d2}<span>${Tr.email}</span></a>
	</span>`;p2.exports=Tr});var hl=pe(($T,v2)=>{"use strict";v2.exports=e=>{if(!e)return"";let t=[];return e.medium&&t.push(e.medium),e.size&&e.size.length===2&&t.push(e.size[0]+" \xD7 "+e.size[1]+" cm"),t.join("  \xB7  ")}});var Cd=pe((qT,x2)=>{"use strict";var Y_=zd(),K_=Yf(),m2=hl(),Q_=Ar(),Gi=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Z_=`
.plist {
	position: fixed; inset: 0; z-index: 300;
	overflow-y: auto; -webkit-overflow-scrolling: touch;
	background: #14100c; color: #f4ecdf;
	font-family: 'Cormorant Garamond', Georgia, serif;
	opacity: 0; transition: opacity .5s ease;
}
.plist.on { opacity: 1; }
.plist * { box-sizing: border-box; }
.plist-head { max-width: 1100px; margin: 0 auto; padding: clamp(28px, 6vw, 72px) 20px 10px; text-align: center; }
.plist-head h1 { margin: 0; font-weight: 500; font-size: clamp(40px, 7vw, 72px); letter-spacing: .01em; }
.plist-motto { margin: 12px 0 18px; font-style: italic; font-size: clamp(18px, 2.2vw, 22px); line-height: 1.4; opacity: .9; }
.plist-contact { display: flex; justify-content: center; flex-wrap: wrap; gap: 6px 20px; font-size: 16px; }
.plist-contact a { display: inline-flex; align-items: center; gap: 7px; min-height: 36px; color: #e9cf9a; text-decoration: none; }
.plist-close {
	position: fixed; top: 12px; right: 14px; min-height: 44px; padding: 0 16px; z-index: 2;
	border: 1px solid rgba(244,236,223,.32); border-radius: 999px; background: rgba(20,15,10,.6);
	color: #f4ecdf; font: 500 12px/1 Georgia, serif; letter-spacing: .16em; text-transform: uppercase; cursor: pointer;
}
.plist-grid { max-width: 1100px; margin: 0 auto; padding: 30px 20px 80px; display: grid; gap: 56px 40px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 440px), 1fr)); }
.plist-item img { display: block; width: 100%; height: auto; background: #241c15; box-shadow: 0 18px 40px rgba(0,0,0,.45); }
.plist-meta { margin: 18px 0 4px; font: 500 12px/1.4 Georgia, serif; letter-spacing: .24em; text-transform: uppercase; color: #e9cf9a; }
.plist-item h2 { margin: 0 0 10px; font-weight: 500; font-size: clamp(26px, 3vw, 34px); line-height: 1.1; }
.plist-item details summary { cursor: pointer; font-style: italic; font-size: 17px; opacity: .85; }
.plist-item details p { margin: 12px 0 0; white-space: pre-line; font-size: 18px; line-height: 1.6; color: rgba(244,236,223,.9); }
.plist-note { max-width: 640px; margin: 0 auto; padding: 0 20px; text-align: center; font-size: 16px; opacity: .75; }
`,Lr=null;function J_(e){if(Lr){Lr.hidden=!1,requestAnimationFrame(()=>Lr.classList.add("on"));return}let t=document.createElement("style");t.textContent=Z_,document.head.appendChild(t);let o=!Q_.isPhone;Lr=document.createElement("div"),Lr.className="plist",Lr.setAttribute("role","region"),Lr.setAttribute("aria-label","All paintings"),Lr.innerHTML=`
		${e?"":'<button type="button" class="plist-close">Back to the gallery</button>'}
		<header class="plist-head">
			<h1>Muzammil</h1>
			<p class="plist-motto">Every painting here<br>is a distance<br>I could not cross</p>
			${K_.line("plist-contact")}
		</header>
		${e?'<p class="plist-note">This device could not open the 3D gallery, so here are the paintings on their own.</p>':""}
		<main class="plist-grid">
			${Y_.map(r=>`
			<article class="plist-item" id="${Gi(r.slug)}">
				<img loading="lazy" decoding="async" alt="${Gi(r.title)}, ${Gi(m2(r))}"
					src="images/web/${Gi(r.slug)}${o?"":"-1024"}.webp"
					onerror="this.onerror=null;this.src='images/${Gi(r.file)}'">
				<p class="plist-meta">${Gi(m2(r))}</p>
				<h2>${Gi(r.title)}</h2>
				<details><summary>Read its story</summary>
					${String(r.description).split(/\n\s*\n/).map(a=>`<p>${Gi(a.trim())}</p>`).join("")}
				</details>
			</article>`).join("")}
		</main>`,["mousedown","pointerdown","click","wheel","touchstart","touchmove","keydown"].forEach(r=>Lr.addEventListener(r,a=>a.stopPropagation(),{passive:!0}));let n=Lr.querySelector(".plist-close");n&&n.addEventListener("click",g2),document.body.appendChild(Lr),requestAnimationFrame(()=>Lr.classList.add("on"))}function g2(){Lr&&(Lr.classList.remove("on"),setTimeout(()=>{Lr.hidden=!0},500),location.hash==="#list"&&history.replaceState(null,"",location.pathname+location.search))}x2.exports={show:J_,hide:g2}});var y2=pe((Nd,Rd)=>{(function(e,t){typeof Nd=="object"&&typeof Rd!="undefined"?Rd.exports=t():typeof define=="function"&&define.amd?define(t):e.Stats=t()})(Nd,function(){var e=function(){function t(u){return r.appendChild(u.dom),u}function o(u){for(var h=0;h<r.children.length;h++)r.children[h].style.display=h===u?"block":"none";n=u}var n=0,r=document.createElement("div");r.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",r.addEventListener("click",function(u){u.preventDefault(),o(++n%r.children.length)},!1);var a=(performance||Date).now(),i=a,s=0,c=t(new e.Panel("FPS","#0ff","#002")),l=t(new e.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var f=t(new e.Panel("MB","#f08","#201"));return o(0),{REVISION:16,dom:r,addPanel:t,showPanel:o,begin:function(){a=(performance||Date).now()},end:function(){s++;var u=(performance||Date).now();if(l.update(u-a,200),u>i+1e3&&(c.update(1e3*s/(u-i),100),i=u,s=0,f)){var h=performance.memory;f.update(h.usedJSHeapSize/1048576,h.jsHeapSizeLimit/1048576)}return u},update:function(){a=this.end()},domElement:r,setMode:o}};return e.Panel=function(t,o,n){var r=1/0,a=0,i=Math.round,s=i(window.devicePixelRatio||1),c=80*s,l=48*s,f=3*s,u=2*s,h=3*s,p=15*s,v=74*s,d=30*s,m=document.createElement("canvas");m.width=c,m.height=l,m.style.cssText="width:80px;height:48px";var g=m.getContext("2d");return g.font="bold "+9*s+"px Helvetica,Arial,sans-serif",g.textBaseline="top",g.fillStyle=n,g.fillRect(0,0,c,l),g.fillStyle=o,g.fillText(t,f,u),g.fillRect(h,p,v,d),g.fillStyle=n,g.globalAlpha=.9,g.fillRect(h,p,v,d),{dom:m,update:function(y,b){r=Math.min(r,y),a=Math.max(a,y),g.fillStyle=n,g.globalAlpha=1,g.fillRect(0,0,c,p),g.fillStyle=o,g.fillText(i(y)+" "+t+" ("+i(r)+"-"+i(a)+")",f,u),g.drawImage(m,h+s,p,v-s,d,h,p,v-s,d),g.fillRect(h+v-s,p,s,d),g.fillStyle=n,g.globalAlpha=.9,g.fillRect(h+v-s,p,s,i((1-y/b)*d))}}},e})});var b2=pe((Od,Pd)=>{(function(e,t){typeof Od=="object"&&typeof Pd!="undefined"?Pd.exports=t():typeof define=="function"&&define.amd?define(t):e.createREGL=t()})(Od,function(){"use strict";var e=function(x){return x instanceof Uint8Array||x instanceof Uint16Array||x instanceof Uint32Array||x instanceof Int8Array||x instanceof Int16Array||x instanceof Int32Array||x instanceof Float32Array||x instanceof Float64Array||x instanceof Uint8ClampedArray},t=function(x,A){for(var O=Object.keys(A),oe=0;oe<O.length;++oe)x[O[oe]]=A[O[oe]];return x},o=`
`;function n(x){return typeof atob!="undefined"?atob(x):"base64:"+x}function r(x){var A=new Error("(regl) "+x);throw console.error(A),A}function a(x,A){x||r(A)}function i(x){return x?": "+x:""}function s(x,A,O){x in A||r("unknown parameter ("+x+")"+i(O)+". possible values: "+Object.keys(A).join())}function c(x,A){e(x)||r("invalid parameter type"+i(A)+". must be a typed array")}function l(x,A){switch(A){case"number":return typeof x=="number";case"object":return typeof x=="object";case"string":return typeof x=="string";case"boolean":return typeof x=="boolean";case"function":return typeof x=="function";case"undefined":return typeof x=="undefined";case"symbol":return typeof x=="symbol"}}function f(x,A,O){l(x,A)||r("invalid parameter type"+i(O)+". expected "+A+", got "+typeof x)}function u(x,A){x>=0&&(x|0)===x||r("invalid parameter type, ("+x+")"+i(A)+". must be a nonnegative integer")}function h(x,A,O){A.indexOf(x)<0&&r("invalid value"+i(O)+". must be one of: "+A)}var p=["gl","canvas","container","attributes","pixelRatio","extensions","optionalExtensions","profile","onDone"];function v(x){Object.keys(x).forEach(function(A){p.indexOf(A)<0&&r('invalid regl constructor argument "'+A+'". must be one of '+p)})}function d(x,A){for(x=x+"";x.length<A;)x=" "+x;return x}function m(){this.name="unknown",this.lines=[],this.index={},this.hasErrors=!1}function g(x,A){this.number=x,this.line=A,this.errors=[]}function y(x,A,O){this.file=x,this.line=A,this.message=O}function b(){var x=new Error,A=(x.stack||x).toString(),O=/compileProcedure.*\n\s*at.*\((.*)\)/.exec(A);if(O)return O[1];var oe=/compileProcedure.*\n\s*at\s+(.*)(\n|$)/.exec(A);return oe?oe[1]:"unknown"}function k(){var x=new Error,A=(x.stack||x).toString(),O=/at REGLCommand.*\n\s+at.*\((.*)\)/.exec(A);if(O)return O[1];var oe=/at REGLCommand.*\n\s+at\s+(.*)\n/.exec(A);return oe?oe[1]:"unknown"}function w(x,A){var O=x.split(`
`),oe=1,he=0,ee={unknown:new m,0:new m};ee.unknown.name=ee[0].name=A||b(),ee.unknown.lines.push(new g(0,""));for(var re=0;re<O.length;++re){var we=O[re],Me=/^\s*#\s*(\w+)\s+(.+)\s*$/.exec(we);if(Me)switch(Me[1]){case"line":var Te=/(\d+)(\s+\d+)?/.exec(Me[2]);Te&&(oe=Te[1]|0,Te[2]&&(he=Te[2]|0,he in ee||(ee[he]=new m)));break;case"define":var Ee=/SHADER_NAME(_B64)?\s+(.*)$/.exec(Me[2]);Ee&&(ee[he].name=Ee[1]?n(Ee[2]):Ee[2]);break}ee[he].lines.push(new g(oe++,we))}return Object.keys(ee).forEach(function(ze){var Ge=ee[ze];Ge.lines.forEach(function(_e){Ge.index[_e.number]=_e})}),ee}function _(x){var A=[];return x.split(`
`).forEach(function(O){if(!(O.length<5)){var oe=/^ERROR:\s+(\d+):(\d+):\s*(.*)$/.exec(O);oe?A.push(new y(oe[1]|0,oe[2]|0,oe[3].trim())):O.length>0&&A.push(new y("unknown",0,O))}}),A}function S(x,A){A.forEach(function(O){var oe=x[O.file];if(oe){var he=oe.index[O.line];if(he){he.errors.push(O),oe.hasErrors=!0;return}}x.unknown.hasErrors=!0,x.unknown.lines[0].errors.push(O)})}function G(x,A,O,oe,he){if(!x.getShaderParameter(A,x.COMPILE_STATUS)){var ee=x.getShaderInfoLog(A),re=oe===x.FRAGMENT_SHADER?"fragment":"vertex";se(O,"string",re+" shader source must be a string",he);var we=w(O,he),Me=_(ee);S(we,Me),Object.keys(we).forEach(function(Te){var Ee=we[Te];if(!Ee.hasErrors)return;var ze=[""],Ge=[""];function _e(Ne,X){ze.push(Ne),Ge.push(X||"")}_e("file number "+Te+": "+Ee.name+`
`,"color:red;text-decoration:underline;font-weight:bold"),Ee.lines.forEach(function(Ne){if(Ne.errors.length>0){_e(d(Ne.number,4)+"|  ","background-color:yellow; font-weight:bold"),_e(Ne.line+o,"color:red; background-color:yellow; font-weight:bold");var X=0;Ne.errors.forEach(function(ae){var Ae=ae.message,je=/^\s*'(.*)'\s*:\s*(.*)$/.exec(Ae);if(je){var ge=je[1];switch(Ae=je[2],ge){case"assign":ge="=";break}X=Math.max(Ne.line.indexOf(ge,X),0)}else X=0;_e(d("| ",6)),_e(d("^^^",X+3)+o,"font-weight:bold"),_e(d("| ",6)),_e(Ae+o,"font-weight:bold")}),_e(d("| ",6)+o)}else _e(d(Ne.number,4)+"|  "),_e(Ne.line+o,"color:red")}),typeof document!="undefined"&&!window.chrome?(Ge[0]=ze.join("%c"),console.log.apply(console,Ge)):console.log(ze.join(""))}),a.raise("Error compiling "+re+" shader, "+we[0].name)}}function R(x,A,O,oe,he){if(!x.getProgramParameter(A,x.LINK_STATUS)){var ee=x.getProgramInfoLog(A),re=w(O,he),we=w(oe,he),Me='Error linking program with vertex shader, "'+we[0].name+'", and fragment shader "'+re[0].name+'"';typeof document!="undefined"?console.log("%c"+Me+o+"%c"+ee,"color:red;text-decoration:underline;font-weight:bold","color:red"):console.log(Me+o+ee),a.raise(Me)}}function q(x){x._commandRef=b()}function T(x,A,O,oe){q(x);function he(Me){return Me?oe.id(Me):0}x._fragId=he(x.static.frag),x._vertId=he(x.static.vert);function ee(Me,Te){Object.keys(Te).forEach(function(Ee){Me[oe.id(Ee)]=!0})}var re=x._uniformSet={};ee(re,A.static),ee(re,A.dynamic);var we=x._attributeSet={};ee(we,O.static),ee(we,O.dynamic),x._hasCount="count"in x.static||"count"in x.dynamic||"elements"in x.static||"elements"in x.dynamic}function B(x,A){var O=k();r(x+" in command "+(A||b())+(O==="unknown"?"":" called from "+O))}function P(x,A,O){x||B(A,O||b())}function H(x,A,O,oe){x in A||B("unknown parameter ("+x+")"+i(O)+". possible values: "+Object.keys(A).join(),oe||b())}function se(x,A,O,oe){l(x,A)||B("invalid parameter type"+i(O)+". expected "+A+", got "+typeof x,oe||b())}function Z(x){x()}function le(x,A,O){x.texture?h(x.texture._texture.internalformat,A,"unsupported texture format for attachment"):h(x.renderbuffer._renderbuffer.format,O,"unsupported renderbuffer format for attachment")}var ie=33071,ve=9728,Qe=9984,wt=9985,Fe=9986,st=9987,yt=5120,Bt=5121,Zt=5122,Oo=5123,Be=5124,ct=5125,pt=5126,Rt=32819,so=32820,zt=33635,mt=34042,ye=36193,ot={};ot[yt]=ot[Bt]=1,ot[Zt]=ot[Oo]=ot[ye]=ot[zt]=ot[Rt]=ot[so]=2,ot[Be]=ot[ct]=ot[pt]=ot[mt]=4;function Ct(x,A){return x===so||x===Rt||x===zt?2:x===mt?4:ot[x]*A}function ht(x){return!(x&x-1)&&!!x}function Xe(x,A,O){var oe,he=A.width,ee=A.height,re=A.channels;a(he>0&&he<=O.maxTextureSize&&ee>0&&ee<=O.maxTextureSize,"invalid texture shape"),(x.wrapS!==ie||x.wrapT!==ie)&&a(ht(he)&&ht(ee),"incompatible wrap mode for texture, both width and height must be power of 2"),A.mipmask===1?he!==1&&ee!==1&&a(x.minFilter!==Qe&&x.minFilter!==Fe&&x.minFilter!==wt&&x.minFilter!==st,"min filter requires mipmap"):(a(ht(he)&&ht(ee),"texture must be a square power of 2 to support mipmapping"),a(A.mipmask===(he<<1)-1,"missing or incomplete mipmap data")),A.type===pt&&(O.extensions.indexOf("oes_texture_float_linear")<0&&a(x.minFilter===ve&&x.magFilter===ve,"filter not supported, must enable oes_texture_float_linear"),a(!x.genMipmaps,"mipmap generation not supported with float textures"));var we=A.images;for(oe=0;oe<16;++oe)if(we[oe]){var Me=he>>oe,Te=ee>>oe;a(A.mipmask&1<<oe,"missing mipmap data");var Ee=we[oe];if(a(Ee.width===Me&&Ee.height===Te,"invalid shape for mip images"),a(Ee.format===A.format&&Ee.internalformat===A.internalformat&&Ee.type===A.type,"incompatible type for mip image"),!Ee.compressed)if(Ee.data){var ze=Math.ceil(Ct(Ee.type,re)*Me/Ee.unpackAlignment)*Ee.unpackAlignment;a(Ee.data.byteLength===ze*Te,"invalid data for image, buffer size is inconsistent with image format")}else Ee.element||Ee.copy}else x.genMipmaps||a((A.mipmask&1<<oe)===0,"extra mipmap data");A.compressed&&a(!x.genMipmaps,"mipmap generation for compressed images not supported")}function vo(x,A,O,oe){var he=x.width,ee=x.height,re=x.channels;a(he>0&&he<=oe.maxTextureSize&&ee>0&&ee<=oe.maxTextureSize,"invalid texture shape"),a(he===ee,"cube map must be square"),a(A.wrapS===ie&&A.wrapT===ie,"wrap mode not supported by cube map");for(var we=0;we<O.length;++we){var Me=O[we];a(Me.width===he&&Me.height===ee,"inconsistent cube map face shape"),A.genMipmaps&&(a(!Me.compressed,"can not generate mipmap for compressed textures"),a(Me.mipmask===1,"can not specify mipmaps and generate mipmaps"));for(var Te=Me.images,Ee=0;Ee<16;++Ee){var ze=Te[Ee];if(ze){var Ge=he>>Ee,_e=ee>>Ee;a(Me.mipmask&1<<Ee,"missing mipmap data"),a(ze.width===Ge&&ze.height===_e,"invalid shape for mip images"),a(ze.format===x.format&&ze.internalformat===x.internalformat&&ze.type===x.type,"incompatible type for mip image"),ze.compressed||(ze.data?a(ze.data.byteLength===Ge*_e*Math.max(Ct(ze.type,re),ze.unpackAlignment),"invalid data for image, buffer size is inconsistent with image format"):ze.element||ze.copy)}}}}var E=t(a,{optional:Z,raise:r,commandRaise:B,command:P,parameter:s,commandParameter:H,constructor:v,type:f,commandType:se,isTypedArray:c,nni:u,oneOf:h,shaderError:G,linkError:R,callSite:k,saveCommandRef:q,saveDrawInfo:T,framebufferFormat:le,guessCommand:b,texture2D:Xe,textureCube:vo}),ro=0,Xt=0,xo=5,Eo=6;function un(x,A){this.id=ro++,this.type=x,this.data=A}function wr(x){return x.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function Hn(x){if(x.length===0)return[];var A=x.charAt(0),O=x.charAt(x.length-1);if(x.length>1&&A===O&&(A==='"'||A==="'"))return['"'+wr(x.substr(1,x.length-2))+'"'];var oe=/\[(false|true|null|\d+|'[^']*'|"[^"]*")\]/.exec(x);if(oe)return Hn(x.substr(0,oe.index)).concat(Hn(oe[1])).concat(Hn(x.substr(oe.index+oe[0].length)));var he=x.split(".");if(he.length===1)return['"'+wr(x)+'"'];for(var ee=[],re=0;re<he.length;++re)ee=ee.concat(Hn(he[re]));return ee}function Ua(x){return"["+Hn(x).join("][")+"]"}function Ni(x,A){return new un(x,Ua(A+""))}function x0(x){return typeof x=="function"&&!x._reglType||x instanceof un}function J(x,A){if(typeof x=="function")return new un(Xt,x);if(typeof x=="number"||typeof x=="boolean")return new un(xo,x);if(Array.isArray(x))return new un(Eo,x.map((O,oe)=>J(O,A+"["+oe+"]")));if(x instanceof un)return x;E(!1,"invalid option type in uniform "+A)}var Re={DynamicVariable:un,define:Ni,isDynamic:x0,unbox:J,accessor:Ua},De={next:typeof requestAnimationFrame=="function"?function(x){return requestAnimationFrame(x)}:function(x){return setTimeout(x,16)},cancel:typeof cancelAnimationFrame=="function"?function(x){return cancelAnimationFrame(x)}:clearTimeout},Ce=typeof performance!="undefined"&&performance.now?function(){return performance.now()}:function(){return+new Date};function it(){var x={"":0},A=[""];return{id:function(O){var oe=x[O];return oe||(oe=x[O]=A.length,A.push(O),oe)},str:function(O){return A[O]}}}function Et(x,A,O){var oe=document.createElement("canvas");t(oe.style,{border:0,margin:0,padding:0,top:0,left:0}),x.appendChild(oe),x===document.body&&(oe.style.position="absolute",t(x.style,{margin:0,padding:0}));function he(){var we=window.innerWidth,Me=window.innerHeight;if(x!==document.body){var Te=x.getBoundingClientRect();we=Te.right-Te.left,Me=Te.bottom-Te.top}oe.width=O*we,oe.height=O*Me,t(oe.style,{width:we+"px",height:Me+"px"})}var ee;x!==document.body&&typeof ResizeObserver=="function"?(ee=new ResizeObserver(function(){setTimeout(he)}),ee.observe(x)):window.addEventListener("resize",he,!1);function re(){ee?ee.disconnect():window.removeEventListener("resize",he),x.removeChild(oe)}return he(),{canvas:oe,onDestroy:re}}function _t(x,A){function O(oe){try{return x.getContext(oe,A)}catch(he){return null}}return O("webgl")||O("experimental-webgl")||O("webgl-experimental")}function ut(x){return typeof x.nodeName=="string"&&typeof x.appendChild=="function"&&typeof x.getBoundingClientRect=="function"}function Ot(x){return typeof x.drawArrays=="function"||typeof x.drawElements=="function"}function gt(x){return typeof x=="string"?x.split():(E(Array.isArray(x),"invalid extension array"),x)}function jt(x){return typeof x=="string"?(E(typeof document!="undefined","not supported outside of DOM"),document.querySelector(x)):x}function Mt(x){var A=x||{},O,oe,he,ee,re={},we=[],Me=[],Te=typeof window=="undefined"?1:window.devicePixelRatio,Ee=!1,ze=function(Ne){Ne&&E.raise(Ne)},Ge=function(){};if(typeof A=="string"?(E(typeof document!="undefined","selector queries only supported in DOM enviroments"),O=document.querySelector(A),E(O,"invalid query string for element")):typeof A=="object"?ut(A)?O=A:Ot(A)?(ee=A,he=ee.canvas):(E.constructor(A),"gl"in A?ee=A.gl:"canvas"in A?he=jt(A.canvas):"container"in A&&(oe=jt(A.container)),"attributes"in A&&(re=A.attributes,E.type(re,"object","invalid context attributes")),"extensions"in A&&(we=gt(A.extensions)),"optionalExtensions"in A&&(Me=gt(A.optionalExtensions)),"onDone"in A&&(E.type(A.onDone,"function","invalid or missing onDone callback"),ze=A.onDone),"profile"in A&&(Ee=!!A.profile),"pixelRatio"in A&&(Te=+A.pixelRatio,E(Te>0,"invalid pixel ratio"))):E.raise("invalid arguments to regl"),O&&(O.nodeName.toLowerCase()==="canvas"?he=O:oe=O),!ee){if(!he){E(typeof document!="undefined","must manually specify webgl context outside of DOM environments");var _e=Et(oe||document.body,ze,Te);if(!_e)return null;he=_e.canvas,Ge=_e.onDestroy}re.premultipliedAlpha===void 0&&(re.premultipliedAlpha=!0),ee=_t(he,re)}return ee?{gl:ee,canvas:he,container:oe,extensions:we,optionalExtensions:Me,pixelRatio:Te,profile:Ee,onDone:ze,onDestroy:Ge}:(Ge(),ze("webgl not supported, try upgrading your browser or graphics drivers http://get.webgl.org"),null)}function St(x,A){var O={};function oe(re){E.type(re,"string","extension name must be string");var we=re.toLowerCase(),Me;try{Me=O[we]=x.getExtension(we)}catch(Te){}return!!Me}for(var he=0;he<A.extensions.length;++he){var ee=A.extensions[he];if(!oe(ee))return A.onDestroy(),A.onDone('"'+ee+'" extension is not supported by the current WebGL context, try upgrading your system or a different browser'),null}return A.optionalExtensions.forEach(oe),{extensions:O,restore:function(){Object.keys(O).forEach(function(re){if(O[re]&&!oe(re))throw new Error("(regl): error restoring extension "+re)})}}}function Wt(x,A){for(var O=Array(x),oe=0;oe<x;++oe)O[oe]=A(oe);return O}var dt=5120,to=5121,_o=5122,xt=5123,Po=5124,ha=5125,ci=5126;function Jt(x){for(var A=16;A<=1<<28;A*=16)if(x<=A)return A;return 0}function co(x){var A,O;return A=(x>65535)<<4,x>>>=A,O=(x>255)<<3,x>>>=O,A|=O,O=(x>15)<<2,x>>>=O,A|=O,O=(x>3)<<1,x>>>=O,A|=O,A|x>>1}function zn(){var x=Wt(8,function(){return[]});function A(ee){var re=Jt(ee),we=x[co(re)>>2];return we.length>0?we.pop():new ArrayBuffer(re)}function O(ee){x[co(ee.byteLength)>>2].push(ee)}function oe(ee,re){var we=null;switch(ee){case dt:we=new Int8Array(A(re),0,re);break;case to:we=new Uint8Array(A(re),0,re);break;case _o:we=new Int16Array(A(2*re),0,re);break;case xt:we=new Uint16Array(A(2*re),0,re);break;case Po:we=new Int32Array(A(4*re),0,re);break;case ha:we=new Uint32Array(A(4*re),0,re);break;case ci:we=new Float32Array(A(4*re),0,re);break;default:return null}return we.length!==re?we.subarray(0,re):we}function he(ee){O(ee.buffer)}return{alloc:A,free:O,allocType:oe,freeType:he}}var V=zn();V.zero=zn();var de=3408,Ue=3410,nt=3411,rt=3412,Yo=3413,Cn=3414,_r=3415,jo=33901,$r=33902,Jo=3379,So=3386,rn=34921,Co=36347,Bn=36348,kr=35661,lr=35660,an=34930,fr=36349,Mr=34076,Qn=34024,lo=7936,Ko=7937,ua=7938,xs=35724,Wa=34047,ys=36063,vf=34852,Ri=3553,y0=34067,Gc=34069,Lu=33984,li=6408,$c=5126,pr=5121,qc=36160,bs=36053,gw=36064,xw=16384,yw=function(x,A){var O=1;A.ext_texture_filter_anisotropic&&(O=x.getParameter(Wa));var oe=1,he=1;A.webgl_draw_buffers&&(oe=x.getParameter(vf),he=x.getParameter(ys));var ee=!!A.oes_texture_float;if(ee){var re=x.createTexture();x.bindTexture(Ri,re),x.texImage2D(Ri,0,li,1,1,0,li,$c,null);var we=x.createFramebuffer();if(x.bindFramebuffer(qc,we),x.framebufferTexture2D(qc,gw,Ri,re,0),x.bindTexture(Ri,null),x.checkFramebufferStatus(qc)!==bs)ee=!1;else{x.viewport(0,0,1,1),x.clearColor(1,0,0,1),x.clear(xw);var Me=V.allocType($c,4);x.readPixels(0,0,1,1,li,$c,Me),x.getError()?ee=!1:(x.deleteFramebuffer(we),x.deleteTexture(re),ee=Me[0]===1),V.freeType(Me)}}var Te=typeof navigator!="undefined"&&(/MSIE/.test(navigator.userAgent)||/Trident\//.test(navigator.appVersion)||/Edge/.test(navigator.userAgent)),Ee=!0;if(!Te){var ze=x.createTexture(),Ge=V.allocType(pr,36);x.activeTexture(Lu),x.bindTexture(y0,ze),x.texImage2D(Gc,0,li,3,3,0,li,pr,Ge),V.freeType(Ge),x.bindTexture(y0,null),x.deleteTexture(ze),Ee=!x.getError()}return{colorBits:[x.getParameter(Ue),x.getParameter(nt),x.getParameter(rt),x.getParameter(Yo)],depthBits:x.getParameter(Cn),stencilBits:x.getParameter(_r),subpixelBits:x.getParameter(de),extensions:Object.keys(A).filter(function(_e){return!!A[_e]}),maxAnisotropic:O,maxDrawbuffers:oe,maxColorAttachments:he,pointSizeDims:x.getParameter(jo),lineWidthDims:x.getParameter($r),maxViewportDims:x.getParameter(So),maxCombinedTextureUnits:x.getParameter(kr),maxCubeMapSize:x.getParameter(Mr),maxRenderbufferSize:x.getParameter(Qn),maxTextureUnits:x.getParameter(an),maxTextureSize:x.getParameter(Jo),maxAttributes:x.getParameter(rn),maxVertexUniforms:x.getParameter(Co),maxVertexTextureUnits:x.getParameter(lr),maxVaryingVectors:x.getParameter(Bn),maxFragmentUniforms:x.getParameter(fr),glsl:x.getParameter(xs),renderer:x.getParameter(Ko),vendor:x.getParameter(lo),version:x.getParameter(ua),readFloat:ee,npotTextureCube:Ee}};function Ta(x){return!!x&&typeof x=="object"&&Array.isArray(x.shape)&&Array.isArray(x.stride)&&typeof x.offset=="number"&&x.shape.length===x.stride.length&&(Array.isArray(x.data)||e(x.data))}var Qr=function(x){return Object.keys(x).map(function(A){return x[A]})},mf={shape:kw,flatten:_w};function bw(x,A,O){for(var oe=0;oe<A;++oe)O[oe]=x[oe]}function ww(x,A,O,oe){for(var he=0,ee=0;ee<A;++ee)for(var re=x[ee],we=0;we<O;++we)oe[he++]=re[we]}function iv(x,A,O,oe,he,ee){for(var re=ee,we=0;we<A;++we)for(var Me=x[we],Te=0;Te<O;++Te)for(var Ee=Me[Te],ze=0;ze<oe;++ze)he[re++]=Ee[ze]}function sv(x,A,O,oe,he){for(var ee=1,re=O+1;re<A.length;++re)ee*=A[re];var we=A[O];if(A.length-O===4){var Me=A[O+1],Te=A[O+2],Ee=A[O+3];for(re=0;re<we;++re)iv(x[re],Me,Te,Ee,oe,he),he+=ee}else for(re=0;re<we;++re)sv(x[re],A,O+1,oe,he),he+=ee}function _w(x,A,O,oe){var he=1;if(A.length)for(var ee=0;ee<A.length;++ee)he*=A[ee];else he=0;var re=oe||V.allocType(O,he);switch(A.length){case 0:break;case 1:bw(x,A[0],re);break;case 2:ww(x,A[0],A[1],re);break;case 3:iv(x,A[0],A[1],A[2],re,0);break;default:sv(x,A,0,re,0)}return re}function kw(x){for(var A=[],O=x;O.length;O=O[0])A.push(O.length);return A}var zu={"[object Int8Array]":5120,"[object Int16Array]":5122,"[object Int32Array]":5124,"[object Uint8Array]":5121,"[object Uint8ClampedArray]":5121,"[object Uint16Array]":5123,"[object Uint32Array]":5125,"[object Float32Array]":5126,"[object Float64Array]":5121,"[object ArrayBuffer]":5121},Mw=5120,Ew=5122,Sw=5124,Aw=5121,Tw=5123,Lw=5125,zw=5126,Cw=5126,ws={int8:Mw,int16:Ew,int32:Sw,uint8:Aw,uint16:Tw,uint32:Lw,float:zw,float32:Cw},Nw=35048,Rw=35040,gf={dynamic:Nw,stream:Rw,static:35044},Cu=mf.flatten,cv=mf.shape,lv=35044,Ow=35040,Nu=5121,Ru=5126,Oi=[];Oi[5120]=1,Oi[5122]=2,Oi[5124]=4,Oi[5121]=1,Oi[5123]=2,Oi[5125]=4,Oi[5126]=4;function xf(x){return zu[Object.prototype.toString.call(x)]|0}function fv(x,A){for(var O=0;O<A.length;++O)x[O]=A[O]}function hv(x,A,O,oe,he,ee,re){for(var we=0,Me=0;Me<O;++Me)for(var Te=0;Te<oe;++Te)x[we++]=A[he*Me+ee*Te+re]}function Pw(x,A,O,oe){var he=0,ee={};function re(X){this.id=he++,this.buffer=x.createBuffer(),this.type=X,this.usage=lv,this.byteLength=0,this.dimension=1,this.dtype=Nu,this.persistentData=null,O.profile&&(this.stats={size:0})}re.prototype.bind=function(){x.bindBuffer(this.type,this.buffer)},re.prototype.destroy=function(){Ge(this)};var we=[];function Me(X,ae){var Ae=we.pop();return Ae||(Ae=new re(X)),Ae.bind(),ze(Ae,ae,Ow,0,1,!1),Ae}function Te(X){we.push(X)}function Ee(X,ae,Ae){X.byteLength=ae.byteLength,x.bufferData(X.type,ae,Ae)}function ze(X,ae,Ae,je,ge,We){var be;if(X.usage=Ae,Array.isArray(ae)){if(X.dtype=je||Ru,ae.length>0){var Oe;if(Array.isArray(ae[0])){be=cv(ae);for(var xe=1,Pe=1;Pe<be.length;++Pe)xe*=be[Pe];X.dimension=xe,Oe=Cu(ae,be,X.dtype),Ee(X,Oe,Ae),We?X.persistentData=Oe:V.freeType(Oe)}else if(typeof ae[0]=="number"){X.dimension=ge;var vt=V.allocType(X.dtype,ae.length);fv(vt,ae),Ee(X,vt,Ae),We?X.persistentData=vt:V.freeType(vt)}else e(ae[0])?(X.dimension=ae[0].length,X.dtype=je||xf(ae[0])||Ru,Oe=Cu(ae,[ae.length,ae[0].length],X.dtype),Ee(X,Oe,Ae),We?X.persistentData=Oe:V.freeType(Oe)):E.raise("invalid buffer data")}}else if(e(ae))X.dtype=je||xf(ae),X.dimension=ge,Ee(X,ae,Ae),We&&(X.persistentData=new Uint8Array(new Uint8Array(ae.buffer)));else if(Ta(ae)){be=ae.shape;var Nt=ae.stride,$e=ae.offset,Le=0,me=0,Tt=0,$t=0;be.length===1?(Le=be[0],me=1,Tt=Nt[0],$t=0):be.length===2?(Le=be[0],me=be[1],Tt=Nt[0],$t=Nt[1]):E.raise("invalid shape"),X.dtype=je||xf(ae.data)||Ru,X.dimension=me;var Ze=V.allocType(X.dtype,Le*me);hv(Ze,ae.data,Le,me,Tt,$t,$e),Ee(X,Ze,Ae),We?X.persistentData=Ze:V.freeType(Ze)}else ae instanceof ArrayBuffer?(X.dtype=Nu,X.dimension=ge,Ee(X,ae,Ae),We&&(X.persistentData=new Uint8Array(new Uint8Array(ae)))):E.raise("invalid buffer data")}function Ge(X){A.bufferCount--,oe(X);var ae=X.buffer;E(ae,"buffer must not be deleted already"),x.deleteBuffer(ae),X.buffer=null,delete ee[X.id]}function _e(X,ae,Ae,je){A.bufferCount++;var ge=new re(ae);ee[ge.id]=ge;function We(xe){var Pe=lv,vt=null,Nt=0,$e=0,Le=1;return Array.isArray(xe)||e(xe)||Ta(xe)||xe instanceof ArrayBuffer?vt=xe:typeof xe=="number"?Nt=xe|0:xe&&(E.type(xe,"object","buffer arguments must be an object, a number or an array"),"data"in xe&&(E(vt===null||Array.isArray(vt)||e(vt)||Ta(vt),"invalid data for buffer"),vt=xe.data),"usage"in xe&&(E.parameter(xe.usage,gf,"invalid buffer usage"),Pe=gf[xe.usage]),"type"in xe&&(E.parameter(xe.type,ws,"invalid buffer type"),$e=ws[xe.type]),"dimension"in xe&&(E.type(xe.dimension,"number","invalid dimension"),Le=xe.dimension|0),"length"in xe&&(E.nni(Nt,"buffer length must be a nonnegative integer"),Nt=xe.length|0)),ge.bind(),vt?ze(ge,vt,Pe,$e,Le,je):(Nt&&x.bufferData(ge.type,Nt,Pe),ge.dtype=$e||Nu,ge.usage=Pe,ge.dimension=Le,ge.byteLength=Nt),O.profile&&(ge.stats.size=ge.byteLength*Oi[ge.dtype]),We}function be(xe,Pe){E(Pe+xe.byteLength<=ge.byteLength,"invalid buffer subdata call, buffer is too small.  Can't write data of size "+xe.byteLength+" starting from offset "+Pe+" to a buffer of size "+ge.byteLength),x.bufferSubData(ge.type,Pe,xe)}function Oe(xe,Pe){var vt=(Pe||0)|0,Nt;if(ge.bind(),e(xe)||xe instanceof ArrayBuffer)be(xe,vt);else if(Array.isArray(xe)){if(xe.length>0)if(typeof xe[0]=="number"){var $e=V.allocType(ge.dtype,xe.length);fv($e,xe),be($e,vt),V.freeType($e)}else if(Array.isArray(xe[0])||e(xe[0])){Nt=cv(xe);var Le=Cu(xe,Nt,ge.dtype);be(Le,vt),V.freeType(Le)}else E.raise("invalid buffer data")}else if(Ta(xe)){Nt=xe.shape;var me=xe.stride,Tt=0,$t=0,Ze=0,Yt=0;Nt.length===1?(Tt=Nt[0],$t=1,Ze=me[0],Yt=0):Nt.length===2?(Tt=Nt[0],$t=Nt[1],Ze=me[0],Yt=me[1]):E.raise("invalid shape");var Pt=Array.isArray(xe.data)?ge.dtype:xf(xe.data),Ut=V.allocType(Pt,Tt*$t);hv(Ut,xe.data,Tt,$t,Ze,Yt,xe.offset),be(Ut,vt),V.freeType(Ut)}else E.raise("invalid data for buffer subdata");return We}return Ae||We(X),We._reglType="buffer",We._buffer=ge,We.subdata=Oe,O.profile&&(We.stats=ge.stats),We.destroy=function(){Ge(ge)},We}function Ne(){Qr(ee).forEach(function(X){X.buffer=x.createBuffer(),x.bindBuffer(X.type,X.buffer),x.bufferData(X.type,X.persistentData||X.byteLength,X.usage)})}return O.profile&&(A.getTotalBufferSize=function(){var X=0;return Object.keys(ee).forEach(function(ae){X+=ee[ae].stats.size}),X}),{create:_e,createStream:Me,destroyStream:Te,clear:function(){Qr(ee).forEach(Ge),we.forEach(Ge)},getBuffer:function(X){return X&&X._buffer instanceof re?X._buffer:null},restore:Ne,_initBuffer:ze}}var Iw=0,Fw=0,Dw=1,Gw=1,$w=4,qw=4,b0={points:Iw,point:Fw,lines:Dw,line:Gw,triangles:$w,triangle:qw,"line loop":2,"line strip":3,"triangle strip":5,"triangle fan":6},Hw=0,Bw=1,Hc=4,jw=5120,w0=5121,uv=5122,_0=5123,dv=5124,_s=5125,Ou=34963,Uw=35040,Ww=35044;function Vw(x,A,O,oe){var he={},ee=0,re={uint8:w0,uint16:_0};A.oes_element_index_uint&&(re.uint32=_s);function we(Ne){this.id=ee++,he[this.id]=this,this.buffer=Ne,this.primType=Hc,this.vertCount=0,this.type=0}we.prototype.bind=function(){this.buffer.bind()};var Me=[];function Te(Ne){var X=Me.pop();return X||(X=new we(O.create(null,Ou,!0,!1)._buffer)),ze(X,Ne,Uw,-1,-1,0,0),X}function Ee(Ne){Me.push(Ne)}function ze(Ne,X,ae,Ae,je,ge,We){Ne.buffer.bind();var be;if(X){var Oe=We;!We&&(!e(X)||Ta(X)&&!e(X.data))&&(Oe=A.oes_element_index_uint?_s:_0),O._initBuffer(Ne.buffer,X,ae,Oe,3)}else x.bufferData(Ou,ge,ae),Ne.buffer.dtype=be||w0,Ne.buffer.usage=ae,Ne.buffer.dimension=3,Ne.buffer.byteLength=ge;if(be=We,!We){switch(Ne.buffer.dtype){case w0:case jw:be=w0;break;case _0:case uv:be=_0;break;case _s:case dv:be=_s;break;default:E.raise("unsupported type for element array")}Ne.buffer.dtype=be}Ne.type=be,E(be!==_s||!!A.oes_element_index_uint,"32 bit element buffers not supported, enable oes_element_index_uint first");var xe=je;xe<0&&(xe=Ne.buffer.byteLength,be===_0?xe>>=1:be===_s&&(xe>>=2)),Ne.vertCount=xe;var Pe=Ae;if(Ae<0){Pe=Hc;var vt=Ne.buffer.dimension;vt===1&&(Pe=Hw),vt===2&&(Pe=Bw),vt===3&&(Pe=Hc)}Ne.primType=Pe}function Ge(Ne){oe.elementsCount--,E(Ne.buffer!==null,"must not double destroy elements"),delete he[Ne.id],Ne.buffer.destroy(),Ne.buffer=null}function _e(Ne,X){var ae=O.create(null,Ou,!0),Ae=new we(ae._buffer);oe.elementsCount++;function je(ge){if(!ge)ae(),Ae.primType=Hc,Ae.vertCount=0,Ae.type=w0;else if(typeof ge=="number")ae(ge),Ae.primType=Hc,Ae.vertCount=ge|0,Ae.type=w0;else{var We=null,be=Ww,Oe=-1,xe=-1,Pe=0,vt=0;Array.isArray(ge)||e(ge)||Ta(ge)?We=ge:(E.type(ge,"object","invalid arguments for elements"),"data"in ge&&(We=ge.data,E(Array.isArray(We)||e(We)||Ta(We),"invalid data for element buffer")),"usage"in ge&&(E.parameter(ge.usage,gf,"invalid element buffer usage"),be=gf[ge.usage]),"primitive"in ge&&(E.parameter(ge.primitive,b0,"invalid element buffer primitive"),Oe=b0[ge.primitive]),"count"in ge&&(E(typeof ge.count=="number"&&ge.count>=0,"invalid vertex count for elements"),xe=ge.count|0),"type"in ge&&(E.parameter(ge.type,re,"invalid buffer type"),vt=re[ge.type]),"length"in ge?Pe=ge.length|0:(Pe=xe,vt===_0||vt===uv?Pe*=2:(vt===_s||vt===dv)&&(Pe*=4))),ze(Ae,We,be,Oe,xe,Pe,vt)}return je}return je(Ne),je._reglType="elements",je._elements=Ae,je.subdata=function(ge,We){return ae.subdata(ge,We),je},je.destroy=function(){Ge(Ae)},je}return{create:_e,createStream:Te,destroyStream:Ee,getElements:function(Ne){return typeof Ne=="function"&&Ne._elements instanceof we?Ne._elements:null},clear:function(){Qr(he).forEach(Ge)}}}var pv=new Float32Array(1),Xw=new Uint32Array(pv.buffer),Yw=5123;function vv(x){for(var A=V.allocType(Yw,x.length),O=0;O<x.length;++O)if(isNaN(x[O]))A[O]=65535;else if(x[O]===1/0)A[O]=31744;else if(x[O]===-1/0)A[O]=64512;else{pv[0]=x[O];var oe=Xw[0],he=oe>>>31<<15,ee=(oe<<1>>>24)-127,re=oe>>13&1023;if(ee<-24)A[O]=he;else if(ee<-14){var we=-14-ee;A[O]=he+(re+1024>>we)}else ee>15?A[O]=he+31744:A[O]=he+(ee+15<<10)+re}return A}function sn(x){return Array.isArray(x)||e(x)}var mv=function(x){return!(x&x-1)&&!!x},Kw=34467,Va=3553,Pu=34067,yf=34069,ks=6408,Iu=6406,bf=6407,Bc=6409,wf=6410,gv=32854,Fu=32855,xv=36194,Qw=32819,Zw=32820,Jw=33635,e4=34042,Du=6402,_f=34041,Gu=35904,$u=35906,k0=36193,qu=33776,Hu=33777,Bu=33778,ju=33779,yv=35986,bv=35987,wv=34798,_v=35840,kv=35841,Mv=35842,Ev=35843,Sv=36196,M0=5121,Uu=5123,Wu=5125,jc=5126,t4=10242,o4=10243,n4=10497,Vu=33071,r4=33648,a4=10240,i4=10241,Xu=9728,s4=9729,Yu=9984,Av=9985,Tv=9986,Ku=9987,c4=33170,kf=4352,l4=4353,f4=4354,h4=34046,u4=3317,d4=37440,p4=37441,v4=37443,Lv=37444,Uc=33984,m4=[Yu,Tv,Av,Ku],Mf=[0,Bc,wf,bf,ks],da={};da[Bc]=da[Iu]=da[Du]=1,da[_f]=da[wf]=2,da[bf]=da[Gu]=3,da[ks]=da[$u]=4;function E0(x){return"[object "+x+"]"}var zv=E0("HTMLCanvasElement"),Cv=E0("OffscreenCanvas"),Nv=E0("CanvasRenderingContext2D"),Rv=E0("ImageBitmap"),Ov=E0("HTMLImageElement"),Pv=E0("HTMLVideoElement"),g4=Object.keys(zu).concat([zv,Cv,Nv,Rv,Ov,Pv]),S0=[];S0[M0]=1,S0[jc]=4,S0[k0]=2,S0[Uu]=2,S0[Wu]=4;var Zn=[];Zn[gv]=2,Zn[Fu]=2,Zn[xv]=2,Zn[_f]=4,Zn[qu]=.5,Zn[Hu]=.5,Zn[Bu]=1,Zn[ju]=1,Zn[yv]=.5,Zn[bv]=1,Zn[wv]=1,Zn[_v]=.5,Zn[kv]=.25,Zn[Mv]=.5,Zn[Ev]=.25,Zn[Sv]=.5;function Iv(x){return Array.isArray(x)&&(x.length===0||typeof x[0]=="number")}function Fv(x){if(!Array.isArray(x))return!1;var A=x.length;return!(A===0||!sn(x[0]))}function Ms(x){return Object.prototype.toString.call(x)}function Dv(x){return Ms(x)===zv}function Gv(x){return Ms(x)===Cv}function x4(x){return Ms(x)===Nv}function y4(x){return Ms(x)===Rv}function b4(x){return Ms(x)===Ov}function w4(x){return Ms(x)===Pv}function Qu(x){if(!x)return!1;var A=Ms(x);return g4.indexOf(A)>=0?!0:Iv(x)||Fv(x)||Ta(x)}function $v(x){return zu[Object.prototype.toString.call(x)]|0}function _4(x,A){var O=A.length;switch(x.type){case M0:case Uu:case Wu:case jc:var oe=V.allocType(x.type,O);oe.set(A),x.data=oe;break;case k0:x.data=vv(A);break;default:E.raise("unsupported texture type, must specify a typed array")}}function qv(x,A){return V.allocType(x.type===k0?jc:x.type,A)}function Hv(x,A){x.type===k0?(x.data=vv(A),V.freeType(A)):x.data=A}function k4(x,A,O,oe,he,ee){for(var re=x.width,we=x.height,Me=x.channels,Te=re*we*Me,Ee=qv(x,Te),ze=0,Ge=0;Ge<we;++Ge)for(var _e=0;_e<re;++_e)for(var Ne=0;Ne<Me;++Ne)Ee[ze++]=A[O*_e+oe*Ge+he*Ne+ee];Hv(x,Ee)}function Ef(x,A,O,oe,he,ee){var re;if(typeof Zn[x]!="undefined"?re=Zn[x]:re=da[x]*S0[A],ee&&(re*=6),he){for(var we=0,Me=O;Me>=1;)we+=re*Me*Me,Me/=2;return we}else return re*O*oe}function M4(x,A,O,oe,he,ee,re){var we={"don't care":kf,"dont care":kf,nice:f4,fast:l4},Me={repeat:n4,clamp:Vu,mirror:r4},Te={nearest:Xu,linear:s4},Ee=t({mipmap:Ku,"nearest mipmap nearest":Yu,"linear mipmap nearest":Av,"nearest mipmap linear":Tv,"linear mipmap linear":Ku},Te),ze={none:0,browser:Lv},Ge={uint8:M0,rgba4:Qw,rgb565:Jw,"rgb5 a1":Zw},_e={alpha:Iu,luminance:Bc,"luminance alpha":wf,rgb:bf,rgba:ks,rgba4:gv,"rgb5 a1":Fu,rgb565:xv},Ne={};A.ext_srgb&&(_e.srgb=Gu,_e.srgba=$u),A.oes_texture_float&&(Ge.float32=Ge.float=jc),A.oes_texture_half_float&&(Ge.float16=Ge["half float"]=k0),A.webgl_depth_texture&&(t(_e,{depth:Du,"depth stencil":_f}),t(Ge,{uint16:Uu,uint32:Wu,"depth stencil":e4})),A.webgl_compressed_texture_s3tc&&t(Ne,{"rgb s3tc dxt1":qu,"rgba s3tc dxt1":Hu,"rgba s3tc dxt3":Bu,"rgba s3tc dxt5":ju}),A.webgl_compressed_texture_atc&&t(Ne,{"rgb atc":yv,"rgba atc explicit alpha":bv,"rgba atc interpolated alpha":wv}),A.webgl_compressed_texture_pvrtc&&t(Ne,{"rgb pvrtc 4bppv1":_v,"rgb pvrtc 2bppv1":kv,"rgba pvrtc 4bppv1":Mv,"rgba pvrtc 2bppv1":Ev}),A.webgl_compressed_texture_etc1&&(Ne["rgb etc1"]=Sv);var X=Array.prototype.slice.call(x.getParameter(Kw));Object.keys(Ne).forEach(function(N){var ne=Ne[N];X.indexOf(ne)>=0&&(_e[N]=ne)});var ae=Object.keys(_e);O.textureFormats=ae;var Ae=[];Object.keys(_e).forEach(function(N){var ne=_e[N];Ae[ne]=N});var je=[];Object.keys(Ge).forEach(function(N){var ne=Ge[N];je[ne]=N});var ge=[];Object.keys(Te).forEach(function(N){var ne=Te[N];ge[ne]=N});var We=[];Object.keys(Ee).forEach(function(N){var ne=Ee[N];We[ne]=N});var be=[];Object.keys(Me).forEach(function(N){var ne=Me[N];be[ne]=N});var Oe=ae.reduce(function(N,ne){var Q=_e[ne];return Q===Bc||Q===Iu||Q===Bc||Q===wf||Q===Du||Q===_f||A.ext_srgb&&(Q===Gu||Q===$u)?N[Q]=Q:Q===Fu||ne.indexOf("rgba")>=0?N[Q]=ks:N[Q]=bf,N},{});function xe(){this.internalformat=ks,this.format=ks,this.type=M0,this.compressed=!1,this.premultiplyAlpha=!1,this.flipY=!1,this.unpackAlignment=1,this.colorSpace=Lv,this.width=0,this.height=0,this.channels=0}function Pe(N,ne){N.internalformat=ne.internalformat,N.format=ne.format,N.type=ne.type,N.compressed=ne.compressed,N.premultiplyAlpha=ne.premultiplyAlpha,N.flipY=ne.flipY,N.unpackAlignment=ne.unpackAlignment,N.colorSpace=ne.colorSpace,N.width=ne.width,N.height=ne.height,N.channels=ne.channels}function vt(N,ne){if(!(typeof ne!="object"||!ne)){if("premultiplyAlpha"in ne&&(E.type(ne.premultiplyAlpha,"boolean","invalid premultiplyAlpha"),N.premultiplyAlpha=ne.premultiplyAlpha),"flipY"in ne&&(E.type(ne.flipY,"boolean","invalid texture flip"),N.flipY=ne.flipY),"alignment"in ne&&(E.oneOf(ne.alignment,[1,2,4,8],"invalid texture unpack alignment"),N.unpackAlignment=ne.alignment),"colorSpace"in ne&&(E.parameter(ne.colorSpace,ze,"invalid colorSpace"),N.colorSpace=ze[ne.colorSpace]),"type"in ne){var Q=ne.type;E(A.oes_texture_float||!(Q==="float"||Q==="float32"),"you must enable the OES_texture_float extension in order to use floating point textures."),E(A.oes_texture_half_float||!(Q==="half float"||Q==="float16"),"you must enable the OES_texture_half_float extension in order to use 16-bit floating point textures."),E(A.webgl_depth_texture||!(Q==="uint16"||Q==="uint32"||Q==="depth stencil"),"you must enable the WEBGL_depth_texture extension in order to use depth/stencil textures."),E.parameter(Q,Ge,"invalid texture type"),N.type=Ge[Q]}var Ye=N.width,Kt=N.height,z=N.channels,M=!1;"shape"in ne?(E(Array.isArray(ne.shape)&&ne.shape.length>=2,"shape must be an array"),Ye=ne.shape[0],Kt=ne.shape[1],ne.shape.length===3&&(z=ne.shape[2],E(z>0&&z<=4,"invalid number of channels"),M=!0),E(Ye>=0&&Ye<=O.maxTextureSize,"invalid width"),E(Kt>=0&&Kt<=O.maxTextureSize,"invalid height")):("radius"in ne&&(Ye=Kt=ne.radius,E(Ye>=0&&Ye<=O.maxTextureSize,"invalid radius")),"width"in ne&&(Ye=ne.width,E(Ye>=0&&Ye<=O.maxTextureSize,"invalid width")),"height"in ne&&(Kt=ne.height,E(Kt>=0&&Kt<=O.maxTextureSize,"invalid height")),"channels"in ne&&(z=ne.channels,E(z>0&&z<=4,"invalid number of channels"),M=!0)),N.width=Ye|0,N.height=Kt|0,N.channels=z|0;var F=!1;if("format"in ne){var W=ne.format;E(A.webgl_depth_texture||!(W==="depth"||W==="depth stencil"),"you must enable the WEBGL_depth_texture extension in order to use depth/stencil textures."),E.parameter(W,_e,"invalid texture format");var Y=N.internalformat=_e[W];N.format=Oe[Y],W in Ge&&("type"in ne||(N.type=Ge[W])),W in Ne&&(N.compressed=!0),F=!0}!M&&F?N.channels=da[N.format]:M&&!F?N.channels!==Mf[N.format]&&(N.format=N.internalformat=Mf[N.channels]):F&&M&&E(N.channels===da[N.format],"number of channels inconsistent with specified format")}}function Nt(N){x.pixelStorei(d4,N.flipY),x.pixelStorei(p4,N.premultiplyAlpha),x.pixelStorei(v4,N.colorSpace),x.pixelStorei(u4,N.unpackAlignment)}function $e(){xe.call(this),this.xOffset=0,this.yOffset=0,this.data=null,this.needsFree=!1,this.element=null,this.needsCopy=!1}function Le(N,ne){var Q=null;if(Qu(ne)?Q=ne:ne&&(E.type(ne,"object","invalid pixel data type"),vt(N,ne),"x"in ne&&(N.xOffset=ne.x|0),"y"in ne&&(N.yOffset=ne.y|0),Qu(ne.data)&&(Q=ne.data)),E(!N.compressed||Q instanceof Uint8Array,"compressed texture data must be stored in a uint8array"),ne.copy){E(!Q,"can not specify copy and data field for the same texture");var Ye=he.viewportWidth,Kt=he.viewportHeight;N.width=N.width||Ye-N.xOffset,N.height=N.height||Kt-N.yOffset,N.needsCopy=!0,E(N.xOffset>=0&&N.xOffset<Ye&&N.yOffset>=0&&N.yOffset<Kt&&N.width>0&&N.width<=Ye&&N.height>0&&N.height<=Kt,"copy texture read out of bounds")}else if(!Q)N.width=N.width||1,N.height=N.height||1,N.channels=N.channels||4;else if(e(Q))N.channels=N.channels||4,N.data=Q,!("type"in ne)&&N.type===M0&&(N.type=$v(Q));else if(Iv(Q))N.channels=N.channels||4,_4(N,Q),N.alignment=1,N.needsFree=!0;else if(Ta(Q)){var z=Q.data;!Array.isArray(z)&&N.type===M0&&(N.type=$v(z));var M=Q.shape,F=Q.stride,W,Y,$,D,j,C;M.length===3?($=M[2],C=F[2]):(E(M.length===2,"invalid ndarray pixel data, must be 2 or 3D"),$=1,C=1),W=M[0],Y=M[1],D=F[0],j=F[1],N.alignment=1,N.width=W,N.height=Y,N.channels=$,N.format=N.internalformat=Mf[$],N.needsFree=!0,k4(N,z,D,j,C,Q.offset)}else if(Dv(Q)||Gv(Q)||x4(Q))Dv(Q)||Gv(Q)?N.element=Q:N.element=Q.canvas,N.width=N.element.width,N.height=N.element.height,N.channels=4;else if(y4(Q))N.element=Q,N.width=Q.width,N.height=Q.height,N.channels=4;else if(b4(Q))N.element=Q,N.width=Q.naturalWidth,N.height=Q.naturalHeight,N.channels=4;else if(w4(Q))N.element=Q,N.width=Q.videoWidth,N.height=Q.videoHeight,N.channels=4;else if(Fv(Q)){var I=N.width||Q[0].length,L=N.height||Q.length,U=N.channels;sn(Q[0][0])?U=U||Q[0][0].length:U=U||1;for(var K=mf.shape(Q),fe=1,ue=0;ue<K.length;++ue)fe*=K[ue];var ce=qv(N,fe);mf.flatten(Q,K,"",ce),Hv(N,ce),N.alignment=1,N.width=I,N.height=L,N.channels=U,N.format=N.internalformat=Mf[U],N.needsFree=!0}N.type===jc?E(O.extensions.indexOf("oes_texture_float")>=0,"oes_texture_float extension not enabled"):N.type===k0&&E(O.extensions.indexOf("oes_texture_half_float")>=0,"oes_texture_half_float extension not enabled")}function me(N,ne,Q){var Ye=N.element,Kt=N.data,z=N.internalformat,M=N.format,F=N.type,W=N.width,Y=N.height;Nt(N),Ye?x.texImage2D(ne,Q,M,M,F,Ye):N.compressed?x.compressedTexImage2D(ne,Q,z,W,Y,0,Kt):N.needsCopy?(oe(),x.copyTexImage2D(ne,Q,M,N.xOffset,N.yOffset,W,Y,0)):x.texImage2D(ne,Q,M,W,Y,0,M,F,Kt||null)}function Tt(N,ne,Q,Ye,Kt){var z=N.element,M=N.data,F=N.internalformat,W=N.format,Y=N.type,$=N.width,D=N.height;Nt(N),z?x.texSubImage2D(ne,Kt,Q,Ye,W,Y,z):N.compressed?x.compressedTexSubImage2D(ne,Kt,Q,Ye,F,$,D,M):N.needsCopy?(oe(),x.copyTexSubImage2D(ne,Kt,Q,Ye,N.xOffset,N.yOffset,$,D)):x.texSubImage2D(ne,Kt,Q,Ye,$,D,W,Y,M)}var $t=[];function Ze(){return $t.pop()||new $e}function Yt(N){N.needsFree&&V.freeType(N.data),$e.call(N),$t.push(N)}function Pt(){xe.call(this),this.genMipmaps=!1,this.mipmapHint=kf,this.mipmask=0,this.images=Array(16)}function Ut(N,ne,Q){var Ye=N.images[0]=Ze();N.mipmask=1,Ye.width=N.width=ne,Ye.height=N.height=Q,Ye.channels=N.channels=4}function uo(N,ne){var Q=null;if(Qu(ne))Q=N.images[0]=Ze(),Pe(Q,N),Le(Q,ne),N.mipmask=1;else if(vt(N,ne),Array.isArray(ne.mipmap))for(var Ye=ne.mipmap,Kt=0;Kt<Ye.length;++Kt)Q=N.images[Kt]=Ze(),Pe(Q,N),Q.width>>=Kt,Q.height>>=Kt,Le(Q,Ye[Kt]),N.mipmask|=1<<Kt;else Q=N.images[0]=Ze(),Pe(Q,N),Le(Q,ne),N.mipmask=1;Pe(N,N.images[0]),N.compressed&&(N.internalformat===qu||N.internalformat===Hu||N.internalformat===Bu||N.internalformat===ju)&&E(N.width%4===0&&N.height%4===0,"for compressed texture formats, mipmap level 0 must have width and height that are a multiple of 4")}function pn(N,ne){for(var Q=N.images,Ye=0;Ye<Q.length;++Ye){if(!Q[Ye])return;me(Q[Ye],ne,Ye)}}var Nn=[];function oo(){var N=Nn.pop()||new Pt;xe.call(N),N.mipmask=0;for(var ne=0;ne<16;++ne)N.images[ne]=null;return N}function kn(N){for(var ne=N.images,Q=0;Q<ne.length;++Q)ne[Q]&&Yt(ne[Q]),ne[Q]=null;Nn.push(N)}function Go(){this.minFilter=Xu,this.magFilter=Xu,this.wrapS=Vu,this.wrapT=Vu,this.anisotropic=1,this.genMipmaps=!1,this.mipmapHint=kf}function vn(N,ne){if("min"in ne){var Q=ne.min;E.parameter(Q,Ee),N.minFilter=Ee[Q],m4.indexOf(N.minFilter)>=0&&!("faces"in ne)&&(N.genMipmaps=!0)}if("mag"in ne){var Ye=ne.mag;E.parameter(Ye,Te),N.magFilter=Te[Ye]}var Kt=N.wrapS,z=N.wrapT;if("wrap"in ne){var M=ne.wrap;typeof M=="string"?(E.parameter(M,Me),Kt=z=Me[M]):Array.isArray(M)&&(E.parameter(M[0],Me),E.parameter(M[1],Me),Kt=Me[M[0]],z=Me[M[1]])}else{if("wrapS"in ne){var F=ne.wrapS;E.parameter(F,Me),Kt=Me[F]}if("wrapT"in ne){var W=ne.wrapT;E.parameter(W,Me),z=Me[W]}}if(N.wrapS=Kt,N.wrapT=z,"anisotropic"in ne){var Y=ne.anisotropic;E(typeof Y=="number"&&Y>=1&&Y<=O.maxAnisotropic,"aniso samples must be between 1 and "),N.anisotropic=ne.anisotropic}if("mipmap"in ne){var $=!1;switch(typeof ne.mipmap){case"string":E.parameter(ne.mipmap,we,"invalid mipmap hint"),N.mipmapHint=we[ne.mipmap],N.genMipmaps=!0,$=!0;break;case"boolean":$=N.genMipmaps=ne.mipmap;break;case"object":E(Array.isArray(ne.mipmap),"invalid mipmap type"),N.genMipmaps=!1,$=!0;break;default:E.raise("invalid mipmap type")}$&&!("min"in ne)&&(N.minFilter=Yu)}}function Mn(N,ne){x.texParameteri(ne,i4,N.minFilter),x.texParameteri(ne,a4,N.magFilter),x.texParameteri(ne,t4,N.wrapS),x.texParameteri(ne,o4,N.wrapT),A.ext_texture_filter_anisotropic&&x.texParameteri(ne,h4,N.anisotropic),N.genMipmaps&&(x.hint(c4,N.mipmapHint),x.generateMipmap(ne))}var En=0,jn={},Jn=O.maxTextureUnits,cn=Array(Jn).map(function(){return null});function qt(N){xe.call(this),this.mipmask=0,this.internalformat=ks,this.id=En++,this.refCount=1,this.target=N,this.texture=x.createTexture(),this.unit=-1,this.bindCount=0,this.texInfo=new Go,re.profile&&(this.stats={size:0})}function er(N){x.activeTexture(Uc),x.bindTexture(N.target,N.texture)}function yo(){var N=cn[0];N?x.bindTexture(N.target,N.texture):x.bindTexture(Va,null)}function bt(N){var ne=N.texture;E(ne,"must not double destroy texture");var Q=N.unit,Ye=N.target;Q>=0&&(x.activeTexture(Uc+Q),x.bindTexture(Ye,null),cn[Q]=null),x.deleteTexture(ne),N.texture=null,N.params=null,N.pixels=null,N.refCount=0,delete jn[N.id],ee.textureCount--}t(qt.prototype,{bind:function(){var N=this;N.bindCount+=1;var ne=N.unit;if(ne<0){for(var Q=0;Q<Jn;++Q){var Ye=cn[Q];if(Ye){if(Ye.bindCount>0)continue;Ye.unit=-1}cn[Q]=N,ne=Q;break}ne>=Jn&&E.raise("insufficient number of texture units"),re.profile&&ee.maxTextureUnits<ne+1&&(ee.maxTextureUnits=ne+1),N.unit=ne,x.activeTexture(Uc+ne),x.bindTexture(N.target,N.texture)}return ne},unbind:function(){this.bindCount-=1},decRef:function(){--this.refCount<=0&&bt(this)}});function eo(N,ne){var Q=new qt(Va);jn[Q.id]=Q,ee.textureCount++;function Ye(M,F){var W=Q.texInfo;Go.call(W);var Y=oo();return typeof M=="number"?typeof F=="number"?Ut(Y,M|0,F|0):Ut(Y,M|0,M|0):M?(E.type(M,"object","invalid arguments to regl.texture"),vn(W,M),uo(Y,M)):Ut(Y,1,1),W.genMipmaps&&(Y.mipmask=(Y.width<<1)-1),Q.mipmask=Y.mipmask,Pe(Q,Y),E.texture2D(W,Y,O),Q.internalformat=Y.internalformat,Ye.width=Y.width,Ye.height=Y.height,er(Q),pn(Y,Va),Mn(W,Va),yo(),kn(Y),re.profile&&(Q.stats.size=Ef(Q.internalformat,Q.type,Y.width,Y.height,W.genMipmaps,!1)),Ye.format=Ae[Q.internalformat],Ye.type=je[Q.type],Ye.mag=ge[W.magFilter],Ye.min=We[W.minFilter],Ye.wrapS=be[W.wrapS],Ye.wrapT=be[W.wrapT],Ye}function Kt(M,F,W,Y){E(!!M,"must specify image data");var $=F|0,D=W|0,j=Y|0,C=Ze();return Pe(C,Q),C.width=0,C.height=0,Le(C,M),C.width=C.width||(Q.width>>j)-$,C.height=C.height||(Q.height>>j)-D,E(Q.type===C.type&&Q.format===C.format&&Q.internalformat===C.internalformat,"incompatible format for texture.subimage"),E($>=0&&D>=0&&$+C.width<=Q.width&&D+C.height<=Q.height,"texture.subimage write out of bounds"),E(Q.mipmask&1<<j,"missing mipmap data"),E(C.data||C.element||C.needsCopy,"missing image data"),er(Q),Tt(C,Va,$,D,j),yo(),Yt(C),Ye}function z(M,F){var W=M|0,Y=F|0||W;if(W===Q.width&&Y===Q.height)return Ye;Ye.width=Q.width=W,Ye.height=Q.height=Y,er(Q);for(var $=0;Q.mipmask>>$;++$){var D=W>>$,j=Y>>$;if(!D||!j)break;x.texImage2D(Va,$,Q.format,D,j,0,Q.format,Q.type,null)}return yo(),re.profile&&(Q.stats.size=Ef(Q.internalformat,Q.type,W,Y,!1,!1)),Ye}return Ye(N,ne),Ye.subimage=Kt,Ye.resize=z,Ye._reglType="texture2d",Ye._texture=Q,re.profile&&(Ye.stats=Q.stats),Ye.destroy=function(){Q.decRef()},Ye}function io(N,ne,Q,Ye,Kt,z){var M=new qt(Pu);jn[M.id]=M,ee.cubeCount++;var F=new Array(6);function W(D,j,C,I,L,U){var K,fe=M.texInfo;for(Go.call(fe),K=0;K<6;++K)F[K]=oo();if(typeof D=="number"||!D){var ue=D|0||1;for(K=0;K<6;++K)Ut(F[K],ue,ue)}else if(typeof D=="object")if(j)uo(F[0],D),uo(F[1],j),uo(F[2],C),uo(F[3],I),uo(F[4],L),uo(F[5],U);else if(vn(fe,D),vt(M,D),"faces"in D){var ce=D.faces;for(E(Array.isArray(ce)&&ce.length===6,"cube faces must be a length 6 array"),K=0;K<6;++K)E(typeof ce[K]=="object"&&!!ce[K],"invalid input for cube map face"),Pe(F[K],M),uo(F[K],ce[K])}else for(K=0;K<6;++K)uo(F[K],D);else E.raise("invalid arguments to cube map");for(Pe(M,F[0]),O.npotTextureCube||E(mv(M.width)&&mv(M.height),"your browser does not support non power or two texture dimensions"),fe.genMipmaps?M.mipmask=(F[0].width<<1)-1:M.mipmask=F[0].mipmask,E.textureCube(M,fe,F,O),M.internalformat=F[0].internalformat,W.width=F[0].width,W.height=F[0].height,er(M),K=0;K<6;++K)pn(F[K],yf+K);for(Mn(fe,Pu),yo(),re.profile&&(M.stats.size=Ef(M.internalformat,M.type,W.width,W.height,fe.genMipmaps,!0)),W.format=Ae[M.internalformat],W.type=je[M.type],W.mag=ge[fe.magFilter],W.min=We[fe.minFilter],W.wrapS=be[fe.wrapS],W.wrapT=be[fe.wrapT],K=0;K<6;++K)kn(F[K]);return W}function Y(D,j,C,I,L){E(!!j,"must specify image data"),E(typeof D=="number"&&D===(D|0)&&D>=0&&D<6,"invalid face");var U=C|0,K=I|0,fe=L|0,ue=Ze();return Pe(ue,M),ue.width=0,ue.height=0,Le(ue,j),ue.width=ue.width||(M.width>>fe)-U,ue.height=ue.height||(M.height>>fe)-K,E(M.type===ue.type&&M.format===ue.format&&M.internalformat===ue.internalformat,"incompatible format for texture.subimage"),E(U>=0&&K>=0&&U+ue.width<=M.width&&K+ue.height<=M.height,"texture.subimage write out of bounds"),E(M.mipmask&1<<fe,"missing mipmap data"),E(ue.data||ue.element||ue.needsCopy,"missing image data"),er(M),Tt(ue,yf+D,U,K,fe),yo(),Yt(ue),W}function $(D){var j=D|0;if(j!==M.width){W.width=M.width=j,W.height=M.height=j,er(M);for(var C=0;C<6;++C)for(var I=0;M.mipmask>>I;++I)x.texImage2D(yf+C,I,M.format,j>>I,j>>I,0,M.format,M.type,null);return yo(),re.profile&&(M.stats.size=Ef(M.internalformat,M.type,W.width,W.height,!1,!0)),W}}return W(N,ne,Q,Ye,Kt,z),W.subimage=Y,W.resize=$,W._reglType="textureCube",W._texture=M,re.profile&&(W.stats=M.stats),W.destroy=function(){M.decRef()},W}function ln(){for(var N=0;N<Jn;++N)x.activeTexture(Uc+N),x.bindTexture(Va,null),cn[N]=null;Qr(jn).forEach(bt),ee.cubeCount=0,ee.textureCount=0}re.profile&&(ee.getTotalTextureSize=function(){var N=0;return Object.keys(jn).forEach(function(ne){N+=jn[ne].stats.size}),N});function Ya(){for(var N=0;N<Jn;++N){var ne=cn[N];ne&&(ne.bindCount=0,ne.unit=-1,cn[N]=null)}Qr(jn).forEach(function(Q){Q.texture=x.createTexture(),x.bindTexture(Q.target,Q.texture);for(var Ye=0;Ye<32;++Ye)if(Q.mipmask&1<<Ye)if(Q.target===Va)x.texImage2D(Va,Ye,Q.internalformat,Q.width>>Ye,Q.height>>Ye,0,Q.internalformat,Q.type,null);else for(var Kt=0;Kt<6;++Kt)x.texImage2D(yf+Kt,Ye,Q.internalformat,Q.width>>Ye,Q.height>>Ye,0,Q.internalformat,Q.type,null);Mn(Q.texInfo,Q.target)})}function Cs(){for(var N=0;N<Jn;++N){var ne=cn[N];ne&&(ne.bindCount=0,ne.unit=-1,cn[N]=null),x.activeTexture(Uc+N),x.bindTexture(Va,null),x.bindTexture(Pu,null)}}return{create2D:eo,createCube:io,clear:ln,getTexture:function(N){return null},restore:Ya,refresh:Cs}}var Pi=36161,Sf=32854,Bv=32855,jv=36194,Uv=33189,Wv=36168,Vv=34041,Xv=35907,Yv=34836,Kv=34842,Qv=34843,La=[];La[Sf]=2,La[Bv]=2,La[jv]=2,La[Uv]=2,La[Wv]=1,La[Vv]=4,La[Xv]=4,La[Yv]=16,La[Kv]=8,La[Qv]=6;function Zv(x,A,O){return La[x]*A*O}var E4=function(x,A,O,oe,he){var ee={rgba4:Sf,rgb565:jv,"rgb5 a1":Bv,depth:Uv,stencil:Wv,"depth stencil":Vv};A.ext_srgb&&(ee.srgba=Xv),A.ext_color_buffer_half_float&&(ee.rgba16f=Kv,ee.rgb16f=Qv),A.webgl_color_buffer_float&&(ee.rgba32f=Yv);var re=[];Object.keys(ee).forEach(function(_e){var Ne=ee[_e];re[Ne]=_e});var we=0,Me={};function Te(_e){this.id=we++,this.refCount=1,this.renderbuffer=_e,this.format=Sf,this.width=0,this.height=0,he.profile&&(this.stats={size:0})}Te.prototype.decRef=function(){--this.refCount<=0&&Ee(this)};function Ee(_e){var Ne=_e.renderbuffer;E(Ne,"must not double destroy renderbuffer"),x.bindRenderbuffer(Pi,null),x.deleteRenderbuffer(Ne),_e.renderbuffer=null,_e.refCount=0,delete Me[_e.id],oe.renderbufferCount--}function ze(_e,Ne){var X=new Te(x.createRenderbuffer());Me[X.id]=X,oe.renderbufferCount++;function ae(je,ge){var We=0,be=0,Oe=Sf;if(typeof je=="object"&&je){var xe=je;if("shape"in xe){var Pe=xe.shape;E(Array.isArray(Pe)&&Pe.length>=2,"invalid renderbuffer shape"),We=Pe[0]|0,be=Pe[1]|0}else"radius"in xe&&(We=be=xe.radius|0),"width"in xe&&(We=xe.width|0),"height"in xe&&(be=xe.height|0);"format"in xe&&(E.parameter(xe.format,ee,"invalid renderbuffer format"),Oe=ee[xe.format])}else typeof je=="number"?(We=je|0,typeof ge=="number"?be=ge|0:be=We):je?E.raise("invalid arguments to renderbuffer constructor"):We=be=1;if(E(We>0&&be>0&&We<=O.maxRenderbufferSize&&be<=O.maxRenderbufferSize,"invalid renderbuffer size"),!(We===X.width&&be===X.height&&Oe===X.format))return ae.width=X.width=We,ae.height=X.height=be,X.format=Oe,x.bindRenderbuffer(Pi,X.renderbuffer),x.renderbufferStorage(Pi,Oe,We,be),E(x.getError()===0,"invalid render buffer format"),he.profile&&(X.stats.size=Zv(X.format,X.width,X.height)),ae.format=re[X.format],ae}function Ae(je,ge){var We=je|0,be=ge|0||We;return We===X.width&&be===X.height||(E(We>0&&be>0&&We<=O.maxRenderbufferSize&&be<=O.maxRenderbufferSize,"invalid renderbuffer size"),ae.width=X.width=We,ae.height=X.height=be,x.bindRenderbuffer(Pi,X.renderbuffer),x.renderbufferStorage(Pi,X.format,We,be),E(x.getError()===0,"invalid render buffer format"),he.profile&&(X.stats.size=Zv(X.format,X.width,X.height))),ae}return ae(_e,Ne),ae.resize=Ae,ae._reglType="renderbuffer",ae._renderbuffer=X,he.profile&&(ae.stats=X.stats),ae.destroy=function(){X.decRef()},ae}he.profile&&(oe.getTotalRenderbufferSize=function(){var _e=0;return Object.keys(Me).forEach(function(Ne){_e+=Me[Ne].stats.size}),_e});function Ge(){Qr(Me).forEach(function(_e){_e.renderbuffer=x.createRenderbuffer(),x.bindRenderbuffer(Pi,_e.renderbuffer),x.renderbufferStorage(Pi,_e.format,_e.width,_e.height)}),x.bindRenderbuffer(Pi,null)}return{create:ze,clear:function(){Qr(Me).forEach(Ee)},restore:Ge}},fi=36160,Zu=36161,Es=3553,Af=34069,Jv=36064,em=36096,tm=36128,om=33306,nm=36053,S4=36054,A4=36055,T4=36057,L4=36061,z4=36193,C4=5121,N4=5126,rm=6407,am=6408,R4=6402,O4=[rm,am],Ju=[];Ju[am]=4,Ju[rm]=3;var Tf=[];Tf[C4]=1,Tf[N4]=4,Tf[z4]=2;var P4=32854,I4=32855,F4=36194,D4=33189,G4=36168,im=34041,$4=35907,q4=34836,H4=34842,B4=34843,j4=[P4,I4,F4,$4,H4,B4,q4],A0={};A0[nm]="complete",A0[S4]="incomplete attachment",A0[T4]="incomplete dimensions",A0[A4]="incomplete, missing attachment",A0[L4]="unsupported";function U4(x,A,O,oe,he,ee){var re={cur:null,next:null,dirty:!1,setFBO:null},we=["rgba"],Me=["rgba4","rgb565","rgb5 a1"];A.ext_srgb&&Me.push("srgba"),A.ext_color_buffer_half_float&&Me.push("rgba16f","rgb16f"),A.webgl_color_buffer_float&&Me.push("rgba32f");var Te=["uint8"];A.oes_texture_half_float&&Te.push("half float","float16"),A.oes_texture_float&&Te.push("float","float32");function Ee($e,Le,me){this.target=$e,this.texture=Le,this.renderbuffer=me;var Tt=0,$t=0;Le?(Tt=Le.width,$t=Le.height):me&&(Tt=me.width,$t=me.height),this.width=Tt,this.height=$t}function ze($e){$e&&($e.texture&&$e.texture._texture.decRef(),$e.renderbuffer&&$e.renderbuffer._renderbuffer.decRef())}function Ge($e,Le,me){if($e)if($e.texture){var Tt=$e.texture._texture,$t=Math.max(1,Tt.width),Ze=Math.max(1,Tt.height);E($t===Le&&Ze===me,"inconsistent width/height for supplied texture"),Tt.refCount+=1}else{var Yt=$e.renderbuffer._renderbuffer;E(Yt.width===Le&&Yt.height===me,"inconsistent width/height for renderbuffer"),Yt.refCount+=1}}function _e($e,Le){Le&&(Le.texture?x.framebufferTexture2D(fi,$e,Le.target,Le.texture._texture.texture,0):x.framebufferRenderbuffer(fi,$e,Zu,Le.renderbuffer._renderbuffer.renderbuffer))}function Ne($e){var Le=Es,me=null,Tt=null,$t=$e;typeof $e=="object"&&($t=$e.data,"target"in $e&&(Le=$e.target|0)),E.type($t,"function","invalid attachment data");var Ze=$t._reglType;return Ze==="texture2d"?(me=$t,E(Le===Es)):Ze==="textureCube"?(me=$t,E(Le>=Af&&Le<Af+6,"invalid cube map target")):Ze==="renderbuffer"?(Tt=$t,Le=Zu):E.raise("invalid regl object for attachment"),new Ee(Le,me,Tt)}function X($e,Le,me,Tt,$t){if(me){var Ze=oe.create2D({width:$e,height:Le,format:Tt,type:$t});return Ze._texture.refCount=0,new Ee(Es,Ze,null)}else{var Yt=he.create({width:$e,height:Le,format:Tt});return Yt._renderbuffer.refCount=0,new Ee(Zu,null,Yt)}}function ae($e){return $e&&($e.texture||$e.renderbuffer)}function Ae($e,Le,me){$e&&($e.texture?$e.texture.resize(Le,me):$e.renderbuffer&&$e.renderbuffer.resize(Le,me),$e.width=Le,$e.height=me)}var je=0,ge={};function We(){this.id=je++,ge[this.id]=this,this.framebuffer=x.createFramebuffer(),this.width=0,this.height=0,this.colorAttachments=[],this.depthAttachment=null,this.stencilAttachment=null,this.depthStencilAttachment=null}function be($e){$e.colorAttachments.forEach(ze),ze($e.depthAttachment),ze($e.stencilAttachment),ze($e.depthStencilAttachment)}function Oe($e){var Le=$e.framebuffer;E(Le,"must not double destroy framebuffer"),x.deleteFramebuffer(Le),$e.framebuffer=null,ee.framebufferCount--,delete ge[$e.id]}function xe($e){var Le;x.bindFramebuffer(fi,$e.framebuffer);var me=$e.colorAttachments;for(Le=0;Le<me.length;++Le)_e(Jv+Le,me[Le]);for(Le=me.length;Le<O.maxColorAttachments;++Le)x.framebufferTexture2D(fi,Jv+Le,Es,null,0);x.framebufferTexture2D(fi,om,Es,null,0),x.framebufferTexture2D(fi,em,Es,null,0),x.framebufferTexture2D(fi,tm,Es,null,0),_e(em,$e.depthAttachment),_e(tm,$e.stencilAttachment),_e(om,$e.depthStencilAttachment);var Tt=x.checkFramebufferStatus(fi);!x.isContextLost()&&Tt!==nm&&E.raise("framebuffer configuration not supported, status = "+A0[Tt]),x.bindFramebuffer(fi,re.next?re.next.framebuffer:null),re.cur=re.next,x.getError()}function Pe($e,Le){var me=new We;ee.framebufferCount++;function Tt(Ze,Yt){var Pt;E(re.next!==me,"can not update framebuffer which is currently in use");var Ut=0,uo=0,pn=!0,Nn=!0,oo=null,kn=!0,Go="rgba",vn="uint8",Mn=1,En=null,jn=null,Jn=null,cn=!1;if(typeof Ze=="number")Ut=Ze|0,uo=Yt|0||Ut;else if(!Ze)Ut=uo=1;else{E.type(Ze,"object","invalid arguments for framebuffer");var qt=Ze;if("shape"in qt){var er=qt.shape;E(Array.isArray(er)&&er.length>=2,"invalid shape for framebuffer"),Ut=er[0],uo=er[1]}else"radius"in qt&&(Ut=uo=qt.radius),"width"in qt&&(Ut=qt.width),"height"in qt&&(uo=qt.height);("color"in qt||"colors"in qt)&&(oo=qt.color||qt.colors,Array.isArray(oo)&&E(oo.length===1||A.webgl_draw_buffers,"multiple render targets not supported")),oo||("colorCount"in qt&&(Mn=qt.colorCount|0,E(Mn>0,"invalid color buffer count")),"colorTexture"in qt&&(kn=!!qt.colorTexture,Go="rgba4"),"colorType"in qt&&(vn=qt.colorType,kn?(E(A.oes_texture_float||!(vn==="float"||vn==="float32"),"you must enable OES_texture_float in order to use floating point framebuffer objects"),E(A.oes_texture_half_float||!(vn==="half float"||vn==="float16"),"you must enable OES_texture_half_float in order to use 16-bit floating point framebuffer objects")):vn==="half float"||vn==="float16"?(E(A.ext_color_buffer_half_float,"you must enable EXT_color_buffer_half_float to use 16-bit render buffers"),Go="rgba16f"):(vn==="float"||vn==="float32")&&(E(A.webgl_color_buffer_float,"you must enable WEBGL_color_buffer_float in order to use 32-bit floating point renderbuffers"),Go="rgba32f"),E.oneOf(vn,Te,"invalid color type")),"colorFormat"in qt&&(Go=qt.colorFormat,we.indexOf(Go)>=0?kn=!0:Me.indexOf(Go)>=0?kn=!1:kn?E.oneOf(qt.colorFormat,we,"invalid color format for texture"):E.oneOf(qt.colorFormat,Me,"invalid color format for renderbuffer"))),("depthTexture"in qt||"depthStencilTexture"in qt)&&(cn=!!(qt.depthTexture||qt.depthStencilTexture),E(!cn||A.webgl_depth_texture,"webgl_depth_texture extension not supported")),"depth"in qt&&(typeof qt.depth=="boolean"?pn=qt.depth:(En=qt.depth,Nn=!1)),"stencil"in qt&&(typeof qt.stencil=="boolean"?Nn=qt.stencil:(jn=qt.stencil,pn=!1)),"depthStencil"in qt&&(typeof qt.depthStencil=="boolean"?pn=Nn=qt.depthStencil:(Jn=qt.depthStencil,pn=!1,Nn=!1))}var yo=null,bt=null,eo=null,io=null;if(Array.isArray(oo))yo=oo.map(Ne);else if(oo)yo=[Ne(oo)];else for(yo=new Array(Mn),Pt=0;Pt<Mn;++Pt)yo[Pt]=X(Ut,uo,kn,Go,vn);E(A.webgl_draw_buffers||yo.length<=1,"you must enable the WEBGL_draw_buffers extension in order to use multiple color buffers."),E(yo.length<=O.maxColorAttachments,"too many color attachments, not supported"),Ut=Ut||yo[0].width,uo=uo||yo[0].height,En?bt=Ne(En):pn&&!Nn&&(bt=X(Ut,uo,cn,"depth","uint32")),jn?eo=Ne(jn):Nn&&!pn&&(eo=X(Ut,uo,!1,"stencil","uint8")),Jn?io=Ne(Jn):!En&&!jn&&Nn&&pn&&(io=X(Ut,uo,cn,"depth stencil","depth stencil")),E(!!En+!!jn+!!Jn<=1,"invalid framebuffer configuration, can specify exactly one depth/stencil attachment");var ln=null;for(Pt=0;Pt<yo.length;++Pt)if(Ge(yo[Pt],Ut,uo),E(!yo[Pt]||yo[Pt].texture&&O4.indexOf(yo[Pt].texture._texture.format)>=0||yo[Pt].renderbuffer&&j4.indexOf(yo[Pt].renderbuffer._renderbuffer.format)>=0,"framebuffer color attachment "+Pt+" is invalid"),yo[Pt]&&yo[Pt].texture){var Ya=Ju[yo[Pt].texture._texture.format]*Tf[yo[Pt].texture._texture.type];ln===null?ln=Ya:E(ln===Ya,"all color attachments much have the same number of bits per pixel.")}return Ge(bt,Ut,uo),E(!bt||bt.texture&&bt.texture._texture.format===R4||bt.renderbuffer&&bt.renderbuffer._renderbuffer.format===D4,"invalid depth attachment for framebuffer object"),Ge(eo,Ut,uo),E(!eo||eo.renderbuffer&&eo.renderbuffer._renderbuffer.format===G4,"invalid stencil attachment for framebuffer object"),Ge(io,Ut,uo),E(!io||io.texture&&io.texture._texture.format===im||io.renderbuffer&&io.renderbuffer._renderbuffer.format===im,"invalid depth-stencil attachment for framebuffer object"),be(me),me.width=Ut,me.height=uo,me.colorAttachments=yo,me.depthAttachment=bt,me.stencilAttachment=eo,me.depthStencilAttachment=io,Tt.color=yo.map(ae),Tt.depth=ae(bt),Tt.stencil=ae(eo),Tt.depthStencil=ae(io),Tt.width=me.width,Tt.height=me.height,xe(me),Tt}function $t(Ze,Yt){E(re.next!==me,"can not resize a framebuffer which is currently in use");var Pt=Math.max(Ze|0,1),Ut=Math.max(Yt|0||Pt,1);if(Pt===me.width&&Ut===me.height)return Tt;for(var uo=me.colorAttachments,pn=0;pn<uo.length;++pn)Ae(uo[pn],Pt,Ut);return Ae(me.depthAttachment,Pt,Ut),Ae(me.stencilAttachment,Pt,Ut),Ae(me.depthStencilAttachment,Pt,Ut),me.width=Tt.width=Pt,me.height=Tt.height=Ut,xe(me),Tt}return Tt($e,Le),t(Tt,{resize:$t,_reglType:"framebuffer",_framebuffer:me,destroy:function(){Oe(me),be(me)},use:function(Ze){re.setFBO({framebuffer:Tt},Ze)}})}function vt($e){var Le=Array(6);function me($t){var Ze;E(Le.indexOf(re.next)<0,"can not update framebuffer which is currently in use");var Yt={color:null},Pt=0,Ut=null,uo="rgba",pn="uint8",Nn=1;if(typeof $t=="number")Pt=$t|0;else if(!$t)Pt=1;else{E.type($t,"object","invalid arguments for framebuffer");var oo=$t;if("shape"in oo){var kn=oo.shape;E(Array.isArray(kn)&&kn.length>=2,"invalid shape for framebuffer"),E(kn[0]===kn[1],"cube framebuffer must be square"),Pt=kn[0]}else"radius"in oo&&(Pt=oo.radius|0),"width"in oo?(Pt=oo.width|0,"height"in oo&&E(oo.height===Pt,"must be square")):"height"in oo&&(Pt=oo.height|0);("color"in oo||"colors"in oo)&&(Ut=oo.color||oo.colors,Array.isArray(Ut)&&E(Ut.length===1||A.webgl_draw_buffers,"multiple render targets not supported")),Ut||("colorCount"in oo&&(Nn=oo.colorCount|0,E(Nn>0,"invalid color buffer count")),"colorType"in oo&&(E.oneOf(oo.colorType,Te,"invalid color type"),pn=oo.colorType),"colorFormat"in oo&&(uo=oo.colorFormat,E.oneOf(oo.colorFormat,we,"invalid color format for texture"))),"depth"in oo&&(Yt.depth=oo.depth),"stencil"in oo&&(Yt.stencil=oo.stencil),"depthStencil"in oo&&(Yt.depthStencil=oo.depthStencil)}var Go;if(Ut)if(Array.isArray(Ut))for(Go=[],Ze=0;Ze<Ut.length;++Ze)Go[Ze]=Ut[Ze];else Go=[Ut];else{Go=Array(Nn);var vn={radius:Pt,format:uo,type:pn};for(Ze=0;Ze<Nn;++Ze)Go[Ze]=oe.createCube(vn)}for(Yt.color=Array(Go.length),Ze=0;Ze<Go.length;++Ze){var Mn=Go[Ze];E(typeof Mn=="function"&&Mn._reglType==="textureCube","invalid cube map"),Pt=Pt||Mn.width,E(Mn.width===Pt&&Mn.height===Pt,"invalid cube map shape"),Yt.color[Ze]={target:Af,data:Go[Ze]}}for(Ze=0;Ze<6;++Ze){for(var En=0;En<Go.length;++En)Yt.color[En].target=Af+Ze;Ze>0&&(Yt.depth=Le[0].depth,Yt.stencil=Le[0].stencil,Yt.depthStencil=Le[0].depthStencil),Le[Ze]?Le[Ze](Yt):Le[Ze]=Pe(Yt)}return t(me,{width:Pt,height:Pt,color:Go})}function Tt($t){var Ze,Yt=$t|0;if(E(Yt>0&&Yt<=O.maxCubeMapSize,"invalid radius for cube fbo"),Yt===me.width)return me;var Pt=me.color;for(Ze=0;Ze<Pt.length;++Ze)Pt[Ze].resize(Yt);for(Ze=0;Ze<6;++Ze)Le[Ze].resize(Yt);return me.width=me.height=Yt,me}return me($e),t(me,{faces:Le,resize:Tt,_reglType:"framebufferCube",destroy:function(){Le.forEach(function($t){$t.destroy()})}})}function Nt(){re.cur=null,re.next=null,re.dirty=!0,Qr(ge).forEach(function($e){$e.framebuffer=x.createFramebuffer(),xe($e)})}return t(re,{getFramebuffer:function($e){if(typeof $e=="function"&&$e._reglType==="framebuffer"){var Le=$e._framebuffer;if(Le instanceof We)return Le}return null},create:Pe,createCube:vt,clear:function(){Qr(ge).forEach(Oe)},restore:Nt})}var W4=5126,sm=34962;function ed(){this.state=0,this.x=0,this.y=0,this.z=0,this.w=0,this.buffer=null,this.size=0,this.normalized=!1,this.type=W4,this.offset=0,this.stride=0,this.divisor=0}function V4(x,A,O,oe,he){for(var ee=O.maxAttributes,re=new Array(ee),we=0;we<ee;++we)re[we]=new ed;var Me=0,Te={},Ee={Record:ed,scope:{},state:re,currentVAO:null,targetVAO:null,restore:Ge()?ge:function(){},createVAO:We,getVAO:Ne,destroyBuffer:ze,setVAO:Ge()?X:ae,clear:Ge()?Ae:function(){}};function ze(be){for(var Oe=0;Oe<re.length;++Oe){var xe=re[Oe];xe.buffer===be&&(x.disableVertexAttribArray(Oe),xe.buffer=null)}}function Ge(){return A.oes_vertex_array_object}function _e(){return A.angle_instanced_arrays}function Ne(be){return typeof be=="function"&&be._vao?be._vao:null}function X(be){if(be!==Ee.currentVAO){var Oe=Ge();be?Oe.bindVertexArrayOES(be.vao):Oe.bindVertexArrayOES(null),Ee.currentVAO=be}}function ae(be){if(be!==Ee.currentVAO){if(be)be.bindAttrs();else for(var Oe=_e(),xe=0;xe<re.length;++xe){var Pe=re[xe];Pe.buffer?(x.enableVertexAttribArray(xe),x.vertexAttribPointer(xe,Pe.size,Pe.type,Pe.normalized,Pe.stride,Pe.offfset),Oe&&Pe.divisor&&Oe.vertexAttribDivisorANGLE(xe,Pe.divisor)):(x.disableVertexAttribArray(xe),x.vertexAttrib4f(xe,Pe.x,Pe.y,Pe.z,Pe.w))}Ee.currentVAO=be}}function Ae(){Qr(Te).forEach(function(be){be.destroy()})}function je(){this.id=++Me,this.attributes=[];var be=Ge();be?this.vao=be.createVertexArrayOES():this.vao=null,Te[this.id]=this,this.buffers=[]}je.prototype.bindAttrs=function(){for(var be=_e(),Oe=this.attributes,xe=0;xe<Oe.length;++xe){var Pe=Oe[xe];Pe.buffer?(x.enableVertexAttribArray(xe),x.bindBuffer(sm,Pe.buffer.buffer),x.vertexAttribPointer(xe,Pe.size,Pe.type,Pe.normalized,Pe.stride,Pe.offset),be&&Pe.divisor&&be.vertexAttribDivisorANGLE(xe,Pe.divisor)):(x.disableVertexAttribArray(xe),x.vertexAttrib4f(xe,Pe.x,Pe.y,Pe.z,Pe.w))}for(var vt=Oe.length;vt<ee;++vt)x.disableVertexAttribArray(vt)},je.prototype.refresh=function(){var be=Ge();be&&(be.bindVertexArrayOES(this.vao),this.bindAttrs(),Ee.currentVAO=this)},je.prototype.destroy=function(){if(this.vao){var be=Ge();this===Ee.currentVAO&&(Ee.currentVAO=null,be.bindVertexArrayOES(null)),be.deleteVertexArrayOES(this.vao),this.vao=null}Te[this.id]&&(delete Te[this.id],oe.vaoCount-=1)};function ge(){var be=Ge();be&&Qr(Te).forEach(function(Oe){Oe.refresh()})}function We(be){var Oe=new je;oe.vaoCount+=1;function xe(Pe){E(Array.isArray(Pe),"arguments to vertex array constructor must be an array"),E(Pe.length<ee,"too many attributes"),E(Pe.length>0,"must specify at least one attribute");var vt={},Nt=Oe.attributes;Nt.length=Pe.length;for(var $e=0;$e<Pe.length;++$e){var Le=Pe[$e],me=Nt[$e]=new ed,Tt=Le.data||Le;if(Array.isArray(Tt)||e(Tt)||Ta(Tt)){var $t;Oe.buffers[$e]&&($t=Oe.buffers[$e],e(Tt)&&$t._buffer.byteLength>=Tt.byteLength?$t.subdata(Tt):($t.destroy(),Oe.buffers[$e]=null)),Oe.buffers[$e]||($t=Oe.buffers[$e]=he.create(Le,sm,!1,!0)),me.buffer=he.getBuffer($t),me.size=me.buffer.dimension|0,me.normalized=!1,me.type=me.buffer.dtype,me.offset=0,me.stride=0,me.divisor=0,me.state=1,vt[$e]=1}else he.getBuffer(Le)?(me.buffer=he.getBuffer(Le),me.size=me.buffer.dimension|0,me.normalized=!1,me.type=me.buffer.dtype,me.offset=0,me.stride=0,me.divisor=0,me.state=1):he.getBuffer(Le.buffer)?(me.buffer=he.getBuffer(Le.buffer),me.size=(+Le.size||me.buffer.dimension)|0,me.normalized=!!Le.normalized||!1,"type"in Le?(E.parameter(Le.type,ws,"invalid buffer type"),me.type=ws[Le.type]):me.type=me.buffer.dtype,me.offset=(Le.offset||0)|0,me.stride=(Le.stride||0)|0,me.divisor=(Le.divisor||0)|0,me.state=1,E(me.size>=1&&me.size<=4,"size must be between 1 and 4"),E(me.offset>=0,"invalid offset"),E(me.stride>=0&&me.stride<=255,"stride must be between 0 and 255"),E(me.divisor>=0,"divisor must be positive"),E(!me.divisor||!!A.angle_instanced_arrays,"ANGLE_instanced_arrays must be enabled to use divisor")):"x"in Le?(E($e>0,"first attribute must not be a constant"),me.x=+Le.x||0,me.y=+Le.y||0,me.z=+Le.z||0,me.w=+Le.w||0,me.state=2):E(!1,"invalid attribute spec for location "+$e)}for(var Ze=0;Ze<Oe.buffers.length;++Ze)!vt[Ze]&&Oe.buffers[Ze]&&(Oe.buffers[Ze].destroy(),Oe.buffers[Ze]=null);return Oe.refresh(),xe}return xe.destroy=function(){for(var Pe=0;Pe<Oe.buffers.length;++Pe)Oe.buffers[Pe]&&Oe.buffers[Pe].destroy();Oe.buffers.length=0,Oe.destroy()},xe._vao=Oe,xe._reglType="vao",xe(be)}return Ee}var cm=35632,X4=35633,Y4=35718,K4=35721;function Q4(x,A,O,oe){var he={},ee={};function re(X,ae,Ae,je){this.name=X,this.id=ae,this.location=Ae,this.info=je}function we(X,ae){for(var Ae=0;Ae<X.length;++Ae)if(X[Ae].id===ae.id){X[Ae].location=ae.location;return}X.push(ae)}function Me(X,ae,Ae){var je=X===cm?he:ee,ge=je[ae];if(!ge){var We=A.str(ae);ge=x.createShader(X),x.shaderSource(ge,We),x.compileShader(ge),E.shaderError(x,ge,We,X,Ae),je[ae]=ge}return ge}var Te={},Ee=[],ze=0;function Ge(X,ae){this.id=ze++,this.fragId=X,this.vertId=ae,this.program=null,this.uniforms=[],this.attributes=[],this.refCount=1,oe.profile&&(this.stats={uniformsCount:0,attributesCount:0})}function _e(X,ae,Ae){var je,ge,We=Me(cm,X.fragId),be=Me(X4,X.vertId),Oe=X.program=x.createProgram();if(x.attachShader(Oe,We),x.attachShader(Oe,be),Ae)for(je=0;je<Ae.length;++je){var xe=Ae[je];x.bindAttribLocation(Oe,xe[0],xe[1])}x.linkProgram(Oe),E.linkError(x,Oe,A.str(X.fragId),A.str(X.vertId),ae);var Pe=x.getProgramParameter(Oe,Y4);oe.profile&&(X.stats.uniformsCount=Pe);var vt=X.uniforms;for(je=0;je<Pe;++je)if(ge=x.getActiveUniform(Oe,je),ge)if(ge.size>1)for(var Nt=0;Nt<ge.size;++Nt){var $e=ge.name.replace("[0]","["+Nt+"]");we(vt,new re($e,A.id($e),x.getUniformLocation(Oe,$e),ge))}else we(vt,new re(ge.name,A.id(ge.name),x.getUniformLocation(Oe,ge.name),ge));var Le=x.getProgramParameter(Oe,K4);oe.profile&&(X.stats.attributesCount=Le);var me=X.attributes;for(je=0;je<Le;++je)ge=x.getActiveAttrib(Oe,je),ge&&we(me,new re(ge.name,A.id(ge.name),x.getAttribLocation(Oe,ge.name),ge))}oe.profile&&(O.getMaxUniformsCount=function(){var X=0;return Ee.forEach(function(ae){ae.stats.uniformsCount>X&&(X=ae.stats.uniformsCount)}),X},O.getMaxAttributesCount=function(){var X=0;return Ee.forEach(function(ae){ae.stats.attributesCount>X&&(X=ae.stats.attributesCount)}),X});function Ne(){he={},ee={};for(var X=0;X<Ee.length;++X)_e(Ee[X],null,Ee[X].attributes.map(function(ae){return[ae.location,ae.name]}))}return{clear:function(){var X=x.deleteShader.bind(x);Qr(he).forEach(X),he={},Qr(ee).forEach(X),ee={},Ee.forEach(function(ae){x.deleteProgram(ae.program)}),Ee.length=0,Te={},O.shaderCount=0},program:function(X,ae,Ae,je){E.command(X>=0,"missing vertex shader",Ae),E.command(ae>=0,"missing fragment shader",Ae);var ge=Te[ae];ge||(ge=Te[ae]={});var We=ge[X];if(We&&(We.refCount++,!je))return We;var be=new Ge(ae,X);return O.shaderCount++,_e(be,Ae,je),We||(ge[X]=be),Ee.push(be),t(be,{destroy:function(){if(be.refCount--,be.refCount<=0){x.deleteProgram(be.program);var Oe=Ee.indexOf(be);Ee.splice(Oe,1),O.shaderCount--}ge[be.vertId].refCount<=0&&(x.deleteShader(ee[be.vertId]),delete ee[be.vertId],delete Te[be.fragId][be.vertId]),Object.keys(Te[be.fragId]).length||(x.deleteShader(he[be.fragId]),delete he[be.fragId],delete Te[be.fragId])}})},restore:Ne,shader:Me,frag:-1,vert:-1}}var Z4=6408,Wc=5121,J4=3333,Lf=5126;function e_(x,A,O,oe,he,ee,re){function we(Ee){var ze;A.next===null?(E(he.preserveDrawingBuffer,'you must create a webgl context with "preserveDrawingBuffer":true in order to read pixels from the drawing buffer'),ze=Wc):(E(A.next.colorAttachments[0].texture!==null,"You cannot read from a renderbuffer"),ze=A.next.colorAttachments[0].texture._texture.type,ee.oes_texture_float?(E(ze===Wc||ze===Lf,"Reading from a framebuffer is only allowed for the types 'uint8' and 'float'"),ze===Lf&&E(re.readFloat,"Reading 'float' values is not permitted in your browser. For a fallback, please see: https://www.npmjs.com/package/glsl-read-float")):E(ze===Wc,"Reading from a framebuffer is only allowed for the type 'uint8'"));var Ge=0,_e=0,Ne=oe.framebufferWidth,X=oe.framebufferHeight,ae=null;e(Ee)?ae=Ee:Ee&&(E.type(Ee,"object","invalid arguments to regl.read()"),Ge=Ee.x|0,_e=Ee.y|0,E(Ge>=0&&Ge<oe.framebufferWidth,"invalid x offset for regl.read"),E(_e>=0&&_e<oe.framebufferHeight,"invalid y offset for regl.read"),Ne=(Ee.width||oe.framebufferWidth-Ge)|0,X=(Ee.height||oe.framebufferHeight-_e)|0,ae=Ee.data||null),ae&&(ze===Wc?E(ae instanceof Uint8Array,"buffer must be 'Uint8Array' when reading from a framebuffer of type 'uint8'"):ze===Lf&&E(ae instanceof Float32Array,"buffer must be 'Float32Array' when reading from a framebuffer of type 'float'")),E(Ne>0&&Ne+Ge<=oe.framebufferWidth,"invalid width for read pixels"),E(X>0&&X+_e<=oe.framebufferHeight,"invalid height for read pixels"),O();var Ae=Ne*X*4;return ae||(ze===Wc?ae=new Uint8Array(Ae):ze===Lf&&(ae=ae||new Float32Array(Ae))),E.isTypedArray(ae,"data buffer for regl.read() must be a typedarray"),E(ae.byteLength>=Ae,"data buffer for regl.read() too small"),x.pixelStorei(J4,4),x.readPixels(Ge,_e,Ne,X,Z4,ze,ae),ae}function Me(Ee){var ze;return A.setFBO({framebuffer:Ee.framebuffer},function(){ze=we(Ee)}),ze}function Te(Ee){return!Ee||!("framebuffer"in Ee)?we(Ee):Me(Ee)}return Te}function T0(x){return Array.prototype.slice.call(x)}function L0(x){return T0(x).join("")}function t_(){var x=0,A=[],O=[];function oe(ze){for(var Ge=0;Ge<O.length;++Ge)if(O[Ge]===ze)return A[Ge];var _e="g"+x++;return A.push(_e),O.push(ze),_e}function he(){var ze=[];function Ge(){ze.push.apply(ze,T0(arguments))}var _e=[];function Ne(){var X="v"+x++;return _e.push(X),arguments.length>0&&(ze.push(X,"="),ze.push.apply(ze,T0(arguments)),ze.push(";")),X}return t(Ge,{def:Ne,toString:function(){return L0([_e.length>0?"var "+_e.join(",")+";":"",L0(ze)])}})}function ee(){var ze=he(),Ge=he(),_e=ze.toString,Ne=Ge.toString;function X(ae,Ae){Ge(ae,Ae,"=",ze.def(ae,Ae),";")}return t(function(){ze.apply(ze,T0(arguments))},{def:ze.def,entry:ze,exit:Ge,save:X,set:function(ae,Ae,je){X(ae,Ae),ze(ae,Ae,"=",je,";")},toString:function(){return _e()+Ne()}})}function re(){var ze=L0(arguments),Ge=ee(),_e=ee(),Ne=Ge.toString,X=_e.toString;return t(Ge,{then:function(){return Ge.apply(Ge,T0(arguments)),this},else:function(){return _e.apply(_e,T0(arguments)),this},toString:function(){var ae=X();return ae&&(ae="else{"+ae+"}"),L0(["if(",ze,"){",Ne(),"}",ae])}})}var we=he(),Me={};function Te(ze,Ge){var _e=[];function Ne(){var ge="a"+_e.length;return _e.push(ge),ge}Ge=Ge||0;for(var X=0;X<Ge;++X)Ne();var ae=ee(),Ae=ae.toString,je=Me[ze]=t(ae,{arg:Ne,toString:function(){return L0(["function(",_e.join(),"){",Ae(),"}"])}});return je}function Ee(){var ze=['"use strict";',we,"return {"];Object.keys(Me).forEach(function(Ne){ze.push('"',Ne,'":',Me[Ne].toString(),",")}),ze.push("}");var Ge=L0(ze).replace(/;/g,`;
`).replace(/}/g,`}
`).replace(/{/g,`{
`),_e=Function.apply(null,A.concat(Ge));return _e.apply(null,O)}return{global:we,link:oe,block:he,proc:Te,scope:ee,cond:re,compile:Ee}}var z0="xyzw".split(""),lm=5121,C0=1,td=2,od=0,nd=1,rd=2,ad=3,zf=4,fm=5,hm=6,um="dither",dm="blend.enable",pm="blend.color",id="blend.equation",sd="blend.func",vm="depth.enable",mm="depth.func",gm="depth.range",xm="depth.mask",cd="colorMask",ym="cull.enable",bm="cull.face",ld="frontFace",fd="lineWidth",wm="polygonOffset.enable",hd="polygonOffset.offset",_m="sample.alpha",km="sample.enable",ud="sample.coverage",Mm="stencil.enable",Em="stencil.mask",dd="stencil.func",pd="stencil.opFront",Vc="stencil.opBack",Sm="scissor.enable",Cf="scissor.box",hi="viewport",Xc="profile",Ss="framebuffer",Yc="vert",Kc="frag",As="elements",Ts="primitive",Ls="count",Nf="offset",Rf="instances",Qc="vao",vd="Width",md="Height",N0=Ss+vd,R0=Ss+md,o_=hi+vd,n_=hi+md,Am="drawingBuffer",Tm=Am+vd,Lm=Am+md,r_=[sd,id,dd,pd,Vc,ud,hi,Cf,hd],O0=34962,a_=34963,i_=35632,s_=35633,zm=3553,c_=34067,l_=2884,f_=3042,h_=3024,u_=2960,d_=2929,p_=3089,v_=32823,m_=32926,g_=32928,gd=5126,Of=35664,Pf=35665,If=35666,xd=5124,Ff=35667,Df=35668,Gf=35669,yd=35670,$f=35671,qf=35672,Hf=35673,Zc=35674,Jc=35675,el=35676,tl=35678,ol=35680,Cm=4,nl=1028,zs=1029,Nm=2304,bd=2305,x_=32775,y_=32776,b_=519,Ii=7680,Rm=0,Om=1,Pm=32774,w_=513,Im=36160,__=36064,Xa={0:0,1:1,zero:0,one:1,"src color":768,"one minus src color":769,"src alpha":770,"one minus src alpha":771,"dst color":774,"one minus dst color":775,"dst alpha":772,"one minus dst alpha":773,"constant color":32769,"one minus constant color":32770,"constant alpha":32771,"one minus constant alpha":32772,"src alpha saturate":776},Fm=["constant color, constant alpha","one minus constant color, constant alpha","constant color, one minus constant alpha","one minus constant color, one minus constant alpha","constant alpha, constant color","constant alpha, one minus constant color","one minus constant alpha, constant color","one minus constant alpha, one minus constant color"],P0={never:512,less:513,"<":513,equal:514,"=":514,"==":514,"===":514,lequal:515,"<=":515,greater:516,">":516,notequal:517,"!=":517,"!==":517,gequal:518,">=":518,always:519},Fi={0:0,zero:0,keep:7680,replace:7681,increment:7682,decrement:7683,"increment wrap":34055,"decrement wrap":34056,invert:5386},Dm={frag:i_,vert:s_},wd={cw:Nm,ccw:bd};function Bf(x){return Array.isArray(x)||e(x)||Ta(x)}function Gm(x){return x.sort(function(A,O){return A===hi?-1:O===hi?1:A<O?-1:1})}function Er(x,A,O,oe){this.thisDep=x,this.contextDep=A,this.propDep=O,this.append=oe}function Di(x){return x&&!(x.thisDep||x.contextDep||x.propDep)}function dn(x){return new Er(!1,!1,!1,x)}function qr(x,A){var O=x.type;if(O===od){var oe=x.data.length;return new Er(!0,oe>=1,oe>=2,A)}else if(O===zf){var he=x.data;return new Er(he.thisDep,he.contextDep,he.propDep,A)}else{if(O===fm)return new Er(!1,!1,!1,A);if(O===hm){for(var ee=!1,re=!1,we=!1,Me=0;Me<x.data.length;++Me){var Te=x.data[Me];if(Te.type===nd)we=!0;else if(Te.type===rd)re=!0;else if(Te.type===ad)ee=!0;else if(Te.type===od){ee=!0;var Ee=Te.data;Ee>=1&&(re=!0),Ee>=2&&(we=!0)}else Te.type===zf&&(ee=ee||Te.data.thisDep,re=re||Te.data.contextDep,we=we||Te.data.propDep)}return new Er(ee,re,we,A)}else return new Er(O===ad,O===rd,O===nd,A)}}var $m=new Er(!1,!1,!1,function(){});function k_(x,A,O,oe,he,ee,re,we,Me,Te,Ee,ze,Ge,_e,Ne){var X=Te.Record,ae={add:32774,subtract:32778,"reverse subtract":32779};O.ext_blend_minmax&&(ae.min=x_,ae.max=y_);var Ae=O.angle_instanced_arrays,je=O.webgl_draw_buffers,ge={dirty:!0,profile:Ne.profile},We={},be=[],Oe={},xe={};function Pe(z){return z.replace(".","_")}function vt(z,M,F){var W=Pe(z);be.push(z),We[W]=ge[W]=!!F,Oe[W]=M}function Nt(z,M,F){var W=Pe(z);be.push(z),Array.isArray(F)?(ge[W]=F.slice(),We[W]=F.slice()):ge[W]=We[W]=F,xe[W]=M}vt(um,h_),vt(dm,f_),Nt(pm,"blendColor",[0,0,0,0]),Nt(id,"blendEquationSeparate",[Pm,Pm]),Nt(sd,"blendFuncSeparate",[Om,Rm,Om,Rm]),vt(vm,d_,!0),Nt(mm,"depthFunc",w_),Nt(gm,"depthRange",[0,1]),Nt(xm,"depthMask",!0),Nt(cd,cd,[!0,!0,!0,!0]),vt(ym,l_),Nt(bm,"cullFace",zs),Nt(ld,ld,bd),Nt(fd,fd,1),vt(wm,v_),Nt(hd,"polygonOffset",[0,0]),vt(_m,m_),vt(km,g_),Nt(ud,"sampleCoverage",[1,!1]),vt(Mm,u_),Nt(Em,"stencilMask",-1),Nt(dd,"stencilFunc",[b_,0,-1]),Nt(pd,"stencilOpSeparate",[nl,Ii,Ii,Ii]),Nt(Vc,"stencilOpSeparate",[zs,Ii,Ii,Ii]),vt(Sm,p_),Nt(Cf,"scissor",[0,0,x.drawingBufferWidth,x.drawingBufferHeight]),Nt(hi,hi,[0,0,x.drawingBufferWidth,x.drawingBufferHeight]);var $e={gl:x,context:Ge,strings:A,next:We,current:ge,draw:ze,elements:ee,buffer:he,shader:Ee,attributes:Te.state,vao:Te,uniforms:Me,framebuffer:we,extensions:O,timer:_e,isBufferArgs:Bf},Le={primTypes:b0,compareFuncs:P0,blendFuncs:Xa,blendEquations:ae,stencilOps:Fi,glTypes:ws,orientationType:wd};E.optional(function(){$e.isArrayLike=sn}),je&&(Le.backBuffer=[zs],Le.drawBuffer=Wt(oe.maxDrawbuffers,function(z){return z===0?[0]:Wt(z,function(M){return __+M})}));var me=0;function Tt(){var z=t_(),M=z.link,F=z.global;z.id=me++,z.batchId="0";var W=M($e),Y=z.shared={props:"a0"};Object.keys($e).forEach(function(I){Y[I]=F.def(W,".",I)}),E.optional(function(){z.CHECK=M(E),z.commandStr=E.guessCommand(),z.command=M(z.commandStr),z.assert=function(I,L,U){I("if(!(",L,"))",this.CHECK,".commandRaise(",M(U),",",this.command,");")},Le.invalidBlendCombinations=Fm});var $=z.next={},D=z.current={};Object.keys(xe).forEach(function(I){Array.isArray(ge[I])&&($[I]=F.def(Y.next,".",I),D[I]=F.def(Y.current,".",I))});var j=z.constants={};Object.keys(Le).forEach(function(I){j[I]=F.def(JSON.stringify(Le[I]))}),z.invoke=function(I,L){switch(L.type){case od:var U=["this",Y.context,Y.props,z.batchId];return I.def(M(L.data),".call(",U.slice(0,Math.max(L.data.length+1,4)),")");case nd:return I.def(Y.props,L.data);case rd:return I.def(Y.context,L.data);case ad:return I.def("this",L.data);case zf:return L.data.append(z,I),L.data.ref;case fm:return L.data.toString();case hm:return L.data.map(function(K){return z.invoke(I,K)})}},z.attribCache={};var C={};return z.scopeAttrib=function(I){var L=A.id(I);if(L in C)return C[L];var U=Te.scope[L];U||(U=Te.scope[L]=new X);var K=C[L]=M(U);return K},z}function $t(z){var M=z.static,F=z.dynamic,W;if(Xc in M){var Y=!!M[Xc];W=dn(function(D,j){return Y}),W.enable=Y}else if(Xc in F){var $=F[Xc];W=qr($,function(D,j){return D.invoke(j,$)})}return W}function Ze(z,M){var F=z.static,W=z.dynamic;if(Ss in F){var Y=F[Ss];return Y?(Y=we.getFramebuffer(Y),E.command(Y,"invalid framebuffer object"),dn(function(D,j){var C=D.link(Y),I=D.shared;j.set(I.framebuffer,".next",C);var L=I.context;return j.set(L,"."+N0,C+".width"),j.set(L,"."+R0,C+".height"),C})):dn(function(D,j){var C=D.shared;j.set(C.framebuffer,".next","null");var I=C.context;return j.set(I,"."+N0,I+"."+Tm),j.set(I,"."+R0,I+"."+Lm),"null"})}else if(Ss in W){var $=W[Ss];return qr($,function(D,j){var C=D.invoke(j,$),I=D.shared,L=I.framebuffer,U=j.def(L,".getFramebuffer(",C,")");E.optional(function(){D.assert(j,"!"+C+"||"+U,"invalid framebuffer object")}),j.set(L,".next",U);var K=I.context;return j.set(K,"."+N0,U+"?"+U+".width:"+K+"."+Tm),j.set(K,"."+R0,U+"?"+U+".height:"+K+"."+Lm),U})}else return null}function Yt(z,M,F){var W=z.static,Y=z.dynamic;function $(C){if(C in W){var I=W[C];E.commandType(I,"object","invalid "+C,F.commandStr);var L=!0,U=I.x|0,K=I.y|0,fe,ue;return"width"in I?(fe=I.width|0,E.command(fe>=0,"invalid "+C,F.commandStr)):L=!1,"height"in I?(ue=I.height|0,E.command(ue>=0,"invalid "+C,F.commandStr)):L=!1,new Er(!L&&M&&M.thisDep,!L&&M&&M.contextDep,!L&&M&&M.propDep,function(lt,Ht){var Je=lt.shared.context,kt=fe;"width"in I||(kt=Ht.def(Je,".",N0,"-",U));var It=ue;return"height"in I||(It=Ht.def(Je,".",R0,"-",K)),[U,K,kt,It]})}else if(C in Y){var ce=Y[C],Se=qr(ce,function(lt,Ht){var Je=lt.invoke(Ht,ce);E.optional(function(){lt.assert(Ht,Je+"&&typeof "+Je+'==="object"',"invalid "+C)});var kt=lt.shared.context,It=Ht.def(Je,".x|0"),po=Ht.def(Je,".y|0"),en=Ht.def('"width" in ',Je,"?",Je,".width|0:","(",kt,".",N0,"-",It,")"),Sr=Ht.def('"height" in ',Je,"?",Je,".height|0:","(",kt,".",R0,"-",po,")");return E.optional(function(){lt.assert(Ht,en+">=0&&"+Sr+">=0","invalid "+C)}),[It,po,en,Sr]});return M&&(Se.thisDep=Se.thisDep||M.thisDep,Se.contextDep=Se.contextDep||M.contextDep,Se.propDep=Se.propDep||M.propDep),Se}else return M?new Er(M.thisDep,M.contextDep,M.propDep,function(lt,Ht){var Je=lt.shared.context;return[0,0,Ht.def(Je,".",N0),Ht.def(Je,".",R0)]}):null}var D=$(hi);if(D){var j=D;D=new Er(D.thisDep,D.contextDep,D.propDep,function(C,I){var L=j.append(C,I),U=C.shared.context;return I.set(U,"."+o_,L[2]),I.set(U,"."+n_,L[3]),L})}return{viewport:D,scissor_box:$(Cf)}}function Pt(z,M){var F=z.static,W=typeof F[Kc]=="string"&&typeof F[Yc]=="string";if(W){if(Object.keys(M.dynamic).length>0)return null;var Y=M.static,$=Object.keys(Y);if($.length>0&&typeof Y[$[0]]=="number"){for(var D=[],j=0;j<$.length;++j)E(typeof Y[$[j]]=="number","must specify all vertex attribute locations when using vaos"),D.push([Y[$[j]]|0,$[j]]);return D}}return null}function Ut(z,M,F){var W=z.static,Y=z.dynamic;function $(L){if(L in W){var U=A.id(W[L]);E.optional(function(){Ee.shader(Dm[L],U,E.guessCommand())});var K=dn(function(){return U});return K.id=U,K}else if(L in Y){var fe=Y[L];return qr(fe,function(ue,ce){var Se=ue.invoke(ce,fe),lt=ce.def(ue.shared.strings,".id(",Se,")");return E.optional(function(){ce(ue.shared.shader,".shader(",Dm[L],",",lt,",",ue.command,");")}),lt})}return null}var D=$(Kc),j=$(Yc),C=null,I;return Di(D)&&Di(j)?(C=Ee.program(j.id,D.id,null,F),I=dn(function(L,U){return L.link(C)})):I=new Er(D&&D.thisDep||j&&j.thisDep,D&&D.contextDep||j&&j.contextDep,D&&D.propDep||j&&j.propDep,function(L,U){var K=L.shared.shader,fe;D?fe=D.append(L,U):fe=U.def(K,".",Kc);var ue;j?ue=j.append(L,U):ue=U.def(K,".",Yc);var ce=K+".program("+ue+","+fe;return E.optional(function(){ce+=","+L.command}),U.def(ce+")")}),{frag:D,vert:j,progVar:I,program:C}}function uo(z,M){var F=z.static,W=z.dynamic;function Y(){if(As in F){var L=F[As];Bf(L)?L=ee.getElements(ee.create(L,!0)):L&&(L=ee.getElements(L),E.command(L,"invalid elements",M.commandStr));var U=dn(function(fe,ue){if(L){var ce=fe.link(L);return fe.ELEMENTS=ce,ce}return fe.ELEMENTS=null,null});return U.value=L,U}else if(As in W){var K=W[As];return qr(K,function(fe,ue){var ce=fe.shared,Se=ce.isBufferArgs,lt=ce.elements,Ht=fe.invoke(ue,K),Je=ue.def("null"),kt=ue.def(Se,"(",Ht,")"),It=fe.cond(kt).then(Je,"=",lt,".createStream(",Ht,");").else(Je,"=",lt,".getElements(",Ht,");");return E.optional(function(){fe.assert(It.else,"!"+Ht+"||"+Je,"invalid elements")}),ue.entry(It),ue.exit(fe.cond(kt).then(lt,".destroyStream(",Je,");")),fe.ELEMENTS=Je,Je})}return null}var $=Y();function D(){if(Ts in F){var L=F[Ts];return E.commandParameter(L,b0,"invalid primitve",M.commandStr),dn(function(K,fe){return b0[L]})}else if(Ts in W){var U=W[Ts];return qr(U,function(K,fe){var ue=K.constants.primTypes,ce=K.invoke(fe,U);return E.optional(function(){K.assert(fe,ce+" in "+ue,"invalid primitive, must be one of "+Object.keys(b0))}),fe.def(ue,"[",ce,"]")})}else if($)return Di($)?$.value?dn(function(K,fe){return fe.def(K.ELEMENTS,".primType")}):dn(function(){return Cm}):new Er($.thisDep,$.contextDep,$.propDep,function(K,fe){var ue=K.ELEMENTS;return fe.def(ue,"?",ue,".primType:",Cm)});return null}function j(L,U){if(L in F){var K=F[L]|0;return E.command(!U||K>=0,"invalid "+L,M.commandStr),dn(function(ue,ce){return U&&(ue.OFFSET=K),K})}else if(L in W){var fe=W[L];return qr(fe,function(ue,ce){var Se=ue.invoke(ce,fe);return U&&(ue.OFFSET=Se,E.optional(function(){ue.assert(ce,Se+">=0","invalid "+L)})),Se})}else if(U&&$)return dn(function(ue,ce){return ue.OFFSET="0",0});return null}var C=j(Nf,!0);function I(){if(Ls in F){var L=F[Ls]|0;return E.command(typeof L=="number"&&L>=0,"invalid vertex count",M.commandStr),dn(function(){return L})}else if(Ls in W){var U=W[Ls];return qr(U,function(ue,ce){var Se=ue.invoke(ce,U);return E.optional(function(){ue.assert(ce,"typeof "+Se+'==="number"&&'+Se+">=0&&"+Se+"===("+Se+"|0)","invalid vertex count")}),Se})}else if($)if(Di($)){if($)return C?new Er(C.thisDep,C.contextDep,C.propDep,function(ue,ce){var Se=ce.def(ue.ELEMENTS,".vertCount-",ue.OFFSET);return E.optional(function(){ue.assert(ce,Se+">=0","invalid vertex offset/element buffer too small")}),Se}):dn(function(ue,ce){return ce.def(ue.ELEMENTS,".vertCount")});var K=dn(function(){return-1});return E.optional(function(){K.MISSING=!0}),K}else{var fe=new Er($.thisDep||C.thisDep,$.contextDep||C.contextDep,$.propDep||C.propDep,function(ue,ce){var Se=ue.ELEMENTS;return ue.OFFSET?ce.def(Se,"?",Se,".vertCount-",ue.OFFSET,":-1"):ce.def(Se,"?",Se,".vertCount:-1")});return E.optional(function(){fe.DYNAMIC=!0}),fe}return null}return{elements:$,primitive:D(),count:I(),instances:j(Rf,!1),offset:C}}function pn(z,M){var F=z.static,W=z.dynamic,Y={};return be.forEach(function($){var D=Pe($);function j(C,I){if($ in F){var L=C(F[$]);Y[D]=dn(function(){return L})}else if($ in W){var U=W[$];Y[D]=qr(U,function(K,fe){return I(K,fe,K.invoke(fe,U))})}}switch($){case ym:case dm:case um:case Mm:case vm:case Sm:case wm:case _m:case km:case xm:return j(function(C){return E.commandType(C,"boolean",$,M.commandStr),C},function(C,I,L){return E.optional(function(){C.assert(I,"typeof "+L+'==="boolean"',"invalid flag "+$,C.commandStr)}),L});case mm:return j(function(C){return E.commandParameter(C,P0,"invalid "+$,M.commandStr),P0[C]},function(C,I,L){var U=C.constants.compareFuncs;return E.optional(function(){C.assert(I,L+" in "+U,"invalid "+$+", must be one of "+Object.keys(P0))}),I.def(U,"[",L,"]")});case gm:return j(function(C){return E.command(sn(C)&&C.length===2&&typeof C[0]=="number"&&typeof C[1]=="number"&&C[0]<=C[1],"depth range is 2d array",M.commandStr),C},function(C,I,L){E.optional(function(){C.assert(I,C.shared.isArrayLike+"("+L+")&&"+L+".length===2&&typeof "+L+'[0]==="number"&&typeof '+L+'[1]==="number"&&'+L+"[0]<="+L+"[1]","depth range must be a 2d array")});var U=I.def("+",L,"[0]"),K=I.def("+",L,"[1]");return[U,K]});case sd:return j(function(C){E.commandType(C,"object","blend.func",M.commandStr);var I="srcRGB"in C?C.srcRGB:C.src,L="srcAlpha"in C?C.srcAlpha:C.src,U="dstRGB"in C?C.dstRGB:C.dst,K="dstAlpha"in C?C.dstAlpha:C.dst;return E.commandParameter(I,Xa,D+".srcRGB",M.commandStr),E.commandParameter(L,Xa,D+".srcAlpha",M.commandStr),E.commandParameter(U,Xa,D+".dstRGB",M.commandStr),E.commandParameter(K,Xa,D+".dstAlpha",M.commandStr),E.command(Fm.indexOf(I+", "+U)===-1,"unallowed blending combination (srcRGB, dstRGB) = ("+I+", "+U+")",M.commandStr),[Xa[I],Xa[U],Xa[L],Xa[K]]},function(C,I,L){var U=C.constants.blendFuncs;E.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid blend func, must be an object")});function K(Je,kt){var It=I.def('"',Je,kt,'" in ',L,"?",L,".",Je,kt,":",L,".",Je);return E.optional(function(){C.assert(I,It+" in "+U,"invalid "+$+"."+Je+kt+", must be one of "+Object.keys(Xa))}),It}var fe=K("src","RGB"),ue=K("dst","RGB");E.optional(function(){var Je=C.constants.invalidBlendCombinations;C.assert(I,Je+".indexOf("+fe+'+", "+'+ue+") === -1 ","unallowed blending combination for (srcRGB, dstRGB)")});var ce=I.def(U,"[",fe,"]"),Se=I.def(U,"[",K("src","Alpha"),"]"),lt=I.def(U,"[",ue,"]"),Ht=I.def(U,"[",K("dst","Alpha"),"]");return[ce,lt,Se,Ht]});case id:return j(function(C){if(typeof C=="string")return E.commandParameter(C,ae,"invalid "+$,M.commandStr),[ae[C],ae[C]];if(typeof C=="object")return E.commandParameter(C.rgb,ae,$+".rgb",M.commandStr),E.commandParameter(C.alpha,ae,$+".alpha",M.commandStr),[ae[C.rgb],ae[C.alpha]];E.commandRaise("invalid blend.equation",M.commandStr)},function(C,I,L){var U=C.constants.blendEquations,K=I.def(),fe=I.def(),ue=C.cond("typeof ",L,'==="string"');return E.optional(function(){function ce(Se,lt,Ht){C.assert(Se,Ht+" in "+U,"invalid "+lt+", must be one of "+Object.keys(ae))}ce(ue.then,$,L),C.assert(ue.else,L+"&&typeof "+L+'==="object"',"invalid "+$),ce(ue.else,$+".rgb",L+".rgb"),ce(ue.else,$+".alpha",L+".alpha")}),ue.then(K,"=",fe,"=",U,"[",L,"];"),ue.else(K,"=",U,"[",L,".rgb];",fe,"=",U,"[",L,".alpha];"),I(ue),[K,fe]});case pm:return j(function(C){return E.command(sn(C)&&C.length===4,"blend.color must be a 4d array",M.commandStr),Wt(4,function(I){return+C[I]})},function(C,I,L){return E.optional(function(){C.assert(I,C.shared.isArrayLike+"("+L+")&&"+L+".length===4","blend.color must be a 4d array")}),Wt(4,function(U){return I.def("+",L,"[",U,"]")})});case Em:return j(function(C){return E.commandType(C,"number",D,M.commandStr),C|0},function(C,I,L){return E.optional(function(){C.assert(I,"typeof "+L+'==="number"',"invalid stencil.mask")}),I.def(L,"|0")});case dd:return j(function(C){E.commandType(C,"object",D,M.commandStr);var I=C.cmp||"keep",L=C.ref||0,U="mask"in C?C.mask:-1;return E.commandParameter(I,P0,$+".cmp",M.commandStr),E.commandType(L,"number",$+".ref",M.commandStr),E.commandType(U,"number",$+".mask",M.commandStr),[P0[I],L,U]},function(C,I,L){var U=C.constants.compareFuncs;E.optional(function(){function ce(){C.assert(I,Array.prototype.join.call(arguments,""),"invalid stencil.func")}ce(L+"&&typeof ",L,'==="object"'),ce('!("cmp" in ',L,")||(",L,".cmp in ",U,")")});var K=I.def('"cmp" in ',L,"?",U,"[",L,".cmp]",":",Ii),fe=I.def(L,".ref|0"),ue=I.def('"mask" in ',L,"?",L,".mask|0:-1");return[K,fe,ue]});case pd:case Vc:return j(function(C){E.commandType(C,"object",D,M.commandStr);var I=C.fail||"keep",L=C.zfail||"keep",U=C.zpass||"keep";return E.commandParameter(I,Fi,$+".fail",M.commandStr),E.commandParameter(L,Fi,$+".zfail",M.commandStr),E.commandParameter(U,Fi,$+".zpass",M.commandStr),[$===Vc?zs:nl,Fi[I],Fi[L],Fi[U]]},function(C,I,L){var U=C.constants.stencilOps;E.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid "+$)});function K(fe){return E.optional(function(){C.assert(I,'!("'+fe+'" in '+L+")||("+L+"."+fe+" in "+U+")","invalid "+$+"."+fe+", must be one of "+Object.keys(Fi))}),I.def('"',fe,'" in ',L,"?",U,"[",L,".",fe,"]:",Ii)}return[$===Vc?zs:nl,K("fail"),K("zfail"),K("zpass")]});case hd:return j(function(C){E.commandType(C,"object",D,M.commandStr);var I=C.factor|0,L=C.units|0;return E.commandType(I,"number",D+".factor",M.commandStr),E.commandType(L,"number",D+".units",M.commandStr),[I,L]},function(C,I,L){E.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid "+$)});var U=I.def(L,".factor|0"),K=I.def(L,".units|0");return[U,K]});case bm:return j(function(C){var I=0;return C==="front"?I=nl:C==="back"&&(I=zs),E.command(!!I,D,M.commandStr),I},function(C,I,L){return E.optional(function(){C.assert(I,L+'==="front"||'+L+'==="back"',"invalid cull.face")}),I.def(L,'==="front"?',nl,":",zs)});case fd:return j(function(C){return E.command(typeof C=="number"&&C>=oe.lineWidthDims[0]&&C<=oe.lineWidthDims[1],"invalid line width, must be a positive number between "+oe.lineWidthDims[0]+" and "+oe.lineWidthDims[1],M.commandStr),C},function(C,I,L){return E.optional(function(){C.assert(I,"typeof "+L+'==="number"&&'+L+">="+oe.lineWidthDims[0]+"&&"+L+"<="+oe.lineWidthDims[1],"invalid line width")}),L});case ld:return j(function(C){return E.commandParameter(C,wd,D,M.commandStr),wd[C]},function(C,I,L){return E.optional(function(){C.assert(I,L+'==="cw"||'+L+'==="ccw"',"invalid frontFace, must be one of cw,ccw")}),I.def(L+'==="cw"?'+Nm+":"+bd)});case cd:return j(function(C){return E.command(sn(C)&&C.length===4,"color.mask must be length 4 array",M.commandStr),C.map(function(I){return!!I})},function(C,I,L){return E.optional(function(){C.assert(I,C.shared.isArrayLike+"("+L+")&&"+L+".length===4","invalid color.mask")}),Wt(4,function(U){return"!!"+L+"["+U+"]"})});case ud:return j(function(C){E.command(typeof C=="object"&&C,D,M.commandStr);var I="value"in C?C.value:1,L=!!C.invert;return E.command(typeof I=="number"&&I>=0&&I<=1,"sample.coverage.value must be a number between 0 and 1",M.commandStr),[I,L]},function(C,I,L){E.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid sample.coverage")});var U=I.def('"value" in ',L,"?+",L,".value:1"),K=I.def("!!",L,".invert");return[U,K]})}}),Y}function Nn(z,M){var F=z.static,W=z.dynamic,Y={};return Object.keys(F).forEach(function($){var D=F[$],j;if(typeof D=="number"||typeof D=="boolean")j=dn(function(){return D});else if(typeof D=="function"){var C=D._reglType;C==="texture2d"||C==="textureCube"?j=dn(function(I){return I.link(D)}):C==="framebuffer"||C==="framebufferCube"?(E.command(D.color.length>0,'missing color attachment for framebuffer sent to uniform "'+$+'"',M.commandStr),j=dn(function(I){return I.link(D.color[0])})):E.commandRaise('invalid data for uniform "'+$+'"',M.commandStr)}else sn(D)?j=dn(function(I){var L=I.global.def("[",Wt(D.length,function(U){return E.command(typeof D[U]=="number"||typeof D[U]=="boolean","invalid uniform "+$,I.commandStr),D[U]}),"]");return L}):E.commandRaise('invalid or missing data for uniform "'+$+'"',M.commandStr);j.value=D,Y[$]=j}),Object.keys(W).forEach(function($){var D=W[$];Y[$]=qr(D,function(j,C){return j.invoke(C,D)})}),Y}function oo(z,M){var F=z.static,W=z.dynamic,Y={};return Object.keys(F).forEach(function($){var D=F[$],j=A.id($),C=new X;if(Bf(D))C.state=C0,C.buffer=he.getBuffer(he.create(D,O0,!1,!0)),C.type=0;else{var I=he.getBuffer(D);if(I)C.state=C0,C.buffer=I,C.type=0;else if(E.command(typeof D=="object"&&D,"invalid data for attribute "+$,M.commandStr),"constant"in D){var L=D.constant;C.buffer="null",C.state=td,typeof L=="number"?C.x=L:(E.command(sn(L)&&L.length>0&&L.length<=4,"invalid constant for attribute "+$,M.commandStr),z0.forEach(function(lt,Ht){Ht<L.length&&(C[lt]=L[Ht])}))}else{Bf(D.buffer)?I=he.getBuffer(he.create(D.buffer,O0,!1,!0)):I=he.getBuffer(D.buffer),E.command(!!I,'missing buffer for attribute "'+$+'"',M.commandStr);var U=D.offset|0;E.command(U>=0,'invalid offset for attribute "'+$+'"',M.commandStr);var K=D.stride|0;E.command(K>=0&&K<256,'invalid stride for attribute "'+$+'", must be integer betweeen [0, 255]',M.commandStr);var fe=D.size|0;E.command(!("size"in D)||fe>0&&fe<=4,'invalid size for attribute "'+$+'", must be 1,2,3,4',M.commandStr);var ue=!!D.normalized,ce=0;"type"in D&&(E.commandParameter(D.type,ws,"invalid type for attribute "+$,M.commandStr),ce=ws[D.type]);var Se=D.divisor|0;"divisor"in D&&(E.command(Se===0||Ae,'cannot specify divisor for attribute "'+$+'", instancing not supported',M.commandStr),E.command(Se>=0,'invalid divisor for attribute "'+$+'"',M.commandStr)),E.optional(function(){var lt=M.commandStr,Ht=["buffer","offset","divisor","normalized","type","size","stride"];Object.keys(D).forEach(function(Je){E.command(Ht.indexOf(Je)>=0,'unknown parameter "'+Je+'" for attribute pointer "'+$+'" (valid parameters are '+Ht+")",lt)})}),C.buffer=I,C.state=C0,C.size=fe,C.normalized=ue,C.type=ce||I.dtype,C.offset=U,C.stride=K,C.divisor=Se}}Y[$]=dn(function(lt,Ht){var Je=lt.attribCache;if(j in Je)return Je[j];var kt={isStream:!1};return Object.keys(C).forEach(function(It){kt[It]=C[It]}),C.buffer&&(kt.buffer=lt.link(C.buffer),kt.type=kt.type||kt.buffer+".dtype"),Je[j]=kt,kt})}),Object.keys(W).forEach(function($){var D=W[$];function j(C,I){var L=C.invoke(I,D),U=C.shared,K=C.constants,fe=U.isBufferArgs,ue=U.buffer;E.optional(function(){C.assert(I,L+"&&(typeof "+L+'==="object"||typeof '+L+'==="function")&&('+fe+"("+L+")||"+ue+".getBuffer("+L+")||"+ue+".getBuffer("+L+".buffer)||"+fe+"("+L+'.buffer)||("constant" in '+L+"&&(typeof "+L+'.constant==="number"||'+U.isArrayLike+"("+L+".constant))))",'invalid dynamic attribute "'+$+'"')});var ce={isStream:I.def(!1)},Se=new X;Se.state=C0,Object.keys(Se).forEach(function(kt){ce[kt]=I.def(""+Se[kt])});var lt=ce.buffer,Ht=ce.type;I("if(",fe,"(",L,")){",ce.isStream,"=true;",lt,"=",ue,".createStream(",O0,",",L,");",Ht,"=",lt,".dtype;","}else{",lt,"=",ue,".getBuffer(",L,");","if(",lt,"){",Ht,"=",lt,".dtype;",'}else if("constant" in ',L,"){",ce.state,"=",td,";","if(typeof "+L+'.constant === "number"){',ce[z0[0]],"=",L,".constant;",z0.slice(1).map(function(kt){return ce[kt]}).join("="),"=0;","}else{",z0.map(function(kt,It){return ce[kt]+"="+L+".constant.length>"+It+"?"+L+".constant["+It+"]:0;"}).join(""),"}}else{","if(",fe,"(",L,".buffer)){",lt,"=",ue,".createStream(",O0,",",L,".buffer);","}else{",lt,"=",ue,".getBuffer(",L,".buffer);","}",Ht,'="type" in ',L,"?",K.glTypes,"[",L,".type]:",lt,".dtype;",ce.normalized,"=!!",L,".normalized;");function Je(kt){I(ce[kt],"=",L,".",kt,"|0;")}return Je("size"),Je("offset"),Je("stride"),Je("divisor"),I("}}"),I.exit("if(",ce.isStream,"){",ue,".destroyStream(",lt,");","}"),ce}Y[$]=qr(D,j)}),Y}function kn(z,M){var F=z.static,W=z.dynamic;if(Qc in F){var Y=F[Qc];return Y!==null&&Te.getVAO(Y)===null&&(Y=Te.createVAO(Y)),dn(function(D){return D.link(Te.getVAO(Y))})}else if(Qc in W){var $=W[Qc];return qr($,function(D,j){var C=D.invoke(j,$);return j.def(D.shared.vao+".getVAO("+C+")")})}return null}function Go(z){var M=z.static,F=z.dynamic,W={};return Object.keys(M).forEach(function(Y){var $=M[Y];W[Y]=dn(function(D,j){return typeof $=="number"||typeof $=="boolean"?""+$:D.link($)})}),Object.keys(F).forEach(function(Y){var $=F[Y];W[Y]=qr($,function(D,j){return D.invoke(j,$)})}),W}function vn(z,M,F,W,Y){var $=z.static,D=z.dynamic;E.optional(function(){var Je=[Ss,Yc,Kc,As,Ts,Nf,Ls,Rf,Xc,Qc].concat(be);function kt(It){Object.keys(It).forEach(function(po){E.command(Je.indexOf(po)>=0,'unknown parameter "'+po+'"',Y.commandStr)})}kt($),kt(D)});var j=Pt(z,M),C=Ze(z,Y),I=Yt(z,C,Y),L=uo(z,Y),U=pn(z,Y),K=Ut(z,Y,j);function fe(Je){var kt=I[Je];kt&&(U[Je]=kt)}fe(hi),fe(Pe(Cf));var ue=Object.keys(U).length>0,ce={framebuffer:C,draw:L,shader:K,state:U,dirty:ue,scopeVAO:null,drawVAO:null,useVAO:!1,attributes:{}};if(ce.profile=$t(z,Y),ce.uniforms=Nn(F,Y),ce.drawVAO=ce.scopeVAO=kn(z,Y),!ce.drawVAO&&K.program&&!j&&O.angle_instanced_arrays){var Se=!0,lt=K.program.attributes.map(function(Je){var kt=M.static[Je];return Se=Se&&!!kt,kt});if(Se&&lt.length>0){var Ht=Te.getVAO(Te.createVAO(lt));ce.drawVAO=new Er(null,null,null,function(Je,kt){return Je.link(Ht)}),ce.useVAO=!0}}return j?ce.useVAO=!0:ce.attributes=oo(M,Y),ce.context=Go(W,Y),ce}function Mn(z,M,F){var W=z.shared,Y=W.context,$=z.scope();Object.keys(F).forEach(function(D){M.save(Y,"."+D);var j=F[D],C=j.append(z,M);Array.isArray(C)?$(Y,".",D,"=[",C.join(),"];"):$(Y,".",D,"=",C,";")}),M($)}function En(z,M,F,W){var Y=z.shared,$=Y.gl,D=Y.framebuffer,j;je&&(j=M.def(Y.extensions,".webgl_draw_buffers"));var C=z.constants,I=C.drawBuffer,L=C.backBuffer,U;F?U=F.append(z,M):U=M.def(D,".next"),W||M("if(",U,"!==",D,".cur){"),M("if(",U,"){",$,".bindFramebuffer(",Im,",",U,".framebuffer);"),je&&M(j,".drawBuffersWEBGL(",I,"[",U,".colorAttachments.length]);"),M("}else{",$,".bindFramebuffer(",Im,",null);"),je&&M(j,".drawBuffersWEBGL(",L,");"),M("}",D,".cur=",U,";"),W||M("}")}function jn(z,M,F){var W=z.shared,Y=W.gl,$=z.current,D=z.next,j=W.current,C=W.next,I=z.cond(j,".dirty");be.forEach(function(L){var U=Pe(L);if(!(U in F.state)){var K,fe;if(U in D){K=D[U],fe=$[U];var ue=Wt(ge[U].length,function(Se){return I.def(K,"[",Se,"]")});I(z.cond(ue.map(function(Se,lt){return Se+"!=="+fe+"["+lt+"]"}).join("||")).then(Y,".",xe[U],"(",ue,");",ue.map(function(Se,lt){return fe+"["+lt+"]="+Se}).join(";"),";"))}else{K=I.def(C,".",U);var ce=z.cond(K,"!==",j,".",U);I(ce),U in Oe?ce(z.cond(K).then(Y,".enable(",Oe[U],");").else(Y,".disable(",Oe[U],");"),j,".",U,"=",K,";"):ce(Y,".",xe[U],"(",K,");",j,".",U,"=",K,";")}}}),Object.keys(F.state).length===0&&I(j,".dirty=false;"),M(I)}function Jn(z,M,F,W){var Y=z.shared,$=z.current,D=Y.current,j=Y.gl;Gm(Object.keys(F)).forEach(function(C){var I=F[C];if(!(W&&!W(I))){var L=I.append(z,M);if(Oe[C]){var U=Oe[C];Di(I)?L?M(j,".enable(",U,");"):M(j,".disable(",U,");"):M(z.cond(L).then(j,".enable(",U,");").else(j,".disable(",U,");")),M(D,".",C,"=",L,";")}else if(sn(L)){var K=$[C];M(j,".",xe[C],"(",L,");",L.map(function(fe,ue){return K+"["+ue+"]="+fe}).join(";"),";")}else M(j,".",xe[C],"(",L,");",D,".",C,"=",L,";")}})}function cn(z,M){Ae&&(z.instancing=M.def(z.shared.extensions,".angle_instanced_arrays"))}function qt(z,M,F,W,Y){var $=z.shared,D=z.stats,j=$.current,C=$.timer,I=F.profile;function L(){return typeof performance=="undefined"?"Date.now()":"performance.now()"}var U,K;function fe(Je){U=M.def(),Je(U,"=",L(),";"),typeof Y=="string"?Je(D,".count+=",Y,";"):Je(D,".count++;"),_e&&(W?(K=M.def(),Je(K,"=",C,".getNumPendingQueries();")):Je(C,".beginQuery(",D,");"))}function ue(Je){Je(D,".cpuTime+=",L(),"-",U,";"),_e&&(W?Je(C,".pushScopeStats(",K,",",C,".getNumPendingQueries(),",D,");"):Je(C,".endQuery();"))}function ce(Je){var kt=M.def(j,".profile");M(j,".profile=",Je,";"),M.exit(j,".profile=",kt,";")}var Se;if(I){if(Di(I)){I.enable?(fe(M),ue(M.exit),ce("true")):ce("false");return}Se=I.append(z,M),ce(Se)}else Se=M.def(j,".profile");var lt=z.block();fe(lt),M("if(",Se,"){",lt,"}");var Ht=z.block();ue(Ht),M.exit("if(",Se,"){",Ht,"}")}function er(z,M,F,W,Y){var $=z.shared;function D(C){switch(C){case Of:case Ff:case $f:return 2;case Pf:case Df:case qf:return 3;case If:case Gf:case Hf:return 4;default:return 1}}function j(C,I,L){var U=$.gl,K=M.def(C,".location"),fe=M.def($.attributes,"[",K,"]"),ue=L.state,ce=L.buffer,Se=[L.x,L.y,L.z,L.w],lt=["buffer","normalized","offset","stride"];function Ht(){M("if(!",fe,".buffer){",U,".enableVertexAttribArray(",K,");}");var kt=L.type,It;if(L.size?It=M.def(L.size,"||",I):It=I,M("if(",fe,".type!==",kt,"||",fe,".size!==",It,"||",lt.map(function(en){return fe+"."+en+"!=="+L[en]}).join("||"),"){",U,".bindBuffer(",O0,",",ce,".buffer);",U,".vertexAttribPointer(",[K,It,kt,L.normalized,L.stride,L.offset],");",fe,".type=",kt,";",fe,".size=",It,";",lt.map(function(en){return fe+"."+en+"="+L[en]+";"}).join(""),"}"),Ae){var po=L.divisor;M("if(",fe,".divisor!==",po,"){",z.instancing,".vertexAttribDivisorANGLE(",[K,po],");",fe,".divisor=",po,";}")}}function Je(){M("if(",fe,".buffer){",U,".disableVertexAttribArray(",K,");",fe,".buffer=null;","}if(",z0.map(function(kt,It){return fe+"."+kt+"!=="+Se[It]}).join("||"),"){",U,".vertexAttrib4f(",K,",",Se,");",z0.map(function(kt,It){return fe+"."+kt+"="+Se[It]+";"}).join(""),"}")}ue===C0?Ht():ue===td?Je():(M("if(",ue,"===",C0,"){"),Ht(),M("}else{"),Je(),M("}"))}W.forEach(function(C){var I=C.name,L=F.attributes[I],U;if(L){if(!Y(L))return;U=L.append(z,M)}else{if(!Y($m))return;var K=z.scopeAttrib(I);E.optional(function(){z.assert(M,K+".state","missing attribute "+I)}),U={},Object.keys(new X).forEach(function(fe){U[fe]=M.def(K,".",fe)})}j(z.link(C),D(C.info.type),U)})}function yo(z,M,F,W,Y){for(var $=z.shared,D=$.gl,j,C=0;C<W.length;++C){var I=W[C],L=I.name,U=I.info.type,K=F.uniforms[L],fe=z.link(I),ue=fe+".location",ce;if(K){if(!Y(K))continue;if(Di(K)){var Se=K.value;if(E.command(Se!==null&&typeof Se!="undefined",'missing uniform "'+L+'"',z.commandStr),U===tl||U===ol){E.command(typeof Se=="function"&&(U===tl&&(Se._reglType==="texture2d"||Se._reglType==="framebuffer")||U===ol&&(Se._reglType==="textureCube"||Se._reglType==="framebufferCube")),"invalid texture for uniform "+L,z.commandStr);var lt=z.link(Se._texture||Se.color[0]._texture);M(D,".uniform1i(",ue,",",lt+".bind());"),M.exit(lt,".unbind();")}else if(U===Zc||U===Jc||U===el){E.optional(function(){E.command(sn(Se),"invalid matrix for uniform "+L,z.commandStr),E.command(U===Zc&&Se.length===4||U===Jc&&Se.length===9||U===el&&Se.length===16,"invalid length for matrix uniform "+L,z.commandStr)});var Ht=z.global.def("new Float32Array(["+Array.prototype.slice.call(Se)+"])"),Je=2;U===Jc?Je=3:U===el&&(Je=4),M(D,".uniformMatrix",Je,"fv(",ue,",false,",Ht,");")}else{switch(U){case gd:E.commandType(Se,"number","uniform "+L,z.commandStr),j="1f";break;case Of:E.command(sn(Se)&&Se.length===2,"uniform "+L,z.commandStr),j="2f";break;case Pf:E.command(sn(Se)&&Se.length===3,"uniform "+L,z.commandStr),j="3f";break;case If:E.command(sn(Se)&&Se.length===4,"uniform "+L,z.commandStr),j="4f";break;case yd:E.commandType(Se,"boolean","uniform "+L,z.commandStr),j="1i";break;case xd:E.commandType(Se,"number","uniform "+L,z.commandStr),j="1i";break;case $f:E.command(sn(Se)&&Se.length===2,"uniform "+L,z.commandStr),j="2i";break;case Ff:E.command(sn(Se)&&Se.length===2,"uniform "+L,z.commandStr),j="2i";break;case qf:E.command(sn(Se)&&Se.length===3,"uniform "+L,z.commandStr),j="3i";break;case Df:E.command(sn(Se)&&Se.length===3,"uniform "+L,z.commandStr),j="3i";break;case Hf:E.command(sn(Se)&&Se.length===4,"uniform "+L,z.commandStr),j="4i";break;case Gf:E.command(sn(Se)&&Se.length===4,"uniform "+L,z.commandStr),j="4i";break}M(D,".uniform",j,"(",ue,",",sn(Se)?Array.prototype.slice.call(Se):Se,");")}continue}else ce=K.append(z,M)}else{if(!Y($m))continue;ce=M.def($.uniforms,"[",A.id(L),"]")}U===tl?(E(!Array.isArray(ce),"must specify a scalar prop for textures"),M("if(",ce,"&&",ce,'._reglType==="framebuffer"){',ce,"=",ce,".color[0];","}")):U===ol&&(E(!Array.isArray(ce),"must specify a scalar prop for cube maps"),M("if(",ce,"&&",ce,'._reglType==="framebufferCube"){',ce,"=",ce,".color[0];","}")),E.optional(function(){function Sr(za,Vm){z.assert(M,za,'bad data or missing for uniform "'+L+'".  '+Vm)}function _d(za){E(!Array.isArray(ce),"must not specify an array type for uniform"),Sr("typeof "+ce+'==="'+za+'"',"invalid type, expected "+za)}function pa(za,Vm){Array.isArray(ce)?E(ce.length===za,"must have length "+za):Sr($.isArrayLike+"("+ce+")&&"+ce+".length==="+za,"invalid vector, should have length "+za,z.commandStr)}function Wm(za){E(!Array.isArray(ce),"must not specify a value type"),Sr("typeof "+ce+'==="function"&&'+ce+'._reglType==="texture'+(za===zm?"2d":"Cube")+'"',"invalid texture type",z.commandStr)}switch(U){case xd:_d("number");break;case Ff:pa(2,"number");break;case Df:pa(3,"number");break;case Gf:pa(4,"number");break;case gd:_d("number");break;case Of:pa(2,"number");break;case Pf:pa(3,"number");break;case If:pa(4,"number");break;case yd:_d("boolean");break;case $f:pa(2,"boolean");break;case qf:pa(3,"boolean");break;case Hf:pa(4,"boolean");break;case Zc:pa(4,"number");break;case Jc:pa(9,"number");break;case el:pa(16,"number");break;case tl:Wm(zm);break;case ol:Wm(c_);break}});var kt=1;switch(U){case tl:case ol:var It=M.def(ce,"._texture");M(D,".uniform1i(",ue,",",It,".bind());"),M.exit(It,".unbind();");continue;case xd:case yd:j="1i";break;case Ff:case $f:j="2i",kt=2;break;case Df:case qf:j="3i",kt=3;break;case Gf:case Hf:j="4i",kt=4;break;case gd:j="1f";break;case Of:j="2f",kt=2;break;case Pf:j="3f",kt=3;break;case If:j="4f",kt=4;break;case Zc:j="Matrix2fv";break;case Jc:j="Matrix3fv";break;case el:j="Matrix4fv";break}if(M(D,".uniform",j,"(",ue,","),j.charAt(0)==="M"){var po=Math.pow(U-Zc+2,2),en=z.global.def("new Float32Array(",po,")");Array.isArray(ce)?M("false,(",Wt(po,function(Sr){return en+"["+Sr+"]="+ce[Sr]}),",",en,")"):M("false,(Array.isArray(",ce,")||",ce," instanceof Float32Array)?",ce,":(",Wt(po,function(Sr){return en+"["+Sr+"]="+ce+"["+Sr+"]"}),",",en,")")}else kt>1?M(Wt(kt,function(Sr){return Array.isArray(ce)?ce[Sr]:ce+"["+Sr+"]"})):(E(!Array.isArray(ce),"uniform value must not be an array"),M(ce));M(");")}}function bt(z,M,F,W){var Y=z.shared,$=Y.gl,D=Y.draw,j=W.draw;function C(){var It=j.elements,po,en=M;return It?((It.contextDep&&W.contextDynamic||It.propDep)&&(en=F),po=It.append(z,en)):po=en.def(D,".",As),po&&en("if("+po+")"+$+".bindBuffer("+a_+","+po+".buffer.buffer);"),po}function I(){var It=j.count,po,en=M;return It?((It.contextDep&&W.contextDynamic||It.propDep)&&(en=F),po=It.append(z,en),E.optional(function(){It.MISSING&&z.assert(M,"false","missing vertex count"),It.DYNAMIC&&z.assert(en,po+">=0","missing vertex count")})):(po=en.def(D,".",Ls),E.optional(function(){z.assert(en,po+">=0","missing vertex count")})),po}var L=C();function U(It){var po=j[It];return po?po.contextDep&&W.contextDynamic||po.propDep?po.append(z,F):po.append(z,M):M.def(D,".",It)}var K=U(Ts),fe=U(Nf),ue=I();if(typeof ue=="number"){if(ue===0)return}else F("if(",ue,"){"),F.exit("}");var ce,Se;Ae&&(ce=U(Rf),Se=z.instancing);var lt=L+".type",Ht=j.elements&&Di(j.elements);function Je(){function It(){F(Se,".drawElementsInstancedANGLE(",[K,ue,lt,fe+"<<(("+lt+"-"+lm+")>>1)",ce],");")}function po(){F(Se,".drawArraysInstancedANGLE(",[K,fe,ue,ce],");")}L?Ht?It():(F("if(",L,"){"),It(),F("}else{"),po(),F("}")):po()}function kt(){function It(){F($+".drawElements("+[K,ue,lt,fe+"<<(("+lt+"-"+lm+")>>1)"]+");")}function po(){F($+".drawArrays("+[K,fe,ue]+");")}L?Ht?It():(F("if(",L,"){"),It(),F("}else{"),po(),F("}")):po()}Ae&&(typeof ce!="number"||ce>=0)?typeof ce=="string"?(F("if(",ce,">0){"),Je(),F("}else if(",ce,"<0){"),kt(),F("}")):Je():kt()}function eo(z,M,F,W,Y){var $=Tt(),D=$.proc("body",Y);return E.optional(function(){$.commandStr=M.commandStr,$.command=$.link(M.commandStr)}),Ae&&($.instancing=D.def($.shared.extensions,".angle_instanced_arrays")),z($,D,F,W),$.compile().body}function io(z,M,F,W){cn(z,M),F.useVAO?F.drawVAO?M(z.shared.vao,".setVAO(",F.drawVAO.append(z,M),");"):M(z.shared.vao,".setVAO(",z.shared.vao,".targetVAO);"):(M(z.shared.vao,".setVAO(null);"),er(z,M,F,W.attributes,function(){return!0})),yo(z,M,F,W.uniforms,function(){return!0}),bt(z,M,M,F)}function ln(z,M){var F=z.proc("draw",1);cn(z,F),Mn(z,F,M.context),En(z,F,M.framebuffer),jn(z,F,M),Jn(z,F,M.state),qt(z,F,M,!1,!0);var W=M.shader.progVar.append(z,F);if(F(z.shared.gl,".useProgram(",W,".program);"),M.shader.program)io(z,F,M,M.shader.program);else{F(z.shared.vao,".setVAO(null);");var Y=z.global.def("{}"),$=F.def(W,".id"),D=F.def(Y,"[",$,"]");F(z.cond(D).then(D,".call(this,a0);").else(D,"=",Y,"[",$,"]=",z.link(function(j){return eo(io,z,M,j,1)}),"(",W,");",D,".call(this,a0);"))}Object.keys(M.state).length>0&&F(z.shared.current,".dirty=true;")}function Ya(z,M,F,W){z.batchId="a1",cn(z,M);function Y(){return!0}er(z,M,F,W.attributes,Y),yo(z,M,F,W.uniforms,Y),bt(z,M,M,F)}function Cs(z,M,F,W){cn(z,M);var Y=F.contextDep,$=M.def(),D="a0",j="a1",C=M.def();z.shared.props=C,z.batchId=$;var I=z.scope(),L=z.scope();M(I.entry,"for(",$,"=0;",$,"<",j,";++",$,"){",C,"=",D,"[",$,"];",L,"}",I.exit);function U(lt){return lt.contextDep&&Y||lt.propDep}function K(lt){return!U(lt)}if(F.needsContext&&Mn(z,L,F.context),F.needsFramebuffer&&En(z,L,F.framebuffer),Jn(z,L,F.state,U),F.profile&&U(F.profile)&&qt(z,L,F,!1,!0),W)F.useVAO?F.drawVAO?U(F.drawVAO)?L(z.shared.vao,".setVAO(",F.drawVAO.append(z,L),");"):I(z.shared.vao,".setVAO(",F.drawVAO.append(z,I),");"):I(z.shared.vao,".setVAO(",z.shared.vao,".targetVAO);"):(I(z.shared.vao,".setVAO(null);"),er(z,I,F,W.attributes,K),er(z,L,F,W.attributes,U)),yo(z,I,F,W.uniforms,K),yo(z,L,F,W.uniforms,U),bt(z,I,L,F);else{var fe=z.global.def("{}"),ue=F.shader.progVar.append(z,L),ce=L.def(ue,".id"),Se=L.def(fe,"[",ce,"]");L(z.shared.gl,".useProgram(",ue,".program);","if(!",Se,"){",Se,"=",fe,"[",ce,"]=",z.link(function(lt){return eo(Ya,z,F,lt,2)}),"(",ue,");}",Se,".call(this,a0[",$,"],",$,");")}}function N(z,M){var F=z.proc("batch",2);z.batchId="0",cn(z,F);var W=!1,Y=!0;Object.keys(M.context).forEach(function(fe){W=W||M.context[fe].propDep}),W||(Mn(z,F,M.context),Y=!1);var $=M.framebuffer,D=!1;$?($.propDep?W=D=!0:$.contextDep&&W&&(D=!0),D||En(z,F,$)):En(z,F,null),M.state.viewport&&M.state.viewport.propDep&&(W=!0);function j(fe){return fe.contextDep&&W||fe.propDep}jn(z,F,M),Jn(z,F,M.state,function(fe){return!j(fe)}),(!M.profile||!j(M.profile))&&qt(z,F,M,!1,"a1"),M.contextDep=W,M.needsContext=Y,M.needsFramebuffer=D;var C=M.shader.progVar;if(C.contextDep&&W||C.propDep)Cs(z,F,M,null);else{var I=C.append(z,F);if(F(z.shared.gl,".useProgram(",I,".program);"),M.shader.program)Cs(z,F,M,M.shader.program);else{F(z.shared.vao,".setVAO(null);");var L=z.global.def("{}"),U=F.def(I,".id"),K=F.def(L,"[",U,"]");F(z.cond(K).then(K,".call(this,a0,a1);").else(K,"=",L,"[",U,"]=",z.link(function(fe){return eo(Cs,z,M,fe,2)}),"(",I,");",K,".call(this,a0,a1);"))}}Object.keys(M.state).length>0&&F(z.shared.current,".dirty=true;")}function ne(z,M){var F=z.proc("scope",3);z.batchId="a2";var W=z.shared,Y=W.current;Mn(z,F,M.context),M.framebuffer&&M.framebuffer.append(z,F),Gm(Object.keys(M.state)).forEach(function(D){var j=M.state[D],C=j.append(z,F);sn(C)?C.forEach(function(I,L){F.set(z.next[D],"["+L+"]",I)}):F.set(W.next,"."+D,C)}),qt(z,F,M,!0,!0),[As,Nf,Ls,Rf,Ts].forEach(function(D){var j=M.draw[D];j&&F.set(W.draw,"."+D,""+j.append(z,F))}),Object.keys(M.uniforms).forEach(function(D){var j=M.uniforms[D].append(z,F);Array.isArray(j)&&(j="["+j.join()+"]"),F.set(W.uniforms,"["+A.id(D)+"]",j)}),Object.keys(M.attributes).forEach(function(D){var j=M.attributes[D].append(z,F),C=z.scopeAttrib(D);Object.keys(new X).forEach(function(I){F.set(C,"."+I,j[I])})}),M.scopeVAO&&F.set(W.vao,".targetVAO",M.scopeVAO.append(z,F));function $(D){var j=M.shader[D];j&&F.set(W.shader,"."+D,j.append(z,F))}$(Yc),$(Kc),Object.keys(M.state).length>0&&(F(Y,".dirty=true;"),F.exit(Y,".dirty=true;")),F("a1(",z.shared.context,",a0,",z.batchId,");")}function Q(z){if(!(typeof z!="object"||sn(z))){for(var M=Object.keys(z),F=0;F<M.length;++F)if(Re.isDynamic(z[M[F]]))return!0;return!1}}function Ye(z,M,F){var W=M.static[F];if(!W||!Q(W))return;var Y=z.global,$=Object.keys(W),D=!1,j=!1,C=!1,I=z.global.def("{}");$.forEach(function(U){var K=W[U];if(Re.isDynamic(K)){typeof K=="function"&&(K=W[U]=Re.unbox(K));var fe=qr(K,null);D=D||fe.thisDep,C=C||fe.propDep,j=j||fe.contextDep}else{switch(Y(I,".",U,"="),typeof K){case"number":Y(K);break;case"string":Y('"',K,'"');break;case"object":Array.isArray(K)&&Y("[",K.join(),"]");break;default:Y(z.link(K));break}Y(";")}});function L(U,K){$.forEach(function(fe){var ue=W[fe];if(Re.isDynamic(ue)){var ce=U.invoke(K,ue);K(I,".",fe,"=",ce,";")}})}M.dynamic[F]=new Re.DynamicVariable(zf,{thisDep:D,contextDep:j,propDep:C,ref:I,append:L}),delete M.static[F]}function Kt(z,M,F,W,Y){var $=Tt();$.stats=$.link(Y),Object.keys(M.static).forEach(function(j){Ye($,M,j)}),r_.forEach(function(j){Ye($,z,j)});var D=vn(z,M,F,W,$);return ln($,D),ne($,D),N($,D),t($.compile(),{destroy:function(){D.shader.program.destroy()}})}return{next:We,current:ge,procs:function(){var z=Tt(),M=z.proc("poll"),F=z.proc("refresh"),W=z.block();M(W),F(W);var Y=z.shared,$=Y.gl,D=Y.next,j=Y.current;W(j,".dirty=false;"),En(z,M),En(z,F,null,!0);var C;Ae&&(C=z.link(Ae)),O.oes_vertex_array_object&&F(z.link(O.oes_vertex_array_object),".bindVertexArrayOES(null);");for(var I=0;I<oe.maxAttributes;++I){var L=F.def(Y.attributes,"[",I,"]"),U=z.cond(L,".buffer");U.then($,".enableVertexAttribArray(",I,");",$,".bindBuffer(",O0,",",L,".buffer.buffer);",$,".vertexAttribPointer(",I,",",L,".size,",L,".type,",L,".normalized,",L,".stride,",L,".offset);").else($,".disableVertexAttribArray(",I,");",$,".vertexAttrib4f(",I,",",L,".x,",L,".y,",L,".z,",L,".w);",L,".buffer=null;"),F(U),Ae&&F(C,".vertexAttribDivisorANGLE(",I,",",L,".divisor);")}return F(z.shared.vao,".currentVAO=null;",z.shared.vao,".setVAO(",z.shared.vao,".targetVAO);"),Object.keys(Oe).forEach(function(K){var fe=Oe[K],ue=W.def(D,".",K),ce=z.block();ce("if(",ue,"){",$,".enable(",fe,")}else{",$,".disable(",fe,")}",j,".",K,"=",ue,";"),F(ce),M("if(",ue,"!==",j,".",K,"){",ce,"}")}),Object.keys(xe).forEach(function(K){var fe=xe[K],ue=ge[K],ce,Se,lt=z.block();if(lt($,".",fe,"("),sn(ue)){var Ht=ue.length;ce=z.global.def(D,".",K),Se=z.global.def(j,".",K),lt(Wt(Ht,function(Je){return ce+"["+Je+"]"}),");",Wt(Ht,function(Je){return Se+"["+Je+"]="+ce+"["+Je+"];"}).join("")),M("if(",Wt(Ht,function(Je){return ce+"["+Je+"]!=="+Se+"["+Je+"]"}).join("||"),"){",lt,"}")}else ce=W.def(D,".",K),Se=W.def(j,".",K),lt(ce,");",j,".",K,"=",ce,";"),M("if(",ce,"!==",Se,"){",lt,"}");F(lt)}),z.compile()}(),compile:Kt}}function M_(){return{vaoCount:0,bufferCount:0,elementsCount:0,framebufferCount:0,shaderCount:0,textureCount:0,cubeCount:0,renderbufferCount:0,maxTextureUnits:0}}var E_=34918,S_=34919,qm=35007,A_=function(x,A){if(!A.ext_disjoint_timer_query)return null;var O=[];function oe(){return O.pop()||A.ext_disjoint_timer_query.createQueryEXT()}function he(Ae){O.push(Ae)}var ee=[];function re(Ae){var je=oe();A.ext_disjoint_timer_query.beginQueryEXT(qm,je),ee.push(je),_e(ee.length-1,ee.length,Ae)}function we(){A.ext_disjoint_timer_query.endQueryEXT(qm)}function Me(){this.startQueryIndex=-1,this.endQueryIndex=-1,this.sum=0,this.stats=null}var Te=[];function Ee(){return Te.pop()||new Me}function ze(Ae){Te.push(Ae)}var Ge=[];function _e(Ae,je,ge){var We=Ee();We.startQueryIndex=Ae,We.endQueryIndex=je,We.sum=0,We.stats=ge,Ge.push(We)}var Ne=[],X=[];function ae(){var Ae,je,ge=ee.length;if(ge!==0){X.length=Math.max(X.length,ge+1),Ne.length=Math.max(Ne.length,ge+1),Ne[0]=0,X[0]=0;var We=0;for(Ae=0,je=0;je<ee.length;++je){var be=ee[je];A.ext_disjoint_timer_query.getQueryObjectEXT(be,S_)?(We+=A.ext_disjoint_timer_query.getQueryObjectEXT(be,E_),he(be)):ee[Ae++]=be,Ne[je+1]=We,X[je+1]=Ae}for(ee.length=Ae,Ae=0,je=0;je<Ge.length;++je){var Oe=Ge[je],xe=Oe.startQueryIndex,Pe=Oe.endQueryIndex;Oe.sum+=Ne[Pe]-Ne[xe];var vt=X[xe],Nt=X[Pe];Nt===vt?(Oe.stats.gpuTime+=Oe.sum/1e6,ze(Oe)):(Oe.startQueryIndex=vt,Oe.endQueryIndex=Nt,Ge[Ae++]=Oe)}Ge.length=Ae}}return{beginQuery:re,endQuery:we,pushScopeStats:_e,update:ae,getNumPendingQueries:function(){return ee.length},clear:function(){O.push.apply(O,ee);for(var Ae=0;Ae<O.length;Ae++)A.ext_disjoint_timer_query.deleteQueryEXT(O[Ae]);ee.length=0,O.length=0},restore:function(){ee.length=0,O.length=0}}},T_=16384,L_=256,z_=1024,C_=34962,Hm="webglcontextlost",Bm="webglcontextrestored",jm=1,N_=2,R_=3;function Um(x,A){for(var O=0;O<x.length;++O)if(x[O]===A)return O;return-1}function O_(x){var A=Mt(x);if(!A)return null;var O=A.gl,oe=O.getContextAttributes(),he=O.isContextLost(),ee=St(O,A);if(!ee)return null;var re=it(),we=M_(),Me=ee.extensions,Te=A_(O,Me),Ee=Ce(),ze=O.drawingBufferWidth,Ge=O.drawingBufferHeight,_e={tick:0,time:0,viewportWidth:ze,viewportHeight:Ge,framebufferWidth:ze,framebufferHeight:Ge,drawingBufferWidth:ze,drawingBufferHeight:Ge,pixelRatio:A.pixelRatio},Ne={},X={elements:null,primitive:4,count:-1,offset:0,instances:-1},ae=yw(O,Me),Ae=Pw(O,we,A,ge),je=V4(O,Me,ae,we,Ae);function ge(bt){return je.destroyBuffer(bt)}var We=Vw(O,Me,Ae,we),be=Q4(O,re,we,A),Oe=M4(O,Me,ae,function(){vt.procs.poll()},_e,we,A),xe=E4(O,Me,ae,we,A),Pe=U4(O,Me,ae,Oe,xe,we),vt=k_(O,re,Me,ae,Ae,We,Oe,Pe,Ne,je,be,X,_e,Te,A),Nt=e_(O,Pe,vt.procs.poll,_e,oe,Me,ae),$e=vt.next,Le=O.canvas,me=[],Tt=[],$t=[],Ze=[A.onDestroy],Yt=null;function Pt(){if(me.length===0){Te&&Te.update(),Yt=null;return}Yt=De.next(Pt),Jn();for(var bt=me.length-1;bt>=0;--bt){var eo=me[bt];eo&&eo(_e,null,0)}O.flush(),Te&&Te.update()}function Ut(){!Yt&&me.length>0&&(Yt=De.next(Pt))}function uo(){Yt&&(De.cancel(Pt),Yt=null)}function pn(bt){bt.preventDefault(),he=!0,uo(),Tt.forEach(function(eo){eo()})}function Nn(bt){O.getError(),he=!1,ee.restore(),be.restore(),Ae.restore(),Oe.restore(),xe.restore(),Pe.restore(),je.restore(),Te&&Te.restore(),vt.procs.refresh(),Ut(),$t.forEach(function(eo){eo()})}Le&&(Le.addEventListener(Hm,pn,!1),Le.addEventListener(Bm,Nn,!1));function oo(){me.length=0,uo(),Le&&(Le.removeEventListener(Hm,pn),Le.removeEventListener(Bm,Nn)),be.clear(),Pe.clear(),xe.clear(),Oe.clear(),We.clear(),Ae.clear(),je.clear(),Te&&Te.clear(),Ze.forEach(function(bt){bt()})}function kn(bt){E(!!bt,"invalid args to regl({...})"),E.type(bt,"object","invalid args to regl({...})");function eo(Y){var $=t({},Y);delete $.uniforms,delete $.attributes,delete $.context,delete $.vao,"stencil"in $&&$.stencil.op&&($.stencil.opBack=$.stencil.opFront=$.stencil.op,delete $.stencil.op);function D(j){if(j in $){var C=$[j];delete $[j],Object.keys(C).forEach(function(I){$[j+"."+I]=C[I]})}}return D("blend"),D("depth"),D("cull"),D("stencil"),D("polygonOffset"),D("scissor"),D("sample"),"vao"in Y&&($.vao=Y.vao),$}function io(Y,$){var D={},j={};return Object.keys(Y).forEach(function(C){var I=Y[C];if(Re.isDynamic(I)){j[C]=Re.unbox(I,C);return}else if($&&Array.isArray(I)){for(var L=0;L<I.length;++L)if(Re.isDynamic(I[L])){j[C]=Re.unbox(I,C);return}}D[C]=I}),{dynamic:j,static:D}}var ln=io(bt.context||{},!0),Ya=io(bt.uniforms||{},!0),Cs=io(bt.attributes||{},!1),N=io(eo(bt),!1),ne={gpuTime:0,cpuTime:0,count:0},Q=vt.compile(N,Cs,Ya,ln,ne),Ye=Q.draw,Kt=Q.batch,z=Q.scope,M=[];function F(Y){for(;M.length<Y;)M.push(null);return M}function W(Y,$){var D;if(he&&E.raise("context lost"),typeof Y=="function")return z.call(this,null,Y,0);if(typeof $=="function")if(typeof Y=="number")for(D=0;D<Y;++D)z.call(this,null,$,D);else if(Array.isArray(Y))for(D=0;D<Y.length;++D)z.call(this,Y[D],$,D);else return z.call(this,Y,$,0);else if(typeof Y=="number"){if(Y>0)return Kt.call(this,F(Y|0),Y|0)}else if(Array.isArray(Y)){if(Y.length)return Kt.call(this,Y,Y.length)}else return Ye.call(this,Y)}return t(W,{stats:ne,destroy:function(){Q.destroy()}})}var Go=Pe.setFBO=kn({framebuffer:Re.define.call(null,jm,"framebuffer")});function vn(bt,eo){var io=0;vt.procs.poll();var ln=eo.color;ln&&(O.clearColor(+ln[0]||0,+ln[1]||0,+ln[2]||0,+ln[3]||0),io|=T_),"depth"in eo&&(O.clearDepth(+eo.depth),io|=L_),"stencil"in eo&&(O.clearStencil(eo.stencil|0),io|=z_),E(!!io,"called regl.clear with no buffer specified"),O.clear(io)}function Mn(bt){if(E(typeof bt=="object"&&bt,"regl.clear() takes an object as input"),"framebuffer"in bt)if(bt.framebuffer&&bt.framebuffer_reglType==="framebufferCube")for(var eo=0;eo<6;++eo)Go(t({framebuffer:bt.framebuffer.faces[eo]},bt),vn);else Go(bt,vn);else vn(null,bt)}function En(bt){E.type(bt,"function","regl.frame() callback must be a function"),me.push(bt);function eo(){var io=Um(me,bt);E(io>=0,"cannot cancel a frame twice");function ln(){var Ya=Um(me,ln);me[Ya]=me[me.length-1],me.length-=1,me.length<=0&&uo()}me[io]=ln}return Ut(),{cancel:eo}}function jn(){var bt=$e.viewport,eo=$e.scissor_box;bt[0]=bt[1]=eo[0]=eo[1]=0,_e.viewportWidth=_e.framebufferWidth=_e.drawingBufferWidth=bt[2]=eo[2]=O.drawingBufferWidth,_e.viewportHeight=_e.framebufferHeight=_e.drawingBufferHeight=bt[3]=eo[3]=O.drawingBufferHeight}function Jn(){_e.tick+=1,_e.time=qt(),jn(),vt.procs.poll()}function cn(){Oe.refresh(),jn(),vt.procs.refresh(),Te&&Te.update()}function qt(){return(Ce()-Ee)/1e3}cn();function er(bt,eo){E.type(eo,"function","listener callback must be a function");var io;switch(bt){case"frame":return En(eo);case"lost":io=Tt;break;case"restore":io=$t;break;case"destroy":io=Ze;break;default:E.raise("invalid event, must be one of frame,lost,restore,destroy")}return io.push(eo),{cancel:function(){for(var ln=0;ln<io.length;++ln)if(io[ln]===eo){io[ln]=io[io.length-1],io.pop();return}}}}var yo=t(kn,{clear:Mn,prop:Re.define.bind(null,jm),context:Re.define.bind(null,N_),this:Re.define.bind(null,R_),draw:kn({}),buffer:function(bt){return Ae.create(bt,C_,!1,!1)},elements:function(bt){return We.create(bt,!1)},texture:Oe.create2D,cube:Oe.createCube,renderbuffer:xe.create,framebuffer:Pe.create,framebufferCube:Pe.createCube,vao:je.createVAO,attributes:oe,frame:En,on:er,limits:ae,hasExtension:function(bt){return ae.extensions.indexOf(bt.toLowerCase())>=0},read:Nt,destroy:oo,_gl:O,_refresh:cn,poll:function(){Jn(),Te&&Te.update()},now:qt,stats:we});return A.onDone(null,yo),yo}return O_})});var Ns=pe((HT,w2)=>{"use strict";var ui=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],di=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ja=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Kf=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ul=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Id=e=>Math.hypot(e[0],e[1],e[2]),va=e=>{let t=Id(e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function q0(e,t){let o=e.length-1,n=Math.min(Math.max(t,0),1)*o,r=Math.min(o-1,Math.floor(n)),a=n-r,i=e[Math.max(0,r-1)],s=e[r],c=e[r+1],l=e[Math.min(o,r+2)],f=[0,0,0];for(let u=0;u<3;u++)f[u]=.5*(2*s[u]+(-i[u]+c[u])*a+(2*i[u]-5*s[u]+4*c[u]-l[u])*a*a+(-i[u]+3*s[u]-3*c[u]+l[u])*a*a*a);return f}function e6(e,t){return q0(e.map(o=>[o,0,0]),t)[0]}function t6(e,t,o,n){let r={curMat:[0,0,0]},i={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0],s:1},s=[];r.save=()=>{s.push({r:i.r.slice(),t:i.t.slice(),s:i.s})},r.restore=()=>{i=s.pop()};let c=(h,p)=>{let v=new Array(9);for(let d=0;d<3;d++)for(let m=0;m<3;m++)v[d*3+m]=h[d*3]*p[m]+h[d*3+1]*p[3+m]+h[d*3+2]*p[6+m];return v},l=h=>[i.r[0]*h[0]+i.r[1]*h[1]+i.r[2]*h[2],i.r[3]*h[0]+i.r[4]*h[1]+i.r[5]*h[2],i.r[6]*h[0]+i.r[7]*h[1]+i.r[8]*h[2]];r.translate=(h,p,v)=>{let d=l([h,p,v]);i.t=[i.t[0]+d[0]*i.s,i.t[1]+d[1]*i.s,i.t[2]+d[2]*i.s]},r.scale=h=>{i.s*=h},r.rotateY=h=>{let p=Math.cos(h),v=Math.sin(h);i.r=c(i.r,[p,0,v,0,1,0,-v,0,p])},r.vert=(h,p,v)=>{let d=v||r.curMat,m=l(h),g=va(l(p));return e.push(m[0]*i.s+i.t[0],m[1]*i.s+i.t[1],m[2]*i.s+i.t[2]),t.push(g[0],g[1],g[2]),n.push(d[0],d[1],d[2]),e.length/3-1};let f=h=>[e[h*3],e[h*3+1],e[h*3+2]],u=h=>[t[h*3],t[h*3+1],t[h*3+2]];return r.tri=(h,p,v)=>{let d=f(h),m=ul(ui(f(p),d),ui(f(v),d)),g=di(di(u(h),u(p)),u(v));Kf(m,g)<0?o.push(h,v,p):o.push(h,p,v)},r.box=(h,p,v,d,m,g,y)=>{let b=[[[h,p,v],[d,p,v],[h,m,v],[d,m,v],[0,0,-1]],[[d,p,g],[h,p,g],[d,m,g],[h,m,g],[0,0,1]],[[h,p,g],[h,p,v],[h,m,g],[h,m,v],[-1,0,0]],[[d,p,v],[d,p,g],[d,m,v],[d,m,g],[1,0,0]],[[h,m,v],[d,m,v],[h,m,g],[d,m,g],[0,1,0]],[[h,p,g],[d,p,g],[h,p,v],[d,p,v],[0,-1,0]]];for(let k of b){let w=r.vert(k[0],k[4],y),_=r.vert(k[1],k[4],y),S=r.vert(k[2],k[4],y),G=r.vert(k[3],k[4],y);r.tri(w,_,S),r.tri(_,G,S)}},r.surface=(h,p,v,d)=>{d=d||{};let m=.001,g=w=>Math.min(1,Math.max(0,w)),y=[],b=[];for(let w=0;w<=p;w++){let _=[],S=[];for(let G=0;G<=v;G++){let R=w/p,q=G/v,T=h(R,q),B=Math.min(1-m,Math.max(m,R)),P=d.wrapV?q:Math.min(1-m,Math.max(m,q)),H=ui(h(g(B+m),P),h(g(B-m),P)),se=d.wrapV?P+m:g(P+m),Z=d.wrapV?P-m:g(P-m),le=ui(h(B,se),h(B,Z)),ie=ul(H,le);Id(ie)<1e-14&&(ie=d.inside?ui(T,d.inside(R,q)):[0,1,0]),ie=va(ie),d.inside&&Kf(ie,ui(T,d.inside(R,q)))<0&&(ie=Ja(ie,-1));let ve=d.mat?d.mat(R,q,T):null;_.push(r.vert(T,ie,ve)),d.double&&S.push(r.vert(T,Ja(ie,-1),ve))}y.push(_),b.push(S)}let k=w=>{for(let _=0;_<p;_++)for(let S=0;S<v;S++){let G=w[_][S],R=w[_+1][S],q=w[_][S+1],T=w[_+1][S+1];r.tri(G,R,q),r.tri(R,T,q)}};k(y),d.double&&k(b)},r.ellipsoid=(h,p,v,d,m)=>{m=m||{};let g=m.warp||null;r.surface((y,b)=>{let k=y*Math.PI,w=b*Math.PI*2,_=g?g(y,b):1;return[h[0]+p[0]*_*Math.sin(k)*Math.cos(w),h[1]+p[1]*_*Math.cos(k),h[2]+p[2]*_*Math.sin(k)*Math.sin(w)]},v||10,d||14,{wrapV:!0,inside:()=>h,mat:m.mat})},r.tube=(h,p,v,d,m)=>{m=m||{};let g=40,y=[],b=null;for(let _=0;_<=g;_++){let S=_/g,G=q0(h,Math.max(0,S-.01)),R=q0(h,Math.min(1,S+.01)),q=va(ui(R,G)),T;if(b)T=va(ui(b,Ja(q,Kf(b,q))));else{let B=Math.abs(q[1])<.9?[0,1,0]:[1,0,0];T=va(ul(q,B))}y.push({N:T,B:va(ul(q,T))}),b=T}let k=_=>{let S=Math.min(Math.max(_,0),1)*g,G=Math.min(g-1,Math.floor(S)),R=S-G,q=y[G],T=y[G+1];return{N:va(di(Ja(q.N,1-R),Ja(T.N,R))),B:va(di(Ja(q.B,1-R),Ja(T.B,R)))}},w=m.squash||[1,1];r.surface((_,S)=>{let G=q0(h,_),R=k(_),q=p(_),T=S*Math.PI*2;return di(G,di(Ja(R.N,Math.cos(T)*q*w[0]),Ja(R.B,Math.sin(T)*q*w[1])))},v||12,d||8,{wrapV:!0,inside:_=>q0(h,_),mat:m.mat})},r.lathe=(h,p,v,d,m)=>{m=m||{};let g=[];for(let y=0;y<h.length-1;y++){let b=h[y+1][0]-h[y][0],k=h[y+1][1]-h[y][1];g.push(va([k,-b,0]))}for(let y=0;y<h.length-1;y++){let b=h[y],k=h[y+1],w=y===0||b[2]===1,_=y===h.length-2||k[2]===1,S=w?g[y]:va(di(g[y-1],g[y])),G=_?g[y]:va(di(g[y],g[y+1])),R=[],q=[];for(let T=0;T<=d;T++){let B=T/d*Math.PI*2,P=Math.cos(B),H=Math.sin(B),se=m.mat?m.mat(B,b[1]):null,Z=m.mat?m.mat(B,k[1]):null;R.push(r.vert([p+b[0]*P,b[1],v+b[0]*H],[S[0]*P,S[1],S[0]*H],se)),q.push(r.vert([p+k[0]*P,k[1],v+k[0]*H],[G[0]*P,G[1],G[0]*H],Z))}for(let T=0;T<d;T++)r.tri(R[T],R[T+1],q[T]),r.tri(R[T+1],q[T+1],q[T])}},r}w2.exports={createBuilder:t6,catmull:q0,curve1:e6,sub:ui,add:di,mul:Ja,dot:Kf,cross:ul,norm:va,len:Id}});var E2=pe((BT,M2)=>{"use strict";var{norm:Qf,add:Zf,mul:$i,sub:o6,cross:_2}=Ns(),k2=Math.PI*2,n6=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function r6(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function a6(e,t,o,n,r,a){let i=(h,p)=>[7,h*a,p];e.curMat=[0,0,0],e.box(t-a*1.36,n,o-a*1.36,t+a*1.36,n+.22,o+a*1.36),e.lathe([[a*1.24,n+.22,1],[a*1.3,n+.27],[a*1.31,n+.32],[a*1.26,n+.37,1],[a*1.1,n+.4],[a*1.14,n+.44,1],[a*1.18,n+.47],[a*1.1,n+.52,1],[a*.96,n+.55]],t,o,56,{mat:i});let s=n+.55,c=r-s,l=20,f=6,u=a*.075;return e.surface((h,p)=>{let v=s+h*c,d=a*(.96-.12*h),m=p*k2,g=p*l%1,y=d-u*4*g*(1-g);return[t+y*Math.cos(m),v,o+y*Math.sin(m)]},10,l*f,{wrapV:!0,inside:h=>[t,s+h*c,o],mat:(h,p)=>[7,p*k2*a,s+h*c]}),e.lathe([[a*.8,r-.02,1],[a*.9,r+.02],[a*.9,r+.07,1],[a*.82,r+.09,1],[a*.86,r+.13],[a*1.06,r+.2],[a*1.22,r+.28],[a*1.28,r+.33,1]],t,o,56,{mat:i}),e.curMat=[0,0,0],e.box(t-a*1.42,r+.33,o-a*1.42,t+a*1.42,r+.53,o+a*1.42),r+.53}function i6(e,t,o){e.curMat=[1,0,0],e.lathe([[t*1.1,0,1],[t*1.1,o*.14,1],[t*1.04,o*.14,1],[t*1.04,o*.2],[t*.97,o*.26,1],[t*.95,o*.26,1],[t*.95,o*.8,1],[t*.98,o*.8,1],[t*1.03,o*.86],[t*1.05,o*.92,1],[t*1.05,o,1],[t*.5,o,1],[0,o]],0,0,72)}function s6(e,t,o,n,r){e.save(),e.translate(t,0,o),i6(e,n,r),e.restore()}function c6(e,t,o,n,r,a){let i=r6(n),s=a?Qf([a[0],0,a[1]]):null;e.save(),e.translate(t,0,o),e.scale(r||1),e.curMat=[3,0,0],e.lathe([[.17,0,1],[.2,.02],[.28,.13],[.36,.3],[.395,.47],[.38,.62],[.32,.74],[.29,.8],[.292,.82,1],[.325,.84],[.335,.88,1],[.3,.905,1],[.275,.895,1],[.272,.85]],0,0,48),e.curMat=[5,0,0],e.lathe([[.272,.85,1],[.1,.868],[0,.872]],0,0,24);let c=11,l=.86;for(let f=0;f<c;f++){let u=f>=c-2,h=f*2.399963+i()*.5,p=[Math.cos(h),0,Math.sin(h)],v=[-Math.sin(h),0,Math.cos(h)],d=f*.618%1,m=u?.06+i()*.06:.12+.62*d,g=1;if(s){let ie=p[0]*s[0]+p[2]*s[2];g=.25+.75*n6(-.7,.5,ie),m*=g}let y=u?1.1+i()*.25:.85+.55*(1-d*.55)+i()*.15,b=u?1+i()*.2:.95+i()*.28,k=u?.055:.215+i()*.05,w=.04+i()*.05,_=[p[0]*w,l,p[2]*w],S=[_[0]+p[0]*Math.sin(m)*y*.92,_[1]+Math.cos(m)*y,_[2]+p[2]*Math.sin(m)*y*.92],G=[_[0]+p[0]*Math.sin(m*.5)*y*.45,_[1]+y*.5,_[2]+p[2]*Math.sin(m*.5)*y*.45];e.curMat=[4,0,0],e.tube([_,G,S],ie=>.02-.008*ie,8,7);let R=24,q=m*.9+.05,T=m+(u?.12:(.95+.45*d)*(.35+.65*g)),B=[S],P=[],H=S;for(let ie=0;ie<R;ie++){let ve=ie/R,Qe=q+(T-q)*ve*ve,wt=[p[0]*Math.sin(Qe),Math.cos(Qe),p[2]*Math.sin(Qe)];P.push(wt),H=Zf(H,$i(wt,b/R)),B.push(H)}P.push(P[P.length-1]);let se=ie=>{let ve=ie*R,Qe=Math.min(R-1,Math.floor(ve)),wt=ve-Qe;return Zf($i(B[Qe],1-wt),$i(B[Qe+1],wt))},Z=ie=>{let ve=ie*R,Qe=Math.min(R,Math.floor(ve)),wt=Math.min(R,Qe+1),Fe=ve-Qe;return Qf(Zf($i(P[Qe],1-Fe),$i(P[wt],Fe)))},le=(i()-.5)*.5;e.curMat=[2,0,0],e.surface((ie,ve)=>{let Qe=ve*2-1,wt=se(ie),Fe=Z(ie),st=le*ie,yt=Zf($i(v,Math.cos(st)),$i(_2(Fe,v),Math.sin(st)));yt=Qf(o6(yt,$i(Fe,yt[0]*Fe[0]+yt[1]*Fe[1]+yt[2]*Fe[2])));let Bt=Qf(_2(yt,Fe)),Zt=k*Math.pow(Math.sin(Math.PI*Math.pow(ie,.72)),.85),Oo=.3*Zt*Math.abs(Qe)+.012*Math.sin(ie*40+Qe*2)*Math.abs(Qe)*(u?0:1),Be=-.1*Zt*Qe*Qe*Qe*Qe,ct=Oo+Be;return[wt[0]+yt[0]*Qe*Zt+Bt[0]*ct,wt[1]+yt[1]*Qe*Zt+Bt[1]*ct,wt[2]+yt[2]*Qe*Zt+Bt[2]*ct]},14,8,{double:!0,mat:(ie,ve)=>[2,ve*2-1,ie]})}e.restore()}M2.exports={addFlutedColumn:a6,addStatue:s6,addPlant:c6}});var qi=pe((jT,L2)=>{"use strict";var ke={xc:7,r:2.5,spring:4.7};ke.x0=ke.xc-ke.r;ke.x1=ke.xc+ke.r;ke.top=ke.spring+ke.r;var zr=.06,Uo=.1,S2=.08,Jf=ke.r,eh=[ke.x0+Jf/3,ke.x0+2*Jf/3,ke.xc+Jf/3,ke.xc+2*Jf/3],H0=.28,Fd=[.95,1.65,2.35,3.05,3.75],A2=[1.05,1.8],dl=[8,0,0],Zr=[0,0,0];function ma(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),s)}function B0(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function th(e,t,o,n,r,a,i=48,s=0,c=Math.PI){let l=(f,u,h)=>[ke.xc+u*Math.cos(f),ke.spring+u*Math.sin(f),h];for(let f=0;f<i;f++){let u=s+(c-s)*f/i,h=s+(c-s)*(f+1)/i,p=(u+h)/2;B0(e,l(u,t,r),l(h,t,r),l(h,o,r),l(u,o,r),[0,0,1],a),B0(e,l(u,o,n),l(h,o,n),l(h,t,n),l(u,t,n),[0,0,-1],a),B0(e,l(u,t,n),l(h,t,n),l(h,t,r),l(u,t,r),[-Math.cos(p),-Math.sin(p),0],a),B0(e,l(h,o,n),l(u,o,n),l(u,o,r),l(h,o,r),[Math.cos(p),Math.sin(p),0],a)}}function l6(e){let n=a=>[ke.xc+ke.r*Math.cos(a),ke.spring+ke.r*Math.sin(a)],r=a=>{let i=Math.cos(a),s=Math.sin(a),c=Math.abs(i)>1e-6?ke.r/Math.abs(i):1/0,l=s>1e-6?(8-ke.spring)/s:1/0,f=Math.min(c,l);return[Math.min(ke.x1,Math.max(ke.x0,ke.xc+i*f)),Math.min(8,ke.spring+s*f)]};for(let a=0;a<48;a++){let i=Math.PI*a/48,s=Math.PI*(a+1)/48,c=n(i),l=n(s),f=r(i),u=r(s);for(let[p,v]of[[.35,1],[-.35,-1]])B0(e,[c[0],c[1],p],[l[0],l[1],p],[u[0],u[1],p],[f[0],f[1],p],[0,0,v],Zr);let h=(i+s)/2;B0(e,[c[0],c[1],-.35],[l[0],l[1],-.35],[l[0],l[1],.35],[c[0],c[1],.35],[-Math.cos(h),-Math.sin(h),0],Zr)}}function f6(e){ma(e,-.35,0,-.35,ke.x0,8,.35,Zr),ma(e,ke.x1,0,-.35,14+.35,8,.35,Zr),l6(e),T2(e)}function T2(e){ma(e,ke.x0-.32,.3,.35,ke.x0,ke.spring,.35+.07,Zr),ma(e,ke.x1,.3,.35,ke.x1+.32,ke.spring,.35+.07,Zr),ma(e,ke.x0-.32-.05,0,.35,ke.x0,.3,.35+.07+.04,Zr),ma(e,ke.x1,0,.35,ke.x1+.32+.05,.3,.35+.07+.04,Zr),ma(e,ke.x0-.32-.06,ke.spring-.12,.35,ke.x0,ke.spring,.35+.07+.05,Zr),ma(e,ke.x1,ke.spring-.12,.35,ke.x1+.32+.06,ke.spring,.35+.07+.05,Zr),th(e,ke.r,ke.r+.32,.35,.35+.07,Zr),th(e,ke.r+.32,ke.r+.32+.06,.35,.35+.07+.03,Zr),ma(e,ke.xc-.22,ke.top-.08,.35,ke.xc+.22,ke.top+.32+.12,.35+.07+.06,Zr)}function h6(e,t){t=t||"all";let o=t==="all",n=o||t==="fixed",r=-S2/2,a=S2/2,i=(h,p,v,d,m=0)=>ma(e,h-m,p,r,v+m,d,a,dl),s=h=>ke.spring+Math.sqrt(Math.max(0,ke.r*ke.r-(h-ke.xc)*(h-ke.xc))),c=t==="right"?ke.xc:ke.x0,l=t==="left"?ke.xc:ke.x1,f=h=>o||t==="left"&&h<ke.xc||t==="right"&&h>ke.xc,u=o?null:ke.spring-.06;if(n){i(ke.x0,0,ke.x0+Uo,ke.spring),i(ke.x1-Uo,0,ke.x1,ke.spring),th(e,ke.r-Uo,ke.r,r,a,dl,64),i(ke.x0,0,ke.x1,.05),i(ke.x0,ke.spring-.06,ke.x1,ke.spring+.06);for(let h of A2)th(e,h-zr/2,h+zr/2,r,a,dl,48)}if(o){i(ke.x0,0,ke.x1,H0),i(ke.xc-Uo/2,0,ke.xc+Uo/2,ke.top-Uo*.5);for(let h of eh)i(h-zr/2,H0,h+zr/2,s(h)-Uo*.5);for(let h of Fd)i(ke.x0,h-zr/2,ke.x1,h+zr/2)}else if(t==="fixed"){i(ke.xc-Uo/2,ke.spring+.06,ke.xc+Uo/2,ke.top-Uo*.5);for(let h of eh)i(h-zr/2,ke.spring+.06,h+zr/2,s(h)-Uo*.5)}else{let h=t==="left"?ke.x0+Uo:ke.x1-Uo;i(Math.min(h,h+(t==="left"?Uo*.8:-Uo*.8)),.05,Math.max(h,h+(t==="left"?Uo*.8:-Uo*.8)),u),i(c,.05,l,H0),i(c,u-.07,l,u);let p=t==="left"?ke.xc-Uo/2:ke.xc;i(p,.05,p+Uo/2,u);for(let v of eh)f(v)&&i(v-zr/2,H0,v+zr/2,u-.07);for(let v of Fd)i(c,v-zr/2,l,v+zr/2)}for(let h of[-1,1]){let p=ke.xc+h*.16;f(p)&&(ma(e,p-.02,1.05,a,p+.02,1.13,a+.06,dl),ma(e,p-(h>0?0:.14),1.07,a+.05,p+(h>0?.14:0),1.11,a+.08,dl))}}function u6(e){e=e||"all";let t=[],o=0,{x0:n,x1:r,xc:a,r:i,spring:s}=ke;if(e!=="fixed"){let l=e==="right"?a:n,f=e==="left"?a:r;if(t.push([l,0,o],[f,0,o],[f,s,o],[l,0,o],[f,s,o],[l,s,o]),e!=="all")return t}let c=48;for(let l=0;l<c;l++){let f=Math.PI*l/c,u=Math.PI*(l+1)/c;t.push([a,s,o],[a+i*Math.cos(f),s+i*Math.sin(f),o],[a+i*Math.cos(u),s+i*Math.sin(u),o])}return t}var Ao=e=>e.toFixed(4);function d6(){let e=eh.map(n=>`vb = max(vb, barCover(abs(q.x - ${Ao(n)}), ${Ao(zr/2)}, soft));`).join(`
		`),t=Fd.map(n=>`hb = max(hb, barCover(abs(q.y - ${Ao(n)}), ${Ao(zr/2)}, soft));`).join(`
		`),o=A2.map(n=>`ab = max(ab, barCover(abs(rr - ${Ao(n)}), ${Ao(zr/2)}, soft));`).join(`
		`);return`
	float barCover(float d, float hw, float soft) {
		return 1.0 - smoothstep(hw - soft, hw + soft, d);
	}

	// how open the doorway is at a point (x, y) on a plane, 0..1
	float doorOpen(vec2 q, float soft) {
		float side = smoothstep(${Ao(ke.x0)} - soft, ${Ao(ke.x0)} + soft, q.x)
		           * (1.0 - smoothstep(${Ao(ke.x1)} - soft, ${Ao(ke.x1)} + soft, q.x));
		float above = smoothstep(-soft, soft, q.y);
		float rr = length(q - vec2(${Ao(ke.xc)}, ${Ao(ke.spring)}));
		float arch = q.y < ${Ao(ke.spring)} ? 1.0 : 1.0 - smoothstep(${Ao(ke.r)} - soft, ${Ao(ke.r)} + soft, rr);
		return side * above * arch;
	}

	// light that reaches floor point p through the door, 0..1
	float doorLight(vec3 p, vec3 toLight) {
		if (p.z < 0.3 || toLight.z > -0.01) return 0.0;
		// through the inner face of the wall
		float tIn = (${Ao(.35)} - p.z) / toLight.z;
		float tMid = (0.0 - p.z) / toLight.z;
		float tOut = (${Ao(-.35)} - p.z) / toLight.z;
		vec2 qIn = (p + toLight * tIn).xy;
		vec2 q = (p + toLight * tMid).xy;
		vec2 qOut = (p + toLight * tOut).xy;
		float dist = length(toLight * tMid);
		float soft = 0.006 + 0.016 * dist;
		float open = doorOpen(qIn, soft) * doorOpen(qOut, soft);
		if (open <= 0.0) return 0.0;

		// the frame: outer jambs, arched head, transom, rails, stiles, bars
		float rr = length(q - vec2(${Ao(ke.xc)}, ${Ao(ke.spring)}));
		float vb = barCover(abs(q.x - ${Ao(ke.xc)}), ${Ao(Uo/2)}, soft);
		${e}
		float hb = barCover(abs(q.y - ${Ao(ke.spring)}), 0.06, soft);
		hb = max(hb, 1.0 - smoothstep(${Ao(H0)} - soft, ${Ao(H0)} + soft, q.y));
		float hRows = 0.0;
		{
			float hb2 = 0.0;
			${t.replace(/hb = max\(hb,/g,"hb2 = max(hb2,")}
			hRows = q.y < ${Ao(ke.spring)} ? hb2 : 0.0;
		}
		float ab = 0.0;
		${o}
		ab = q.y > ${Ao(ke.spring)} ? ab : 0.0;
		float frame = max(
			barCover(abs(q.x - ${Ao(ke.x0+Uo/2)}), ${Ao(Uo/2)}, soft),
			barCover(abs(q.x - ${Ao(ke.x1-Uo/2)}), ${Ao(Uo/2)}, soft));
		frame = q.y < ${Ao(ke.spring)} ? frame : barCover(abs(rr - ${Ao(ke.r-Uo/2)}), ${Ao(Uo/2)}, soft);
		float cover = max(max(max(vb, hb), max(hRows, ab)), frame);
		return open * (1.0 - cover * 0.92);
	}`}L2.exports={addEntranceWall:f6,addSurround:T2,addFrames:h6,glassPanes:u6,doorLightGLSL:d6,DOOR:ke,WALL:.35}});var U0=pe((UT,P2)=>{"use strict";var Os=1.1583333333333334,Ps=(13.05-8*.16)/9,Gd=Os+.16,$d=Ps+.16,vi=14/2-7.75/2,Jr=15,pl=vi+7.75,pi=Jr+13.05,ea=.3,mi={y:8+.18,inset:.15},Rs={y:8+.36,inset:ea},qd=8+.2,vl=8+.62,Hd=8+.9,Bd=.016,R2=.28,O2=.66,p6=(()=>{let e=[-.15,1,.3],t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>o/t)})(),v6=(()=>{let e=[.42,1,-.32],t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>o/t)})(),m6=[9,0,0],tr=[10,0,0];function j0(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Cr(e,t,o,n,r,a,i){j0(e,[t,a,o],[n,a,o],[n,a,r],[t,a,r],[0,-1,0],i)}function Dd(e,t,o,n,r,a,i,s){j0(e,[t,a,o],[n,a,o],[n,i,o],[t,i,o],[0,0,1],s),j0(e,[n,a,r],[t,a,r],[t,i,r],[n,i,r],[0,0,-1],s),j0(e,[t,a,r],[t,a,o],[t,i,o],[t,i,r],[1,0,0],s),j0(e,[n,a,o],[n,a,r],[n,i,r],[n,i,o],[-1,0,0],s)}function z2(e,t,o,n,r){Cr(e,t[0],t[1],t[2],o[1],n,r),Cr(e,t[0],o[3],t[2],t[3],n,r),Cr(e,t[0],o[1],o[0],o[3],n,r),Cr(e,o[2],o[1],t[2],o[3],n,r)}var C2=e=>vi+e*Gd,N2=e=>Jr+e*$d;function g6(e,t,o=48){let n=[vi-ea,Jr-ea,pl+ea,pi+ea],r=(l,f)=>[l[0]+f,l[1]+f,l[2]-f,l[3]-f],a=r(n,mi.inset),i=r(n,Rs.inset);Cr(e,0,0,14,n[1],8,t),Cr(e,0,n[3],14,o,8,t),Cr(e,0,n[1],n[0],n[3],8,t),Cr(e,n[2],n[1],14,n[3],8,t);let s=.06,c=.06;e.box(n[0]-s,8-c,n[1]-s,n[2]+s,8,n[1],tr),e.box(n[0]-s,8-c,n[3],n[2]+s,8,n[3]+s,tr),e.box(n[0]-s,8-c,n[1],n[0],8,n[3],tr),e.box(n[2],8-c,n[1],n[2]+s,8,n[3],tr),Dd(e,...n.slice(0,2),...n.slice(2),8,mi.y,tr),z2(e,n,a,mi.y,tr),Dd(e,...a.slice(0,2),...a.slice(2),mi.y,Rs.y,tr),z2(e,a,i,Rs.y,tr);for(let l=1;l<6;l++){let f=C2(l)-.16;e.box(f,qd,Jr,f+.16,Rs.y,pi,tr)}for(let l=1;l<9;l++){let f=N2(l)-.16;e.box(vi,qd,f,pl,Rs.y,f+.16,tr)}for(let l=0;l<9;l++)for(let f=0;f<6;f++){let u=C2(f),h=N2(l);Dd(e,u,h,u+Os,h+Ps,Rs.y,Hd,tr),Cr(e,u,h,u+Os,h+Ps,Hd,m6),x6(e,u+Os/2,h+Ps/2,Os/2,Ps/2)}}function x6(e,t,o,n,r){let a=vl,i=Bd;Cr(e,t-n,o-i,t+n,o+i,a,tr),Cr(e,t-i,o-r,t+i,o+r,a,tr);for(let s of[1,-1]){let c=Math.hypot(n,r),l=n/c,f=s*r/c,u=-f*i,h=l*i;j0(e,[t-l*c+u,a,o-f*c+h],[t+l*c+u,a,o+f*c+h],[t+l*c-u,a,o+f*c-h],[t-l*c-u,a,o-f*c-h],[0,-1,0],tr)}for(let s of[R2,O2]){let c=s*n,l=s*r;Cr(e,t-c-i,o-l-i,t+c+i,o-l+i,a,tr),Cr(e,t-c-i,o+l-i,t+c+i,o+l+i,a,tr),Cr(e,t-c-i,o-l+i,t-c+i,o+l-i,a,tr),Cr(e,t+c-i,o-l+i,t+c+i,o+l-i,a,tr)}}var Ft=e=>e.toFixed(4);function y6(){return`
	// by day the sun, high and a little towards the entrance; by night
	// the moon, lower and from the other side, so its squares of light
	// reach across the floor to the foot of the wall. (When the light is
	// switched, the squares slide from one to the other.)
	const vec3 SKY_SUN_DAY = vec3(${p6.map(Ft).join(", ")});
	const vec3 SKY_MOON = vec3(${v6.map(Ft).join(", ")});
	vec3 skySun() { return normalize(mix(SKY_SUN_DAY, SKY_MOON, night)); }
	#define SKY_SUN skySun()

	float rectOpen(vec2 q, vec4 r, float soft) {
		vec2 lo = smoothstep(r.xy - soft, r.xy + soft, q);
		vec2 hi = 1.0 - smoothstep(r.zw - soft, r.zw + soft, q);
		return lo.x * lo.y * hi.x * hi.y;
	}

	// inside a pane (not on a beam)? 0..1
	float paneOpen(vec2 q, float soft) {
		vec2 rel = q - vec2(${Ft(vi)}, ${Ft(Jr)});
		vec2 pitch = vec2(${Ft(Gd)}, ${Ft($d)});
		vec2 cell = floor(rel / pitch);
		if (cell.x < 0.0 || cell.y < 0.0 || cell.x > ${Ft(5)} || cell.y > ${Ft(8)}) return 0.0;
		vec2 loc = rel - cell * pitch;
		return rectOpen(loc, vec4(0.0, 0.0, ${Ft(Os)}, ${Ft(Ps)}), soft);
	}

	float barCov(float d, float soft) {
		return 1.0 - smoothstep(${Ft(Bd)} - soft, ${Ft(Bd)} + soft, d);
	}

	// sunlight reaching point p through the skylight, 0..1
	float skylightAt(vec3 p) {
		if (p.y > ${Ft(8-.1)}) return 0.0;
		vec3 L = SKY_SUN;
		vec2 q0 = (p + L * ((${Ft(8)} - p.y) / L.y)).xz;
		vec2 q1 = (p + L * ((${Ft(mi.y)} - p.y) / L.y)).xz;
		vec2 qb = (p + L * ((${Ft(qd)} - p.y) / L.y)).xz;
		vec2 q2 = (p + L * ((${Ft(Rs.y)} - p.y) / L.y)).xz;
		float tG = (${Ft(vl)} - p.y) / L.y;
		vec2 qg = (p + L * tG).xz;
		vec2 qt = (p + L * ((${Ft(Hd)} - p.y) / L.y)).xz;
		float soft = 0.004 + 0.007 * tG;
		float open = rectOpen(q0, vec4(${Ft(vi-ea)}, ${Ft(Jr-ea)}, ${Ft(pl+ea)}, ${Ft(pi+ea)}), soft)
		           * rectOpen(q1, vec4(${Ft(vi-ea+mi.inset)}, ${Ft(Jr-ea+mi.inset)}, ${Ft(pl+ea-mi.inset)}, ${Ft(pi+ea-mi.inset)}), soft)
		           * paneOpen(qb, soft) * paneOpen(q2, soft) * paneOpen(qt, soft);
		if (open <= 0.0) return 0.0;
		// the glazing, measured from the centre of this pane
		vec2 rel = qg - vec2(${Ft(vi)}, ${Ft(Jr)});
		vec2 pitch = vec2(${Ft(Gd)}, ${Ft($d)});
		vec2 paneHalf = vec2(${Ft(Os/2)}, ${Ft(Ps/2)});
		vec2 c = rel - floor(rel / pitch) * pitch - paneHalf;
		vec2 ac = abs(c);
		vec2 an = ac / paneHalf;                       // 0 at the centre, 1 at the pane's edge
		float hm = min(paneHalf.x, paneHalf.y);
		float ring = max(an.x, an.y);
		float cover = max(barCov(ac.x, soft), barCov(ac.y, soft));
		cover = max(cover, barCov(abs(an.x - an.y) * hm * 0.7071, soft));
		cover = max(cover, barCov(abs(ring - ${Ft(R2)}) * hm, soft));
		cover = max(cover, barCov(abs(ring - ${Ft(O2)}) * hm, soft));
		return open * (1.0 - cover * 0.9);
	}

	// the same light for the beams in the air: the whole opening glows a
	// little, and the panes and bars show in it, softly
	float skylightVol(vec3 p) {
		if (p.y > ${Ft(8-.1)}) return 0.0;
		vec3 L = SKY_SUN;
		vec2 q = (p + L * ((${Ft(vl)} - p.y) / L.y)).xz;
		float open = rectOpen(q, vec4(${Ft(vi)}, ${Ft(Jr)}, ${Ft(pl)}, ${Ft(pi)}), 0.25);
		if (open <= 0.0) return 0.0;
		return open * (0.13 + 0.87 * skylightAt(p));
	}

	// light thrown back up by the bright squares on the floor: strongest
	// on what stands beside them and faces them (the lower walls, the
	// pillars, the statues, the ceiling above), fading with distance
	float skylightBounce(vec3 p, vec3 n) {
		if (p.x > 14.2 || p.x < -0.4) return 0.0;
		vec3 L = SKY_SUN;
		vec2 c = vec2(${Ft(14/2)}, ${Ft((Jr+pi)/2)}) - L.xz * (${Ft(vl)} / L.y);
		vec2 d = max(abs(p.xz - c) - vec2(${Ft(7.75/2)}, ${Ft(13.05/2)}), 0.0);
		float fall = 1.0 / (1.0 + 0.09 * (dot(d, d) + p.y * p.y * 0.6));
		vec3 to = normalize(vec3(c.x, -0.4, c.y) - p);
		return fall * (0.3 + 0.7 * max(dot(n, to), 0.0));
	}

	// a soft daylight glow under the lantern
	float skylightGlow(vec3 p) {
		float z = smoothstep(${Ft(Jr-3)}, ${Ft(Jr+2)}, p.z)
		        * (1.0 - smoothstep(${Ft(pi-2)}, ${Ft(pi+3)}, p.z));
		float x = 1.0 - 0.35 * smoothstep(${Ft(7.75/2)}, ${Ft(14/2)}, abs(p.x - ${Ft(14/2)}));
		return z * x;
	}`}P2.exports={addSkylight:g6,skylightGLSL:y6,Z_START:Jr,Z_END:pi,GLASS_Y:vl,HEIGHT:8}});var or=pe((WT,$2)=>{"use strict";var V0=qi(),Vd=8,Wo=.35,He={x0:13.65,x1:38.12,z0:41,z1:47.2,zc:44.1,hallEnd:50.65,spring:5.6,crown:Vd},I2=(He.z1-He.z0)/2,jd=He.crown-He.spring,Wd=(jd*jd+I2*I2)/(2*jd),Xd=He.crown-Wd;function W0(e){let t=e-He.zc;return Xd+Math.sqrt(Math.max(0,Wd*Wd-t*t))}var At={first:17.43,pitch:4.4,count:5,halfW:1.2,sill:.75,spring:4.3},Ca=Array.from({length:At.count},(e,t)=>At.first+t*At.pitch),D2=Ca.slice(1).map(e=>e-At.pitch/2),b6=[Ca[0],Ca[2],Ca[4]],nh=[Ca[1],Ca[3]],Hr={r:1.3,sill:.62,spring:3.3},No=[0,0,0],ml=[11,0,0],Hi=[10,0,0],gl=[8,0,0];function Un(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Br(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),s)}function xl(e,t){let{u0:o,u1:n,w0:r,w1:a,top:i,holes:s,mat:c}=t,l=new Set([o,n]);for(let d of s){l.add(d.u0),l.add(d.u1);let m=Math.max(8,Math.ceil((d.u1-d.u0)/(d.step||.08)));for(let g=1;g<m;g++)l.add(d.u0+(d.u1-d.u0)*g/m)}for(let d of t.cuts||[])l.add(d);let f=t.topStep||.5;for(let d=o;d<n;d+=f)l.add(d);let u=[...l].filter(d=>d>=o-1e-9&&d<=n+1e-9).sort((d,m)=>d-m),h=(d,m)=>d.bot?d.bot(m):d.bottom,p=(d,m)=>{let g=i(d),y=m.map(w=>[Math.max(0,h(w,d)),Math.min(w.head(d),g)]).filter(w=>w[1]>w[0]).sort((w,_)=>w[0]-_[0]),b=[],k=0;for(let w of y)w[0]>k+1e-6&&b.push([k,w[0]]),k=Math.max(k,w[1]);return g>k+1e-6&&b.push([k,g]),b},v=(d,m,g)=>[d,m,g];for(let d=0;d<u.length-1;d++){let m=u[d],g=u[d+1],y=(m+g)/2,b=s.filter(R=>y>R.u0&&y<R.u1),k=b.length?Math.max(m,Math.max(...b.map(R=>R.u0))+1e-7):m,w=b.length?Math.min(g,Math.min(...b.map(R=>R.u1))-1e-7):g,_=p(k,b),S=p(w,b),G=Math.min(_.length,S.length);for(let R=0;R<G;R++){let[q,T]=_[R],[B,P]=S[R];T-q<1e-6&&P-B<1e-6||(Un(e,v(m,q,a),v(g,B,a),v(g,P,a),v(m,T,a),[0,0,1],c),t.frontOnly||Un(e,v(g,B,r),v(m,q,r),v(m,T,r),v(g,P,r),[0,0,-1],c))}}t.noEnds||(Un(e,v(o,0,r),v(o,0,a),v(o,i(o),a),v(o,i(o),r),[-1,0,0],c),Un(e,v(n,0,a),v(n,0,r),v(n,i(n),r),v(n,i(n),a),[1,0,0],c));for(let d of s){if(d.noReveal)continue;let m=d.mat||t.revealMat||c,g=Math.max(0,h(d,d.u0+1e-7)),y=Math.max(0,h(d,d.u1-1e-7)),b=Math.min(d.head(d.u0+1e-7),i(d.u0)),k=Math.min(d.head(d.u1-1e-7),i(d.u1));b>g+1e-6&&Un(e,v(d.u0,g,a),v(d.u0,g,r),v(d.u0,b,r),v(d.u0,b,a),[1,0,0],m),k>y+1e-6&&Un(e,v(d.u1,y,r),v(d.u1,y,a),v(d.u1,k,a),v(d.u1,k,r),[-1,0,0],m);let w=Math.max(8,Math.ceil((d.u1-d.u0)/(d.step||.06)));for(let _=0;_<w;_++){let S=d.u0+(d.u1-d.u0)*_/w,G=d.u0+(d.u1-d.u0)*(_+1)/w,R=Math.max(S,d.u0+1e-7),q=Math.min(G,d.u1-1e-7),T=Math.min(d.head(R),i(S)),B=Math.min(d.head(q),i(G));if(!(T>=i(S)-1e-6&&B>=i(G)-1e-6)){let se=G-S,Z=B-T,le=Math.hypot(se,Z)||1;Un(e,v(S,T,r),v(G,B,r),v(G,B,a),v(S,T,a),[Z/le,-se/le,0],m)}let P=h(d,R),H=h(d,q);if(P>1e-6||H>1e-6){let se=G-S,Z=H-P,le=Math.hypot(se,Z)||1;Un(e,v(G,H,r),v(S,P,r),v(S,P,a),v(G,H,a),[-Z/le,se/le,0],m)}}}}var Ud=(e,t,o)=>n=>{let r=n-e;return o+Math.sqrt(Math.max(0,t*t-r*r))};function w6(e,t){let o=Hr.r,n=Hr.sill,r=Hr.spring,a=He.z0,i=24,s=(p,v,d)=>[t+Math.cos(p)*v,d,a-Math.sin(p)*v];for(let p=0;p<i;p++){let v=Math.PI*p/i,d=Math.PI*(p+1)/i,m=[-Math.cos(v),0,Math.sin(v)],g=[-Math.cos(d),0,Math.sin(d)],y=[e.vert(s(v,o,n),m,No),e.vert(s(d,o,n),g,No),e.vert(s(d,o,r),g,No),e.vert(s(v,o,r),m,No)];e.tri(y[0],y[1],y[2]),e.tri(y[0],y[2],y[3])}let c=12,l=(p,v)=>[t+Math.cos(p)*Math.cos(v)*o,r+Math.sin(v)*o,a-Math.sin(p)*Math.cos(v)*o],f=(p,v)=>[-Math.cos(p)*Math.cos(v),-Math.sin(v),Math.sin(p)*Math.cos(v)];for(let p=0;p<i;p++)for(let v=0;v<c;v++){let d=Math.PI*p/i,m=Math.PI*(p+1)/i,g=Math.PI/2*v/c,y=Math.PI/2*(v+1)/c,b=[e.vert(l(d,g),f(d,g),Hi),e.vert(l(m,g),f(m,g),Hi),e.vert(l(m,y),f(m,y),Hi),e.vert(l(d,y),f(d,y),Hi)];e.tri(b[0],b[1],b[2]),e.tri(b[0],b[2],b[3])}for(let p=1;p<8;p++){let v=Math.PI*p/8,d=[];for(let m=0;m<=10;m++){let g=Math.PI/2*m/10*.97;d.push(l(v,g).map((y,b)=>y-f(v,g)[b]*.02))}e.tube(d,m=>.035*(1-m*.6),12,6,{mat:()=>Hi})}let u=e.vert([t,n,a],[0,1,0],No);for(let p=0;p<i;p++){let v=Math.PI*p/i,d=Math.PI*(p+1)/i;e.tri(u,e.vert(s(v,o,n),[0,1,0],No),e.vert(s(d,o,n),[0,1,0],No))}Br(e,t-o-.12,n-.1,a,t+o+.12,n+.02,a+.12,No),Br(e,t-o-.16,n-.2,a,t+o+.16,n-.1,a+.07,No);let h=.16;for(let p=0;p<i;p++){let v=Math.PI*p/i,d=Math.PI*(p+1)/i,m=(g,y,b)=>[t+Math.cos(g)*y,r+Math.sin(g)*y,b];Un(e,m(v,o,a+.05),m(d,o,a+.05),m(d,o+h,a+.05),m(v,o+h,a+.05),[0,0,1],No),Un(e,m(v,o+h,a),m(d,o+h,a),m(d,o+h,a+.05),m(v,o+h,a+.05),[Math.cos((v+d)/2),Math.sin((v+d)/2),0],No),Un(e,m(v,o,a),m(d,o,a),m(d,o,a+.05),m(v,o,a+.05),[-Math.cos((v+d)/2),-Math.sin((v+d)/2),0],No)}for(let p of[-1,1]){let v=t+p*o,d=t+p*(o+h);Br(e,v,n,a,d,r,a+.05,No),Br(e,v-p*.02,r-.12,a,d+p*.06,r,a+.09,No)}Br(e,t-.11,r+o-.04,a,t+.11,r+o+h+.1,a+.09,No),e.lathe([[.66,n,1],[.66,n+.06,1],[.62,n+.1],[.6,n+.3],[.64,n+.34,1],[.64,n+.4,1],[0,n+.4]],t,a-.62,40,{mat:()=>No})}var _6=Hr.sill+.4,k6=He.z0-.62;function M6(e){Un(e,[14,0,He.z0-Wo],[He.x1+Wo,0,He.z0-Wo],[He.x1+Wo,0,He.z1+Wo],[14,0,He.z1+Wo],[0,1,0],No),e.curMat=ml,xl(e,{u0:14+Wo,u1:He.x1+2*Wo,w0:He.z0-2*Wo,w1:He.z0,top:()=>He.spring,holes:nh.map(l=>({u0:l-Hr.r,u1:l+Hr.r,bottom:Hr.sill,head:Ud(l,Hr.r,Hr.spring),noReveal:!0})),mat:ml,cuts:[He.x1]});for(let l of nh)w6(e,l);e.save(),e.translate(0,0,He.z1),e.rotateY(Math.PI),e.translate(-(He.x1+2*Wo),0,-2*Wo);let t=l=>He.x1+2*Wo-l;xl(e,{u0:t(He.x1+2*Wo),u1:t(13.65),w0:0,w1:2*Wo,top:()=>He.spring,holes:Ca.map(l=>({u0:t(l+At.halfW),u1:t(l-At.halfW),bottom:At.sill,head:Ud(t(l),At.halfW,At.spring)})),mat:ml,revealMat:No}),e.restore(),e.save(),e.translate(He.x1,0,0),e.rotateY(-Math.PI/2);let o=V0.DOOR,n=He.zc,r=o.r;xl(e,{u0:He.z0-2*Wo,u1:He.z1+2*Wo,w0:-2*Wo,w1:0,top:l=>l<He.z0||l>He.z1?He.spring:W0(l),topStep:.15,holes:[{u0:n-r,u1:n+r,bottom:0,head:Ud(n,r,o.spring)}],mat:ml,revealMat:No}),e.restore(),e.save(),e.translate(14+Wo,0,0),e.rotateY(-Math.PI/2),xl(e,{u0:He.z0,u1:He.z1,w0:-0,w1:2*Wo,top:()=>Vd,topStep:.15,holes:[{u0:He.z0,u1:He.z1,bottom:0,head:l=>W0(l)}],mat:ml,revealMat:No}),e.restore();let a=14+Wo,i=Math.ceil((He.x1-a)/1),s=28,c=[];for(let l=0;l<=i;l++){let f=a+(He.x1-a)*l/i,u=[];for(let h=0;h<=s;h++){let p=He.z0+(He.z1-He.z0)*h/s,v=W0(p),d=[0,Xd-v,He.zc-p],m=Math.hypot(d[1],d[2]);u.push(e.vert([f,v,p],[0,d[1]/m,d[2]/m],Hi))}c.push(u)}for(let l=0;l<i;l++)for(let f=0;f<s;f++)e.tri(c[l][f],c[l+1][f],c[l][f+1]),e.tri(c[l+1][f],c[l+1][f+1],c[l][f+1])}function F2(e,t,o,n){let a=[];for(let i=0;i<=32;i++){let s=He.z0+(He.z1-He.z0)*i/32,c=W0(s),l=Xd-c,f=He.zc-s,u=Math.hypot(l,f),h=[c+l/u*n,s+f/u*n];a.push({y:c,z:s,iy:h[0],iz:h[1],n:[0,l/u,f/u]})}for(let i=0;i<32;i++){let s=a[i],c=a[i+1];Un(e,[t-o,s.iy,s.iz],[t+o,s.iy,s.iz],[t+o,c.iy,c.iz],[t-o,c.iy,c.iz],s.n,No),Un(e,[t-o,s.y,s.z],[t-o,s.iy,s.iz],[t-o,c.iy,c.iz],[t-o,c.y,c.z],[-1,0,0],No),Un(e,[t+o,s.iy,s.iz],[t+o,s.y,s.z],[t+o,c.y,c.z],[t+o,c.iy,c.iz],[1,0,0],No)}}function oh(e,t,o,n){let i=o,s=o+n*.16;Br(e,t-.28,0,i,t+.28,He.spring-.3,s,No),Br(e,t-.28-.06,0,i,t+.28+.06,.32,o+n*(.16+.05),No),Br(e,t-.28-.05,He.spring-.3,i,t+.28+.05,He.spring-.1,o+n*(.16+.05),No),Br(e,t-.28-.1,He.spring-.1,i,t+.28+.1,He.spring,o+n*(.16+.1),No)}function E6(e,t){let o=W0(He.zc),n=[[0,o-.13,1],[.05,o-.125],[.12,o-.1],[.16,o-.06,1],[.22,o-.05],[.3,o-.075],[.4,o-.06],[.48,o-.03,1],[.55,o-.035],[.7,o-.025],[.82,o-.012,1],[.95,o+.03]];e.lathe(n,t,He.zc,48,{mat:()=>Hi});for(let r=0;r<8;r++){let a=r*Math.PI/4,i=t+Math.cos(a)*.32,s=He.zc+Math.sin(a)*.32;e.save(),e.translate(i,o-.07,s),e.rotateY(-a),e.curMat=Hi,e.ellipsoid([0,0,0],[.13,.03,.06],6,10),e.restore()}}function S6(e){e.curMat=No;for(let[t,o]of[[He.z0,1],[He.z1,-1]])Br(e,14.35,He.spring-.12,t,He.x1,He.spring,t+o*.1,No),Br(e,14.35,He.spring-.04,t,He.x1,He.spring+.05,t+o*.18,No);for(let[t,o]of[[He.z0,1],[He.z1,-1]])Br(e,14.35,0,t,He.x1,.42,t+o*.12,No),Br(e,14.35,.42,t,He.x1,.5,t+o*.07,No);for(let t of D2)F2(e,t,.24,.16),oh(e,t,He.z0,1),oh(e,t,He.z1,-1);for(let t of[14.35+.28,He.x1-.28])F2(e,t,.28,.22),oh(e,t,He.z0,1),oh(e,t,He.z1,-1);for(let t of Ca)E6(e,t)}function A6(e){let t=He.z1+Wo,o=t-.04,n=t+.04,r=(s,c,l,f)=>Br(e,s,c,o,l,f,n,gl),a=At.halfW,i=(s,c,l,f,u,h)=>{let p=(v,d,m)=>[s+d*Math.cos(v),At.spring+d*Math.sin(v),m];for(let v=0;v<h;v++){let d=f+(u-f)*v/h,m=f+(u-f)*(v+1)/h;Un(e,p(d,c,o),p(m,c,o),p(m,l,o),p(d,l,o),[0,0,-1],gl),Un(e,p(d,l,n),p(m,l,n),p(m,c,n),p(d,c,n),[0,0,1],gl)}};for(let s of Ca){let c=s-a,l=s+a;r(c,At.sill,c+.07,At.spring),r(l-.07,At.sill,l,At.spring),r(c,At.sill,l,At.sill+.07),r(c,At.spring-.04,l,At.spring+.04);for(let u of[-.5,0,.5])r(s+u*a-.022,At.sill,s+u*a+.022,At.spring);let f=6;for(let u=1;u<f;u++){let h=At.sill+(At.spring-At.sill)*u/f;r(c,h-.02,l,h+.02)}i(s,a-.07,a,0,Math.PI,32),i(s,.42,.46,0,Math.PI,20);for(let u=1;u<6;u++){let h=Math.PI*u/6,p=Math.cos(h),v=Math.sin(h),d=.02,m=(g,y)=>[s+p*g-v*d*y,At.spring+v*g+p*d*y];Un(e,[...m(.44,-1),o],[...m(a-.05,-1),o],[...m(a-.05,1),o],[...m(.44,1),o],[0,0,-1],gl),Un(e,[...m(.44,1),n],[...m(a-.05,1),n],[...m(a-.05,-1),n],[...m(.44,-1),n],[0,0,1],gl)}}}function T6(){let e=[],t=He.z1+Wo;for(let o of Ca){let n=o-At.halfW,r=o+At.halfW;e.push([n,At.sill,t],[r,At.sill,t],[r,At.spring,t],[n,At.sill,t],[r,At.spring,t],[n,At.spring,t]);for(let a=0;a<24;a++){let i=Math.PI*a/24,s=Math.PI*(a+1)/24;e.push([o,At.spring,t],[o+At.halfW*Math.cos(i),At.spring+At.halfW*Math.sin(i),t],[o+At.halfW*Math.cos(s),At.spring+At.halfW*Math.sin(s),t])}}return e}function G2(e,t){e.save(),e.translate(He.x1+Wo,0,He.zc-7),e.rotateY(-Math.PI/2),t(),e.restore()}function L6(e){G2(e,()=>{V0.addSurround(e),V0.addFrames(e,"fixed")})}function z6(e){return V0.glassPanes(e||"fixed").map(([o,n,r])=>[He.x1+Wo-r,n,He.zc-7+o])}function C6(e){M6(e),S6(e),A6(e),L6(e),e.curMat=[0,0,0]}var N6={x:He.x1+Wo,zLo:He.zc-V0.DOOR.r,zHi:He.zc+V0.DOOR.r},fo=e=>e.toFixed(4);function R6(){return`
	// by day soft light from the sky over the garden, straight in; by
	// night the moon, standing off to one side, so the window shapes
	// fall slanted across the corridor floor
	const vec3 WIN_SKY_DAY = vec3(0.0, 0.58, 0.81);
	const vec3 WIN_MOON = vec3(0.36, 0.50, 0.79);
	vec3 winSky() { return normalize(mix(WIN_SKY_DAY, WIN_MOON, night)); }
	#define WIN_SKY winSky()

	float winBar(float d, float hw, float soft) {
		return 1.0 - smoothstep(hw - soft, hw + soft, d);
	}

	// how open the window wall is at (x, y) on its plane, 0..1
	float winOpen(vec2 q, float soft) {
		float k = floor((q.x - ${fo(At.first)}) / ${fo(At.pitch)} + 0.5);
		if (k < 0.0 || k > ${fo(At.count-1)}) return 0.0;
		float dx = q.x - (${fo(At.first)} + k * ${fo(At.pitch)});
		float side = 1.0 - smoothstep(${fo(At.halfW)} - soft, ${fo(At.halfW)} + soft, abs(dx));
		float sill = smoothstep(${fo(At.sill)} - soft, ${fo(At.sill)} + soft, q.y);
		float r = length(vec2(dx, q.y - ${fo(At.spring)}));
		float head = q.y < ${fo(At.spring)} ? 1.0 : 1.0 - smoothstep(${fo(At.halfW)} - soft, ${fo(At.halfW)} + soft, r);
		float open = side * sill * head;
		// the black glazing bars, softly
		float cover = 0.0;
		cover = max(cover, winBar(abs(dx), 0.022, soft));
		cover = max(cover, winBar(abs(abs(dx) - ${fo(At.halfW*.5)}), 0.022, soft));
		float rowH = ${fo((At.spring-At.sill)/6)};
		float ry = (q.y - ${fo(At.sill)}) / rowH;
		cover = max(cover, q.y < ${fo(At.spring)} ? winBar(abs(fract(ry + 0.5) - 0.5) * rowH, 0.02, soft) : 0.0);
		cover = max(cover, q.y > ${fo(At.spring)} ? winBar(abs(r - 0.44), 0.02, soft) : 0.0);
		return open * (1.0 - cover * 0.75);
	}

	// daylight reaching point p from the windows
	float windowLight(vec3 p, vec3 n) {
		if (p.x < ${fo(He.x0)} || p.z < ${fo(He.z0-.1)} || p.z > ${fo(He.z1)}) return 0.0;
		float ndl = max(dot(n, WIN_SKY), 0.0);
		if (ndl <= 0.0) return 0.0;
		float tIn = (${fo(He.z1)} - p.z) / WIN_SKY.z;
		float tOut = (${fo(He.z1+2*Wo)} - p.z) / WIN_SKY.z;
		vec3 a = p + WIN_SKY * tIn;
		vec3 b = p + WIN_SKY * tOut;
		float soft = 0.03 + 0.05 * tIn;
		float open = winOpen(vec2(a.x, a.y), soft) * winOpen(vec2(b.x, b.y), soft);
		return open * ndl;
	}

	// a small hidden lamp in the crown of each niche, lighting the
	// statue and the curved back from above and slightly in front
	vec3 nicheLamp(vec3 p) {
		float best = 1e3;
		vec3 lamp = vec3(0.0);
		${nh.map(e=>`{ float d = abs(p.x - ${fo(e)}); if (d < best) { best = d; lamp = vec3(${fo(e)}, ${fo(Hr.spring+.55)}, ${fo(He.z0-.15)}); } }`).join(`
		`)}
		return lamp;
	}

	float nicheLight(vec3 p, vec3 n) {
		if (p.z > ${fo(He.z0+1.6)} || p.z < ${fo(He.z0-Hr.r-.1)} || p.x < ${fo(He.x0)}) return 0.0;
		vec3 lamp = nicheLamp(p);
		vec3 d = lamp - p;
		float dist = length(d);
		vec3 L = d / dist;
		// a cone pointing down into the niche
		float cone = smoothstep(0.35, 0.75, dot(-L, normalize(vec3(0.0, -1.0, 0.35))));
		float inside = 1.0 - smoothstep(${fo(Hr.r)}, ${fo(Hr.r+.5)}, abs(p.x - lamp.x));
		return max(dot(n, L), 0.0) * cone * inside / (1.0 + 0.35 * dist * dist);
	}

	// soft general daylight in the corridor, strongest near the glass
	float corridorGlow(vec3 p) {
		if (p.x < ${fo(He.x0-1)}) return 0.0;
		float inC = smoothstep(${fo(He.z0-1.5)}, ${fo(He.z0)}, p.z) * smoothstep(${fo(He.x0-1)}, ${fo(He.x0+1)}, p.x);
		float near = 0.55 + 0.45 * smoothstep(${fo(He.z0)}, ${fo(He.z1)}, p.z);
		return inC * near;
	}`}$2.exports={wallWithHoles:xl,windowLightGLSL:R6,addWing:C6,windowGlass:T6,farDoorGlass:z6,atFarDoor:G2,FAR_DOOR:N6,vaultY:W0,C:He,NICHE_X:nh,NICHE:Hr,NICHE_PLINTH_TOP:_6,NICHE_STATUE_Z:k6,WIN:At,winCentres:Ca,piers:D2,PAINTING_X:b6,HEIGHT:Vd}});var ta=pe((VT,B2)=>{"use strict";var Yd=or(),qo=8,K0=.35,Is=14,Y0=4,Ke={x0:Is+K0,x1:Is+K0+2*Y0,z0:5.9-Y0,z1:5.9+Y0,zc:5.9,cx:Is+K0+Y0,arch:{r:2.6,spring:4.4},dome:{r:3.3,base:qo},oculus:3.3};Ke.domeTop=Ke.dome.base+Ke.dome.r;var Q0={spokes:16,ringE:[.42,.95],bar:.035},Rn={sxz:1.32,sy:1.6,yaw:.6};Rn.crownC=[Ke.cx,.4+3.4*Rn.sy,Ke.zc];Rn.crownR=[2.3*Rn.sxz,1.9*Rn.sy,2.3*Rn.sxz];Rn.trunkR=.26*Rn.sxz;Rn.trunkTop=.4+2.2*Rn.sy;var q2={inner:1.05,outer:1.62,seat:.48,soil:.4},ih=(()=>{let e=[.2,1,-.15],t=Math.hypot(...e);return e.map(o=>o/t)})(),Wn=[0,0,0],X0=[11,0,0],rh=[10,0,0],ah=[9,0,0],O6=[5,0,0],Kd=[3,0,0];function gi(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Nr(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),s)}var P6=(e,t,o)=>n=>{let r=n-e;return o+Math.sqrt(Math.max(0,t*t-r*r))};function I6(e){e.save(),e.translate(Is+K0,0,0),e.rotateY(-Math.PI/2),Yd.wallWithHoles(e,{u0:0,u1:Yd.C.z0,w0:0,w1:2*K0,top:()=>qo,holes:[{u0:Ke.zc-Ke.arch.r,u1:Ke.zc+Ke.arch.r,bottom:0,head:P6(Ke.zc,Ke.arch.r,Ke.arch.spring),step:.05}],mat:X0,revealMat:Wn,topStep:1}),e.restore();let t=Is-K0;for(let[i,s]of[[0,Ke.zc-Ke.arch.r],[Ke.zc+Ke.arch.r,Yd.C.z0]])Nr(e,t-.12,0,i,t,.42,s,Wn),Nr(e,t-.07,.42,i,t,.5,s,Wn);let o=t,n=.24,r=40,a=(i,s,c)=>[c,Ke.arch.spring+Math.sin(i)*s,Ke.zc+Math.cos(i)*s];for(let i=0;i<r;i++){let s=Math.PI*i/r,c=Math.PI*(i+1)/r;gi(e,a(s,Ke.arch.r,o-.07),a(c,Ke.arch.r,o-.07),a(c,Ke.arch.r+n,o-.07),a(s,Ke.arch.r+n,o-.07),[-1,0,0],Wn),gi(e,a(s,Ke.arch.r+n,o),a(c,Ke.arch.r+n,o),a(c,Ke.arch.r+n,o-.07),a(s,Ke.arch.r+n,o-.07),[0,Math.sin((s+c)/2),Math.cos((s+c)/2)],Wn),gi(e,a(s,Ke.arch.r,o),a(c,Ke.arch.r,o),a(c,Ke.arch.r,o-.07),a(s,Ke.arch.r,o-.07),[0,-Math.sin((s+c)/2),-Math.cos((s+c)/2)],Wn)}Nr(e,o-.12,Ke.arch.spring+Ke.arch.r-.06,Ke.zc-.17,o,Ke.arch.spring+Ke.arch.r+n+.16,Ke.zc+.17,Wn);for(let i of[-1,1]){let s=Ke.zc+i*Ke.arch.r,c=Ke.zc+i*(Ke.arch.r+n);Nr(e,o-.07,0,s,o,Ke.arch.spring,c,Wn),Nr(e,o-.13,Ke.arch.spring-.16,s-i*.03,o,Ke.arch.spring,c+i*.08,Wn),Nr(e,o-.12,0,s-i*.03,o,.5,c+i*.06,Wn)}}function F6(e){let{x0:t,x1:o,z0:n,z1:r}=Ke;gi(e,[Is,0,n],[o,0,n],[o,0,r],[Is,0,r],[0,1,0],Wn),e.curMat=X0,gi(e,[o,0,n],[o,0,r],[o,qo,r],[o,qo,n],[-1,0,0],X0),gi(e,[t,0,n],[o,0,n],[o,qo,n],[t,qo,n],[0,0,1],X0),gi(e,[o,0,r],[t,0,r],[t,qo,r],[o,qo,r],[0,0,-1],X0),gi(e,[t,0,r],[t,0,n],[t,qo,n],[t,qo,r],[1,0,0],X0),Nr(e,o-.12,0,n,o,.42,r,Wn),Nr(e,t,0,n,o,.42,n+.12,Wn),Nr(e,t,0,r-.12,o,.42,r,Wn),Nr(e,o-.2,qo-.3,n,o,qo,r,Wn),Nr(e,t,qo-.3,n,o,qo,n+.2,Wn),Nr(e,t,qo-.3,r-.2,o,qo,r,Wn),Nr(e,t,qo-.3,n,t+.2,qo,r,Wn);let a=Ke.dome.r,i=48,s=[];for(let g=0;g<=i;g++){let y=Math.PI*2*g/i;s.push([Ke.cx+Math.cos(y)*a,Ke.zc+Math.sin(y)*a])}let c=g=>{let y=Math.abs(Math.cos(g)),b=Math.abs(Math.sin(g));return Math.min(Y0/Math.max(y,1e-6),Y0/Math.max(b,1e-6))};for(let g=0;g<i;g++){let y=Math.PI*2*g/i,b=Math.PI*2*(g+1)/i,k=c(y),w=c(b),_=[Ke.cx+Math.cos(y)*k,qo,Ke.zc+Math.sin(y)*k],S=[Ke.cx+Math.cos(b)*w,qo,Ke.zc+Math.sin(b)*w];gi(e,[s[g][0],qo,s[g][1]],[s[g+1][0],qo,s[g+1][1]],S,_,[0,-1,0],rh)}e.lathe([[a+.02,qo-.18,1],[a-.12,qo-.18,1],[a-.12,qo-.06,1],[a-.05,qo,1],[a,qo+.02]],Ke.cx,Ke.zc,i,{mat:()=>Wn});let l=16,f=(g,y,b)=>[Ke.cx+Math.cos(g)*Math.cos(y)*b,Ke.dome.base+Math.sin(y)*b,Ke.zc+Math.sin(g)*Math.cos(y)*b],u=Math.PI/2;for(let g=0;g<i;g++)for(let y=0;y<l;y++){let b=Math.PI*2*g/i,k=Math.PI*2*(g+1)/i,w=u*y/l,_=u*(y+1)/l,S=(R,q)=>[-Math.cos(R)*Math.cos(q),-Math.sin(q),-Math.sin(R)*Math.cos(q)],G=[e.vert(f(b,w,a),S(b,w),ah),e.vert(f(k,w,a),S(k,w),ah),e.vert(f(k,_,a),S(k,_),ah),e.vert(f(b,_,a),S(b,_),ah)];e.tri(G[0],G[1],G[2]),e.tri(G[0],G[2],G[3])}for(let g=0;g<Q0.spokes;g++){let y=Math.PI*2*g/Q0.spokes,b=[];for(let k=0;k<=14;k++)b.push(f(y,(u-.06)*k/14,a-.04));e.tube(b,()=>.04,20,6,{mat:()=>rh})}for(let g of Q0.ringE){let y=Math.cos(g)*(a-.04),b=Ke.dome.base+Math.sin(g)*(a-.04),k=[];for(let w=0;w<=72;w++){let _=Math.PI*2*w/72;k.push([Ke.cx+Math.cos(_)*y,b,Ke.zc+Math.sin(_)*y])}e.tube(k,()=>.035,72,6,{mat:()=>rh})}e.ellipsoid([Ke.cx,Ke.dome.base+a-.06,Ke.zc],[.16,.08,.16],6,12,{mat:()=>rh});let h=.46,p=.55,v=.12,d=(g,y,b,k)=>{Nr(e,g,h-.08,y,b,h,k,Kd);let w=b-g>k-y?[g+.25,b-.25]:[g+.06,b-.06],_=b-g>k-y?[y+.06,k-.06]:[y+.25,k-.25];Nr(e,w[0],0,_[0],w[1],h-.08,_[1],Kd)};d(o-v-p,n+1.1,o-v,r-1.1),d(t+1,n+v,o-1.1,n+v+p),d(t+1,r-v-p,o-1.1,r-v);let m=q2;e.lathe([[m.outer,0,1],[m.outer,m.seat-.1,1],[m.outer+.07,m.seat-.07,1],[m.outer+.07,m.seat,1],[m.inner-.05,m.seat,1],[m.inner-.05,m.seat-.06,1],[m.inner,m.seat-.08,1],[m.inner,m.soil]],Ke.cx,Ke.zc,64,{mat:()=>Kd}),e.lathe([[m.inner,m.soil,1],[0,m.soil+.03]],Ke.cx,Ke.zc,48,{mat:()=>O6})}function D6(e){I6(e),F6(e),e.curMat=[0,0,0]}var Ro=e=>e.toFixed(4);function H2(){let e=Ke.dome.r,t=Q0.ringE.map(o=>Math.cos(o)*e);return`
	const vec3 SHAFT = vec3(${Ro(ih[0])}, ${Ro(ih[1])}, ${Ro(ih[2])});

	// how much sun the glass dome lets through towards p (0..1): the round
	// opening, less the soft shadows of its ribs and rings (worked out on
	// the dome's base, where the frame is seen almost straight on)
	float oculusOpen(vec3 p) {
		float t = (${Ro(Ke.dome.base+.6)} - p.y) / SHAFT.y;
		vec3 q = p + SHAFT * t;
		vec2 d2 = q.xz - vec2(${Ro(Ke.cx)}, ${Ro(Ke.zc)});
		float d = length(d2);
		float soft = 0.02 + 0.012 * t;
		float open = 1.0 - smoothstep(${Ro(e-.15)} - soft, ${Ro(e-.15)} + soft, d);
		float hw = ${Ro(Q0.bar)};
		float cover = 0.0;
		${t.map(o=>`cover = max(cover, 1.0 - smoothstep(hw - soft, hw + soft, abs(d - ${Ro(o)})));`).join(`
		`)}
		float ang = atan(d2.y, d2.x);
		float stp = ${Ro(Math.PI*2/Q0.spokes)};
		float da = abs(mod(ang + stp * 0.5, stp) - stp * 0.5);
		cover = max(cover, 1.0 - smoothstep(hw - soft, hw + soft, d * sin(da)));
		cover = max(cover, 1.0 - smoothstep(0.16 - soft, 0.16 + soft, d));
		return open * (1.0 - cover * 0.85);
	}

	// the tree's own shade: its crown lets dappled light through, its
	// trunk blocks it
	float treeShade(vec3 p) {
		vec3 c = vec3(${Ro(Rn.crownC[0])}, ${Ro(Rn.crownC[1])}, ${Ro(Rn.crownC[2])});
		vec3 r = vec3(${Ro(Rn.crownR[0])}, ${Ro(Rn.crownR[1])}, ${Ro(Rn.crownR[2])});
		vec3 oc = (p - c) / r, dd = SHAFT / r;
		float a = dot(dd, dd), b = dot(oc, dd), cc = dot(oc, oc) - 1.0;
		float disc = b * b - a * cc;
		float tr = 1.0;
		if (disc > 0.0) {
			float sq = sqrt(disc);
			float t0 = max(0.0, (-b - sq) / a), t1 = (-b + sq) / a;
			float len = max(0.0, t1 - t0);
			if (len > 0.0) {
				vec3 m = p + SHAFT * (t0 + t1) * 0.5;
				float gaps = sin(m.x * 4.1 + m.y * 1.3) * sin(m.z * 3.7 - m.y * 2.1) * sin(m.x * 2.3 + m.z * 2.9);
				gaps = smoothstep(0.15, 0.55, gaps);
				tr = mix(exp(-len * 1.4), 1.0, gaps * exp(-len * 0.35));
			}
		}
		// the trunk, a leaning column near the middle
		float tt = (${Ro(Rn.trunkTop)} - p.y) / SHAFT.y;
		if (tt > 0.0) {
			vec2 o = p.xz - vec2(${Ro(Ke.cx)}, ${Ro(Ke.zc)});
			vec2 dir = SHAFT.xz;
			float k = clamp(-dot(o, dir) / dot(dir, dir), 0.0, tt);
			float dist = length(o + dir * k);
			tr *= smoothstep(${Ro(Rn.trunkR*.7)}, ${Ro(Rn.trunkR*1.3)}, dist);
		}
		return tr;
	}`}function G6(){return`
	${H2()}

	// sunlight through the oculus reaching p (0..1)
	float alcoveSun(vec3 p, vec3 n) {
		if (p.x < ${Ro(Ke.x0-.75)} || p.z < ${Ro(Ke.z0-.5)} || p.z > ${Ro(Ke.z1+.5)}) return 0.0;
		float ndl = max(dot(n, SHAFT), 0.0);
		if (ndl <= 0.0) return 0.0;
		return ndl * oculusOpen(p) * treeShade(p);
	}

	// soft daylight filling the court, brightest under the dome
	float alcoveGlow(vec3 p) {
		if (p.x < ${Ro(Ke.x0-1.5)} || p.z < ${Ro(Ke.z0-1.5)} || p.z > ${Ro(Ke.z1+1.5)}) return 0.0;
		float inside = smoothstep(${Ro(Ke.x0-1.2)}, ${Ro(Ke.x0+.6)}, p.x);
		float d = length(p.xz - vec2(${Ro(Ke.cx)}, ${Ro(Ke.zc)}));
		return inside * (0.55 + 0.45 * smoothstep(0.0, 8.0, p.y)) * (1.0 - 0.35 * smoothstep(1.0, 5.0, d));
	}`}B2.exports={addAlcove:D6,alcoveLightGLSL:G6,oculusGLSL:H2,A:Ke,BENCH:q2,SHAFT:ih,TREE:Rn}});var nr=pe((XT,U2)=>{"use strict";var Na=0;try{let e=location.search;/[?&]night\b/.test(e)&&(Na=1)}catch(e){}var xi=Na,Qd=0,j2=[],sh={tick(e){let t=Qd?Math.min(.1,e-Qd):0;if(Qd=e,xi!==Na){let o=t/2.4;xi=Na>xi?Math.min(Na,xi+o):Math.max(Na,xi-o)}return sh.night},get night(){return xi*xi*(3-2*xi)},get isNight(){return Na===1},get settled(){return xi===Na},set(e){Na=e?1:0,j2.forEach(t=>t(Na))},toggle(){sh.set(!Na)},onChange(e){j2.push(e)}};sh.GLSL=`
uniform float night;
vec3 toNight(vec3 c, float keep) {
	float l = dot(c, vec3(0.299, 0.587, 0.114));
	vec3 n = mix(vec3(l), c, 0.35) * vec3(0.55, 0.70, 1.05) * keep;
	return mix(c, n, night);
}
`;U2.exports=sh});var Zd=pe((YT,W2)=>{"use strict";function $6(e,t){let o=Object.assign({width:1024,maxHeight:2048,scale:1,cos:.94,slab:.6},t||{}),n=e.pos,r=e.nrm,a=e.idx,i=a.length/3,s=new Array(i);for(let w=0;w<i;w++){let _=a[w*3],S=a[w*3+1],G=a[w*3+2],R=n[S*3]-n[_*3],q=n[S*3+1]-n[_*3+1],T=n[S*3+2]-n[_*3+2],B=n[G*3]-n[_*3],P=n[G*3+1]-n[_*3+1],H=n[G*3+2]-n[_*3+2],se=q*H-T*P,Z=T*B-R*H,le=R*P-q*B,ie=Math.hypot(se,Z,le),ve=ie>1e-10;ve&&(se/=ie,Z/=ie,le/=ie,r[_*3]*se+r[_*3+1]*Z+r[_*3+2]*le<0&&(se=-se,Z=-Z,le=-le),ve=!!o.bakeTri(w,_,S,G,[se,Z,le])),s[w]={t:w,a:_,b:S,c:G,n:[se,Z,le],ok:ve,chart:null}}let c=w=>Math.round(n[w*3]*2e3)+","+Math.round(n[w*3+1]*2e3)+","+Math.round(n[w*3+2]*2e3),l=new Map,f=new Array(n.length/3);for(let w=0;w<f.length;w++)f[w]=c(w);for(let w of s){if(!w.ok)continue;let _=[f[w.a],f[w.b],f[w.c]];for(let S=0;S<3;S++){let G=_[S],R=_[(S+1)%3],q=G<R?G+"|"+R:R+"|"+G;l.has(q)||l.set(q,[]),l.get(q).push(w)}}let u=w=>{let _=[f[w.a],f[w.b],f[w.c]],S=[];for(let G=0;G<3;G++){let R=_[G],q=_[(G+1)%3];for(let T of l.get(R<q?R+"|"+q:q+"|"+R)||[])T!==w&&S.push(T)}return S},h=[];for(let w of s){if(!w.ok||w.chart)continue;let _=w.n,S=Math.abs(_[1])<.9?[0,1,0]:[1,0,0],G=S[1]*_[2]-S[2]*_[1],R=S[2]*_[0]-S[0]*_[2],q=S[0]*_[1]-S[1]*_[0],T=Math.hypot(G,R,q);G/=T,R/=T,q/=T;let B=_[1]*q-_[2]*R,P=_[2]*G-_[0]*q,H=_[0]*R-_[1]*G,se=n[w.a*3]*_[0]+n[w.a*3+1]*_[1]+n[w.a*3+2]*_[2],Z={tris:[],n:_,T:[G,R,q],B:[B,P,H],kind:o.kind?o.kind(_,[n[w.a*3],n[w.a*3+1],n[w.a*3+2]]):"wall"},le=[w];for(w.chart=Z;le.length;){let ie=le.pop();Z.tris.push(ie);for(let ve of u(ie)){if(ve.chart||!ve.ok||ve.n[0]*_[0]+ve.n[1]*_[1]+ve.n[2]*_[2]<o.cos)continue;let Qe=!1;for(let wt of[ve.a,ve.b,ve.c])Math.abs(n[wt*3]*_[0]+n[wt*3+1]*_[1]+n[wt*3+2]*_[2]-se)>o.slab&&(Qe=!0);Qe||(ve.chart=Z,le.push(ve))}}h.push(Z)}for(let w of h){let _=1/0,S=1/0,G=-1/0,R=-1/0;for(let q of w.tris)for(let T of[q.a,q.b,q.c]){let B=n[T*3]*w.T[0]+n[T*3+1]*w.T[1]+n[T*3+2]*w.T[2],P=n[T*3]*w.B[0]+n[T*3+1]*w.B[1]+n[T*3+2]*w.B[2];B<_&&(_=B),B>G&&(G=B),P<S&&(S=P),P>R&&(R=P)}w.u0=_,w.v0=S,w.du=G-_,w.dv=R-S}let p=o.width,v=o.scale,d=0;for(let w=0;;w++){for(let T of h){let B=o.density(T.kind)*v;if(T.dU=Math.max(B,3/Math.max(T.du,1e-4)),T.dV=Math.max(B,3/Math.max(T.dv,1e-4)),T.w=Math.ceil(T.du*T.dU)+2*2,T.h=Math.ceil(T.dv*T.dV)+2*2,T.rot=T.h>T.w,T.rot){let P=T.w;T.w=T.h,T.h=P}}let _=h.slice().sort((T,B)=>B.h-T.h||B.w-T.w),S=0,G=0,R=0,q=!0;for(let T of _){if(T.w>p){q=!1;break}S+T.w>p&&(G+=R,S=0,R=0),T.x=S,T.y=G,S+=T.w,R=Math.max(R,T.h)}if(d=G+R,q&&d<=o.maxHeight)break;if(v*=.92,w>40)throw new Error("bake: the room does not fit")}d=Math.max(4,Math.ceil(d/4)*4);let m=s.filter(w=>w.ok).concat(s.filter(w=>!w.ok)),g=i*3,y={position:new Float32Array(g*3),normal:new Float32Array(g*3),lm:new Float32Array(g*3)},b=e.extra||{};for(let w in b)y[w]=new Float32Array(g*b[w][1]);let k=0;for(let w of m){let _=w.chart;for(let S of[w.a,w.b,w.c]){for(let G=0;G<3;G++)y.position[k*3+G]=n[S*3+G],y.normal[k*3+G]=r[S*3+G];for(let G in b){let[R,q]=b[G];for(let T=0;T<q;T++)y[G][k*q+T]=R[S*q+T]}if(_&&w.ok){let G=n[S*3]*_.T[0]+n[S*3+1]*_.T[1]+n[S*3+2]*_.T[2],R=n[S*3]*_.B[0]+n[S*3+1]*_.B[1]+n[S*3+2]*_.B[2],q=(G-_.u0)*_.dU+2,T=(R-_.v0)*_.dV+2;if(_.rot){let B=q;q=T,T=B}y.lm[k*3]=(_.x+q)/p,y.lm[k*3+1]=(_.y+T)/d,y.lm[k*3+2]=1}k++}}y.elements=new Uint32Array(g);for(let w=0;w<g;w++)y.elements[w]=w;return y.width=p,y.height=d,y.scale=v,y.bakedCount=s.filter(w=>w.ok).length*3,y.charts=h.length,y}function q6(e,t,o,n){let r=t.width,a=t.height,i=d=>e.texture({width:r,height:a,min:d,mag:d,wrap:"clamp"}),s=d=>e.framebuffer({color:d,depth:!1}),c=n.map(()=>i("linear")),l=c.map(s),u=Object.keys(o).filter(d=>d!=="lm"&&d!=="a_lm").map(d=>{let m=o[d].length/t.elements.length;return"attribute "+(m===1?"float":"vec"+Math.round(m))+" "+d+";"}).join(`
`),h=n.map(d=>e({frag:d.frag,vert:`
		precision highp float;
		${u}
		attribute vec3 a_lm;
		${d.vertDecl||""}
		void main() {
			${d.vertMain||""}
			gl_Position = vec4(a_lm.xy * 2.0 - 1.0, 0.0, 1.0);
		}`,attributes:Object.assign({},o,{a_lm:o.a_lm||t.lm}),uniforms:d.uniforms||{},framebuffer:e.prop("fbo"),depth:{enable:!1},cull:{enable:!1},blend:{enable:!1},viewport:{x:0,y:0,width:r,height:a},count:t.bakedCount})),p=e({frag:`
		precision highp float;
		uniform sampler2D src;
		uniform vec2 px;
		uniform float copyOnly;
		void main() {
			vec2 uv = gl_FragCoord.xy * px;
			vec4 c = texture2D(src, uv);
			if (c.a > 0.0 || copyOnly > 0.5) { gl_FragColor = c; return; }
			vec4 sum = vec4(0.0);
			float n = 0.0;
			for (int y = -1; y <= 1; y++) {
				for (int x = -1; x <= 1; x++) {
					vec4 s = texture2D(src, uv + vec2(float(x), float(y)) * px);
					if (s.a > 0.0) { sum += s; n += 1.0; }
				}
			}
			gl_FragColor = n > 0.0 ? sum / n : vec4(0.0);
		}`,vert:`
		precision highp float;
		attribute vec2 p;
		void main() { gl_Position = vec4(p, 0.0, 1.0); }`,attributes:{p:[-1,-1,3,-1,-1,3]},uniforms:{src:e.prop("src"),px:[1/r,1/a],copyOnly:e.prop("copy")},framebuffer:e.prop("fbo"),depth:{enable:!1},blend:{enable:!1},viewport:{x:0,y:0,width:r,height:a},count:3}),v={tex:c,ready:!1,bake(){let d=i("nearest"),m=i("nearest"),g=s(d),y=s(m);h.forEach((b,k)=>{e.clear({color:[0,0,0,0],framebuffer:g}),b({fbo:g});for(let w=0;w<2;w++)p({src:d,fbo:y,copy:0}),p({src:m,fbo:g,copy:0});p({src:d,fbo:l[k],copy:1})}),g.destroy(),y.destroy(),d.destroy(),m.destroy(),v.ready=!0}};return v}W2.exports={charts:$6,baker:q6}});var ji=pe((KT,wl)=>{"use strict";var Jd=nr(),{C:e1}=or(),{A:ch,BENCH:yl}=ta(),On=Math.PI,H6=[18,29,40],lh=.575,Bi=[],bl=(e,t,o,n,r,a,i)=>Bi.push(Object.assign({x:e,y:t,z:o,o:n,back:r,hw:a,s:1,k:1,range:7,mount:"wall"},i||{}));H6.forEach(e=>{bl(1.25+lh+.48,3.25,e,[1,0],.48,lh,{s:1.2}),bl(12.75-lh-.48,3.25,e,[-1,0],.48,lh,{s:1.2})});[3,11].forEach(e=>bl(e,3.45,e1.hallEnd-.5,[0,-1],.5,99,{s:1.2}));var B6=[14.63,19.63,24.03,28.43,32.83,e1.x1-.28];B6.forEach(e=>bl(e,3.15,e1.z0+.16+.44,[0,1],.44,.28));[3,8.8].forEach(e=>bl(.35+.44,2.75,e,[1,0],.44,99));{let e=(yl.inner+yl.outer)/2,t=Math.atan2(-1.12,-.98);Bi.push({x:ch.cx+Math.cos(t)*e,y:yl.seat+.155,z:ch.zc+Math.sin(t)*e,o:[Math.cos(t),Math.sin(t)],back:0,hw:0,ring:[ch.cx,ch.zc,yl.outer+.07,yl.seat],s:.52,k:2.2,range:3.6,mount:"table"})}var t1=.13,fh=.21,Vn=t1/Math.cos(On/6),Mo=e=>e.toFixed(4);function V2(e){let o=(e||Bi.map((n,r)=>r)).map(n=>{let r=Bi[n],a=-r.o[1],i=r.o[0],s=r.mount==="table"?`
				// the bench it stands on hides the floor under and around it
				if (p.y < ${Mo(r.ring[3]-.03)}) {
					float tt = ${Mo(r.y-r.ring[3])} / max(-D.y, 1e-3);
					vec2 hit = vec2(${Mo(r.x)}, ${Mo(r.z)}) + D.xz * tt - vec2(${Mo(r.ring[0])}, ${Mo(r.ring[1])});
					T *= smoothstep(${Mo(r.ring[2]-.02)}, ${Mo(r.ring[2]+.12)}, length(hit));
				}`:"",c=r.mount==="wall"?`
				{
					// what it hangs on stands behind it and hides what lies beyond
					float behind = -dot(D.xz, vec2(${Mo(r.o[0])}, ${Mo(r.o[1])}));
					if (behind > ${Mo(r.back+.06)}) {
						float side = abs(dot(D.xz, vec2(${Mo(a)}, ${Mo(i)}))) * ${Mo(r.back)} / behind;
						T *= smoothstep(${Mo(r.hw-.04)}, ${Mo(r.hw+.04)}, side);
					}
				}`:"";return`
			{
				vec3 D = p - vec3(${Mo(r.x)}, ${Mo(r.y)}, ${Mo(r.z)});
				float d2 = dot(D, D);
				if (d2 < ${Mo(r.range*r.range)}) {
					float d = sqrt(d2);
					// the direction in the lantern's own frame
					float c = ${Mo(Math.cos(Math.atan2(r.o[1],r.o[0])))}, s = ${Mo(Math.sin(Math.atan2(r.o[1],r.o[0])))};
					vec3 q = vec3(D.x * c + D.z * s, D.y, -D.x * s + D.z * c);
					float T = lanternGlass(q, 0.10 + 0.05 * d);
					${c}${s}
					float fl = 0.90 + 0.06 * sin(time * 6.1 + ${Mo(n*1.7)}) + 0.04 * sin(time * 15.3 + ${Mo(n*2.9)}) * sin(time * 1.9 + ${Mo(n*.6)});
					float lam = max(dot(N, -D / d), 0.0) * 0.85 + 0.15;
					float fall = 1.0 / (1.0 + d2 * ${Mo(1/(r.s*r.s))}) * (1.0 - smoothstep(${Mo(r.range*.6)}, ${Mo(r.range)}, d));
					sum += ${Mo(r.k)} * T * fl * lam * fall;
				}
			}`}).join("");return`
	// how much of a lantern's light gets out in direction q (lantern frame,
	// y up): through the leaded glass, past the iron posts, a little
	// through the vents in the roof and the open work under the base
	float lanternGlass(vec3 q, float blur) {
		float h = length(q.xz) + 1e-5;
		float az = atan(q.z, q.x);
		// which of the six panels, and where across it
		float t = mod(az + ${Mo(On/6)}, ${Mo(On/3)}) - ${Mo(On/6)};
		float U = tan(t) / ${Mo(Math.tan(On/6))};
		float V = (q.y / h) * (${Mo(t1/fh)} / cos(t));
		// the diamond lattice of lead: its shadow soft, as a flame is not
		// a point, and softer the further it falls
		float s1 = U * 1.5 + V * 2.0, s2 = U * 1.5 - V * 2.0;
		float e1 = 0.5 - abs(fract(s1) - 0.5), e2 = 0.5 - abs(fract(s2) - 0.5);
		float lead = 1.0 - smoothstep(0.0, 0.05 + blur, min(e1, e2));
		float T = 1.0 - 0.48 * lead;
		// the iron posts at the corners
		T *= 1.0 - 0.6 * smoothstep(0.80 - blur, 1.0, abs(U));
		// the rails at top and bottom, and beyond them the roof and base
		float inGlass = 1.0 - smoothstep(0.80 - blur, 1.05 + blur * 2.0, abs(V));
		float leak = V > 0.0 ? 0.26 : 0.40;
		// and a little light that is not patterned at all: the glow of
		// the warm glass itself
		return mix(mix(leak, T, inGlass), 1.0, 0.18);
	}
	vec3 lanternLight(vec3 p, vec3 N) {
		if (night <= 0.001) return vec3(0.0);
		float sum = 0.0;
		${o}
		return vec3(1.0, 0.74, 0.42) * sum * 1.5 * night;
	}`}var Vo=0,j6=1;function U6(){let e=[],t=[],o=[],n=[],r=[],a=(p,v,d,m)=>(e.push(p[0],p[1],p[2]),t.push(v[0],v[1],v[2]),o.push(d),n.push(m?m[0]:0,m?m[1]:0),e.length/3-1),i=(p,v)=>[p[0]-v[0],p[1]-v[1],p[2]-v[2]],s=(p,v)=>[p[1]*v[2]-p[2]*v[1],p[2]*v[0]-p[0]*v[2],p[0]*v[1]-p[1]*v[0]],c=p=>{let v=Math.hypot(p[0],p[1],p[2])||1;return[p[0]/v,p[1]/v,p[2]/v]};function l(p,v,d,m,g,y){let b=c(s(i(v,p),i(m,p))),k=a(p,b,g,[0,0]),w=a(v,b,g,[1,0]),_=a(d,b,g,[1,1]),S=a(m,b,g,[0,1]);r.push(k,w,_,k,_,S),y&&r.push(k,_,w,k,S,_)}function f(p,v,d){for(let y=0;y<p.length;y++){let b=p[Math.max(0,y-1)],k=p[Math.min(p.length-1,y+1)],w=c(i(k,b)),_=Math.abs(w[1])>.9?[1,0,0]:[0,1,0],S=c(s(w,_)),G=s(S,w),R=typeof v=="function"?v(y/(p.length-1)):v;for(let q=0;q<=6;q++){let T=q/6*On*2,B=Math.cos(T),P=Math.sin(T),H=[S[0]*B+G[0]*P,S[1]*B+G[1]*P,S[2]*B+G[2]*P];a([p[y][0]+H[0]*R,p[y][1]+H[1]*R,p[y][2]+H[2]*R],H,d)}}let g=e.length/3-p.length*7;for(let y=0;y<p.length-1;y++)for(let b=0;b<6;b++){let k=g+y*7+b,w=k+6+1;r.push(k,w,k+1,k+1,w,w+1)}}function u(p,v,d,m,g,y,b,k,w){let _=(S,G,R)=>{let q=y+On/6+R*On/3;return[p[0]+Math.cos(q)*S,G,p[2]+Math.sin(q)*S]};for(let S=0;S<6;S++)l(_(m,v,S+1),_(m,v,S),_(g,d,S),_(g,d,S+1),b);if(k&&g>0)for(let S=0;S<6;S++){let G=a([p[0],d,p[2]],[0,1,0],b),R=a(_(g,d,S),[0,1,0],b),q=a(_(g,d,S+1),[0,1,0],b);r.push(G,q,R)}if(w&&m>0)for(let S=0;S<6;S++){let G=a([p[0],v,p[2]],[0,-1,0],b),R=a(_(m,v,S),[0,-1,0],b),q=a(_(m,v,S+1),[0,-1,0],b);r.push(G,R,q)}}function h(p,v,d,m,g,y,b){let k=[];for(let _=0;_<=18;_++){let S=_/18,G=(b||0)+S*m*On*2,R=d*(1-.75*S);k.push([p[0]+v[0]*Math.cos(G)*R,p[1]+Math.sin(G)*R,p[2]+v[2]*Math.cos(G)*R])}f(k,g,y)}return Bi.forEach(p=>{let v=p.s,d=Math.atan2(p.o[1],p.o[0]),m=[p.x,p.y,p.z],g=(k,w,_)=>[p.x+p.o[0]*k-p.o[1]*(_||0),p.y+w,p.z+p.o[1]*k+p.o[0]*(_||0)],y=p.y-fh*v,b=p.y+fh*v;for(let k=0;k<6;k++){let w=d+On/6+k*On/3,_=w+On/3,S=Vn*v*.97,G=[p.x+Math.cos(w)*S,y,p.z+Math.sin(w)*S],R=[p.x+Math.cos(_)*S,y,p.z+Math.sin(_)*S];l(R,G,[G[0],b,G[2]],[R[0],b,R[2]],j6,!0)}for(let k=0;k<6;k++){let w=d+On/6+k*On/3,_=Vn*v;f([[p.x+Math.cos(w)*_,y-.02*v,p.z+Math.sin(w)*_],[p.x+Math.cos(w)*_,b+.02*v,p.z+Math.sin(w)*_]],.011*v,Vo)}u(m,y-.035*v,y,Vn*v*1.12,Vn*v*1.12,d,Vo,!0,!0),u(m,y-.1*v,y-.035*v,Vn*v*.55,Vn*v*1,d,Vo,!1,!0),u(m,y-.17*v,y-.1*v,0,Vn*v*.55,d,Vo,!1,!1);for(let k=0;k<6;k++){let w=d+k*On/3,_=t1*v*1.06,S=[p.x+Math.cos(w)*_,y-.06*v,p.z+Math.sin(w)*_];h(S,[-Math.sin(w),0,Math.cos(w)],.03*v,.85,.004*v,Vo,.3)}u(m,b,b+.03*v,Vn*v*1.14,Vn*v*1.14,d,Vo,!1,!0),u(m,b+.03*v,b+.2*v,Vn*v*1.14,Vn*v*.32,d,Vo,!1,!1),u(m,b+.2*v,b+.27*v,Vn*v*.34,Vn*v*.34,d,Vo,!1,!1),u(m,b+.27*v,b+.37*v,Vn*v*.42,0,d,Vo,!1,!0),f([[p.x,b+.36*v,p.z],[p.x,b+.47*v,p.z]],k=>.01*v*(1-.7*k),Vo),u([p.x,0,p.z],b+.44*v,b+.47*v,.018*v,0,d,Vo,!1,!0);for(let k=0;k<6;k++){let w=d+On/6+k*On/3,_=Vn*v*1.14,S=[p.x+Math.cos(w)*_,b+.03*v,p.z+Math.sin(w)*_];f([S,[S[0],S[1]+.09*v,S[2]]],G=>.008*v*(1-.8*G),Vo),u([S[0],0,S[2]],S[1]+.035*v,S[1]+.06*v,.014*v,.014*v,w,Vo,!0,!0)}if(p.mount==="wall"){let k=p.back,w=y-.32,_=g(-k,0,0);((T,B,P)=>{let H=[p.o[0],0,p.o[1]],se=[-p.o[1],0,p.o[0]],Z=(ve,Qe,wt)=>[_[0]+se[0]*ve+H[0]*wt,Qe,_[2]+se[2]*ve+H[2]*wt],le=.03,ie=.065;l(Z(-P,T,ie),Z(P,T,ie),Z(P,B,ie),Z(-P,B,ie),Vo,!0),l(Z(P,T,le),Z(P,T,ie),Z(P,B,ie),Z(P,B,le),Vo,!0),l(Z(-P,T,ie),Z(-P,T,le),Z(-P,B,le),Z(-P,B,ie),Vo,!0),l(Z(-P,B,ie),Z(P,B,ie),Z(P,B,le),Z(-P,B,le),Vo,!0),l(Z(-P,T,le),Z(P,T,le),Z(P,T,ie),Z(-P,T,ie),Vo,!0),u([_[0]+H[0]*ie,0,_[2]+H[2]*ie],B,B+.05,P*.6,0,d,Vo,!1,!0),u([_[0]+H[0]*ie,0,_[2]+H[2]*ie],T-.05,T,0,P*.6,d,Vo,!1,!1)})(w-.2,w+.2,.07);let G=[];for(let T=0;T<=14;T++){let B=T/14,P=-k+.05+B*(k-.05),H=w+.04+(y-.17*v-w-.04)*Math.pow(B,2.2);G.push(g(P,H-p.y,0))}f(G,T=>.022*(1-.3*T),Vo);let R=[];for(let T=0;T<=10;T++){let B=T/10;R.push(g(-k+.05+B*k*.6,w-.14+B*.16+.05*Math.sin(B*On)-p.y,0))}f(R,.009,Vo);let q=R[R.length-1];h([q[0]-p.o[0]*.03,q[1]+.02,q[2]-p.o[1]*.03],[p.o[0],0,p.o[1]],.045,1.1,.007,Vo,-.4),[.3,.55].forEach(T=>{let B=G[Math.round(T*14)],P=R[Math.round(T/.62*10)]||R[10];f([B,P],.006,Vo)}),[-1,1].forEach(T=>{let B=g(-.05,-fh*v-.2*v,0);h([B[0]-p.o[1]*T*.05,B[1],B[2]+p.o[0]*T*.05],[-p.o[1]*T,0,p.o[0]*T],.05*v,.9,.006,Vo,On)})}else for(let k=0;k<3;k++){let w=d+k*On*2/3,_=[p.x+Math.cos(w)*Vn*v*.7,y-.035*v,p.z+Math.sin(w)*Vn*v*.7],S=[p.x+Math.cos(w)*Vn*v*1.25,y-.17*v,p.z+Math.sin(w)*Vn*v*1.25];f([_,S],.012*v,Vo)}}),{pos:e,nrm:t,kind:o,uv:n,elems:r}}wl.exports=e=>{let t=U6(),o=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec3 position, normal;
		attribute float kind;
		attribute vec2 uv;
		varying vec3 v_pos, v_n;
		varying float v_kind;
		varying vec2 v_uv;
		void main() {
			v_pos = position; v_n = normal; v_kind = kind; v_uv = uv;
			vec3 p = position; p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float time, night;
		varying vec3 v_pos, v_n;
		varying float v_kind;
		varying vec2 v_uv;
		${V2()}
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			// the room's own light: warm by day, cold and dim at night
			vec3 amb = mix(vec3(0.46, 0.42, 0.37), vec3(0.055, 0.065, 0.095), night) * (0.7 + 0.3 * N.y);
			vec3 col;
			if (v_kind > 0.5) {
				// the glass: a lattice of lead over pale amber panes
				float s1 = (v_uv.x - 0.5) * 3.0 + (v_uv.y - 0.5) * 4.0;
				float s2 = (v_uv.x - 0.5) * 3.0 - (v_uv.y - 0.5) * 4.0;
				float e1 = 0.5 - abs(fract(s1) - 0.5), e2 = 0.5 - abs(fract(s2) - 0.5);
				float lead = 1.0 - smoothstep(0.035, 0.07, min(e1, e2));
				float rim = 1.0 - smoothstep(0.0, 0.05, min(v_uv.y, 1.0 - v_uv.y));
				lead = max(lead, rim);
				// by day: old glass, catching a little of the room
				vec3 day = vec3(0.62, 0.55, 0.42) * (0.55 + 0.45 * N.y * N.y) * amb * 1.4 + vec3(0.06, 0.05, 0.04);
				// at night: lit from within, brightest towards the flame
				float fl = 0.90 + 0.07 * sin(time * 6.1 + v_pos.x * 3.0) + 0.03 * sin(time * 17.0 + v_pos.z * 5.0);
				float hot = exp(-pow(length(v_uv - vec2(0.5, 0.42)) * 2.2, 2.0));
				vec3 glow = mix(vec3(1.0, 0.55, 0.20), vec3(1.0, 0.86, 0.60), hot) * (0.9 + 2.2 * hot) * fl;
				vec3 pane = mix(day, glow, night);
				col = mix(pane, vec3(0.04, 0.035, 0.03) * (amb + 0.1), lead);
			} else {
				// the iron: dark, with a dull warm sheen where the flame
				// catches it
				vec3 base = vec3(0.070, 0.058, 0.048);
				col = base * (amb * 1.6 + lanternLight(v_pos, N) * 0.5);
				col += vec3(0.95, 0.70, 0.40) * pow(max(N.y, 0.0), 4.0) * mix(0.02, 0.0, night);
			}
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{position:t.pos,normal:t.nrm,kind:t.kind,uv:t.uv},elements:t.elems,uniforms:{time:e.context("time"),night:()=>Jd.night}}),n=[],r=[];Bi.forEach((i,s)=>{[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(c=>{n.push(c[0],c[1]),r.push(i.x,i.y,i.z,i.s+s*.001)})});let a=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale, time;
		attribute vec2 corner;
		attribute vec4 at;
		varying vec2 v_uv;
		varying float v_fl;
		void main() {
			float i = fract(at.w) * 1000.0;
			v_fl = 0.90 + 0.06 * sin(time * 6.1 + i * 1.7) + 0.04 * sin(time * 15.3 + i * 2.9);
			vec3 right = vec3(view[0][0], view[1][0], view[2][0]);
			vec3 up = vec3(view[0][1], view[1][1], view[2][1]);
			vec3 p = at.xyz + (right * corner.x + up * corner.y) * 1.1 * floor(at.w * 100.0 + 0.5) / 100.0;
			v_uv = corner;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night;
		varying vec2 v_uv;
		varying float v_fl;
		void main() {
			float r = length(v_uv);
			vec3 col = vec3(1.0, 0.62, 0.28) * (pow(max(1.0 - r, 0.0), 3.0) * 0.30 + pow(max(1.0 - r, 0.0), 8.0) * 0.35) * v_fl;
			gl_FragColor = vec4(col * night * 0.6, 1.0);
		}`,attributes:{corner:n,at:r},count:n.length/2,uniforms:{time:e.context("time"),night:()=>Jd.night},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});return function(){o(),Jd.night>.01&&a()}};wl.exports.lanternGLSL=V2;wl.exports.LANTERNS=Bi;wl.exports.TREE_LANTERN=[Bi.length-1]});var bi=pe((QT,Or)=>{"use strict";var X2=nr(),To=Math.PI,Pn=e=>(+e).toFixed(4),o1=e=>`vec3(${Pn(e[0])}, ${Pn(e[1])}, ${Pn(e[2])})`,Lt={x:-7,z:44.5},Vt=5.2,rr=15,et={z0:42.6,z1:46.4,zc:44.5,spring:4,r:1.9},ei={z0:42.2,z1:46.8,top:6.3,x:.35},ph=[Lt.x-Math.sqrt(Vt*Vt-3.05*3.05),0,0],mn={x0:-2.05+ph[0],x1:ph[0],z0:41.45,z1:47.55,top:4.3},r1=[[mn.x1+.05,2.35,mn.z0-.45],[mn.x1+.05,2.35,mn.z1+.45]].map(([e,t,o])=>{let n=Math.atan2(o-Lt.z,e-Lt.x);return[Lt.x+Math.cos(n)*(Vt-.16),t,Lt.z+Math.sin(n)*(Vt-.16)]}),bo={ri:3.4,ro:Vt,a0:-35*To/180,rise:.1836,step:3.6*To/180,n:88,thick:.36};bo.k=bo.rise/bo.step;var Rr=e=>bo.a0-e,Wi=e=>e*bo.k,Qo={x:Lt.x+.1,z:Lt.z-.15,yaw:-To/2,scale:1.3},yi=Qo.scale/1.1,_l={keyX0:Qo.x-.524*yi,keyX1:Qo.x+.491*yi,keyTop:.647*yi,keyFront:Qo.z+.808*yi,keyBack:Qo.z+.72*yi,stoolX:Qo.x-.041*yi,stoolZ:Qo.z+1.122*yi,stoolFront:Qo.z+.96*yi,stoolTop:.37*yi,heading:To},dh=[[3.6,44.5],[.6,44.5],[-2.2,44.7],[-4.5,46.5],[-7,47.2],[-9.4,46.6],[-10.5,44.9],[-10.9,43.2]];function Y2(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function W6(e,t){let o=1e9;for(let n=0;n<dh.length-1;n++){let[r,a]=dh[n],[i,s]=dh[n+1],c=i-r,l=s-a,f=Math.max(0,Math.min(1,((e-r)*c+(t-a)*l)/(c*c+l*l)));o=Math.min(o,Math.hypot(e-r-c*f,t-a-l*f))}return o}var hh=e=>et.spring+Math.sqrt(Math.max(0,et.r*et.r-(e-et.zc)*(e-et.zc))),Ui=e=>Lt.x+Math.sqrt(Math.max(0,Vt*Vt-(e-Lt.z)*(e-Lt.z)));function Z0(e,t){return Math.hypot(e-Lt.x,t-Lt.z)<Vt||e<=0&&e>Lt.x&&t>et.z0&&t<et.z1||e>mn.x0&&e<mn.x1&&t>mn.z0&&t<mn.z1}function V6(e,t){if(Math.hypot(e-Lt.x,t-Lt.z)<bo.ri-.05)return 99;let n=Math.atan2(t-Lt.z,e-Lt.x),r=bo.a0-n;for(;r<0;)r+=2*To;for(;r>=2*To;)r-=2*To;return r>bo.n*bo.step?99:Wi(r)-bo.thick}function X6(){let e=[],t=Y2(1729),o=(a,i,s)=>{for(let c=Math.max(0,e.length-400);c<e.length;c++){let l=e[c];if(!(l[1]>.01)&&Math.hypot(l[0]-a,l[2]-i)<s+l[3]+.012)return!0}return!1},n=(a,i)=>{let s=a-Qo.x,c=i-Qo.z,l=Math.cos(Qo.yaw),f=Math.sin(Qo.yaw),u=(l*s-f*c)/Qo.scale,h=(f*s+l*c)/Qo.scale;return u>-1.05&&u<1.3&&h>-.7&&h<.72},r=0;for(;e.length<980&&r<6e4;){r++;let i=t()<.55?1.25+t()*2.1:1.25+Math.sqrt(t())*(Vt-1.45),s=t()*2*To,c=Lt.x+Math.cos(s)*i,l=Lt.z+Math.sin(s)*i;if(!Z0(c,l)||i>Vt-.18||n(c,l)||W6(c,l)<.62||V6(c,l)<2.3||c<mn.x1+.9)continue;let f=.022+t()*.02;if(o(c,l,f))continue;let u=t()<.15?.22+t()*.14:.05+t()*.15;e.push([c,0,l,f,u,t()*100])}for(let a=1;a<26;a++){let i=a<12?3:2;for(let s=0;s<i;s++){let c=(a+.25+t()*.5)*bo.step,l=Rr(c),f=bo.ri+.55+t()*(bo.ro-bo.ri-.75),u=.022+t()*.016;e.push([Lt.x+Math.cos(l)*f,(a+1)*bo.rise,Lt.z+Math.sin(l)*f,u,.05+t()*.14,t()*100])}}for(let a of r1)for(let[i,s,c]of[[0,0,.26],[.06,.05,.18],[-.05,-.04,.14]])e.push([a[0]+i,a[1],a[2]+s,.024,c,t()*100]);for(let a of[mn.z0-.35,mn.z1+.35])for(let i=0;i<9;i++){let s=mn.x1+.35+t()*.5,c=a+(t()-.5)*.5;Math.hypot(s-Lt.x,c-Lt.z)>Vt-.15||e.push([s,0,c,.026+t()*.014,.18+t()*.3,t()*100])}return e}function Y6(e){let o=Y2(77),n=[];for(let r=0;r<14;r++){let a=e[Math.floor(o()*e.length)];n.push([a[0],a[1]+a[4],a[2]])}for(let r=0;r<12;r++){let a=n.map(()=>[0,0,0,0]);for(let i of e){let s=[i[0],i[1]+i[4],i[2]],c=0,l=1e9;n.forEach((f,u)=>{let h=(s[0]-f[0])**2+(s[1]-f[1])**2*4+(s[2]-f[2])**2;h<l&&(l=h,c=u)}),a[c][0]+=s[0],a[c][1]+=s[1],a[c][2]+=s[2],a[c][3]++}n=a.map((i,s)=>i[3]?[i[0]/i[3],i[1]/i[3],i[2]/i[3],i[3]]:n[s])}return n.filter(r=>r[3]>0).map(r=>[r[0],r[1]+.12,r[2],r[3]/e.length])}var a1=X6(),vr=Y6(a1.filter(e=>e[1]<2||e[1]>2.5)).concat(r1.map(e=>[e[0],e[1]+.35,e[2],.035])),K6=64,J0=Math.ceil(vr.length/4);function K2(){let e=vr.map((n,r)=>`
	float candleD${r}(vec3 p, vec3 N, float floorK) {
		vec3 d = ${o1(n)} - p;
		float dd = dot(d, d);
		vec3 L = d * inversesqrt(dd);
		float lam = max(dot(N, L), 0.0) * 0.82 + 0.18;
		return ${Pn(n[3]*vr.length)} * (lam / (0.7 + dd * 0.42) + floorK * 0.9 / (0.02 + dd * 7.0));
	}`).join(""),t=vr.map((n,r)=>`
		{
			vec3 d = ${o1(n)} - p;
			float dd = dot(d, d);
			vec3 L = d * inversesqrt(dd);
			spec += ${Pn(n[3]*vr.length)} * shFl${r>>2}.${"xyzw"[r&3]} * pow(max(dot(N, normalize(L + V)), 0.0), ex) / (0.25 + dd * 0.9);
		}`).join(""),o=[];for(let n=0;n<J0;n++)o.push(`dot(candleDec(b${n}), shFl${n})`);return`${e}
	// the candles' glints on a polished face (seen from where you stand, so
	// never baked)
	vec3 candleSpec(vec3 p, vec3 N, vec3 V, float gloss) {
		vec3 spec = vec3(0.0);
		float ex = mix(10.0, 180.0, gloss);
		${t}
		return spec * gloss * 1.6 * vec3(1.0, 0.62, 0.30) * 0.62;
	}
	const float CANDLE_LOG = ${Pn(Math.log2(1+8*K6))};
	float candleEnc(float d) { return max(log2(1.0 + 8.0 * max(d, 0.0)) / CANDLE_LOG, 1.0 / 255.0); }
	vec4 candleDec(vec4 e) { return (exp2(e * CANDLE_LOG) - 1.0) / 8.0; }
	vec3 candlesBaked(${Array.from({length:J0},(n,r)=>"vec4 b"+r).join(", ")}) {
		return (${o.join(" + ")}) * vec3(1.0, 0.56, 0.24) * 0.62;
	}`}function Q6(e){let t=[0,1,2,3].map(o=>e*4+o<vr.length?`candleEnc(candleD${e*4+o}(v_pos, N, floorK))`:"1.0 / 255.0");return`
	precision highp float;
	uniform float night;
	uniform vec4 shFl0, shFl1, shFl2, shFl3;
	varying vec3 v_pos, v_n;
	${K2()}
	void main() {
		vec3 N = normalize(v_n);
		float floorK = (v_pos.y < 0.02 && N.y > 0.9) ? 1.0 : 0.0;
		gl_FragColor = vec4(${t.join(", ")});
	}`}function n1(){let e=vr.map((t,o)=>`
		{
			vec3 d = ${o1(t)} - p;
			float dd = dot(d, d);
			vec3 L = d * inversesqrt(dd);
			float fl = shFl${o>>2}.${"xyzw"[o&3]};
			float w = ${Pn(t[3]*vr.length)} * fl;
			float lam = max(dot(N, L), 0.0) * 0.82 + 0.18;
			col += w * lam / (0.7 + dd * 0.42);
			// the floor glows in pools round the candles
			col += w * floorK * 0.9 / (0.02 + dd * 7.0);
			spec += w * pow(max(dot(N, normalize(L + V)), 0.0), mix(10.0, 180.0, gloss)) * gloss * 1.6 / (0.25 + dd * 0.9);
		}`).join("");return`
	// each candle's flicker, worked out once a frame (flickers below)
	uniform vec4 shFl0, shFl1, shFl2, shFl3;
	${K2()}
	vec3 roomRest(vec3 p, vec3 N);
	// the candles' and the room's soft light alone (no glints): for the
	// candles themselves, worked out at their corners (see candles below)
	vec3 roomDiffuse(vec3 p, vec3 N) {
		float floorK = (p.y < 0.02 && N.y > 0.9) ? 1.0 : 0.0;
		float s = 0.0;
		${vr.map((t,o)=>`s += candleD${o}(p, N, floorK) * shFl${o>>2}.${"xyzw"[o&3]};`).join(`
		`)}
		return s * vec3(1.0, 0.56, 0.24) * 0.62 + roomRest(p, N);
	}
	vec3 roomLight(vec3 p, vec3 N, vec3 V, float gloss, out vec3 spec) {
		spec = vec3(0.0);
		vec3 col = vec3(0.0);
		float floorK = (p.y < 0.02 && N.y > 0.9) ? 1.0 : 0.0;
		${e}
		col *= vec3(1.0, 0.56, 0.24) * 0.62;
		spec *= vec3(1.0, 0.62, 0.30) * 0.62;
		return col + roomRest(p, N);
	}
	// the rest of the room's light: the oculus, the pool on the piano, the
	// hall's light through the arch (cheap, and it follows day and night)
	vec3 roomRest(vec3 p, vec3 N) {
		vec3 col = vec3(0.0);
		// light from the oculus, high above: pale by day, moonlight at night
		float up = smoothstep(0.0, ${Pn(rr)}, p.y);
		vec3 sky = mix(vec3(0.10, 0.095, 0.085), vec3(0.030, 0.045, 0.085), night);
		col += sky * (0.35 + 0.65 * up) * (0.55 + 0.45 * max(N.y, 0.0)) * (0.6 + 0.4 * max(-dot(N, normalize(p - vec3(${Pn(Lt.x)}, ${Pn(rr)}, ${Pn(Lt.z)}))), 0.0));
		// and straight down from it a soft pool falls on the piano and
		// whoever is playing it: it catches his shoulders, his hair, the
		// edge of the lid, and lifts them out of the dark
		float pool = 1.0 - smoothstep(0.5, 2.9, length(p.xz - vec2(${Pn(_l.stoolX)}, ${Pn(_l.keyFront+.1)})));
		col += mix(vec3(0.34, 0.32, 0.29), vec3(0.16, 0.24, 0.42), night) * pool * pool * (0.12 + 0.88 * max(N.y, 0.0)) * 1.15;
		// a little of the hall's light comes in through the arch
		float near = smoothstep(-4.5, 0.4, p.x) * (1.0 - smoothstep(4.4, 6.5, p.y));
		vec3 hall = mix(vec3(0.55, 0.50, 0.42), vec3(0.16, 0.15, 0.17), night);
		col += hall * near * near * (0.35 + 0.65 * max(N.x, 0.0));
		return col;
	}
	vec3 roomHaze(vec3 p, vec3 eye, vec3 col) {
		float d = length(p - eye);
		float h = 1.0 - exp(-d * 0.045);
		float low = 1.0 - smoothstep(0.0, 6.0, p.y);
		return mix(col, vec3(0.16, 0.085, 0.035) * (0.45 + 0.55 * low), h * 0.55);
	}`}var Dt={FLOOR:0,WALL:1,STEP:2,SOFFIT:3,STRING:4,CEIL:5,OCULUS:6,HALLSTONE:7,IRON:8,RAILING:9,CANDLE:10};function Q2(){let e={pos:[],nrm:[],kind:[],uv:[],idx:[]};return e.v=(t,o,n,r)=>(e.pos.push(t[0],t[1],t[2]),e.nrm.push(o[0],o[1],o[2]),e.kind.push(n),e.uv.push(r?r[0]:0,r?r[1]:0),e.pos.length/3-1),e.quad=(t,o,n,r,a,i,s)=>{let c=e.v(t,a,i,s&&s[0]),l=e.v(o,a,i,s&&s[1]),f=e.v(n,a,i,s&&s[2]),u=e.v(r,a,i,s&&s[3]);e.idx.push(c,l,f,c,f,u)},e.tri=(t,o,n,r,a)=>{let i=e.v(t,r,a),s=e.v(o,r,a),c=e.v(n,r,a);e.idx.push(i,s,c)},e}function Z6(){let e=Q2(),t=(n,r,a)=>[Lt.x+Math.cos(n)*r,a,Lt.z+Math.sin(n)*r],o=n=>[Math.cos(n),0,Math.sin(n)];for(let r=0;r>mn.x0-.01;r-=.25)for(let a=41.2;a<47.8;a+=.2){let i=r-.25,s=r,c=a,l=a+.2;if(!(Z0(i,c)||Z0(s,c)||Z0(i,l)||Z0(s,l)||Z0((i+s)/2,(c+l)/2)))continue;let f=c,u=l;i>Ui(et.z0)-.3&&(f=Math.max(f,et.z0),u=Math.min(u,et.z1),u<=f)||e.quad([i,0,f],[i,0,u],[s,0,u],[s,0,f],[0,1,0],Dt.FLOOR)}{for(let r=0;r<360;r++){let a=r/360*2*To,i=(r+1)/360*2*To,s=(a+i)/2,c=t(s,Vt,0),l=0;c[0]>Lt.x&&c[2]>et.z0-.02&&c[2]<et.z1+.02&&(l=Math.max(hh(Math.min(Math.max(t(a,Vt,0)[2],et.z0),et.z1)),hh(Math.min(Math.max(t(i,Vt,0)[2],et.z0),et.z1)))),c[0]<Lt.x&&c[2]>mn.z0-.02&&c[2]<mn.z1+.02&&(l=mn.top);let f=a*Vt,u=i*Vt,h=o(a).map(d=>-d),p=o(i).map(d=>-d),v=[l];for(let d=Math.ceil(l/2.5)*2.5;d<rr;d+=2.5)d>l+.01&&v.push(d);v.push(rr);for(let d=0;d<v.length-1;d++){let m=v[d],g=v[d+1],y=e.v(t(a,Vt,m),h,Dt.WALL,[f,m]),b=e.v(t(i,Vt,m),p,Dt.WALL,[u,m]),k=e.v(t(i,Vt,g),p,Dt.WALL,[u,g]),w=e.v(t(a,Vt,g),h,Dt.WALL,[f,g]);e.idx.push(y,b,k,y,k,w)}}for(let[r,a,i]of[[6.55,.22,.07],[0,.32,.05]])for(let s=0;s<360;s++){let c=s/360*2*To,l=(s+1)/360*2*To,f=(c+l)/2,u=t(f,Vt,0);if(r<1&&(u[0]>Lt.x&&u[2]>et.z0&&u[2]<et.z1||u[0]<Lt.x&&u[2]>mn.z0&&u[2]<mn.z1))continue;let h=Vt-i;e.quad(t(c,h,r),t(l,h,r),t(l,h,r+a),t(c,h,r+a),o(f).map(p=>-p),Dt.WALL,[[c*Vt,r+100],[l*Vt,r+100],[l*Vt,r+a+100],[c*Vt,r+a+100]]),e.quad(t(c,h,r+a),t(l,h,r+a),t(l,Vt,r+a),t(c,Vt,r+a),[0,1,0],Dt.WALL,[[0,200],[0,200],[0,200],[0,200]]),r>1&&e.quad(t(c,Vt,r),t(l,Vt,r),t(l,h,r),t(c,h,r),[0,-1,0],Dt.WALL,[[0,200],[0,200],[0,200],[0,200]])}}{let n=ei.x;for(let[a,i]of[[et.z0,1],[et.z1,-1]]){let s=Ui(a);e.quad([n,0,a],[s,0,a],[s,et.spring,a],[n,et.spring,a],[0,0,i],Dt.WALL,[[n,0],[s,0],[s,et.spring],[n,et.spring]])}let r=40;for(let a=0;a<r;a++){let i=a/r*To,s=(a+1)/r*To,c=et.zc-Math.cos(i)*et.r,l=et.zc-Math.cos(s)*et.r,f=et.spring+Math.sin(i)*et.r,u=et.spring+Math.sin(s)*et.r,h=[0,-Math.sin(i),Math.cos(i)],p=[0,-Math.sin(s),Math.cos(s)],v=e.v([n,f,c],h,Dt.WALL,[n,i*et.r]),d=e.v([Ui(c),f,c],h,Dt.WALL,[Ui(c),i*et.r]),m=e.v([Ui(l),u,l],p,Dt.WALL,[Ui(l),s*et.r]),g=e.v([n,u,l],p,Dt.WALL,[n,s*et.r]);e.idx.push(v,d,m,v,m,g)}}{let n=ei.x,r=.05;for(let l=ei.z0;l<ei.z1-1e-6;l+=r){let f=l,u=Math.min(ei.z1,l+r),p=(v=>v>et.z0&&v<et.z1)((f+u)/2)?Math.max(hh(f),hh(u)):0;e.quad([n,p,f],[n,p,u],[n,ei.top,u],[n,ei.top,f],[1,0,0],Dt.HALLSTONE,[[f,p],[u,p],[u,ei.top],[f,ei.top]])}let a=.32,i=.06,s=n+i,c=36;for(let l=0;l<c;l++){let f=l/c*To,u=(l+1)/c*To,h=(g,y)=>[s,et.spring+Math.sin(g)*y,et.zc-Math.cos(g)*y],p=et.r,v=et.r+a;e.quad(h(f,p),h(u,p),h(u,v),h(f,v),[1,0,0],Dt.HALLSTONE,[[0,300],[0,300],[1,300],[1,300]]);let d=(g,y,b)=>[b,et.spring+Math.sin(g)*y,et.zc-Math.cos(g)*y],m=[0,Math.sin((f+u)/2),-Math.cos((f+u)/2)];e.quad(d(f,v,n),d(u,v,n),d(u,v,s),d(f,v,s),m,Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad(d(f,p,n),d(u,p,n),d(u,p,s),d(f,p,s),m.map(g=>-g),Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]])}for(let[l,f,u]of[[et.z0-a,et.z0,-1],[et.z1,et.z1+a,1]]){e.quad([s,0,l],[s,0,f],[s,et.spring,f],[s,et.spring,l],[1,0,0],Dt.HALLSTONE,[[0,300],[1,300],[1,300],[0,300]]);let h=u<0?l:f,p=u<0?f:l;e.quad([n,0,h],[s,0,h],[s,et.spring,h],[n,et.spring,h],[0,0,u],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad([n,0,p],[s,0,p],[s,et.spring,p],[n,et.spring,p],[0,0,-u],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);let v=et.spring-.16,d=.16,m=.11,g=Math.min(l,f)-.05,y=Math.max(l,f)+.05;e.quad([n+m,v,g],[n+m,v,y],[n+m,v+d,y],[n+m,v+d,g],[1,0,0],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad([n,v+d,g],[n+m,v+d,g],[n+m,v+d,y],[n,v+d,y],[0,1,0],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad([n,v,g],[n,v,y],[n+m,v,y],[n+m,v,g],[0,-1,0],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);for(let b of[g,y])e.quad([n,v,b],[n+m,v,b],[n+m,v+d,b],[n,v+d,b],[0,0,b===g?-1:1],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]])}{let l=et.spring+et.r-.05,f=et.spring+et.r+a+.12,u=.16,h=.22,p=s+.04;e.quad([p,l,et.zc-u],[p,l,et.zc+u],[p,f,et.zc+h],[p,f,et.zc-h],[1,0,0],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);for(let v of[-1,1])e.quad([n,l,et.zc+v*u],[p,l,et.zc+v*u],[p,f,et.zc+v*h],[n,f,et.zc+v*h],[0,0,v],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);e.quad([n,f,et.zc-h],[p,f,et.zc-h],[p,f,et.zc+h],[n,f,et.zc+h],[0,1,0],Dt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]])}}{let{x0:n,x1:r,z0:a,z1:i,top:s}=mn;e.quad([n,0,a],[n,0,i],[n,s,i],[n,s,a],[1,0,0],Dt.WALL,[[a,0],[i,0],[i,s],[a,s]]);for(let[l,f]of[[a,1],[i,-1]]){let u=Lt.x-Math.sqrt(Vt*Vt-(l-Lt.z)*(l-Lt.z));e.quad([n,0,l],[u,0,l],[u,s,l],[n,s,l],[0,0,f],Dt.WALL,[[n,0],[u,0],[u,s],[n,s]])}let c=24;for(let l=0;l<c;l++){let f=a+(i-a)*l/c,u=a+(i-a)*(l+1)/c,h=Lt.x-Math.sqrt(Vt*Vt-(f-Lt.z)**2),p=Lt.x-Math.sqrt(Vt*Vt-(u-Lt.z)**2);e.quad([n,s,f],[h,s,f],[p,s,u],[n,s,u],[0,-1,0],Dt.WALL,[[0,200],[0,200],[0,200],[0,200]])}for(let l=0;l<c;l++){let f=a+(i-a)*l/c,u=a+(i-a)*(l+1)/c,h=Lt.x-Math.sqrt(Vt*Vt-(f-Lt.z)**2)+.05,p=Lt.x-Math.sqrt(Vt*Vt-(u-Lt.z)**2)+.05;e.quad([h,s-.3,f],[p,s-.3,u],[p,s,u],[h,s,f],[1,0,0],Dt.WALL,[[0,200],[0,200],[0,200],[0,200]])}}{let r=[1.15,1.6,2.3,3,3.35,4.2,Vt];for(let a=0;a<120;a++){let i=a/120*2*To,s=(a+1)/120*2*To,c=(i+s)/2;c>To&&(c-=2*To);for(let l=0;l<r.length-1;l++){let f=r[l],u=r[l+1],h=c*180/To;f>=3.3&&h>8&&h<85||e.quad(t(i,f,rr),t(i,u,rr),t(s,u,rr),t(s,f,rr),[0,-1,0],Dt.CEIL,[[i*f,f],[i*u,u],[s*u,u],[s*f,f]])}e.quad(t(i,1.15,rr),t(s,1.15,rr),t(s,1.15,rr+.7),t(i,1.15,rr+.7),o(c).map(l=>-l),Dt.CEIL,[[0,400],[0,400],[0,400],[0,400]]),e.tri([Lt.x,rr+.7,Lt.z],t(s,1.15,rr+.7),t(i,1.15,rr+.7),[0,-1,0],Dt.OCULUS)}}{let n=bo.ri,r=bo.ro,a=bo.n*bo.step;for(let c=0;c<bo.n;c++){let l=c*bo.step,f=(c+1)*bo.step,u=Rr(l),h=Rr(f),p=(c+1)*bo.rise,v=c*bo.rise,d=2;for(let y=0;y<d;y++){let b=u+(h-u)*y/d-(y===0?.004:0),k=u+(h-u)*(y+1)/d;e.quad(t(b,n,p),t(b,r,p),t(k,r,p),t(k,n,p),[0,1,0],Dt.STEP,[[n*b,c],[r*b,c],[r*k,c],[n*k,c]])}let m=[-Math.sin(u),0,Math.cos(u)],g=u-.004;e.quad(t(g,n,v),t(g,r,v),t(g,r,p),t(g,n,p),m,Dt.STEP,[[n*u,c+.5],[r*u,c+.5],[r*u,c+.5],[n*u,c+.5]]),e.quad(t(u,n,Wi(l)+.06),t(h,n,Wi(f)+.06),t(h,n,p),t(g,n,p),o((u+h)/2).map(y=>-y),Dt.STEP,[[0,500],[0,500],[0,500],[0,500]])}let i=Math.ceil(a/(1.2*To/180)),s=[n,n+.6,n+1.2,r];for(let c=0;c<i;c++){let l=c/i*a,f=(c+1)/i*a,u=Rr(l),h=Rr(f),p=Wi(l),v=Wi(f),d=p-bo.thick,m=v-bo.thick,g=o(u).map(S=>-S),y=o(h).map(S=>-S),b=e.v(t(u,n,d),g,Dt.STRING,[l*n,0]),k=e.v(t(h,n,m),y,Dt.STRING,[f*n,0]),w=e.v(t(h,n,v+.06),y,Dt.STRING,[f*n,1]),_=e.v(t(u,n,p+.06),g,Dt.STRING,[l*n,1]);e.idx.push(b,k,w,b,w,_);for(let S=0;S<s.length-1;S++){let G=s[S],R=s[S+1],q=T=>{let B=o(T);return[-B[0]*.12,-.99,-B[2]*.12]};e.quad(t(u,G,d),t(u,R,d),t(h,R,m),t(h,G,m),q((u+h)/2),Dt.SOFFIT,[[l*G,G],[l*R,R],[f*R,R],[f*G,G]])}}}return e}function J6(){let e=Q2(),t=bo.ri+.045,o=bo.n*bo.step,n=Math.ceil(o/(.8*To/180)),r=.92,a=(c,l,f)=>[Lt.x+Math.cos(c)*l,f,Lt.z+Math.sin(c)*l],i=c=>[Math.cos(c),0,Math.sin(c)];for(let c=0;c<n;c++){let l=c/n*o,f=(c+1)/n*o,u=Rr(l),h=Rr(f),p=Wi(l)+.06,v=Wi(f)+.06,d=i(u).map(S=>-S),m=i(h).map(S=>-S),g=l*t,y=f*t,b=e.v(a(u,t,p),d,Dt.RAILING,[g,0]),k=e.v(a(h,t,v),m,Dt.RAILING,[y,0]),w=e.v(a(h,t,v+r),m,Dt.RAILING,[y,r]),_=e.v(a(u,t,p+r),d,Dt.RAILING,[g,r]);e.idx.push(b,k,w,b,w,_)}((c,l,f,u)=>{let p=d=>{let m=Rr(d),g=Wi(d)+.06+l,y=a(m,t+c,g),b=i(m),k=[];for(let w=0;w<8;w++){let _=w/8*2*To,S=[b[0]*Math.cos(_),Math.sin(_),b[2]*Math.cos(_)];k.push([[y[0]+S[0]*f,y[1]+S[1]*f,y[2]+S[2]*f],S])}return k},v=p(0);for(let d=1;d<=n;d++){let m=p(d/n*o);for(let g=0;g<8;g++){let y=(g+1)%8,b=e.v(v[g][0],v[g][1],u),k=e.v(m[g][0],m[g][1],u),w=e.v(m[y][0],m[y][1],u),_=e.v(v[y][0],v[y][1],u);e.idx.push(b,k,w,b,w,_)}v=m}})(0,r+.02,.028,Dt.IRON);for(let c of r1){let l=Math.atan2(c[2]-Lt.z,c[0]-Lt.x),f=[Math.cos(l),0,Math.sin(l)],u=12;for(let d=0;d<u;d++){let m=d/u*2*To,g=(d+1)/u*2*To,y=(b,k,w)=>[c[0]+Math.cos(b)*k,w,c[2]+Math.sin(b)*k];e.quad(y(m,.16,c[1]),y(g,.16,c[1]),y(g,.13,c[1]-.05),y(m,.13,c[1]-.05),[Math.cos(m)*.6,.8,Math.sin(m)*.6],Dt.IRON),e.quad(y(m,.16,c[1]),y(g,.16,c[1]),y(g,0,c[1]+.002),y(m,0,c[1]+.002),[0,1,0],Dt.IRON)}let h=[c[0]+f[0]*.16,c[1]-.35,c[2]+f[2]*.16],p=[-f[2],0,f[0]],v=.018;e.quad([h[0]-p[0]*v,h[1],h[2]-p[2]*v],[h[0]+p[0]*v,h[1],h[2]+p[2]*v],[c[0]+p[0]*v,c[1]-.05,c[2]+p[2]*v],[c[0]-p[0]*v,c[1]-.05,c[2]-p[2]*v],[-f[0],.5,-f[2]],Dt.IRON)}{let c=Rr(0),l=a(c,t,0),f=10;for(let u=0;u<f;u++){let h=u/f*2*To,p=(u+1)/f*2*To,v=(d,m,g)=>[l[0]+Math.cos(d)*m,g,l[2]+Math.sin(d)*m];e.quad(v(h,.035,0),v(p,.035,0),v(p,.035,r+.1),v(h,.035,r+.1),[Math.cos((h+p)/2),0,Math.sin((h+p)/2)],Dt.IRON),e.quad(v(h,.06,r+.1),v(p,.06,r+.1),v(p,.03,r+.2),v(h,.03,r+.2),[Math.cos((h+p)/2)*.8,.6,Math.sin((h+p)/2)*.8],Dt.IRON)}}return e}function ek(){let e=[],t=[],o=[],n=[],r=[],a=[];for(let s of a1){let[c,l,f,u,h,p]=s,v=e.length/3,d=0,m=1e9;vr.forEach((b,k)=>{let w=(b[0]-c)**2+(b[1]-l-h)**2+(b[2]-f)**2;w<m&&(m=w,d=k)});let g=()=>{r.push(vr[d][0],vr[d][1],vr[d][2],d),a.push(vr[d][3]*vr.length)};for(let b=0;b<=7;b++){let k=b/7*2*To+p,w=Math.cos(k),_=Math.sin(k);e.push(c+w*u,l,f+_*u,c+w*u,l+h,f+_*u),t.push(w,0,_,w,0,_),o.push(0,h,p,1,h,p),g(),g()}for(let b=0;b<7;b++){let k=v+b*2;n.push(k,k+2,k+3,k,k+3,k+1)}let y=e.length/3;e.push(c,l+h-.006,f),t.push(0,1,0),o.push(2,h,p),g();for(let b=0;b<7;b++){let k=b/7*2*To+p;e.push(c+Math.cos(k)*u,l+h,f+Math.sin(k)*u),t.push(0,1,0),o.push(1,h,p),g()}for(let b=0;b<7;b++)n.push(y,y+1+b,y+1+(b+1)%7)}return{pos:e,nrm:t,info:o,idx:n,near:r,nearW:a}}function tk(){let e=[],t=[],o=[],n=[];for(let r of a1){let[a,i,s,,c,l]=r,f=e.length/3;for(let u of[[-1,0],[1,0],[1,1],[-1,1]])e.push(a,i+c+.004,s),t.push(u[0],u[1]),o.push(l);n.push(f,f+1,f+2,f,f+2,f+3)}return{ctr:e,corner:t,ph:o,idx:n}}function ok(e){let t=new DataView(e),o=t.getUint32(4,!0),n=t.getUint32(8,!0),r=[],a=[];for(let g=0;g<3;g++)r.push(t.getFloat32(12+g*4,!0)),a.push(t.getFloat32(24+g*4,!0));let i=36,s=new Uint16Array(e,i,o*3);i+=o*6;let c=new Uint16Array(e,i,n);i+=n*2;let l=new Int8Array(e,i,o*3);i+=o*3;let f=new Uint8Array(e,i,o),u=new Float32Array(o*3),h=new Float32Array(o*3),p=new Float32Array(o),v=Math.cos(Qo.yaw),d=Math.sin(Qo.yaw),m=Qo.scale;for(let g=0;g<o;g++){let y=(r[0]+s[g*3]/65535*a[0])*m,b=(r[1]+s[g*3+1]/65535*a[1])*m,k=(r[2]+s[g*3+2]/65535*a[2])*m;u[g*3]=Qo.x+v*y+d*k,u[g*3+1]=b,u[g*3+2]=Qo.z-d*y+v*k;let w=l[g*3]/127,_=l[g*3+1]/127,S=l[g*3+2]/127;h[g*3]=v*w+d*S,h[g*3+1]=_,h[g*3+2]=-d*w+v*S,p[g]=f[g]}return{pos:u,nrm:h,mat:p,idx:new Uint32Array(c)}}function nk(){let e=[],t=(u,h)=>[Lt.x+Math.cos(u)*h,Lt.z+Math.sin(u)*h];e.push([[0,et.z0],[Ui(et.z0),et.z0]]),e.push([[Ui(et.z1),et.z1],[0,et.z1]]);let o=Math.asin((et.z1-Lt.z)/Vt),n=72;for(let u=0;u<n;u++){let h=o+u/n*(2*To-2*o),p=o+(u+1)/n*(2*To-2*o);e.push([t(h,Vt-.25),t(p,Vt-.25)])}let r=ph[0]-.55+.35;e.push([[r,mn.z0],[r,mn.z1]]);let a=2.4/bo.k,i=12;for(let u=0;u<i;u++){let h=Rr(u/i*a),p=Rr((u+1)/i*a);e.push([t(h,bo.ri-.2),t(p,bo.ri-.2)])}e.push([t(Rr(0),bo.ri-.2),t(Rr(0),Vt)]),e.push([t(Rr(a),bo.ri-.2),t(Rr(a),Vt)]);let s=Math.cos(Qo.yaw),c=Math.sin(Qo.yaw),l=Qo.scale,f=[[-1,-.62],[1.25,-.62],[1.25,.62],[-1,.62]].map(([u,h])=>[Qo.x+(s*u+c*h)*l,Qo.z+(-c*u+s*h)*l]);for(let u=0;u<4;u++)e.push([f[u],f[(u+1)%4]]);return e}Or.exports=e=>{let t=Z6(),o=null;if(!Ar().noBake)try{o=Zd().charts({pos:t.pos,nrm:t.nrm,idx:t.idx,extra:{kind:[t.kind,1],uv:[t.uv,2]}},{width:1024,maxHeight:2048,scale:Ar().isPhone?.75:1,bakeTri:(S,G)=>t.kind[G]<=Dt.CEIL,kind:(S,G)=>S[1]>.9&&G[1]<.05?"floor":S[1]<-.5?"ceiling":"wall",density:S=>({floor:40,wall:20,ceiling:10})[S]})}catch(_){o=null}let n=o?{pos:o.position,nrm:o.normal,kind:o.kind,uv:o.uv,idx:o.elements}:t,r=J6(),a=ek(),i=tk(),s=ji(),c=`
	precision highp float;
	${X2.GLSL}
	uniform float time;
	${n1()}
	${s.lanternGLSL()}
	float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
	float vnoise(vec2 p) {
		vec2 i = floor(p), f = fract(p);
		vec2 u = f * f * (3.0 - 2.0 * f);
		return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
	}
	float fbm(vec2 p) { return vnoise(p) * 0.5 + vnoise(p * 2.1) * 0.25 + vnoise(p * 4.3) * 0.125 + vnoise(p * 8.7) * 0.0625; }
	// limestone: warm, chalky, with fossil flecks and soft cloudy patches
	vec3 limestone(vec2 q) {
		float n = fbm(q * 1.3);
		float fine = vnoise(q * 37.0);
		vec3 c = mix(vec3(0.62, 0.56, 0.47), vec3(0.74, 0.68, 0.58), n);
		c *= 0.92 + 0.08 * fine;
		c *= 1.0 - 0.12 * smoothstep(0.82, 0.95, vnoise(q * 9.0));
		return c;
	}`,l=`
	precision highp float;
	uniform mat4 proj, view;
	uniform float yScale;
	attribute vec3 position, normal;
	attribute float kind;
	attribute vec2 uv;
	varying vec3 v_pos, v_n, v_eye;
	varying float v_kind;
	varying vec2 v_uv;
	#ifdef HAS_BAKE
	attribute vec3 a_lm;
	varying vec3 v_lm;
	#endif
	void main() {
		v_pos = position; v_n = normal; v_kind = kind; v_uv = uv;
		#ifdef HAS_BAKE
		v_lm = a_lm;
		#endif
		v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
		vec3 p = position; p.y *= yScale;
		gl_Position = proj * view * vec4(p, 1.0);
	}`,f=o?`#define HAS_BAKE
`:"",u=null;if(o)try{u=Zd().baker(e,o,{position:o.position,normal:o.normal},Array.from({length:J0},(_,S)=>({frag:Q6(S),vertDecl:"varying vec3 v_pos, v_n;",vertMain:"v_pos = position; v_n = normal;"})))}catch(_){u=null}let h=e.texture({width:1,height:1}),p={bakeOn:()=>u&&u.ready?1:0};for(let _=0;_<J0;_++)p["shB"+_]=()=>u&&u.ready?u.tex[_]:h;let v=e({vert:f+l,uniforms:o?p:{},frag:`${f}${c}
		#ifdef HAS_BAKE
		uniform float bakeOn;
		uniform sampler2D ${Array.from({length:J0},(_,S)=>"shB"+S).join(", ")};
		varying vec3 v_lm;
		#endif
		varying vec3 v_pos, v_n, v_eye;
		varying float v_kind;
		varying vec2 v_uv;
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			float k = v_kind;
			vec3 base;
			float gloss = 0.08;
			if (k < 0.5) {
				// floor: the gallery's own chequered marble, carried through the
				// doorway on the same grid so the tiles run on without a break
				float tileSize = 0.62;
				vec2 tq = mat2(0.70711, 0.70711, -0.70711, 0.70711) * (v_pos.xz - vec2(7.0, 0.0));
				vec2 tile = floor(tq / tileSize);
				float checker = mod(tile.x + tile.y, 2.0);
				float rnd = hash(tile);
				vec3 lightTile = vec3(0.80, 0.74, 0.60) * (0.93 + 0.10 * rnd);
				vec3 darkTile = vec3(0.028, 0.026, 0.024) + vec3(0.012) * rnd;
				float vein = abs(sin(tq.x * 5.5 + tq.y * 2.0 + sin(tq.y * 1.6) + rnd * 6.0));
				vein = 1.0 - smoothstep(0.0, 0.09, vein);
				base = mix(lightTile, darkTile, checker);
				base = mix(base, base * 0.80, vein * 0.35 * (1.0 - checker));
				base = mix(base, base * 1.5 + 0.02, vein * 0.18 * checker);
				vec2 jt = abs(fract(tq / tileSize) - 0.5);
				base *= 1.0 - 0.25 * smoothstep(0.488, 0.498, max(jt.x, jt.y));
				// polished: it takes the candles and the oculus as a long sheen
				gloss = mix(0.55, 0.85, checker);
			} else if (k < 1.5) {
				// the walls: dressed limestone in courses (uv: metres round, up)
				vec2 q = v_uv;
				float row = floor(q.y / 0.62);
				float jx = abs(fract(q.x / 1.3 + row * 0.5 + 0.13) - 0.5);
				float jy = abs(fract(q.y / 0.62) - 0.5);
				float joint = q.y > 99.0 ? 0.0 : max(smoothstep(0.486, 0.497, jx), smoothstep(0.47, 0.49, jy));
				base = limestone(q * 0.9 + vec2(row * 3.1, row)) * 1.02;
				base *= 0.95 + 0.08 * hash(vec2(floor(q.x / 1.3 + row * 0.5 + 0.13), row));
				// tool marks across each block
				base *= 0.96 + 0.04 * sin(q.x * 70.0 + vnoise(q * 6.0) * 4.0);
				base *= 1.0 - 0.35 * joint;
				// higher up, sooted a little by the candles' smoke
				base *= 1.0 - 0.25 * smoothstep(3.0, ${Pn(rr)}, v_pos.y);
			} else if (k < 2.5) {
				// the steps: a greyer, harder stone, worn paler in the middle
				float r = length(v_pos.xz - vec2(${Pn(Lt.x)}, ${Pn(Lt.z)}));
				base = limestone(v_pos.xz * 1.4 + v_uv * 0.3) * vec3(0.90, 0.88, 0.86);
				base *= 1.0 + 0.10 * (1.0 - smoothstep(0.0, 0.6, abs(r - ${Pn((bo.ri+bo.ro)/2)})));
				gloss = 0.12;
			} else if (k < 4.5) {
				// the ribbon under the stair and its string: smooth, plastered,
				// paler than the walls
				base = vec3(0.78, 0.74, 0.67) * (0.96 + 0.06 * fbm(v_uv * 2.0));
				gloss = 0.05;
			} else if (k < 5.5) {
				base = vec3(0.50, 0.46, 0.40) * (0.9 + 0.1 * fbm(v_uv));
			} else if (k < 6.5) {
				// the sky through the oculus
				vec3 sky = mix(vec3(0.62, 0.62, 0.60), vec3(0.05, 0.075, 0.15), night);
				// iron glazing bars: a ring and spokes
				vec2 q = v_pos.xz - vec2(${Pn(Lt.x)}, ${Pn(Lt.z)});
				float rr = length(q), aa = atan(q.y, q.x);
				float bars = max(1.0 - smoothstep(0.012, 0.022, abs(rr - 0.62)), 1.0 - smoothstep(0.012, 0.022, abs(fract(aa / 6.2831 * 12.0) - 0.5) * rr * 0.52));
				sky *= 1.0 - 0.9 * bars;
				gl_FragColor = vec4(sky, 1.0);
				return;
			} else {
				// the surround, seen from the hall: its cream stone in the hall's light
				base = limestone(v_pos.zy * 1.1) * vec3(0.86, 0.84, 0.80);
				vec3 hall = vec3(1.25, 1.12, 0.94) * (0.62 + 0.38 * max(N.x, 0.0)) * (0.8 + 0.2 * N.y);
				vec3 c = base * (toNight(hall, 0.55) * mix(1.0, 0.55, night) + lanternLight(v_pos, N));
				// in the passage it falls into the room's own light
				if (N.x < 0.5) { vec3 s; c = mix(c, base * roomLight(v_pos, N, V, 0.0, s), 0.5); }
				gl_FragColor = vec4(c, 1.0);
				return;
			}
			vec3 spec;
			vec3 light;
			bool fromBake = false;
			#ifdef HAS_BAKE
			// (the baked light is for the faces' fronts; a back seen through
			// a gap keeps its light live)
			if (bakeOn > 0.5 && v_lm.z > 0.5 && gl_FrontFacing) {
				vec4 b0 = texture2D(shB0, v_lm.xy);
				if (b0.a > 0.5 / 255.0) {
					light = candlesBaked(${Array.from({length:J0},(_,S)=>S===0?"b0":"texture2D(shB"+S+", v_lm.xy)").join(", ")}) + roomRest(v_pos, N);
					spec = gloss > 0.3 ? candleSpec(v_pos, N, V, gloss) : vec3(0.0);
					fromBake = true;
				}
			}
			#endif
			if (!fromBake) light = roomLight(v_pos, N, V, gloss, spec);
			vec3 col = base * light + spec * 0.6;
			// under the stair, and high up, a deeper dark
			col *= mix(0.55, 1.0, smoothstep(-0.95, -0.2, N.y));
			col = roomHaze(v_pos, v_eye, col);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:o?{position:n.pos,normal:n.nrm,kind:n.kind,uv:n.uv,a_lm:o.lm}:{position:n.pos,normal:n.nrm,kind:n.kind,uv:n.uv},elements:o?n.idx:new Uint32Array(n.idx),cull:{enable:!1}}),d=e({vert:l,frag:`${c}
		varying vec3 v_pos, v_n, v_eye;
		varying float v_kind;
		varying vec2 v_uv;
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			if (v_kind > 8.5) {
				// the iron: interlaced arcs, like the scales of a net
				vec2 q = v_uv;
				float h = 0.92;
				float y = q.y / h;
				float w = 0.018;
				// rails at the foot and under the handrail
				float bar = step(y, 0.07) * step(0.035, y) + step(0.955, y);
				// two families of curved bars crossing
				float P = 0.36;
				float s1 = (q.x + 0.18 * sin(y * 3.1416)) / P + y * 1.25;
				float s2 = (q.x - 0.18 * sin(y * 3.1416)) / P - y * 1.25;
				float d1 = abs(fract(s1) - 0.5) * P, d2 = abs(fract(s2) - 0.5) * P;
				float lattice = step(0.07, y) * step(y, 0.955) * (step(P * 0.5 - w, d1) + step(P * 0.5 - w, d2));
				if (bar + lattice < 0.5) discard;
			}
			vec3 base = vec3(0.018, 0.016, 0.015);
			vec3 spec;
			vec3 light = roomLight(v_pos, N, V, 0.6, spec);
			vec3 col = base * light + spec * 0.55;
			col = roomHaze(v_pos, v_eye, col);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{position:r.pos,normal:r.nrm,kind:r.kind,uv:r.uv},elements:new Uint32Array(r.idx),cull:{enable:!1}}),m=e({vert:`
		precision highp float;
		${X2.GLSL}
		uniform float time;
		${n1()}
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec3 position, normal, info;
		attribute vec4 near;
		attribute float nearW;
		varying vec3 v_pos, v_n, v_eye, v_info, v_light, v_sl, v_spec;
		varying float v_sw;
		void main() {
			v_pos = position; v_n = normal; v_info = info;
			v_light = roomDiffuse(position, normalize(normal));
			vec3 eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			v_spec = candleSpec(position, normalize(normal), normalize(eye - position), 0.35);
			v_sl = near.xyz;
			float j = near.w;
			v_sw = dot(shFl0, vec4(equal(vec4(j), vec4(0.0, 1.0, 2.0, 3.0)))) + dot(shFl1, vec4(equal(vec4(j), vec4(4.0, 5.0, 6.0, 7.0))))
				+ dot(shFl2, vec4(equal(vec4(j), vec4(8.0, 9.0, 10.0, 11.0)))) + dot(shFl3, vec4(equal(vec4(j), vec4(12.0, 13.0, 14.0, 15.0))));
			v_sw *= nearW;
			v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			vec3 p = position; p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${c}
		varying vec3 v_pos, v_n, v_eye, v_info, v_light, v_sl, v_spec;
		varying float v_sw;
		void main() {
			vec3 N = normalize(v_n);
			vec3 V = normalize(v_eye - v_pos);
			// v_info: 0 at the foot .. 1 at the rim, 2 the wick's dish; height; phase
			float t = v_info.x;
			float ph = v_info.z;
			// no two candles are the same wax: ivory, cream, a few yellowed
			vec3 base = mix(vec3(0.88, 0.83, 0.72), vec3(0.80, 0.70, 0.50), fract(ph * 0.371));
			// wax that has run down the side and set: paler ridges, each
			// ending in a bead, more of them on a candle that has burned low
			float ang = atan(N.z, N.x);
			float run = vnoise(vec2(ang * 3.2 + ph, ph * 7.0));
			float len = 0.25 + 0.75 * vnoise(vec2(ang * 3.2 + ph + 9.0, 2.0));
			float drip = smoothstep(0.58, 0.72, run) * smoothstep(1.0 - len, 1.0 - len + 0.08, t) * step(t, 1.5);
			float bead = smoothstep(0.58, 0.75, run) * (1.0 - smoothstep(0.0, 0.07, abs(t - (1.0 - len)))) * step(t, 1.5);
			N = normalize(N + vec3(-sin(ang), 0.0, cos(ang)) * (vnoise(vec2(ang * 3.2 + ph + 0.15, ph * 7.0)) - run) * 2.5 * drip);
			base = mix(base, base * 1.12 + 0.03, drip * 0.7);
			vec3 light = v_light;
			vec3 sd = v_sl - v_pos;
			float sdd = dot(sd, sd);
			// (the glints of all sixteen at the corners, and the nearest
			// light's again for every pixel, so the brightest stays crisp)
			vec3 near1 = v_sw * pow(max(dot(N, normalize(sd * inversesqrt(sdd) + V)), 0.0), ${Pn(10+170*.35)}) / (0.25 + sdd * 0.9) * 0.35 * 1.6 * vec3(1.0, 0.62, 0.30) * 0.62;
			vec3 spec = max(v_spec, near1);
			vec3 col = base * light + spec * (0.35 + 0.6 * bead + 0.25 * drip);
			// each flame gutters to its own rhythm (three unrelated beats,
			// and now and then it nearly goes out and catches again)
			float fl = 0.80 + 0.12 * sin(time * 9.0 + ph * 3.0) * sin(time * 2.3 + ph) + 0.08 * sin(time * 17.0 + ph * 5.0);
			fl *= 1.0 - 0.45 * smoothstep(0.93, 1.0, sin(time * 0.7 + ph * 13.0));
			// the wax is lit from inside by its flame: brightest in the rim,
			// reddening as the light sinks down through it
			float depth = v_info.y * (1.0 - t);
			float glow = t > 1.5 ? 1.0 : smoothstep(0.30, 0.0, depth);
			vec3 inner = mix(vec3(1.0, 0.34, 0.08), vec3(1.0, 0.70, 0.36), smoothstep(0.12, 0.0, depth));
			col += inner * glow * glow * 0.95 * fl;
			// the pool of melted wax round the wick: clear, dark at the wick,
			// with one small bright point of the flame in it
			if (t > 1.5) {
				col = mix(col, vec3(1.0, 0.78, 0.45) * 1.1 * fl, 0.55);
			}
			col = roomHaze(v_pos, v_eye, col);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{position:a.pos,normal:a.nrm,info:a.info,near:a.near,nearW:a.nearW},elements:new Uint32Array(a.idx),cull:{enable:!1}}),g=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float time, halo;
		attribute vec3 ctr;
		attribute vec2 corner;
		attribute float ph;
		varying vec2 v_uv;
		varying float v_fl, v_lean, v_ph;
		void main() {
			vec3 right = vec3(view[0][0], view[1][0], view[2][0]);
			// a flame is never still: it stretches and shrinks, leans with
			// the air in the room (a slow draught they all share, plus each
			// one's own tremble), and now and then gutters low
			float fl = 0.80 + 0.12 * sin(time * 9.0 + ph * 3.0) * sin(time * 2.3 + ph) + 0.08 * sin(time * 17.0 + ph * 5.0);
			float gutter = smoothstep(0.93, 1.0, sin(time * 0.7 + ph * 13.0));
			fl *= 1.0 - 0.45 * gutter;
			float draught = sin(time * 0.31 + ctr.x * 0.9 + ctr.z * 0.6) * 0.6 + sin(time * 0.83 + ctr.z * 1.7) * 0.4;
			float lean = draught * 0.55 + 0.45 * sin(time * 3.1 + ph * 5.0) + gutter * sin(time * 23.0 + ph) * 0.8;
			// (each candle's flame is its own size)
			float size = 0.8 + 0.5 * fract(ph * 0.618);
			float w = halo > 0.5 ? 0.10 : 0.0105 * size;
			float h = halo > 0.5 ? 0.10 : 0.040 * size * (0.7 + 0.45 * fl);
			vec3 c = ctr + vec3(0.0, halo > 0.5 ? 0.016 : 0.004, 0.0);
			vec3 p = c + right * corner.x * w + vec3(0.0, (halo > 0.5 ? corner.y * 2.0 - 1.0 : corner.y) * h, 0.0);
			v_uv = corner; v_fl = fl; v_lean = lean; v_ph = ph;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float halo, night, time;
		varying vec2 v_uv;
		varying float v_fl, v_lean, v_ph;
		void main() {
			if (halo > 0.5) {
				// the glow in the air round it: tight and hot at the flame,
				// wide and faint beyond
				vec2 d = vec2(v_uv.x, v_uv.y * 2.0 - 1.0);
				float r2 = dot(d, d);
				float g = (exp(-r2 * 22.0) * 0.30 + exp(-r2 * 4.5) * 0.11) * v_fl;
				gl_FragColor = vec4(vec3(1.0, 0.50, 0.17) * g, 1.0);
				return;
			}
			float y = v_uv.y;
			// the tip bends with the air, and wavers
			float bend = clamp(v_lean, -1.2, 1.2) * 0.26 * y * y + 0.06 * sin(time * 13.0 + v_ph * 7.0 + y * 6.0) * y;
			float x = v_uv.x - bend;
			// a teardrop: full low down, drawn out to a point at the top
			float wid = pow(max(0.0, y * (1.0 - y)) * 4.0, 0.55) * (1.0 - 0.62 * y) * 0.78;
			float ax = abs(x);
			float body = 1.0 - smoothstep(wid * 0.45, wid, ax);
			body *= smoothstep(0.0, 0.10, y);
			// inside it: almost clear and blue where it leaves the wick, a
			// dark heart just above, then the bright yellow body, and a
			// thin orange skin at the edge and the tip
			float k = ax / max(wid, 1e-3);
			vec3 yellow = vec3(1.0, 0.86, 0.50);
			vec3 orange = vec3(1.0, 0.46, 0.10);
			vec3 col = mix(yellow, orange, smoothstep(0.35, 1.0, k) * 0.8 + smoothstep(0.55, 1.0, y) * 0.6);
			float dark = (1.0 - smoothstep(0.0, 0.5, k)) * (1.0 - smoothstep(0.10, 0.36, y));
			col = mix(col, vec3(0.30, 0.12, 0.03), dark * 0.75);
			float root = 1.0 - smoothstep(0.03, 0.20, y);
			col = mix(col, vec3(0.22, 0.34, 0.95), root * 0.85);
			float bright = mix(3.4, 1.1, root) * (0.75 + 0.35 * v_fl);
			// the wick: a short dark curl standing in the root of the flame
			float wick = (1.0 - smoothstep(0.02, 0.07, abs(v_uv.x - 0.10 * y))) * (1.0 - smoothstep(0.10, 0.20, y));
			gl_FragColor = vec4(col * body * bright * (1.0 - 0.9 * wick), 1.0);
		}`,attributes:{ctr:i.ctr,corner:i.corner,ph:i.ph},elements:new Uint32Array(i.idx),uniforms:{halo:e.prop("halo")},depth:{enable:!0,mask:!1},cull:{enable:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}}),y=null;fetch("res/piano.bin").then(_=>{if(!_.ok)throw new Error("Could not load piano.bin");return _.arrayBuffer()}).then(_=>{let S=ok(_);y=e({vert:`
				precision highp float;
				uniform mat4 proj, view;
				uniform float yScale;
				attribute vec3 position, normal;
				attribute float mat;
				varying vec3 v_pos, v_n, v_eye;
				varying float v_mat;
				void main() {
					v_pos = position; v_n = normal; v_mat = mat;
					v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
					vec3 p = position; p.y *= yScale;
					gl_Position = proj * view * vec4(p, 1.0);
				}`,frag:`${c}
				varying vec3 v_pos, v_n, v_eye;
				varying float v_mat;
				void main() {
					vec3 N = normalize(v_n);
					if (!gl_FrontFacing) N = -N;
					vec3 V = normalize(v_eye - v_pos);
					float m = v_mat;
					vec3 base; float gloss; float refl = 0.0;
					if (m < 0.5) { base = vec3(0.010, 0.009, 0.009); gloss = 0.95; refl = 1.0; }          // black lacquer
					else if (m < 1.5) { base = vec3(0.46, 0.33, 0.13); gloss = 0.7; }                     // the gilded iron frame, strings
					else if (m < 2.5) { base = vec3(0.42, 0.26, 0.12) * (0.85 + 0.15 * vnoise(v_pos.xz * vec2(40.0, 3.0))); gloss = 0.3; }   // soundboard
					else if (m < 3.5) { base = vec3(0.80, 0.77, 0.68); gloss = 0.5; }                     // ivory keys
					else if (m < 4.5) { base = vec3(0.015, 0.013, 0.012); gloss = 0.7; }                  // ebony keys
					else if (m < 5.5) { base = vec3(0.025, 0.020, 0.018); gloss = 0.35; }                 // the bench's leather
					else { base = vec3(0.30, 0.24, 0.12); gloss = 0.8; }                                  // brass casters
					vec3 spec;
					vec3 light = roomLight(v_pos, N, V, gloss, spec);
					vec3 col = base * light + spec * (m < 0.5 ? 1.4 : 0.8);
					if (refl > 0.5) {
						// the lacquer mirrors the sea of candles: a warm, broken glitter
						// low down, the dark room above
						vec3 Rv = reflect(-V, N);
						float low = smoothstep(0.25, -0.15, Rv.y);
						vec2 dir = Rv.xz / max(0.15, length(Rv.xz));
						float sparkle = pow(vnoise(dir * 38.0 + Rv.y * 25.0), 6.0) * 4.0 + pow(vnoise(dir * 90.0 + 3.0), 10.0) * 6.0;
						float fres = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
						col += vec3(1.0, 0.55, 0.20) * (low * (0.05 + sparkle * 0.25)) * (0.4 + fres * 1.6);
						col += mix(vec3(0.05, 0.045, 0.04), vec3(0.015, 0.02, 0.035), night) * fres * smoothstep(-0.1, 0.6, Rv.y);
					}
					col = roomHaze(v_pos, v_eye, col);
					gl_FragColor = vec4(col, 1.0);
				}`,attributes:{position:S.pos,normal:S.nrm,mat:S.mat},elements:S.idx,cull:{enable:!1}})}).catch(_=>console.error(_));let b=(()=>{let _=[],S=[],G=[],R=[],T=[Lt.x,rr-.3,Lt.z],B=[_l.stoolX,.02,_l.keyFront+.1],P=1.25,H=2.35;for(let se=0;se<=40;se++){let Z=se/40*2*To,le=Math.cos(Z),ie=Math.sin(Z);_.push(T[0]+le*P,T[1],T[2]+ie*P,B[0]+le*H,B[1],B[2]+ie*H),S.push(le,.08,ie,le,.08,ie),G.push(1,0)}for(let se=0;se<40;se++){let Z=se*2;R.push(Z,Z+1,Z+3,Z,Z+3,Z+2)}return{pos:_,nrm:S,hh:G,idx:R}})(),k=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		attribute vec3 position, normal;
		attribute float hh;
		varying vec3 v_pos, v_n, v_eye;
		varying float v_h;
		void main() {
			v_pos = position; v_n = normal; v_h = hh;
			v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			gl_Position = proj * view * vec4(position, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night, time;
		varying vec3 v_pos, v_n, v_eye;
		varying float v_h;
		float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
		float vnoise(vec2 p) {
			vec2 i = floor(p), f = fract(p);
			vec2 u = f * f * (3.0 - 2.0 * f);
			return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
		}
		void main() {
			vec3 V = normalize(v_eye - v_pos);
			// thick where you look through the middle of it, nothing at its edge
			float thick = pow(abs(dot(normalize(v_n), V)), 1.6);
			float wisps = 0.55 + 0.45 * vnoise(vec2(atan(v_n.z, v_n.x) * 2.0 + time * 0.03, v_pos.y * 0.35 - time * 0.05));
			float fade = smoothstep(0.0, 0.12, v_h) * (0.45 + 0.55 * v_h);
			vec3 col = mix(vec3(1.0, 0.93, 0.82) * 0.030, vec3(0.50, 0.66, 1.0) * 0.060, night);
			gl_FragColor = vec4(col * thick * wisps * fade, 1.0);
		}`,attributes:{position:b.pos,normal:b.nrm,hh:b.hh},elements:b.idx,depth:{enable:!0,mask:!1},cull:{enable:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});function w(_){let S=_&&_.reflected;v(),d(),m(),y&&y(),S||(k(),g({halo:1}),g({halo:0}))}return w.prepare=()=>{if(!(!u||u.ready))try{u.bake()}catch(_){u=null}},w};Or.exports.C=Lt;Or.exports.R=Vt;Or.exports.PASS=et;Or.exports.SURR=ei;Or.exports.OFF=ph;Or.exports.BAY=mn;Or.exports.PATH=dh;Or.exports.PIANO=Qo;Or.exports.PLAY=_l;Or.exports.TOP=rr;Or.exports.roomGLSL=n1;var uh=e=>+(+e).toFixed(4);Or.exports.flicker=(e,t)=>[0,1,2,3].map(o=>{let n=t*4+o;return n>=vr.length?0:.86+.08*Math.sin(e*uh(5.3+n*.71)+uh(n*1.9))+.06*Math.sin(e*uh(11.7+n*1.3)+uh(n*.7))});Or.exports.segments=nk});var sg=pe((ZT,ig)=>{"use strict";var rk=Ns(),{addFlutedColumn:Z2,addStatue:ak,addPlant:ik}=E2(),J2=qi(),sk=U0(),Ra=or(),ck=ta(),tc=bi(),ho=14,xn=Ra.C.hallEnd+.35,Io=8,ko=.35,i1=1.15,s1=1.15,c1=[18,29,40],lk=[[[0,0],[0,tc.PASS.z0]],[[0,tc.PASS.z1],[0,xn]],[[ho,xn],[ho,0]],[[0,0],[ho,0]],[[ho,xn],[0,xn]]],ng=[];for(let e of c1)for(let t of[1.25,ho-1.25]){let o=i1/2,n=s1/2;ng.push([[t-o,e-n],[t+o,e-n]],[[t+o,e-n],[t+o,e+n]],[[t+o,e+n],[t-o,e+n]],[[t-o,e+n],[t-o,e-n]])}var mh=12,rg=2.95,ag=.62,yh=rg+ag,gh=[{file:"venus.bin",x:1.85,z:xn-1.6,yaw:2.67,height:5.2,pedestal:!0,mat:1},{file:"david.bin",x:ho-2.1,z:xn-1.6,yaw:-2.67,height:5.2,pedestal:!0,mat:1},{file:"pieta.bin",x:1.75,z:5.9,yaw:Math.PI/2,height:3.6,base:1,mat:1},{file:"spinario.bin",x:Ra.NICHE_X[0],z:Ra.NICHE_STATUE_Z,yaw:-.35,height:1.85,base:Ra.NICHE_PLINTH_TOP,mat:3},{file:"charioteer.bin",x:Ra.NICHE_X[1],z:Ra.NICHE_STATUE_Z+.1,yaw:0,height:2.95,base:Ra.NICHE_PLINTH_TOP,mat:3}],fk={x0:ko,x1:3.15,z0:3.6,z1:8.2,top:1},eg=.8,bh=1.17,kl=[];[{z:10.4,dz:-.7},{z:19.2,dz:.7},{z:27.8,dz:-.7}].forEach((e,t)=>{kl.push({x:1,z:e.z,seed:11+t*7,away:[1,e.dz]}),kl.push({x:ho-1,z:e.z,seed:53+t*5,away:[-1,e.dz]})});function l1(e,t,o,n){return[[[e-o,t-n],[e+o,t-n]],[[e+o,t-n],[e+o,t+n]],[[e+o,t+n],[e-o,t+n]],[[e-o,t+n],[e-o,t-n]]]}var wh=[];for(let e of[-1,1])wh.push(...l1(ho/2+e*yh,mh,.85,.85));for(let e of gh.filter(t=>t.pedestal))wh.push(...l1(e.x,e.z,bh*1.1,bh*1.1));for(let e of kl)wh.push(...l1(e.x,e.z,.42,.42));var hk=lk.concat(ng,wh,tc.segments());function uk(e){let o=new Map,n=(r,a,i)=>{let s=r+":"+a;o.has(s)||o.set(s,[]);let c=o.get(s);c.includes(i)||c.push(i)};for(let r of e){let a=Math.floor(Math.min(r[0][0],r[1][0])/4)-1,i=Math.floor(Math.max(r[0][0],r[1][0])/4)+1,s=Math.floor(Math.min(r[0][1],r[1][1])/4)-1,c=Math.floor(Math.max(r[0][1],r[1][1])/4)+1;for(let l=a;l<=i;l++)for(let f=s;f<=c;f++)n(l,f,r)}return{get(r,a){let i=Math.floor(r/4),s=Math.floor(a/4),c=[];for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++){let u=o.get(i+l+":"+(s+f));u&&c.push(...u)}return[...new Set(c)]}}}var xh=[],gn={curMat:[0,0,0]};function f1(e,t,o,n,r,a,i){let s=e.length/3;e.push(...o,...n,...r,...a),t.push(...i,...i,...i,...i);let c=gn.curMat;return xh.push(...c,...c,...c,...c),[s,s+2,s+1,s+1,s+2,s+3]}function wo(e,t,o,n,r,a,i,s,c){let l=(f,u,h,p,v)=>{o.push(...f1(e,t,f,u,h,p,v))};l([n,r,a],[i,r,a],[n,s,a],[i,s,a],[0,0,-1]),l([i,r,c],[n,r,c],[i,s,c],[n,s,c],[0,0,1]),l([n,r,c],[n,r,a],[n,s,c],[n,s,a],[-1,0,0]),l([i,r,a],[i,r,c],[i,s,a],[i,s,c],[1,0,0]),l([n,s,a],[i,s,a],[n,s,c],[i,s,c],[0,1,0]),l([n,r,c],[i,r,c],[n,r,a],[i,r,a],[0,-1,0])}function ec(e,t,o,n,r){let a=gn,i=a.vert(e,r),s=a.vert(t,r),c=a.vert(o,r),l=a.vert(n,r);a.tri(i,s,c),a.tri(s,l,c)}function tg(e,t,o,n,r,a,i){for(let s=0;s<i;s++){let c=Math.PI*s/i,l=Math.PI*(s+1)/i,f=Math.cos(c),u=Math.sin(c),h=Math.cos(l),p=Math.sin(l),v=[e+o*f,t+o*u],d=[e+o*h,t+o*p],m=[e+n*f,t+n*u],g=[e+n*h,t+n*p];ec([v[0],v[1],r],[d[0],d[1],r],[m[0],m[1],r],[g[0],g[1],r],[0,0,-1]),ec([v[0],v[1],a],[d[0],d[1],a],[m[0],m[1],a],[g[0],g[1],a],[0,0,1]);let y=(c+l)/2;ec([v[0],v[1],r],[d[0],d[1],r],[v[0],v[1],a],[d[0],d[1],a],[-Math.cos(y),-Math.sin(y),0]),ec([m[0],m[1],r],[g[0],g[1],r],[m[0],m[1],a],[g[0],g[1],a],[Math.cos(y),Math.sin(y),0])}}function dk(e,t,o,n,r,a,i){for(let s=0;s<i;s++){let c=Math.PI*s/i,l=Math.PI*(s+1)/i,f=e+o*Math.cos(c),u=t+o*Math.sin(c),h=e+o*Math.cos(l),p=t+o*Math.sin(l);ec([f,u,r],[h,p,r],[f,n,r],[h,n,r],[0,0,-1]),ec([f,u,a],[h,p,a],[f,n,a],[h,n,a],[0,0,1])}}function pk(e,t,o,n){let r=ho/2,a=rg,i=3,s=a+.42,c=s+.15,l=ag,f=yh,u=5.98,h=n-.45,p=n+.45,v=64,d=Z2(gn,r-f,n,0,u,l);Z2(gn,r+f,n,0,u,l),gn.curMat=[0,0,0],tg(r,i,a,s,h,p,v),tg(r,i,s,c,h-.07,p+.07,v),dk(r,i,c,d+.05,h,p,v);for(let g of[-1,1]){let y=r+g*(c-.02),b=r+g*f;wo(e,t,o,Math.min(y,b),i,h,Math.max(y,b),d+.05,p)}for(let g of[-1,1]){let y=r+g*(a-.05),b=r+g*(a+.85);wo(e,t,o,Math.min(y,b),i-.16,n-.6,Math.max(y,b),i,n+.6)}let m=f+l*1.42+.45;wo(e,t,o,r-m,d,n-.7,r+m,d+.44,n+.7),wo(e,t,o,r-m+.12,d+.44,n-.62,r+m-.12,d+.7,n+.62),wo(e,t,o,r-m-.1,d+.7,n-.84,r+m+.1,d+.84,n+.84),wo(e,t,o,r-m-.22,d+.84,n-.96,r+m+.22,d+1,n+.96),wo(e,t,o,r-.3,i+a-.1,n-.56,r+.3,d,n+.56)}function og(e,t,o,n,r){wo(e,t,o,n-.72,0,r-.72,n+.72,.2,r+.72),wo(e,t,o,n-.58,.2,r-.58,n+.58,.4,r+.58),wo(e,t,o,n-i1/2,.4,r-s1/2,n+i1/2,Io-1.35,r+s1/2),wo(e,t,o,n-.67,.42,r-.67,n+.67,.62,r+.67),wo(e,t,o,n-.67,Io-1.58,r-.67,n+.67,Io-1.35,r+.67),wo(e,t,o,n-.82,Io-1.35,r-.82,n+.82,Io-1.05,r+.82),wo(e,t,o,n-.66,Io-1.05,r-.66,n+.66,Io-.78,r+.66),wo(e,t,o,n-.92,Io-.78,r-.92,n+.92,Io-.55,r+.92),wo(e,t,o,n-.78,Io-.55,r-.78,n+.78,Io-.3,r+.78),wo(e,t,o,n-.92,Io-.3,r-.92,n+.92,Io-.1,r+.92)}function vh(e,t,o,n,r){r==="left"?(wo(e,t,o,-.08,1,n-3.8/2,.14,5.7,n+3.8/2),wo(e,t,o,-.08-.04,1+.18,n-3.8/2+.18,.18,5.7-.18,n+3.8/2-.18)):(wo(e,t,o,ho-.14,1,n-3.8/2,ho+.08,5.7,n+3.8/2),wo(e,t,o,ho-.18,1+.18,n-3.8/2+.18,ho+.08+.04,5.7-.18,n+3.8/2-.18))}function vk(e,t,o,n){wo(e,t,o,.65,Io-.16,n-1.65,.65+.22,Io,n+1.65),wo(e,t,o,ho-.65-.22,Io-.16,n-1.65,ho-.65,Io,n+1.65),wo(e,t,o,.65,Io-.16,n-1.65,ho-.65,Io,n-1.43),wo(e,t,o,.65,Io-.16,n+1.43,ho-.65,Io,n+1.65),o.push(...f1(e,t,[.65+.22,Io-.16,n-1.43],[ho-.65-.22,Io-.16,n-1.43],[.65+.22,Io-.16,n+1.43],[ho-.65-.22,Io-.16,n+1.43],[0,-1,0]))}ig.exports=function(){let e=[],t=[],o=[];xh=[],gn=rk.createBuilder(e,t,o,xh),o.push(...f1(e,t,[0,0,0],[ho,0,0],[0,0,xn],[ho,0,xn],[0,1,0])),sk.addSkylight(gn,[0,0,0],xn),gn.curMat=[0,0,0];{let c=tc.SURR;wo(e,t,o,-ko,0,0,ko,Io,c.z0),wo(e,t,o,-ko,0,c.z1,ko,Io,xn),wo(e,t,o,-ko,c.top,c.z0,ko,Io,c.z1)}wo(e,t,o,ho-ko,0,Ra.C.z1,ho+ko,Io,xn-ko),wo(e,t,o,ho-ko-.12,0,Ra.C.z1+2*ko,ho-ko,.42,xn-ko),wo(e,t,o,ho-ko-.07,.42,Ra.C.z1+2*ko,ho-ko,.5,xn-ko);for(let[c,l]of[[0,tc.SURR.z0],[tc.SURR.z1,xn-ko]])wo(e,t,o,ko,0,c,ko+.12,.42,l),wo(e,t,o,ko,.42,c,ko+.07,.5,l);wo(e,t,o,ko,0,xn-ko-.12,ho-ko,.42,xn-ko),wo(e,t,o,ko,.42,xn-ko-.07,ho-ko,.5,xn-ko),J2.addEntranceWall(gn),J2.addFrames(gn),gn.curMat=[0,0,0],wo(e,t,o,-ko,0,xn-ko,ho+ko,Io,xn+ko),pk(e,t,o,mh);for(let c of c1)og(e,t,o,1.25,c),og(e,t,o,ho-1.25,c);vh(e,t,o,22,"left"),vh(e,t,o,25,"right"),vh(e,t,o,33,"left"),vh(e,t,o,36,"right");let n=[4,9,34,39,44,49];for(let c of n)vk(e,t,o,c);Ra.addWing(gn),gn.curMat=[0,0,0];for(let c of gh.filter(l=>l.pedestal))ak(gn,c.x,c.z,bh,eg);{let c=fk;gn.curMat=[0,0,0],gn.box(c.x0,0,c.z0-.08,c.x1+.08,.16,c.z1+.08,[0,0,0]),gn.box(c.x0,.16,c.z0+.04,c.x1-.04,c.top-.14,c.z1-.04,[0,0,0]),gn.box(c.x0,c.top-.14,c.z0-.02,c.x1+.03,c.top-.06,c.z1+.02,[0,0,0]),gn.box(c.x0,c.top-.06,c.z0-.06,c.x1+.07,c.top,c.z1+.06,[0,0,0])}ck.addAlcove(gn);for(let c of kl)ik(gn,c.x,c.z,c.seed,1,c.away);gn.curMat=[0,0,0];let r=[[[ho,xn-.35],[0,xn-.35]],[[0,3],[0,10]],[[ho,15],[ho,22]],[[0,24],[0,31]],[[ho,33],[ho,40]],[[0,41],[0,46]]],a=uk(hk),i=(c,l)=>{let f=0,u=1/0;return r.forEach((h,p)=>{let v=(h[0][0]+h[1][0])/2,d=(h[0][1]+h[1][1])/2,m=Math.hypot(c-v,l-d);m<u&&(u=m,f=p)}),f},s=[];for(let c=0;c<10;c++)s.push({c:[0,0,0,0],d:[1,0,0,0]});return{placements:r,lights:s,statues:gh,occluders:[...c1.flatMap(c=>[[1.25,c,.78],[ho-1.25,c,.78]]),[ho/2-yh,mh,.86],[ho/2+yh,mh,.86],...gh.filter(c=>c.pedestal).map(c=>[c.x,c.z,bh*1.12]),...kl.map(c=>[c.x,c.z,.34])],pedestalTop:eg,mat:xh,getAreaIndex:i,getGridSegments:(c,l)=>a.get(c,l),getGridParts:(c,l)=>a.get(c,l),position:e,normal:t,elements:o}}});var fg=pe((JT,lg)=>{"use strict";var cg=[0,10,11],{C:Ml}=or(),{A:_h}=ta(),Fs=bi(),mk=[[.35,13.65,.35,Ml.hallEnd],[Ml.x0,Ml.x1,Ml.z0,Ml.z1],[_h.x0,_h.x1,_h.z0,_h.z1],[Fs.C.x-Fs.R-.6,Fs.SURR.x,Fs.C.z-Fs.R-.6,Fs.C.z+Fs.R+.6]],gk=(e,t)=>mk.some(o=>e>o[0]-.01&&e<o[1]+.01&&t>o[2]-.01&&t<o[3]+.01),xk={floor:34,wall:22,ceiling:12},kh=2;function yk(e,t){let o=Object.assign({width:2048,maxHeight:2048,scale:1},t||{}),n=e.position,r=e.normal,a=e.mat,i=e.elements,s=i.length/3,c=[];for(let T=0;T<s;T++){let B=i[T*3],P=i[T*3+1],H=i[T*3+2],se=n[B*3],Z=n[B*3+1],le=n[B*3+2],ie=n[P*3]-se,ve=n[P*3+1]-Z,Qe=n[P*3+2]-le,wt=n[H*3]-se,Fe=n[H*3+1]-Z,st=n[H*3+2]-le,yt=ve*st-Qe*Fe,Bt=Qe*wt-ie*st,Zt=ie*Fe-ve*wt,Oo=Math.hypot(yt,Bt,Zt),Be=-1,ct=0;if(Oo>1e-12&&cg.indexOf(Math.round(a[B*3]))>=0){yt/=Oo,Bt/=Oo,Zt/=Oo;let pt=[yt,Bt,Zt];for(let Rt=0;Rt<3;Rt++)Math.abs(pt[Rt])>.999&&(Be=Rt,ct=pt[Rt]>0?1:-1);if(Be>=0){let Rt=(n[B*3]+n[P*3]+n[H*3])/3+pt[0]*.03,so=(n[B*3+2]+n[P*3+2]+n[H*3+2])/3+pt[2]*.03;gk(Rt,so)||(Be=-1)}if(Be>=0){for(let Rt of[B,P,H])if(Math.abs(r[Rt*3+Be]-ct)>.01){Be=-1;break}}}c.push({t:T,a:B,b:P,c:H,axis:Be,sign:ct})}let l=T=>n[T*3].toFixed(3)+","+n[T*3+1].toFixed(3)+","+n[T*3+2].toFixed(3),f=new Map;for(let T of c){if(T.axis<0)continue;let B=T.axis+(T.sign>0?"+":"-")+n[T.a*3+T.axis].toFixed(3);f.has(B)||f.set(B,[]),f.get(B).push(T)}let u=[];for(let[,T]of f){let B=T.map((Z,le)=>le),P=Z=>{for(;B[Z]!==Z;)B[Z]=B[B[Z]],Z=B[Z];return Z},H=new Map;T.forEach((Z,le)=>{for(let ie of[Z.a,Z.b,Z.c]){let ve=l(ie);if(H.has(ve)){let Qe=P(H.get(ve)),wt=P(le);Qe!==wt&&(B[Qe]=wt)}else H.set(ve,le)}});let se=new Map;T.forEach((Z,le)=>{let ie=P(le);se.has(ie)||se.set(ie,[]),se.get(ie).push(Z)});for(let[,Z]of se)u.push({tris:Z,axis:Z[0].axis,sign:Z[0].sign})}let h=[[2,1],[0,2],[0,1]];for(let T of u){let[B,P]=h[T.axis],H=1/0,se=1/0,Z=-1/0,le=-1/0;for(let Qe of T.tris)for(let wt of[Qe.a,Qe.b,Qe.c]){let Fe=n[wt*3+B],st=n[wt*3+P];Fe<H&&(H=Fe),Fe>Z&&(Z=Fe),st<se&&(se=st),st>le&&(le=st)}T.i=B,T.j=P,T.u0=H,T.v0=se,T.du=Z-H,T.dv=le-se;let ie=T.axis===1&&T.sign>0,ve=T.axis===1&&T.sign<0;T.kind=ie&&Math.abs(n[T.tris[0].a*3+1])<.05?"floor":ve?"ceiling":"wall"}let p=o.width,v=o.scale,d=0,m=0;for(;;){for(let Z of u){let le=xk[Z.kind]*v;if(Z.dU=Math.max(le,3/Math.max(Z.du,1e-4)),Z.dV=Math.max(le,3/Math.max(Z.dv,1e-4)),Z.w=Math.ceil(Z.du*Z.dU)+kh*2,Z.h=Math.ceil(Z.dv*Z.dV)+kh*2,Z.rot=Z.h>Z.w,Z.rot){let ie=Z.w;Z.w=Z.h,Z.h=ie}}let T=u.slice().sort((Z,le)=>le.h-Z.h||le.w-Z.w),B=0,P=0,H=0,se=!0;for(let Z of T){if(Z.w>p){se=!1;break}B+Z.w>p&&(P+=H,B=0,H=0),Z.x=B,Z.y=P,B+=Z.w,H=Math.max(H,Z.h)}if(d=P+H,se&&d<=o.maxHeight)break;if(v*=.92,++m>40)throw new Error("lightmap: the architecture does not fit")}d=Math.ceil(d/4)*4;let g=c.filter(T=>T.axis>=0),y=c.filter(T=>T.axis<0),b=new Map;for(let T of u)for(let B of T.tris)b.set(B,T);let k=s*3,w=new Float32Array(k*3),_=new Float32Array(k*3),S=new Float32Array(k*3),G=new Float32Array(k*3),R=0;for(let T of g.concat(y)){let B=b.get(T);for(let P of[T.a,T.b,T.c]){for(let H=0;H<3;H++)w[R*3+H]=n[P*3+H],_[R*3+H]=r[P*3+H],S[R*3+H]=a[P*3+H];if(B){let H=(n[P*3+B.i]-B.u0)*B.dU+kh,se=(n[P*3+B.j]-B.v0)*B.dV+kh;if(B.rot){let Z=H;H=se,se=Z}G[R*3]=(B.x+H)/p,G[R*3+1]=(B.y+se)/d,G[R*3+2]=1}R++}}let q=new Uint32Array(k);for(let T=0;T<k;T++)q[T]=T;return{width:p,height:d,scale:v,charts:u.length,bakedCount:g.length*3,position:w,normal:_,mat:S,lm:G,elements:q}}lg.exports={build:yk,BAKED_MATS:cg}});var h1=pe((eL,pg)=>{"use strict";var{doorLightGLSL:bk}=qi(),{skylightGLSL:wk}=U0(),{windowLightGLSL:_k,C:oa}=or(),{alcoveLightGLSL:kk}=ta(),ga=e=>e.toFixed(4),Mk=(()=>{let e=[-.22,.6,-.77],t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>(o/t).toFixed(4)).join(", ")})(),dg=Ar(),Ek=fg(),hg=4,ug=4,Sk=!dg.noBake;pg.exports=(e,t,o,n)=>{let r=null;if(Sk&&!n)try{let q=e.limits.maxTextureSize||2048;r=Ek.build(t,{width:Math.min(2048,q),maxHeight:Math.min(2048,q),scale:dg.isPhone?.72:1})}catch(q){r=null}let i=(t.occluders||[]).slice(0,24).map(([q,T,B])=>`ao = min(ao, contact(v_pos.xz, vec2(${q.toFixed(3)}, ${T.toFixed(3)}), ${B.toFixed(3)}));`).join(`
      `),s={c:[0,0,0,0],d:[1,0,0,0]},c=-1,l=[],f=q=>{let T=q&&q.tick!==void 0?q.tick:0;if(T!==c||l.length===0){c=T;let B=t.viewer||[7,2,20];for(l=t.lights.filter(P=>P.c[3]>.5).map(P=>({l:P,d:Math.hypot(P.c[0]-B[0],P.c[2]-B[2])})).sort((P,H)=>P.d-H.d).slice(0,8).map(P=>P.l);l.length<8;)l.push(s)}return l},u={},h="",p="";for(let q=0;q<8;q++)u["lightC"+q]=T=>f(T)[q].c,u["lightD"+q]=T=>f(T)[q].d,h+="uniform vec4 lightC"+q+", lightD"+q+`;
`,p+="pic += pictureLight(lightC"+q+", lightD"+q+`, v_pos, N);
`;let v=(t.lights||[]).length,d={},m="",g="";for(let q=0;q<v;q++)d["lightC"+q]=()=>t.lights[q].c,d["lightD"+q]=()=>t.lights[q].d,m+="uniform vec4 lightC"+q+", lightD"+q+`;
`,g+="pic += pictureLight(lightC"+q+", lightD"+q+`, v_pos, N);
`;let y=(q,T,B)=>`
    precision highp float;
    ${q}
    #ifdef HAS_BAKE
    uniform float bakeOn;
    uniform sampler2D lmDay, lmNight;
    varying vec3 v_lm;
    #endif

    uniform float yScale;
    uniform float mirrorOn;
    uniform float night;   // 0 by day, 1 at night
    uniform float time;
    ${ji().lanternGLSL()}

    varying vec3 v_pos;
    varying vec3 v_relativepos;
    varying vec3 v_normal;
    varying vec3 v_eye;
    varying vec3 v_mat;

    ${T}

    // ---------------------------------------------------------
    // SMALL NOISE TOOLKIT
    // ---------------------------------------------------------

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.x, p.y, p.x) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
        mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float s = 0.0;
      float a = 0.5;
      for (int i = 0; i < 3; i++) {
        s += a * vnoise(p);
        p = p * 2.03 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return s;
    }

    float fadeFar(float a, float b, float x) {
      return 1.0 - smoothstep(a, b, x);
    }

    ${bk()}

    ${wk()}

    ${_k()}

    ${kk()}

    vec3 skyAbove(vec3 dir) {
      float h = clamp(dir.y, 0.0, 1.0);
      vec3 col = mix(vec3(0.80, 0.86, 0.92), vec3(0.42, 0.60, 0.86), smoothstep(0.55, 1.0, h));
      vec2 cp = dir.xz / max(dir.y, 0.2) * 1.6;
      float c = smoothstep(0.50, 0.78, fbm(cp * 0.7 + vec2(3.1, 7.4)));
      vec3 day = mix(col, vec3(0.97, 0.96, 0.93), c * 0.65);
      // night: deep blue, lit by the moon, with thin silver cloud
      // (no painted stars: they read as specks on the glass)
      vec3 nsky = mix(vec3(0.05, 0.07, 0.12), vec3(0.018, 0.028, 0.06), smoothstep(0.3, 1.0, h));
      nsky = mix(nsky, vec3(0.20, 0.23, 0.30), c * 0.5);
      return mix(day, nsky, night);
    }

    // soft darkening of the floor around something standing on it
    float contact(vec2 p, vec2 c, float r) {
      float d = length(p - c) - r;
      return mix(0.55, 1.0, smoothstep(-0.05, 0.75, d));
    }

    float bell(float x) {
      return exp(-x * x);
    }

    // 2D texture coordinates picked from the dominant axis of the face
    vec2 planeUV(vec3 p, vec3 n) {
      vec3 a = abs(n);
      if (a.x > 0.5) return p.zy;
      if (a.z > 0.5) return p.xy;
      return p.xz;
    }

    // ---------------------------------------------------------
    // PICTURE LIGHT
    // A slim bar hung above the frame. It throws a soft pool of
    // light down the wall and over the painting.
    // ---------------------------------------------------------

    float pictureLight(vec4 C, vec4 D, vec3 p, vec3 n) {
      if (C.w < 0.5) return 0.0;

      float along = dot(p - C.xyz, D.xyz);
      vec3 closest = C.xyz + D.xyz * clamp(along, -D.w, D.w);

      vec3 L = closest - p;
      float d = length(L) + 0.001;
      L /= d;

      float ndl = max(dot(n, L), 0.0);
      float atten = 1.0 / (1.0 + d * d / 5.0);

      // shines downwards only and stays close to its own painting
      float below = smoothstep(-0.05, 0.60, C.y - p.y);
      float side = 1.0 - smoothstep(D.w + 0.3, D.w + 2.4, abs(along));

      return pow(ndl, 0.6) * atten * below * side;
    }

    void main() {

      vec3 N = normalize(v_normal);
      vec3 V = normalize(v_eye - v_pos);
      float dist = length(v_relativepos);

      // The mirrored floor pass skips the expensive noise detail.
      bool detail = yScale > 0.0;

      // ---------------------------------------------------------
      // SURFACE CLASSIFICATION
      // ---------------------------------------------------------

      // Material ids (see decor.js)
      float matId = v_mat.x;
      float isObj = step(0.5, matId);
      float isStatue = step(0.5, matId) * step(matId, 1.5);
      float isLeaf = step(1.5, matId) * step(matId, 2.5);
      float isPot = step(2.5, matId) * step(matId, 3.5);
      float isStem = step(3.5, matId) * step(matId, 4.5);
      float isSoil = step(4.5, matId) * step(matId, 5.5);
      float isFluted = step(6.5, matId) * step(matId, 7.5);
      float isSteel = step(7.5, matId) * step(matId, 8.5);
      float isSky = step(8.5, matId) * step(matId, 9.5);
      float isCream = step(9.5, matId) * step(matId, 10.5);

      // Floor: an upward face lying at y = 0 (not column bases)
      float isFloor =
        step(0.99, N.y) *
        (1.0 - smoothstep(0.01, 0.05, abs(v_pos.y))) *
        (1.0 - isObj);

      // Ceiling and coffer undersides
      float isCeiling =
        step(N.y, -0.9) * step(6.5, v_pos.y);

      // The four plain room walls (plaster). Everything else that is
      // vertical (pillars, arch, skirting) is marble.
      float isShell = clamp(
        step(abs(v_pos.x - 0.35), 0.02) * step(0.5, N.x) +
        step(abs(v_pos.x - 13.65), 0.02) * step(0.5, -N.x) +
        step(abs(v_pos.z - ${ga(oa.hallEnd)}), 0.02) * step(0.5, -N.z) +
        step(abs(v_pos.z - 0.35), 0.02) * step(0.5, N.z) +
        step(10.5, matId) * step(matId, 11.5),
        0.0, 1.0);


      // ---------------------------------------------------------
      // MATERIAL PALETTE (warm greige, like the reference gallery)
      // ---------------------------------------------------------

      vec3 plaster      = vec3(0.71, 0.65, 0.54);
      vec3 plasterShade = vec3(0.60, 0.54, 0.44);
      vec3 marbleBase   = vec3(0.79, 0.74, 0.64);
      vec3 marbleVein   = vec3(0.46, 0.41, 0.34);
      vec3 ceilingMat   = vec3(0.56, 0.51, 0.42);

      vec3 tileLight    = vec3(0.80, 0.74, 0.60);   // darker cream instead of white
      vec3 tileDark     = vec3(0.028, 0.026, 0.024);


      // ---------------------------------------------------------
      // WALL / PILLAR MATERIAL
      // ---------------------------------------------------------

      vec2 uv = planeUV(v_pos, N);

      // the round fluted shafts carry their own texture coordinates
      uv = mix(uv, v_mat.yz, isFluted);

      // Plaster: soft mottled limestone wash
      vec3 wallMaterial = plaster;
      if (detail && isShell > 0.5) {
        float mott = fbm(uv * 0.9);
        float cloud = fbm(uv * 2.6 + 4.0);
        wallMaterial = mix(plaster, plasterShade, smoothstep(0.35, 0.75, mott) * 0.55);
        wallMaterial *= 0.95 + 0.10 * cloud;
        // hand-finished plaster: broad, very gentle unevenness, a hint
        // of trowel strokes, and a little grime along the foot of the wall
        float broad = vnoise(uv * 0.22 + 11.0);
        wallMaterial *= 0.955 + 0.09 * broad;
        float trowel = vnoise(vec2(uv.x * 1.6 + uv.y * 0.5, uv.y * 7.0)) * fadeFar(4.0, 14.0, dist);
        wallMaterial *= 0.985 + 0.03 * trowel;
        wallMaterial *= mix(0.88, 1.0, smoothstep(0.05, 0.9, v_pos.y));
      }

      // Marble: warped veins with a cloudy body
      vec3 marbleMaterial = marbleBase;
      if (detail && isShell < 0.5 && isFloor < 0.5) {
        vec2 m = uv * 1.3;
        float warp = fbm(m * 0.8);
        float v1 = abs(sin((m.x * 0.8 + m.y * 1.7) * 2.2 + warp * 7.0));
        float v2 = abs(sin((m.x * 1.9 - m.y * 0.6) * 4.5 + warp * 11.0));
        float line1 = 1.0 - smoothstep(0.0, 0.10, v1);
        float line2 = 1.0 - smoothstep(0.0, 0.05, v2);
        // a soft vein, wider and lower in contrast than a crack, with a
        // faint halo where the mineral bleeds into the stone
        float halo1 = 1.0 - smoothstep(0.0, 0.32, v1);
        float tone = vnoise(m * 0.35 + 7.0);
        marbleMaterial = marbleBase * (0.92 + 0.14 * warp);
        // warmer and cooler drifts through the block
        marbleMaterial *= mix(vec3(1.02, 1.0, 0.96), vec3(0.97, 0.99, 1.02), tone);
        marbleMaterial = mix(marbleMaterial, marbleVein, clamp(line1 * 0.20 + halo1 * 0.08 + line2 * 0.08, 0.0, 1.0) * fadeFar(6.0, 26.0, dist * 0.8));
      }

      vec3 material = mix(marbleMaterial, wallMaterial, isShell);


      // ---------------------------------------------------------
      // FLOOR MATERIAL: polished chequered marble
      // ---------------------------------------------------------

      float tileSize = 0.62;
      vec2 tq = mat2(0.70711, 0.70711, -0.70711, 0.70711) * (v_pos.xz - vec2(7.0, 0.0));
      vec2 tile = floor(tq / tileSize);
      float checker = mod(tile.x + tile.y, 2.0);
      float rnd = hash12(tile);

      vec3 lightTile = tileLight * (0.93 + 0.10 * rnd);
      vec3 darkTile  = tileDark + vec3(0.012) * rnd;

      float vein = abs(sin(tq.x * 5.5 + tq.y * 2.0 + sin(tq.y * 1.6) + rnd * 6.0));
      vein = 1.0 - smoothstep(0.0, 0.09, vein);

      vec3 floorMaterial = mix(lightTile, darkTile, checker);
      floorMaterial = mix(floorMaterial, floorMaterial * 0.80, vein * 0.35 * (1.0 - checker));
      floorMaterial = mix(floorMaterial, floorMaterial * 1.5 + 0.02, vein * 0.18 * checker);

      // hair-line grout between tiles
      vec2 tf = fract(tq / tileSize);
      float edge = min(min(tf.x, 1.0 - tf.x), min(tf.y, 1.0 - tf.y)) * tileSize;
      float grout = (1.0 - smoothstep(0.0, 0.006, edge)) * fadeFar(8.0, 30.0, dist);
      floorMaterial *= 1.0 - 0.28 * grout;

      // wear: the polish is duller where people walk (down the middle of
      // the hall and along the corridor), with fine scuffs in the
      // direction of travel; each tile also keeps a slightly different
      // polish of its own
      float lane = exp(-pow((v_pos.x - 7.0) / 2.3, 2.0)) * step(v_pos.x, 13.6)
                 + exp(-pow((v_pos.z - ${ga((oa.z0+oa.z1)/2)}) / 1.3, 2.0)) * step(14.0, v_pos.x);
      float scuff = 0.0;
      float wear = 0.0;
      if (isFloor > 0.5) {
        if (detail) {
          scuff = vnoise(v_pos.xz * vec2(9.0, 1.4)) * vnoise(v_pos.xz * vec2(2.0, 0.5) + 5.0);
          scuff *= fadeFar(3.0, 16.0, dist);
        }
        wear = clamp(lane * (0.55 + 0.45 * vnoise(v_pos.xz * 0.6)), 0.0, 1.0);
      }
      float tilePolish = 0.86 + 0.28 * hash12(tile + 17.0);
      floorMaterial = mix(floorMaterial, floorMaterial * 0.94 + vec3(0.012, 0.011, 0.009), wear * 0.5 + scuff * 0.35);

      material = mix(material, floorMaterial, isFloor);
      material = mix(material, ceilingMat, isCeiling);


      // ---------------------------------------------------------
      // STATUES: carved in the same tone as the plaster walls, so
      // they sit quietly and leave the attention to the paintings
      // ---------------------------------------------------------

      vec3 statueMaterial = mix(plaster, plasterShade, 0.30);
      if (detail) {
        float sm = fbm(vec2(v_pos.x * 2.3 + v_pos.z * 1.7, v_pos.y * 2.9));
        statueMaterial *= 0.95 + 0.08 * sm;
      }
      material = mix(material, statueMaterial, isStatue);


      // ---------------------------------------------------------
      // PLANTS
      // ---------------------------------------------------------

      float across = abs(v_mat.y);
      float along = v_mat.z;

      vec3 leafDark = vec3(0.050, 0.190, 0.058);
      vec3 leafLight = vec3(0.165, 0.395, 0.105);
      vec3 leafMaterial = mix(leafDark, leafLight, 0.30 + 0.55 * along * (1.0 - 0.45 * across));
      float rib = 1.0 - smoothstep(0.0, 0.05, across);
      leafMaterial = mix(leafMaterial, vec3(0.34, 0.50, 0.19), rib * 0.75);
      float veins = pow(abs(sin((along * 64.0 - across * 6.0) * 3.14159)), 12.0);
      leafMaterial *= 1.0 - 0.12 * veins * (1.0 - rib);
      leafMaterial *= 1.0 - 0.28 * smoothstep(0.80, 1.0, across);

      material = mix(material, leafMaterial, isLeaf);
      material = mix(material, vec3(0.150, 0.285, 0.090), isStem);
      material = mix(material, vec3(0.022, 0.018, 0.014), isSoil);
      material = mix(material, vec3(0.010, 0.010, 0.011), isPot);
      material = mix(material, vec3(0.045, 0.045, 0.048), isSteel);

      // cream plaster of the skylight, with a faint carved texture
      vec3 creamMat = vec3(0.84, 0.80, 0.70);
      if (detail) {
        creamMat *= 0.95 + 0.08 * fbm(vec2(v_pos.x + v_pos.y, v_pos.z + v_pos.y) * 6.0);
      }
      material = mix(material, creamMat, isCream);


      // ---------------------------------------------------------
      // MUSEUM LIGHTING (dimmer, moodier)
      // ---------------------------------------------------------

      vec3 lightDirection = normalize(vec3(-0.32, 0.92, -0.40));

      // ---------------------------------------------------------
      // BAKED LIGHT
      // The light of the flat architecture is read from the baked
      // light picture (lightmap.js) when it is ready; everything
      // else works its light out here, as it always did. Eb is the
      // light falling on the surface (the material is multiplied in
      // afterwards); glossW and wash are what the polish needs.
      // ---------------------------------------------------------
      vec3 Eb = vec3(0.0);
      float glossW = 0.0, wash = 0.0;
      bool fromBake = false;
      #ifdef HAS_BAKE
      if (bakeOn > 0.5 && v_lm.z > 0.5) {
        vec4 d0 = texture2D(lmDay, v_lm.xy);
        // (a texel no face covered, which should not happen, is left to
        // the live light)
        if (d0.a > 1.0 / 255.0) {
          vec4 d1 = texture2D(lmNight, v_lm.xy);
          // day and night fade into one another as the light is switched
          Eb = mix(d0.rgb * d0.rgb, d1.rgb * d1.rgb, night) * ${hg.toFixed(1)};
          float ba = mix(d0.a, d1.a, night);
          glossW = ba * ${ug.toFixed(1)};
          wash = ba * 0.45;
          fromBake = true;
        }
      }
      #endif
      if (!fromBake) {
      float diffuse = max(dot(N, lightDirection), 0.0);

      // the room's own lamps are kept low: most of the light is daylight
      // from the skylight, the windows, the door and the oculus
      float light = 0.47 + diffuse * 0.2;
      // the painting walls sit a touch darker so each picture light reads
      // as its own pool
      light -= 0.045 * isShell * (1.0 - isCeiling);

      // Light from the bar above each painting
      float pic = 0.0;
      ${B}

      // Corridor glow and the end wall light
      light += (1.0 - smoothstep(7.0, 35.0, abs(v_pos.z - 29.0))) * 0.04;
      light += (1.0 - smoothstep(2.0, 16.0, abs(v_pos.z - ${ga(oa.hallEnd-1.6)}))) * 0.09 * (1.0 - smoothstep(14.5, 18.0, v_pos.x));

      // Walls fall into shadow towards the ceiling
      light *= mix(0.80, 1.0, min(1.0, fadeFar(4.5, 8.0, v_pos.y) + isFloor));

      light += (1.0 - smoothstep(0.0, 3.5, v_pos.y)) * 0.03;

      // the grand arch's fluted columns: a soft warm uplight from the
      // floor, so the arch reads as the gallery's centrepiece
      light += isFluted * 0.16 * (1.0 - smoothstep(0.0, 6.5, v_pos.y)) * (0.6 + 0.4 * max(N.y * -0.5 + 0.5, 0.0));

      // carved forms: a soft side light and a little fill so the
      // folds and features read without the statue standing out
      vec3 sculptKey = normalize(vec3(0.45, 0.75, -0.50));
      float sculpt = max(dot(N, sculptKey), 0.0);
      light = mix(light, 0.42 + sculpt * 0.42 + max(dot(N, V), 0.0) * 0.12, isStatue);
      light += max(dot(N, V), 0.0) * 0.10 * isLeaf;

      // dim the room as a whole; the picture lights stay strong
      light *= ${.6.toFixed(3)};
      // at night the room itself sinks into darkness
      light *= mix(1.0, 0.42, night);

      // ---------------------------------------------------------
      // DAYLIGHT THROUGH THE DOOR
      // A warm pool on the floor in the shape of the door, crossed
      // by the soft shadows of the metal bars, plus a gentle glow on
      // everything near the entrance.
      // ---------------------------------------------------------
      float inZ = max(v_pos.z - 0.35, 0.0);
      float spill = 0.0;
      float sun = 0.0;
      float glow = 0.0, aGlow = 0.0, winL = 0.0, cg = 0.0;
      if (v_pos.z < 12.0 && v_pos.z > 0.30) {
        if (isFloor > 0.5) {
          float through = doorLight(v_pos, vec3(${Mk}));
          spill = through * 1.6 * (1.0 - smoothstep(4.0, 11.0, inZ) * 0.5);
        }
        spill += exp(-inZ / 2.4) * 0.24 * (1.0 - isCeiling * 0.5);
      }
      // (at night the door's light is lamplight from the street: dimmer)
      light += spill * 0.55 * mix(1.0, 0.22, night);

      // ---------------------------------------------------------
      // SUNLIGHT THROUGH THE SKYLIGHT
      // Bright squares on the floor (and the foot of the walls),
      // each crossed by the shadows of its glazing bars, and a soft
      // daylight glow under the glass.
      // ---------------------------------------------------------
      glow = skylightGlow(v_pos);
      if (glow > 0.0 && v_pos.y < 7.9 && isSky < 0.5) {
        float ndl = max(dot(N, SKY_SUN), 0.0);
        if (ndl > 0.0) sun = skylightAt(v_pos) * ndl;
      }
      // by night the same squares are moonlight: a little softer, the
      // glow around them much weaker, so the pattern stands alone in the dark
      light += sun * 0.85 * mix(1.0, 1.75, night) + glow * 0.05 * (1.0 - isCeiling) * mix(1.0, 1.1, night);
      // the coffers glow with daylight, brighter towards the glass
      light += isCream * (0.18 + 0.42 * smoothstep(8.0, 8.62, v_pos.y)) * glow * mix(1.0, 0.55, night);

      // ---------------------------------------------------------
      // DAYLIGHT IN THE NEW CORRIDOR
      // Soft window shapes from the garden windows on the floor and
      // the painting wall, and a gentle glow throughout.
      // ---------------------------------------------------------
      // ---------------------------------------------------------
      // THE TREE ALCOVE: a shaft of sun through the oculus and a soft
      // daylight glow in the little court
      // ---------------------------------------------------------
      float aSun = alcoveSun(v_pos, N);
      aGlow = alcoveGlow(v_pos);
      light += aSun * 1.8 * mix(1.0, 1.45, night) + aGlow * 0.5 * (1.0 - 0.3 * isCeiling) * mix(1.0, 0.2, night);
      light += isCream * aGlow * 0.18 * smoothstep(8.0, 10.5, v_pos.y) * mix(1.0, 0.2, night);
      sun = max(sun, aSun);

      winL = windowLight(v_pos, N);
      cg = corridorGlow(v_pos);
      light += winL * 0.48 * mix(1.0, 1.35, night) + cg * 0.16 * (1.0 - 0.4 * isCeiling) * mix(1.0, 0.7, night);

      // the little lamps in the statue niches
      float nl = nicheLight(v_pos, N);
      light += nl * 1.1;

      // soft contact shadows where pillars, statues and plants meet the floor
      if (isFloor > 0.5) {
        float ao = 1.0;
        ${i}
        // and a little darker along the foot of the walls
        float wallD = v_pos.x - 0.35;
        if (v_pos.x < 14.0) wallD = min(wallD, ${ga(oa.hallEnd)} - v_pos.z);
        if (v_pos.x < 14.0 && (v_pos.z < ${ga(oa.z0)} || v_pos.z > ${ga(oa.z1)})) wallD = min(wallD, 13.65 - v_pos.x);
        if (v_pos.x > 13.65 && v_pos.z > ${ga(oa.z0-1)}) wallD = min(min(min(wallD, v_pos.z - ${ga(oa.z0)}), ${ga(oa.z1)} - v_pos.z), ${ga(oa.x1)} - v_pos.x);
        ao *= mix(0.72, 1.0, smoothstep(0.0, 0.55, wallD));
        light *= ao;
      }

      // tungsten-warm picture lights against cooler daylight from the
      // skylight, the windows and the dome: the mix of the two is what
      // real gallery light looks like
      // (at night the picture lights burn lower and yellower, like lanterns,
      // so the moon and the lanterns carry the room)
      vec3 pictureTint = mix(vec3(1.0, 0.90, 0.74), vec3(1.0, 0.82, 0.52) * 0.30, night);
      float daylight = glow * 0.05 + cg * 0.16 + aGlow * 0.5 + winL * 0.48;
      float coolShare = clamp(daylight / max(light, 0.05), 0.0, 1.0) * (1.0 - clamp(sun * 2.0 + spill, 0.0, 1.0));
      vec3 spillTint = mix(vec3(1.0), vec3(1.10, 0.95, 0.78), clamp(spill * 2.0, 0.0, 1.0));
      // sunlight warm by day; moonlight silver-blue by night
      vec3 moonTint = vec3(0.70, 0.82, 1.12);
      spillTint = mix(spillTint, mix(vec3(1.08, 1.0, 0.86), moonTint * 1.18, night), clamp((sun + winL * 0.6) * 1.5, 0.0, 1.0));
      spillTint *= mix(vec3(1.0), vec3(0.93, 0.97, 1.05), coolShare * 0.7);
      // and the dark itself is cold at night, except near the door's lamplight
      spillTint *= mix(vec3(1.0), mix(vec3(0.66, 0.76, 0.98), vec3(1.05, 0.86, 0.62), clamp(spill * 2.0, 0.0, 1.0)), night);
      Eb = vec3(light) * spillTint + pictureTint * pic * ${.78.toFixed(3)} * (1.0 - 0.5 * isFloor);

      // light bounced off the warm floor onto the lower walls and columns
      Eb += vec3(1.0, 0.84, 0.62) * 0.05 * mix(1.0, 0.3, night) * ${.6.toFixed(3)}
        * (1.0 - smoothstep(0.0, 2.4, v_pos.y)) * (1.0 - isFloor) * (1.0 - abs(N.y));

      // and the sunlit (or moonlit) squares under the skylight throw their
      // own light back into the room: warm by day, faint and cold by night
      float bounce = skylightBounce(v_pos, N) * (1.0 - isFloor) * (1.0 - isSky);
      Eb += mix(vec3(1.0, 0.86, 0.66) * 0.17, vec3(0.62, 0.74, 1.0) * 0.12, night) * bounce * ${.6.toFixed(3)};

      glossW = light + pic * 0.5;
      wash = clamp(spill * 0.4 + sun * 0.4, 0.0, 0.45);

      #ifdef BAKE_PASS
      // into the light picture: the light (its square root, so the dark
      // keeps its gradations), and in the fourth channel the floor's
      // sunlit wash or the polish's strength (never 0: 0 marks a texel
      // no face covers)
      float bakeA = isFloor > 0.5 ? wash / 0.45 : glossW / ${ug.toFixed(1)};
      gl_FragColor = vec4(sqrt(clamp(Eb / ${hg.toFixed(1)}, 0.0, 1.0)), max(clamp(bakeA, 0.0, 1.0), 2.0 / 255.0));
      return;
      #endif
      }

      vec3 finalColour = material * Eb;

      // lantern light, patterned by the leaded glass, at night (always
      // live: the flames flicker)
      if (night > 0.0) finalColour += material * lanternLight(v_pos, N);

      // polished marble (columns, arch, skirting): a soft highlight of the
      // daylight that drifts across the stone as you move, rougher in places
      float isMarble = (1.0 - isShell) * (1.0 - isObj) * (1.0 - isFloor) * (1.0 - isCeiling) * (1.0 - isCream) + isFluted;
      if (detail && isMarble > 0.5) {
        vec3 Hm = normalize(lightDirection + V);
        float rough = 0.55 + 0.45 * vnoise(uv * 1.7 + 3.0);
        float gloss = pow(max(dot(N, Hm), 0.0), mix(60.0, 14.0, rough));
        float fresM = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        finalColour += vec3(1.0, 0.96, 0.88) * (gloss * 0.07 * (1.0 - rough * 0.6) + fresM * 0.05) * glossW;
      }

      // a dull sheen on the black steel frames
      vec3 Hst = normalize(lightDirection + V);
      finalColour += vec3(0.30, 0.29, 0.27) * pow(max(dot(N, Hst), 0.0), 24.0) * 0.25 * isSteel;

      // leaves catch a soft sheen
      vec3 Hs = normalize(lightDirection + V);
      finalColour += vec3(0.55, 0.65, 0.45) * pow(max(dot(N, Hs), 0.0), 36.0) * 0.20 * isLeaf * ${.6.toFixed(3)};


      // ---------------------------------------------------------
      // FLOOR: the moving lamp glare has been removed, the marble
      // keeps its colour and its picture-light pools only.
      // ---------------------------------------------------------


      // ---------------------------------------------------------
      // GLOSSY BLACK POTS: soft reflection of the lit room
      // ---------------------------------------------------------

      if (isPot > 0.5) {
        vec3 R = reflect(-V, N);
        vec3 env = mix(vec3(0.035, 0.033, 0.030), vec3(0.58, 0.54, 0.47), smoothstep(0.05, 0.85, R.y));
        float fres = 0.18 + 0.82 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
        float hot = pow(max(dot(R, normalize(vec3(-0.30, 0.90, -0.30))), 0.0), 70.0);
        finalColour += (env * fres * 0.70 + vec3(1.0, 0.97, 0.92) * hot * 0.80) * ${.6.toFixed(3)};

        // black statues in the niches: crisp highlights from the niche lamp
        // and a soft sheen of the lit niche wall around them
        if (v_pos.z < ${ga(oa.z0+.3)} && v_pos.x > ${ga(oa.x0)}) {
          vec3 Lp = normalize(nicheLamp(v_pos) - v_pos);
          float spec = pow(max(dot(R, Lp), 0.0), 60.0);
          float sheen = pow(max(dot(R, Lp), 0.0), 8.0);
          finalColour += vec3(1.0, 0.95, 0.86) * (spec * 1.6 + sheen * 0.22) + vec3(0.62, 0.58, 0.52) * fres * 0.25;
        }
      }


      // ---------------------------------------------------------
      // GRADING + ATMOSPHERE
      // ---------------------------------------------------------

      finalColour.r *= 1.025;
      finalColour.g *= 1.008;
      finalColour.b *= 0.955;

      float atmosphere = fadeFar(8.0, 60.0, dist);
      finalColour = mix(finalColour * 0.80, finalColour, atmosphere);
      // the far end of the gallery sinks into a faint warm haze: lower in
      // contrast and colour, so the room feels deeper
      float far = 1.0 - atmosphere;
      float lum = dot(finalColour, vec3(0.299, 0.587, 0.114));
      finalColour = mix(finalColour, vec3(lum), far * 0.22);
      finalColour = mix(finalColour, mix(vec3(0.30, 0.27, 0.23), vec3(0.06, 0.075, 0.11), night) * ${.6.toFixed(3)}, far * 0.16);

      // ---------------------------------------------------------
      // POLISHED FLOOR
      // The room is also drawn upside down beneath the floor; the
      // floor lets some of it through, more at grazing angles and more
      // on the black tiles than the cream ones.
      // ---------------------------------------------------------
      // the sky through the glass is simply the sky
      if (isSky > 0.5) {
        vec3 dirUp = normalize(v_pos - v_eye);
        finalColour = skyAbove(dirUp * vec3(1.0, sign(dirUp.y), 1.0)) * 0.92;
        // the sun itself, blazing through the glass (the dome over the
        // tree has its own sun, a little to one side)
        vec3 sunDir = v_pos.x > 14.0 ? SHAFT : SKY_SUN;
        float sd = max(dot(dirUp * vec3(1.0, sign(dirUp.y), 1.0), sunDir), 0.0);
        // by day the sun; by night the moon in the same place: a small
        // bright disc with a cold halo
        vec3 bodyCol = mix(vec3(1.0, 0.92, 0.78) * (pow(sd, 48.0) * 1.8 + pow(sd, 6.0) * 0.3),
                           vec3(0.86, 0.9, 1.0) * (smoothstep(0.9993, 0.9996, sd) * 2.4 + pow(sd, 160.0) * 0.5 + pow(sd, 10.0) * 0.12), night);
        finalColour = finalColour * mix(1.08, 1.0, night) + bodyCol;
      }

      float alpha = 1.0;
      if (isFloor > 0.5) {
        if (yScale < 0.0) discard;
        float cosV = clamp(V.y, 0.0, 1.0);
        // a high polish: a clear reflection even looking down, a mirror at grazing angles
        float refl = 0.16 + 0.58 * pow(1.0 - cosV, 3.0);
        refl *= mix(0.72, 1.0, checker);
        refl *= 1.0 - 0.5 * grout;
        refl *= tilePolish * (1.0 - 0.32 * wear - 0.30 * scuff);
        alpha = 1.0 - refl * mirrorOn;
        // the bright pool of daylight washes the reflection out a little
        alpha = mix(alpha, 1.0, wash);
      }

      gl_FragColor = vec4(finalColour, alpha);
    }`,b=`
    precision highp float;
    #ifdef HAS_BAKE
    attribute vec3 a_lm;
    varying vec3 v_lm;
    #endif

    uniform mat4 proj;
    uniform mat4 view;
    uniform float yScale;

    attribute vec3 position;
    attribute vec3 normal;
    attribute vec3 a_mat;

    varying vec3 v_pos;
    varying vec3 v_relativepos;
    varying vec3 v_normal;
    varying vec3 v_eye;
    varying vec3 v_mat;

    void main() {

      vec3 pos = position;
      v_mat = a_mat;

      // Keep original world position for material calculations.
      v_pos = pos;
      v_normal = normal;
      v_relativepos = (view * vec4(pos, 1.0)).xyz;

      // Camera position in world space, recovered from the view matrix
      vec3 t = view[3].xyz;
      v_eye = -vec3(
        dot(view[0].xyz, t),
        dot(view[1].xyz, t),
        dot(view[2].xyz, t)
      );

      // in the reflection beneath the floor, the eye is mirrored too
      v_eye.y *= yScale;

      pos.y *= yScale;

      #ifdef HAS_BAKE
      v_lm = a_lm;
      #endif

      gl_Position = proj * view * vec4(pos, 1.0);
    }`,k=r||t,w=r?e.texture({width:1,height:1}):null,_={position:k.position,normal:k.normal,a_mat:k.mat};r&&(_.a_lm=r.lm);let S=null;if(r)try{S=Ak(e,r,_,y("#define BAKE_PASS",m,g),d,t)}catch(q){S=null}let G=e({frag:y(r?"#define HAS_BAKE":"",h,p),vert:(r?`#define HAS_BAKE
`:"")+b,attributes:_,uniforms:r?Object.assign({bakeOn:()=>S&&S.ready?1:0,lmDay:()=>S?S.day:w,lmNight:()=>S?S.night:w},u):u,blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"one",dstAlpha:"zero"}},elements:r?r.elements:new Uint32Array(t.elements),offset:n?e.prop("offset"):0,count:n?e.prop("count"):r?r.elements.length:t.elements.length}),R=q=>G(q);return R.prepare=()=>{if(S)try{S.update()}catch(q){S.ready=!1,S=null}},R.baked=()=>!!(S&&S.ready),R};function Ak(e,t,o,n,r,a){let i=t.width,s=t.height,c=b=>e.texture({width:i,height:s,min:b,mag:b,wrap:"clamp"}),l=b=>e.framebuffer({color:b,depth:!1}),f=c("linear"),u=c("linear"),h=l(f),p=l(u),v=e({frag:n,vert:`
    precision highp float;
    attribute vec3 position, normal, a_mat, a_lm;
    varying vec3 v_pos, v_relativepos, v_normal, v_eye, v_mat;
    void main() {
      v_pos = position;
      v_normal = normal;
      v_mat = a_mat;
      // no camera: the light is the same seen from anywhere
      v_eye = position + normal;
      v_relativepos = vec3(0.0);
      gl_Position = vec4(a_lm.xy * 2.0 - 1.0, 0.0, 1.0);
    }`,attributes:o,uniforms:Object.assign({yScale:1,mirrorOn:0,time:0,night:e.prop("night")},r),framebuffer:e.prop("fbo"),depth:{enable:!1},cull:{enable:!1},blend:{enable:!1},viewport:{x:0,y:0,width:i,height:s},count:t.bakedCount}),d=e({frag:`
    precision highp float;
    uniform sampler2D src;
    uniform vec2 px;
    uniform float copyOnly;
    void main() {
      vec2 uv = gl_FragCoord.xy * px;
      vec4 c = texture2D(src, uv);
      if (c.a > 0.0 || copyOnly > 0.5) { gl_FragColor = c; return; }
      vec4 sum = vec4(0.0);
      float n = 0.0;
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec4 s = texture2D(src, uv + vec2(float(x), float(y)) * px);
          if (s.a > 0.0) { sum += s; n += 1.0; }
        }
      }
      gl_FragColor = n > 0.0 ? sum / n : vec4(0.0);
    }`,vert:`
    precision highp float;
    attribute vec2 p;
    void main() { gl_Position = vec4(p, 0.0, 1.0); }`,attributes:{p:[-1,-1,3,-1,-1,3]},uniforms:{src:e.prop("src"),px:[1/i,1/s],copyOnly:e.prop("copy")},framebuffer:e.prop("fbo"),depth:{enable:!1},blend:{enable:!1},viewport:{x:0,y:0,width:i,height:s},count:3}),m=(b,k)=>{let w=c("nearest"),_=c("nearest"),S=l(w),G=l(_);e.clear({color:[0,0,0,0],framebuffer:S}),v({night:b,fbo:S});for(let R=0;R<2;R++)d({src:w,fbo:G,copy:0}),d({src:_,fbo:S,copy:0});d({src:w,fbo:k,copy:1}),S.destroy(),G.destroy(),w.destroy(),_.destroy()},g=()=>(a.lights||[]).map(b=>b.c.concat(b.d).map(k=>k.toFixed(3)).join(",")).join(";"),y={day:f,night:u,ready:!1,sig:null,seen:null,since:0,update(){let b=g(),k=performance.now();b!==y.seen&&(y.seen=b,y.since=k),!(b===y.sig||k-y.since<700)&&(y.sig=b,m(0,h),m(1,p),y.ready=!0)}};return y}});var mg=pe((tL,vg)=>{"strict mode";var Tk="https://api.artic.edu/api/v1/artworks/search",Lk=({image_id:e},t)=>`https://www.artic.edu/iiif/2/${e}/full/${t},/0/default.jpg`,zk="?query[bool][must][][term][classification_titles.keyword]=painting&query[bool][must][][term][is_public_domain]=true",Ck="&fields=image_id,title,artist_title",Nk={low:400,mid:843,high:1686};vg.exports={fetchList:async function(e,t){let o=Tk+zk+Ck+`&from=${e}&size=${t}`;return(await fetch(o).then(r=>r.json())).data.filter(r=>r.image_id)},fetchImage:async function(e,t){let o=Lk(e,Nk[t]),n=await fetch(o).then(r=>r.blob());return{title:e.title+" - "+e.artist_title,image:n}}}});var yg=pe((oL,xg)=>{"use strict";var Rk=zd(),Ok=Ar(),Pk=e=>"images/web/"+e.slug+(Ok.isPhone?"-1024":"")+".webp";async function gg(e){let t=await fetch(e);if(!t.ok)throw new Error("Could not load "+e);return t.blob()}xg.exports={fetchList:async function(e,t){return Rk.slice(e,e+t).map((o,n)=>({...o,image_id:e+n}))},fetchImage:async function(e){let t;try{t=await gg(Pk(e))}catch(o){t=await gg("images/"+e.file)}return{title:e.title,image:t}}}});var wg=pe((nL,bg)=>{"strict mode";bg.exports={default:"local",artic:mg(),local:yg()}});var d1=pe((rL,kg)=>{"strict mode";var Ds=document.createElement("canvas"),u1=Ds.width=Ds.height=1024,Vi=Ds.getContext("2d");Vi.mozImageSmoothingEnabled=!1;Vi.webkitImageSmoothingEnabled=!1;Vi.font="32px Verdana";Vi.textBaseline="bottom";Vi.fillStyle="#aaa";function _g(e,t,o,n){var r=t,a,i=0,s=0,c=t.split(" "),l,f;for(l=f=c.length;e.measureText(r).width>o&&l>1;){l--,r=a="";for(var u=0;u<f;u++)u<l?(r+=c[u],u+1<l&&(r+=" ")):(a+=c[u],u+1<f&&(a+=" "))}return n.push(r),s=e.measureText(r).width,a&&(i=_g(e,a,o,n),i>s&&(s=i)),s}kg.exports={init(e,t,o=u1){var n=[];_g(Vi,t,Math.min(o*u1,u1),n),Vi.clearRect(0,0,Ds.width,Ds.height);for(var r=0;r<n.length;r++)Vi.fillText(n[r],0,Ds.height-(Math.max(n.length,3)-r)*32);return e({data:Ds,min:"mipmap",mipmap:"nice",flipY:!0})},draw(e){return e({frag:`
            precision mediump float;
            uniform sampler2D tex;
            varying vec2 uv;
        
            void main () {
                float c = texture2D(tex, uv).r;
                gl_FragColor = vec4(0,0,0, c);
            }`,vert:`
            precision highp float;
            uniform mat4 proj, view, model;
            uniform float yScale;
            attribute vec2 pos;
            varying vec2 uv;
            void main () {
                uv = pos;
                vec4 mpos = model * vec4(pos, 0.001, 1);
                mpos.y *= yScale;
                gl_Position = proj * view * mpos;
            }`,attributes:{pos:[0,0,1,0,0,1,1,1,0,1,1,0]},uniforms:{model:e.prop("textmodel"),tex:e.prop("text")},count:6,blend:{enable:!0,func:{srcRGB:"src alpha",srcAlpha:"one minus src alpha",dstRGB:"one minus src alpha",dstAlpha:1},color:[0,0,0,0]}})}}});var Sg=pe((aL,Eg)=>{"strict mode";var p1=wg(),Ik=new URLSearchParams(window.location.search).get("api"),Mg=p1[Ik]||p1[p1.default],Fk=d1(),v1={},nc=[],Dk=2;function Gk(e){return(!navigator.connection||navigator.connection.downlink<Dk)&&(e=e=="high"?"mid":"low"),e}var $k=Ar(),oc=document.createElement("canvas");oc.width=oc.height=$k.isPhone?1024:2048;var x1=oc.getContext("2d");x1.imageSmoothingEnabled=!0;x1.imageSmoothingQuality="high";var m1=!1,qk=e=>[(nc.pop()||e.texture)([[[200,200,200]]]),t=>(nc.pop()||e.texture)([[[0,0,0,0]]]),1];async function g1(e,t,o){m1===!1&&(m1=e.hasExtension("EXT_texture_filter_anisotropic")?e._gl.getParameter(e._gl.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0);let n,r;try{let a=await Mg.fetchImage(t,Gk(o));r=a.title,n=await createImageBitmap(a.image),x1.drawImage(n,0,0,oc.width,oc.height)}catch(a){return console.error(a),o=="high"?await g1(e,t,"low"):qk(e)}return[(nc.pop()||e.texture)({data:oc,min:"mipmap",mipmap:"nice",aniso:m1,flipY:!0}),a=>Fk.init(nc.pop()||e.texture,r,a),n.width/n.height]}Eg.exports={fetch:(e,t=10,o="low",n,r)=>{let a=Object.keys(v1).length;Mg.fetchList(a,t).then(i=>{t=i.length,i.map(s=>{if(v1[s.image_id]){--t===0&&r();return}v1[s.image_id]=s,g1(e,s,o).then(([c,l,f])=>{n({...s,tex:c,textGen:l,aspect:f}),--t===0&&r()})})})},load:(e,t,o="low")=>{t.tex||t.loading||(t.loading=!0,g1(e,t,o).then(([n,r])=>{t.loading=!1,t.tex=n,t.text=r(t.width)}))},unload:e=>{e.tex&&(nc.push(e.tex),e.tex=void 0),e.text&&(nc.push(e.text),e.text=void 0)}}});var Tg=pe((iL,Ag)=>{Ag.exports=Hk;function Hk(){var e=new Float32Array(16);return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var zg=pe((sL,Lg)=>{Lg.exports=Bk;function Bk(e){var t=new Float32Array(16);return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}});var Ng=pe((cL,Cg)=>{Cg.exports=jk;function jk(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}});var y1=pe((lL,Rg)=>{Rg.exports=Uk;function Uk(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var Pg=pe((fL,Og)=>{Og.exports=Wk;function Wk(e,t){if(e===t){var o=t[1],n=t[2],r=t[3],a=t[6],i=t[7],s=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=o,e[6]=t[9],e[7]=t[13],e[8]=n,e[9]=a,e[11]=t[14],e[12]=r,e[13]=i,e[14]=s}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}});var Fg=pe((hL,Ig)=>{Ig.exports=Vk;function Vk(e,t){var o=t[0],n=t[1],r=t[2],a=t[3],i=t[4],s=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],v=t[12],d=t[13],m=t[14],g=t[15],y=o*s-n*i,b=o*c-r*i,k=o*l-a*i,w=n*c-r*s,_=n*l-a*s,S=r*l-a*c,G=f*d-u*v,R=f*m-h*v,q=f*g-p*v,T=u*m-h*d,B=u*g-p*d,P=h*g-p*m,H=y*P-b*B+k*T+w*q-_*R+S*G;return H?(H=1/H,e[0]=(s*P-c*B+l*T)*H,e[1]=(r*B-n*P-a*T)*H,e[2]=(d*S-m*_+g*w)*H,e[3]=(h*_-u*S-p*w)*H,e[4]=(c*q-i*P-l*R)*H,e[5]=(o*P-r*q+a*R)*H,e[6]=(m*k-v*S-g*b)*H,e[7]=(f*S-h*k+p*b)*H,e[8]=(i*B-s*q+l*G)*H,e[9]=(n*q-o*B-a*G)*H,e[10]=(v*_-d*k+g*y)*H,e[11]=(u*k-f*_-p*y)*H,e[12]=(s*R-i*T-c*G)*H,e[13]=(o*T-n*R+r*G)*H,e[14]=(d*b-v*w-m*y)*H,e[15]=(f*w-u*b+h*y)*H,e):null}});var Gg=pe((uL,Dg)=>{Dg.exports=Xk;function Xk(e,t){var o=t[0],n=t[1],r=t[2],a=t[3],i=t[4],s=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],v=t[12],d=t[13],m=t[14],g=t[15];return e[0]=s*(h*g-p*m)-u*(c*g-l*m)+d*(c*p-l*h),e[1]=-(n*(h*g-p*m)-u*(r*g-a*m)+d*(r*p-a*h)),e[2]=n*(c*g-l*m)-s*(r*g-a*m)+d*(r*l-a*c),e[3]=-(n*(c*p-l*h)-s*(r*p-a*h)+u*(r*l-a*c)),e[4]=-(i*(h*g-p*m)-f*(c*g-l*m)+v*(c*p-l*h)),e[5]=o*(h*g-p*m)-f*(r*g-a*m)+v*(r*p-a*h),e[6]=-(o*(c*g-l*m)-i*(r*g-a*m)+v*(r*l-a*c)),e[7]=o*(c*p-l*h)-i*(r*p-a*h)+f*(r*l-a*c),e[8]=i*(u*g-p*d)-f*(s*g-l*d)+v*(s*p-l*u),e[9]=-(o*(u*g-p*d)-f*(n*g-a*d)+v*(n*p-a*u)),e[10]=o*(s*g-l*d)-i*(n*g-a*d)+v*(n*l-a*s),e[11]=-(o*(s*p-l*u)-i*(n*p-a*u)+f*(n*l-a*s)),e[12]=-(i*(u*m-h*d)-f*(s*m-c*d)+v*(s*h-c*u)),e[13]=o*(u*m-h*d)-f*(n*m-r*d)+v*(n*h-r*u),e[14]=-(o*(s*m-c*d)-i*(n*m-r*d)+v*(n*c-r*s)),e[15]=o*(s*h-c*u)-i*(n*h-r*u)+f*(n*c-r*s),e}});var qg=pe((dL,$g)=>{$g.exports=Yk;function Yk(e){var t=e[0],o=e[1],n=e[2],r=e[3],a=e[4],i=e[5],s=e[6],c=e[7],l=e[8],f=e[9],u=e[10],h=e[11],p=e[12],v=e[13],d=e[14],m=e[15],g=t*i-o*a,y=t*s-n*a,b=t*c-r*a,k=o*s-n*i,w=o*c-r*i,_=n*c-r*s,S=l*v-f*p,G=l*d-u*p,R=l*m-h*p,q=f*d-u*v,T=f*m-h*v,B=u*m-h*d;return g*B-y*T+b*q+k*R-w*G+_*S}});var Bg=pe((pL,Hg)=>{Hg.exports=Kk;function Kk(e,t,o){var n=t[0],r=t[1],a=t[2],i=t[3],s=t[4],c=t[5],l=t[6],f=t[7],u=t[8],h=t[9],p=t[10],v=t[11],d=t[12],m=t[13],g=t[14],y=t[15],b=o[0],k=o[1],w=o[2],_=o[3];return e[0]=b*n+k*s+w*u+_*d,e[1]=b*r+k*c+w*h+_*m,e[2]=b*a+k*l+w*p+_*g,e[3]=b*i+k*f+w*v+_*y,b=o[4],k=o[5],w=o[6],_=o[7],e[4]=b*n+k*s+w*u+_*d,e[5]=b*r+k*c+w*h+_*m,e[6]=b*a+k*l+w*p+_*g,e[7]=b*i+k*f+w*v+_*y,b=o[8],k=o[9],w=o[10],_=o[11],e[8]=b*n+k*s+w*u+_*d,e[9]=b*r+k*c+w*h+_*m,e[10]=b*a+k*l+w*p+_*g,e[11]=b*i+k*f+w*v+_*y,b=o[12],k=o[13],w=o[14],_=o[15],e[12]=b*n+k*s+w*u+_*d,e[13]=b*r+k*c+w*h+_*m,e[14]=b*a+k*l+w*p+_*g,e[15]=b*i+k*f+w*v+_*y,e}});var Ug=pe((vL,jg)=>{jg.exports=Qk;function Qk(e,t,o){var n=o[0],r=o[1],a=o[2],i,s,c,l,f,u,h,p,v,d,m,g;return t===e?(e[12]=t[0]*n+t[4]*r+t[8]*a+t[12],e[13]=t[1]*n+t[5]*r+t[9]*a+t[13],e[14]=t[2]*n+t[6]*r+t[10]*a+t[14],e[15]=t[3]*n+t[7]*r+t[11]*a+t[15]):(i=t[0],s=t[1],c=t[2],l=t[3],f=t[4],u=t[5],h=t[6],p=t[7],v=t[8],d=t[9],m=t[10],g=t[11],e[0]=i,e[1]=s,e[2]=c,e[3]=l,e[4]=f,e[5]=u,e[6]=h,e[7]=p,e[8]=v,e[9]=d,e[10]=m,e[11]=g,e[12]=i*n+f*r+v*a+t[12],e[13]=s*n+u*r+d*a+t[13],e[14]=c*n+h*r+m*a+t[14],e[15]=l*n+p*r+g*a+t[15]),e}});var Vg=pe((mL,Wg)=>{Wg.exports=Zk;function Zk(e,t,o){var n=o[0],r=o[1],a=o[2];return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e[3]=t[3]*n,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}});var Yg=pe((gL,Xg)=>{Xg.exports=Jk;function Jk(e,t,o,n){var r=n[0],a=n[1],i=n[2],s=Math.sqrt(r*r+a*a+i*i),c,l,f,u,h,p,v,d,m,g,y,b,k,w,_,S,G,R,q,T,B,P,H,se;return Math.abs(s)<1e-6?null:(s=1/s,r*=s,a*=s,i*=s,c=Math.sin(o),l=Math.cos(o),f=1-l,u=t[0],h=t[1],p=t[2],v=t[3],d=t[4],m=t[5],g=t[6],y=t[7],b=t[8],k=t[9],w=t[10],_=t[11],S=r*r*f+l,G=a*r*f+i*c,R=i*r*f-a*c,q=r*a*f-i*c,T=a*a*f+l,B=i*a*f+r*c,P=r*i*f+a*c,H=a*i*f-r*c,se=i*i*f+l,e[0]=u*S+d*G+b*R,e[1]=h*S+m*G+k*R,e[2]=p*S+g*G+w*R,e[3]=v*S+y*G+_*R,e[4]=u*q+d*T+b*B,e[5]=h*q+m*T+k*B,e[6]=p*q+g*T+w*B,e[7]=v*q+y*T+_*B,e[8]=u*P+d*H+b*se,e[9]=h*P+m*H+k*se,e[10]=p*P+g*H+w*se,e[11]=v*P+y*H+_*se,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}});var Qg=pe((xL,Kg)=>{Kg.exports=eM;function eM(e,t,o){var n=Math.sin(o),r=Math.cos(o),a=t[4],i=t[5],s=t[6],c=t[7],l=t[8],f=t[9],u=t[10],h=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*r+l*n,e[5]=i*r+f*n,e[6]=s*r+u*n,e[7]=c*r+h*n,e[8]=l*r-a*n,e[9]=f*r-i*n,e[10]=u*r-s*n,e[11]=h*r-c*n,e}});var Jg=pe((yL,Zg)=>{Zg.exports=tM;function tM(e,t,o){var n=Math.sin(o),r=Math.cos(o),a=t[0],i=t[1],s=t[2],c=t[3],l=t[8],f=t[9],u=t[10],h=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*r-l*n,e[1]=i*r-f*n,e[2]=s*r-u*n,e[3]=c*r-h*n,e[8]=a*n+l*r,e[9]=i*n+f*r,e[10]=s*n+u*r,e[11]=c*n+h*r,e}});var tx=pe((bL,ex)=>{ex.exports=oM;function oM(e,t,o){var n=Math.sin(o),r=Math.cos(o),a=t[0],i=t[1],s=t[2],c=t[3],l=t[4],f=t[5],u=t[6],h=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*r+l*n,e[1]=i*r+f*n,e[2]=s*r+u*n,e[3]=c*r+h*n,e[4]=l*r-a*n,e[5]=f*r-i*n,e[6]=u*r-s*n,e[7]=h*r-c*n,e}});var nx=pe((wL,ox)=>{ox.exports=nM;function nM(e,t,o){var n,r,a,i=o[0],s=o[1],c=o[2],l=Math.sqrt(i*i+s*s+c*c);return Math.abs(l)<1e-6?null:(l=1/l,i*=l,s*=l,c*=l,n=Math.sin(t),r=Math.cos(t),a=1-r,e[0]=i*i*a+r,e[1]=s*i*a+c*n,e[2]=c*i*a-s*n,e[3]=0,e[4]=i*s*a-c*n,e[5]=s*s*a+r,e[6]=c*s*a+i*n,e[7]=0,e[8]=i*c*a+s*n,e[9]=s*c*a-i*n,e[10]=c*c*a+r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e)}});var ax=pe((_L,rx)=>{rx.exports=rM;function rM(e,t,o){var n=t[0],r=t[1],a=t[2],i=t[3],s=n+n,c=r+r,l=a+a,f=n*s,u=n*c,h=n*l,p=r*c,v=r*l,d=a*l,m=i*s,g=i*c,y=i*l;return e[0]=1-(p+d),e[1]=u+y,e[2]=h-g,e[3]=0,e[4]=u-y,e[5]=1-(f+d),e[6]=v+m,e[7]=0,e[8]=h+g,e[9]=v-m,e[10]=1-(f+p),e[11]=0,e[12]=o[0],e[13]=o[1],e[14]=o[2],e[15]=1,e}});var sx=pe((kL,ix)=>{ix.exports=aM;function aM(e,t){return e[0]=t[0],e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=t[1],e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=t[2],e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var lx=pe((ML,cx)=>{cx.exports=iM;function iM(e,t){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=t[0],e[13]=t[1],e[14]=t[2],e[15]=1,e}});var hx=pe((EL,fx)=>{fx.exports=sM;function sM(e,t){var o=Math.sin(t),n=Math.cos(t);return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=n,e[6]=o,e[7]=0,e[8]=0,e[9]=-o,e[10]=n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var dx=pe((SL,ux)=>{ux.exports=cM;function cM(e,t){var o=Math.sin(t),n=Math.cos(t);return e[0]=n,e[1]=0,e[2]=-o,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=o,e[9]=0,e[10]=n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var vx=pe((AL,px)=>{px.exports=lM;function lM(e,t){var o=Math.sin(t),n=Math.cos(t);return e[0]=n,e[1]=o,e[2]=0,e[3]=0,e[4]=-o,e[5]=n,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var gx=pe((TL,mx)=>{mx.exports=fM;function fM(e,t){var o=t[0],n=t[1],r=t[2],a=t[3],i=o+o,s=n+n,c=r+r,l=o*i,f=n*i,u=n*s,h=r*i,p=r*s,v=r*c,d=a*i,m=a*s,g=a*c;return e[0]=1-u-v,e[1]=f+g,e[2]=h-m,e[3]=0,e[4]=f-g,e[5]=1-l-v,e[6]=p+d,e[7]=0,e[8]=h+m,e[9]=p-d,e[10]=1-l-u,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var yx=pe((LL,xx)=>{xx.exports=hM;function hM(e,t,o,n,r,a,i){var s=1/(o-t),c=1/(r-n),l=1/(a-i);return e[0]=a*2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a*2*c,e[6]=0,e[7]=0,e[8]=(o+t)*s,e[9]=(r+n)*c,e[10]=(i+a)*l,e[11]=-1,e[12]=0,e[13]=0,e[14]=i*a*2*l,e[15]=0,e}});var wx=pe((zL,bx)=>{bx.exports=uM;function uM(e,t,o,n,r){var a=1/Math.tan(t/2),i=1/(n-r);return e[0]=a/o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(r+n)*i,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*r*n*i,e[15]=0,e}});var kx=pe((CL,_x)=>{_x.exports=dM;function dM(e,t,o,n){var r=Math.tan(t.upDegrees*Math.PI/180),a=Math.tan(t.downDegrees*Math.PI/180),i=Math.tan(t.leftDegrees*Math.PI/180),s=Math.tan(t.rightDegrees*Math.PI/180),c=2/(i+s),l=2/(r+a);return e[0]=c,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=l,e[6]=0,e[7]=0,e[8]=-((i-s)*c*.5),e[9]=(r-a)*l*.5,e[10]=n/(o-n),e[11]=-1,e[12]=0,e[13]=0,e[14]=n*o/(o-n),e[15]=0,e}});var Ex=pe((NL,Mx)=>{Mx.exports=pM;function pM(e,t,o,n,r,a,i){var s=1/(t-o),c=1/(n-r),l=1/(a-i);return e[0]=-2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+o)*s,e[13]=(r+n)*c,e[14]=(i+a)*l,e[15]=1,e}});var Ax=pe((RL,Sx)=>{var vM=y1();Sx.exports=mM;function mM(e,t,o,n){var r,a,i,s,c,l,f,u,h,p,v=t[0],d=t[1],m=t[2],g=n[0],y=n[1],b=n[2],k=o[0],w=o[1],_=o[2];return Math.abs(v-k)<1e-6&&Math.abs(d-w)<1e-6&&Math.abs(m-_)<1e-6?vM(e):(f=v-k,u=d-w,h=m-_,p=1/Math.sqrt(f*f+u*u+h*h),f*=p,u*=p,h*=p,r=y*h-b*u,a=b*f-g*h,i=g*u-y*f,p=Math.sqrt(r*r+a*a+i*i),p?(p=1/p,r*=p,a*=p,i*=p):(r=0,a=0,i=0),s=u*i-h*a,c=h*r-f*i,l=f*a-u*r,p=Math.sqrt(s*s+c*c+l*l),p?(p=1/p,s*=p,c*=p,l*=p):(s=0,c=0,l=0),e[0]=r,e[1]=s,e[2]=f,e[3]=0,e[4]=a,e[5]=c,e[6]=u,e[7]=0,e[8]=i,e[9]=l,e[10]=h,e[11]=0,e[12]=-(r*v+a*d+i*m),e[13]=-(s*v+c*d+l*m),e[14]=-(f*v+u*d+h*m),e[15]=1,e)}});var Lx=pe((OL,Tx)=>{Tx.exports=gM;function gM(e){return"mat4("+e[0]+", "+e[1]+", "+e[2]+", "+e[3]+", "+e[4]+", "+e[5]+", "+e[6]+", "+e[7]+", "+e[8]+", "+e[9]+", "+e[10]+", "+e[11]+", "+e[12]+", "+e[13]+", "+e[14]+", "+e[15]+")"}});var rc=pe((PL,zx)=>{zx.exports={create:Tg(),clone:zg(),copy:Ng(),identity:y1(),transpose:Pg(),invert:Fg(),adjoint:Gg(),determinant:qg(),multiply:Bg(),translate:Ug(),scale:Vg(),rotate:Yg(),rotateX:Qg(),rotateY:Jg(),rotateZ:tx(),fromRotation:nx(),fromRotationTranslation:ax(),fromScaling:sx(),fromTranslation:lx(),fromXRotation:hx(),fromYRotation:dx(),fromZRotation:vx(),fromQuat:gx(),frustum:yx(),perspective:wx(),perspectiveFromFieldOfView:kx(),ortho:Ex(),lookAt:Ax(),str:Lx()}});var Rx=pe((IL,Nx)=>{"use strict";var Cx=Sg(),fn=rc(),Gs=or(),xM=3e3,Mh="high",b1,Sl=.36,Al=13.64,ac=Gs.C.hallEnd-.01,Tl=Gs.C.z0+.01,yM=.356,bM=13.644,wM=Gs.C.hallEnd-.006,_M=Gs.C.z0+.006,kM=.12,Sh=4,ic=e=>hr[e]&&hr[e].cy||Sh,w1=.26,MM=5.6,EM=7,hr=[{side:"right",z:34.5},{side:"right",z:23.5},{side:"left",z:23.5},{side:"end",z:ac},{side:"left",z:34.5},{side:"right",z:14.6},{side:"left",z:14.6,maxW:3.7,maxH:3.7},{side:"corridor",x:Gs.PAINTING_X[0],cy:3,maxW:3.3,maxH:3.73},{side:"corridor",x:Gs.PAINTING_X[1],cy:3,maxW:3.3,maxH:3.73},{side:"corridor",x:Gs.PAINTING_X[2],cy:3,maxW:3.3,maxH:3.73}];function SM(e,t){let o=t&&t.maxH||MM,n=t&&t.maxW||EM,r=Math.min(o,n/e);return{width:r*e,height:r}}function AM(e,t,o){let n=hr[o],r=[],a=ic(o)-t/2;return n.side==="left"?(fn.fromTranslation(r,[Sl,a,n.z+e/2]),fn.rotateY(r,r,Math.PI/2)):n.side==="right"?(fn.fromTranslation(r,[Al,a,n.z-e/2]),fn.rotateY(r,r,-Math.PI/2)):n.side==="corridor"?fn.fromTranslation(r,[n.x-e/2,a,Tl]):(fn.fromTranslation(r,[7+e/2,a,ac]),fn.rotateY(r,r,Math.PI)),fn.scale(r,r,[e,t,kM]),r}function TM(e,t,o){let n=hr[o],r=[],a=ic(o)-t/2;return n.side==="left"?(fn.fromTranslation(r,[Sl,a,n.z+e/2]),fn.rotateY(r,r,Math.PI/2)):n.side==="right"?(fn.fromTranslation(r,[Al,a,n.z-e/2]),fn.rotateY(r,r,-Math.PI/2)):n.side==="corridor"?fn.fromTranslation(r,[n.x-e/2,a,Tl]):(fn.fromTranslation(r,[7+e/2,a,ac]),fn.rotateY(r,r,Math.PI)),r}function LM(e,t,o){let n=hr[o],r=[],a=ic(o)-t/2-w1-.38;return n.side==="left"?(fn.fromTranslation(r,[yM,a,n.z+e/2]),fn.rotateY(r,r,Math.PI/2)):n.side==="right"?(fn.fromTranslation(r,[bM,a,n.z-e/2]),fn.rotateY(r,r,-Math.PI/2)):n.side==="corridor"?fn.fromTranslation(r,[n.x-e/2,a,_M]):(fn.fromTranslation(r,[7+e/2,a,wM]),fn.rotateY(r,r,Math.PI)),fn.scale(r,r,[2,2,2]),r}function zM(e,t,o){let n=hr[o],r=ic(o)-t/2-w1-.38;return n.side==="left"?[Sl+.55,r,n.z]:n.side==="right"?[Al-.55,r,n.z]:n.side==="corridor"?[n.x,r,Tl+.55]:[7,r,ac-.55]}var El=.42;function Eh(e,t,o,n,r,a){return[t[0]*n,t[1]*n,t[2]*n,0,0,r,0,0,o[0]*a,o[1]*a,o[2]*a,0,e[0],e[1],e[2],1]}function CM(e,t,o){let n=hr[o],r,a,i;n.side==="left"?(r=[Sl,n.z],a=[0,0,1],i=[1,0,0]):n.side==="right"?(r=[Al,n.z],a=[0,0,1],i=[-1,0,0]):n.side==="corridor"?(r=[n.x,Tl],a=[1,0,0],i=[0,0,1]):(r=[7,ac],a=[1,0,0],i=[0,0,-1]);let s=ic(o)+t/2+w1+.3,c=Math.min(2.4,Math.max(.9,e*.55)),l=(p,v)=>[r[0]+i[0]*p,v,r[1]+i[2]*p],f=[.075,.062,.05],u=[{fixmodel:Eh(l(.014,s),a,i,.1,.13,.028),fixcol:f,fixglow:0},{fixmodel:Eh(l(El/2,s),a,i,.02,.02,El),fixcol:f,fixglow:0},{fixmodel:Eh(l(El,s),a,i,c,.034,.05),fixcol:f,fixglow:0},{fixmodel:Eh(l(El-.012,s-.019),a,i,c*.94,.006,.028),fixcol:f,fixglow:1}],h=l(El,s-.02);return{fixtures:u,light:{c:[h[0],h[1],h[2],1],d:[a[0],a[1],a[2],c/2]}}}Nx.exports=(e,t)=>{let o=[],n=[],r=a=>{let i=a.image_id;if(!hr[i])return;let{width:s,height:c}=SM(a.aspect,hr[i]),l=CM(s,c,i);t&&t.lights&&i<t.lights.length&&(t.lights[i]=l.light),o.push({...a,fixtures:l.fixtures,side:hr[i].side,model:AM(s,c,i),framemodel:TM(s,c,i),framesize:[s,c],textmodel:LM(s,c,i),text:a.textGen(s),width:s,height:c,title:a.title,description:a.description,medium:a.medium,slug:a.slug,visit:a.visit,size:a.size,plaquePosition:zM(s,c,i),paintingPosition:hr[i].side==="left"?[Sl+.05,Sh,hr[i].z]:hr[i].side==="right"?[Al-.05,Sh,hr[i].z]:hr[i].side==="corridor"?[hr[i].x,ic(i),Tl+.05]:[7,Sh,ac-.05],textGen:null})};return Cx.fetch(e,hr.length,Mh,r,()=>{}),{update:()=>{n=o,n.forEach(a=>{Cx.load(e,a,Mh)}),Mh="low",b1&&clearTimeout(b1),b1=setTimeout(()=>{Mh="high"},xM)},batch:()=>n,interactables:()=>n.map((a,i)=>({side:a.side,width:a.width,index:i,title:a.title,description:a.description,medium:a.medium,slug:a.slug,visit:a.visit,size:a.size,plaquePosition:a.plaquePosition,paintingPosition:a.paintingPosition}))}}});var Fx=pe((FL,Ix)=>{"use strict";var NM=d1(),Ox=Ar(),Px=[[-.02,.125],[-.02,.15],[.035,.15],[.07,.12],[.07,.17],[.185,.17],[.185,.19],[.215,.19],[.26,.03]];function RM(){let e=[[0,0],[1,0],[1,1],[0,1]],t=[];Px.forEach(([n,r])=>{e.forEach(([a,i])=>t.push([a,i,n,r]))});let o=[];for(let n=0;n<Px.length-1;n++)for(let r=0;r<4;r++){let a=(r+1)%4,i=n*4+r,s=n*4+a,c=(n+1)*4+r,l=(n+1)*4+a;o.push(i,s,l,i,l,c)}return{verts:t,elems:o}}var OM=`#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 fsize;
uniform mat4 view;
uniform float night;
varying vec2 v_l;
varying vec3 v_vpos;

float sst(float e0, float e1, float x) {
	float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
	return t * t * (3.0 - 2.0 * t);
}

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.x, p.y, p.x) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
	           mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}

// soft ellipse with a domed height
float disc(vec2 p, vec2 r, float aa) {
	vec2 q = p / r;
	float d = length(q);
	float k = aa / min(r.x, r.y);
	float cov = sst(1.0 + k, 1.0 - k, d);
	return cov * (sqrt(clamp(1.0 - d * d, 0.0, 1.0)) * 0.8 + 0.2);
}

// fan shaped palmette growing along +y from the origin
float palmette(vec2 p, float R, float aa) {
	float r = length(p) + 0.00001;
	float ang = atan(p.x, p.y + 0.00001);
	float Rt = R * (0.5 + 0.5 * abs(cos(ang * 5.0)));
	float cov = sst(0.0, aa, Rt - r) * sst(1.32, 1.22, abs(ang));
	float h = clamp((1.0 - r / Rt) * 1.6, 0.0, 1.0) * 0.75 + 0.25;
	float boss = sst(0.012 + aa, 0.012, r);
	return max(cov * h, boss);
}

void main() {
	float px = max(fwidth(v_l.x) + fwidth(v_l.y), 0.0001);
	float aa = clamp(px * 1.3, 0.0007, 0.02);
	float stipFade = 1.0 - sst(0.002, 0.005, px);

	float sdx = max(-v_l.x, v_l.x - fsize.x);
	float sdy = max(-v_l.y, v_l.y - fsize.y);

	float h = 0.0;
	float g = 1.0;

	if (sdx > 0.0 && sdy > 0.0) {
		// ---------------- CORNER ROSETTE BLOCK ----------------
		vec2 q = vec2(sdx, sdy) - 0.13;
		float r = length(q) + 0.00001;
		float ang = atan(q.y, q.x);
		float Rt = 0.1 * (0.55 + 0.45 * abs(cos(ang * 4.0)));
		float ros = sst(0.0, aa, Rt - r) * (clamp((1.0 - r / Rt) * 1.5, 0.0, 1.0) * 0.7 + 0.3);
		float boss = sst(0.028 + aa, 0.028, r);
		float ra = fract(ang / 6.2831853 * 12.0) - 0.5;
		float beads = disc(vec2(ra * 0.06, r - 0.112), vec2(0.0125), aa) * step(0.09, r);
		h = max(max(ros, boss), beads * 0.9);
		float st = step(0.78, hash21(floor(vec2(sdx, sdy) / 0.004))) * stipFade;
		g = mix(0.18 + 0.25 * st, 1.0, sst(0.02, 0.1, h));
	} else {
		float a;
		float s;
		if (sdx > sdy) { a = sdx; s = v_l.y; } else { a = sdy; s = v_l.x; }
		float st = step(0.78, hash21(floor(vec2(s, a) / 0.004))) * stipFade;

		if (a < 0.035) {
			// ---------------- BEAD AND REEL ----------------
			float pA = 0.04;
			float bead = disc(vec2((fract(s / pA) - 0.5) * pA, a - 0.0075), vec2(0.0165), aa);
			float reel = disc(vec2((fract(s / pA + 0.5) - 0.5) * pA, a - 0.0075), vec2(0.006, 0.0165), aa);
			float zA = max(bead, reel * 0.8);
			h = 0.25 + 0.7 * zA;
			g = mix(0.18 + 0.25 * st, 1.0, sst(0.02, 0.1, zA));
		} else if (a < 0.07) {
			// ---------------- TWISTED ROPE COVE ----------------
			float rope = 0.5 + 0.5 * sin((s + a * 3.0) * 6.2831853 / 0.03);
			h = 0.2 + 0.55 * rope;
			g = 0.65;
		} else if (a < 0.185) {
			// ---------------- PALMETTE AND VINE FRIEZE ----------------
			float P = 0.23;
			float xa = (fract(s / P) - 0.5) * P;
			float xb = (fract(s / P + 0.5) - 0.5) * P;
			float pa = palmette(vec2(xa, a - 0.085), 0.078, aa);
			float pb = palmette(vec2(xb, 0.172 - a), 0.062, aa);
			float aStem = 0.1275 + 0.022 * sin(s / P * 6.2831853);
			float stem = sst(0.0045 + aa, 0.0025, abs(a - aStem));
			float sg = sign(sin(s / P * 12.5663706));
			float dots = disc(vec2((fract(s / P * 2.0 + 0.25) - 0.5) * P * 0.5, a - 0.1275 - 0.036 * sg), vec2(0.007), aa);
			float hC = max(max(pa, pb), max(stem * 0.7, dots * 0.85));
			h = hC;
			g = mix(0.18 + 0.25 * st, 1.0, sst(0.02, 0.1, hC));
		} else if (a < 0.215) {
			// ---------------- EGG AND DART ----------------
			float pD = 0.045;
			float egg = disc(vec2((fract(s / pD) - 0.5) * pD, a - 0.2), vec2(0.0185, 0.0125), aa);
			float dx = (fract(s / pD + 0.5) - 0.5) * pD;
			float dart = sst(0.0, aa, 0.0045 * (1.0 - abs(a - 0.2) / 0.014) - abs(dx)) * step(abs(a - 0.2), 0.014);
			float hD = max(egg, dart * 0.8);
			h = hD;
			g = mix(0.18 + 0.25 * st, 1.0, sst(0.02, 0.1, hD));
		} else {
			// ---------------- FLUTED OUTER SLOPE ----------------
			float rib = 0.5 + 0.5 * cos(s * 6.2831853 / 0.03);
			float prof = clamp((a - 0.215) / 0.045, 0.0, 1.0);
			h = (0.35 + 0.55 * rib) * (1.0 - 0.5 * prof);
			g = 1.0 - 0.35 * sst(0.25, 0.26, a);
		}
	}

	// far away the fine carving melts into an even gilt tone
	float fade = sst(0.012, 0.03, px);
	h = mix(h, 0.45, fade);
	g = mix(g, 0.8, fade);

	// --- lighting: flat bevel normal + embossed relief from the ornament ---
	vec3 n = normalize(cross(dFdx(v_vpos), dFdy(v_vpos)));
	if (n.z < 0.0) n = -n;
	vec2 grad = vec2(dFdx(h), dFdy(h)) * (0.006 / px);
	grad = clamp(grad, vec2(-1.5), vec2(1.5));
	n = normalize(n + vec3(-grad.x, -grad.y, 0.0) * 0.9);

	vec3 key = normalize(vec3(-0.4, 0.55, 0.75));
	vec3 v = normalize(-v_vpos);
	float diff = max(dot(n, key), 0.0);
	float nh = max(dot(n, normalize(key + v)), 0.0);

	// --- gilding: real metal, so its colour comes from what it reflects
	// (the warm lit room above, the dark floor below), with sharp
	// highlights on the raised carving ---
	float hc = clamp(h, 0.0, 1.0);
	float n1 = vnoise(v_l * 7.0) * 0.6 + vnoise(v_l * 23.0 + 5.0) * 0.4;
	// rubbed gilding on the high points and the corners, where hands
	// and dusters touch it; grime settles in the hollows
	float corner = 1.0 - smoothstep(0.0, 0.35, min(min(v_l.x + 0.26, fsize.x + 0.26 - v_l.x), min(v_l.y + 0.26, fsize.y + 0.26 - v_l.y)));
	float rub = clamp(smoothstep(0.62, 0.95, hc) * (0.45 + 0.55 * n1) + corner * 0.35 * n1, 0.0, 1.0) * (1.0 - fade);
	float bole = smoothstep(0.86, 0.97, n1) * rub * (1.0 - fade);
	float grime = (1.0 - g) * 0.6 + (1.0 - hc) * 0.25;
	float rough = clamp(0.38 + 0.22 * n1 - rub * 0.2 + grime * 0.35, 0.12, 0.9);

	vec3 F0 = mix(vec3(0.95, 0.70, 0.30), vec3(1.0, 0.84, 0.50), rub * 0.6) * mix(0.35, 1.0, hc);
	vec3 upV = normalize(view[1].xyz);
	vec3 R = reflect(-v, n);
	float ry = dot(R, upV);
	vec3 env = mix(vec3(0.07, 0.055, 0.04), vec3(0.62, 0.53, 0.40), smoothstep(-0.35, 0.55, ry));
	env += vec3(1.0, 0.9, 0.7) * pow(max(ry, 0.0), 10.0) * 0.6;
	// by night the room the gilding reflects is dark, and cold
	env *= mix(vec3(1.0), vec3(0.28, 0.32, 0.42), night);
	float spec = pow(nh, mix(110.0, 18.0, rough));
	vec3 col = F0 * (env * (1.0 - rough * 0.4) + diff * 0.62 + 0.12) + F0 * spec * (1.4 - rough);

	// red bole showing through where the gold has worn thin
	col = mix(col, vec3(0.30, 0.11, 0.05) * (0.35 + 0.5 * diff), bole * 0.55);
	// the dark recesses of the carving
	col *= mix(0.2, 1.0, g) * (1.0 - grime * 0.15);
	// a breath of dust on the upward faces of the frame
	col = mix(col, vec3(0.42, 0.38, 0.32) * (0.4 + 0.6 * diff), smoothstep(0.6, 1.0, dot(n, upV)) * 0.12);
	col *= 0.9;
	float dist = length(v_vpos);
	col *= mix(0.68, 1.0, 1.0 - sst(8.0, 55.0, dist));
	gl_FragColor = vec4(col, 1.0);
}`,PM=`
precision highp float;
uniform mat4 proj, view, model;
uniform float yScale;
uniform vec2 fsize;
attribute vec4 prof;
varying vec2 v_l;
varying vec3 v_vpos;
void main() {
	float ox = prof.x > 0.5 ? fsize.x + prof.z : -prof.z;
	float oy = prof.y > 0.5 ? fsize.y + prof.z : -prof.z;
	v_l = vec2(ox, oy);
	vec4 mpos = model * vec4(ox, oy, prof.w, 1.0);
	mpos.y *= yScale;
	vec4 vp = view * mpos;
	v_vpos = vp.xyz;
	gl_Position = proj * vp;
}`;Ix.exports=e=>{let t=NM.draw(e),o=e({frag:`#extension GL_OES_standard_derivatives : enable
	#ifdef GL_FRAGMENT_PRECISION_HIGH
	precision highp float;
	#else
	precision mediump float;
	#endif
	uniform sampler2D tex;
	uniform vec2 psize;      // the painting's size in the gallery, metres
	uniform vec2 canvasCm;   // its real size, centimetres (width, height)
	uniform float texel;     // one texel of the painting's picture
	uniform float detail;    // 1: canvas weave, varnish and relief
	uniform float yScale;    // -1 in the mirrored floor
	uniform float night, time;
	${ji().lanternGLSL()}
	varying vec3 uv;
	varying vec3 v_world;
	varying vec3 v_eye;
	varying vec3 v_lamp;
	varying vec3 v_n;
	varying vec3 v_t;
	varying vec3 v_b;

	// http://madebyevan.com/shaders/fast-rounded-rectangle-shadows/
	vec4 erf(vec4 x) {
		vec4 s = sign(x), a = abs(x);
		x = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
		x *= x;
		return s - s / (x * x);
	}
	float boxShadow(vec2 lower, vec2 upper, vec2 point, float sigma) {
		vec4 query = vec4(point - lower, point - upper);
		vec4 integral = 0.5 + 0.5 * erf(query * (sqrt(0.5) / sigma));
		return (integral.x - integral.z) * (integral.y - integral.w);
	}

	float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

	float hash2(vec2 p) {
		vec3 p3 = fract(vec3(p.x, p.y, p.x) * 0.1031);
		p3 += dot(p3, p3.yzx + 33.33);
		return fract((p3.x + p3.y) * p3.z);
	}
	float vnoise2(vec2 p) {
		vec2 i = floor(p), g = fract(p);
		g = g * g * (3.0 - 2.0 * g);
		return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), g.x),
		           mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), g.x), g.y);
	}

	// how much light the bar above reaches a point of the canvas (in
	// metres from its bottom left corner): three points along the bar,
	// falling off with distance and angle like a real lamp
	float lampAt(vec2 q) {
		float e = 0.0;
		for (int i = -1; i <= 1; i++) {
			vec3 L = vec3(psize.x * 0.5 + float(i) * min(1.1, psize.x * 0.27), psize.y + 0.56, 0.30) - vec3(q, 0.0);
			float d2 = dot(L, L) + 0.9;
			e += ((L.z + 0.25) / sqrt(d2)) / d2;
		}
		return e;
	}

	void main () {
		float frontMask = smoothstep(0.9, 1.0, uv.z);
		float paintingMask = step(0.001, uv.z);

		// the shadow on the wall: the whole frame, cast a little downwards
		// by the light above it
		vec2 pm = uv.xy * psize;
		float FW = 0.26;
		float shadowAlpha = 0.62 * boxShadow(vec2(-FW + 0.02, -FW - 0.10), psize + vec2(FW - 0.02, FW - 0.07), pm, 0.07);

		float wrapping = 0.005 * sign(uv.x-.5) * (1.-uv.z);
		float sideShading = pow(uv.z/4.0, 0.1);
		vec2 st = uv.xy - vec2(wrapping, 0.);
		vec3 col = texture2D(tex, st).rgb;

		if (paintingMask > 0.5 && frontMask > 0.0) {
			// ---- the light pool from the picture light ----
			float pool = lampAt(pm) / lampAt(psize * vec2(0.5, 0.62));
			pool = clamp(pool, 0.0, 1.8);
			float lamp = 0.88 + 0.26 * pow(pool, 0.5);

			vec3 N = v_n;
			float sheen = 0.0;
			if (detail > 0.5 && yScale > 0.0) {
				// ---- canvas weave: ~13 threads a centimetre, at its real
				// size; it melts away where a thread is smaller than a pixel
				vec2 T = st * canvasCm * 13.0;
				float fw = max(fwidth(T.x), fwidth(T.y));
				float wAmp = 1.0 - smoothstep(0.12, 0.30, fw);
				vec2 f = fract(T);
				float over = mod(floor(T.x) + floor(T.y), 2.0);
				vec2 g = vec2(cos(3.14159 * f.x) * mix(0.55, 1.0, over),
				              cos(3.14159 * f.y) * mix(1.0, 0.55, over));
				// little irregularities in the threads
				g *= 0.8 + 0.4 * fract(sin(dot(floor(T), vec2(12.9898, 78.233))) * 43758.5453);
				g *= 0.32 * wAmp;

				// ---- the paint itself. Oil is laid thin in the darks, where
				// the weave of the canvas shows through it, and thick in the
				// lights, where it stands up off the canvas and buries the weave
				float tone = luma(col);
				float body = smoothstep(0.18, 0.75, tone);
				g *= mix(1.35, 0.45, body);

				// a relief that follows the brushwork in the photograph ...
				float tx = texel * 2.0;
				float lx = luma(texture2D(tex, st + vec2(tx, 0.0)).rgb) - luma(texture2D(tex, st - vec2(tx, 0.0)).rgb);
				float ly = luma(texture2D(tex, st + vec2(0.0, tx)).rgb) - luma(texture2D(tex, st - vec2(0.0, tx)).rgb);
				g += vec2(lx, ly) * (0.9 + 0.9 * body);

				// ... the drag of the bristles: fine ridges running along each
				// stroke (across the way the tone changes), a few to the
				// centimetre, fading out where they are too small to see
				vec2 cm = st * canvasCm;
				vec2 grad = vec2(lx, ly);
				float turn = vnoise2(cm * 0.07) * 6.2831;
				vec2 along = normalize(vec2(-grad.y, grad.x) * 14.0 + vec2(cos(turn), sin(turn)));
				vec2 across = vec2(-along.y, along.x);
				vec2 sc = vec2(dot(cm, along) * 0.9, dot(cm, across) * 5.5);
				float bAmp = 1.0 - smoothstep(0.25, 0.6, max(fwidth(sc.x), fwidth(sc.y)));
				float e = 0.35;
				float b0 = vnoise2(sc);
				float bx = vnoise2(sc + vec2(0.0, e)) - b0;
				g += across * bx * (0.35 + 0.75 * body) * bAmp;

				// ... and the canvas is cloth on a stretcher, never perfectly
				// flat: it swells and dips by a hair, which is what makes the
				// light break across it
				vec2 sag = vec2(vnoise2(cm * 0.045 + 3.1), vnoise2(cm * 0.045 + 11.7)) - 0.5;
				g += sag * 0.07;

				N = normalize(v_n - v_t * g.x - v_b * g.y);

				// the tops of the threads and ridges catch the light, the
				// hollows between them hold a little shadow
				vec3 Lw = normalize(v_lamp - v_world);
				float flatL = max(dot(v_n, Lw), 0.05);
				float lit = max(dot(N, Lw), 0.0) / flatL;
				col *= mix(1.0, clamp(lit, 0.72, 1.3), 0.5);
				col *= 1.0 - 0.06 * wAmp * (1.0 - 0.6 * body) * (1.0 - abs(f.x - 0.5) * 2.0) * (1.0 - abs(f.y - 0.5) * 2.0);

				// ---- the varnish: a satin highlight of the lamp that slides
				// over the surface as you move, glossier where the paint is
				// rich and a little sunk-in (matt) in patches, as real
				// varnish dries; and at low angles the whole surface takes
				// on a faint veil of the room's light
				vec3 V = normalize(v_eye - v_world);
				vec3 H = normalize(Lw + V);
				float nh = max(dot(N, H), 0.0);
				float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
				float gloss = 0.55 + 0.45 * smoothstep(0.30, 0.70, vnoise2(cm * 0.11 + 7.3));
				sheen = (pow(nh, 90.0) * 0.10 * gloss + pow(nh, 18.0) * 0.022) * min(pool, 1.2) + fres * (0.03 + 0.03 * gloss);
				// the same highlight, tight, on the wet-looking ridges of thick paint
				sheen += pow(nh, 220.0) * 0.12 * body * gloss * min(pool, 1.2);
			}

			// ---- oil paint, not a screen: highlights roll off softly,
			// colours a touch quieter
			col = col * (1.08 - 0.12 * col);
			col = mix(vec3(luma(col)), col, 0.95);

			col *= mix(1.0, lamp, frontMask);
			col += vec3(1.0, 0.93, 0.80) * sheen * frontMask;
			// at night: the picture light low and lantern-yellow, so the
			// painting glows softly instead of shining
			vec3 paint = col;
			col *= mix(vec3(1.0), vec3(0.50, 0.47, 0.40), night);
			// and the moon, cool and soft, from the skylight
			col += paint * vec3(0.11, 0.13, 0.18) * night * frontMask;
			// and the lanterns nearby warm it
			col += paint * lanternLight(v_world, N) * 1.1 * frontMask;

			// ---- the frame's inner lip: its shadow falls on the canvas,
			// deepest along the top where the light comes from
			float lipX = min(pm.x, psize.x - pm.x) - 0.02;
			float lipTop = psize.y - pm.y - 0.02;
			float lipBot = pm.y - 0.02;
			float lip = (1.0 - 0.42 * (1.0 - smoothstep(0.0, 0.07, lipTop)))
			          * (1.0 - 0.22 * (1.0 - smoothstep(0.0, 0.03, lipX)))
			          * (1.0 - 0.12 * (1.0 - smoothstep(0.0, 0.015, lipBot)));
			col *= mix(1.0, lip, frontMask);
		}

		col *= mix(sideShading, 1., frontMask);
		gl_FragColor = mix(vec4(0.,0.,0.,shadowAlpha), vec4(col,1.), paintingMask);
	}`,vert:`
	precision highp float;
	uniform mat4 proj, view, model;
	uniform float yScale;
	uniform vec2 psize;
	attribute vec3 pos;
	varying vec3 uv;
	varying vec3 v_world;
	varying vec3 v_eye;
	varying vec3 v_lamp;
	varying vec3 v_n;
	varying vec3 v_t;
	varying vec3 v_b;
	void main () {
		vec3 p = pos;
		// the shadow quad reaches out past the frame (0.5 m all round)
		vec2 e = step(1.05, p.xy) - step(p.xy, vec2(-0.05));
		p.xy += e * (0.5 / psize - 0.1);
		uv = p;
		vec4 mpos = model * vec4(p, 1);
		v_world = mpos.xyz;
		// the canvas's own directions in the room
		v_n = normalize((model * vec4(0.0, 0.0, 1.0, 0.0)).xyz);
		v_t = normalize((model * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
		v_b = normalize((model * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
		// the picture light's bar (see placement.js: 0.30 m above the
		// frame, 0.42 m out from the wall)
		v_lamp = (model * vec4(0.5, 1.0 + 0.56 / psize.y, 0.42 / 0.12, 1.0)).xyz;
		vec3 t = view[3].xyz;
		v_eye = -vec3(dot(view[0].xyz, t), dot(view[1].xyz, t), dot(view[2].xyz, t));
		mpos.y *= yScale;
		gl_Position = proj * view * mpos;
	}`,attributes:{pos:[0,0,1,1,0,1,0,1,1,1,1,1,0,0,0,1,0,0,0,1,0,1,1,0,-.1,-.1,0,1.1,-.1,0,-.1,1.1,0,1.1,1.1,0]},elements:[0,1,2,3,2,1,1,0,5,4,5,0,3,1,7,5,7,1,0,2,4,6,4,2,8,9,4,5,4,9,9,11,5,7,5,11,11,10,7,6,7,10,10,8,6,4,6,8],uniforms:{model:e.prop("model"),tex:e.prop("tex"),psize:e.prop("framesize"),canvasCm:(i,s)=>s.size?[s.size[1],s.size[0]]:[61,91],texel:1/(Ox.isPhone?1024:2048),detail:()=>Ox.post===0?0:1},blend:{enable:!0,func:{srcRGB:"src alpha",srcAlpha:"one minus src alpha",dstRGB:"one minus src alpha",dstAlpha:1},color:[0,0,0,0]}}),n=RM(),r=e({frag:OM,vert:PM,attributes:{prof:n.verts},elements:n.elems,uniforms:{model:e.prop("framemodel"),fsize:e.prop("framesize")},cull:{enable:!1},blend:{enable:!1}}),a=e({frag:`#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec3 fixcol;
uniform float fixglow;
varying vec3 v_vpos;
void main() {
	vec3 n = normalize(cross(dFdx(v_vpos), dFdy(v_vpos)));
	if (n.z < 0.0) n = -n;
	vec3 key = normalize(vec3(-0.35, 0.65, 0.70));
	vec3 col = fixcol * (0.40 + 0.90 * max(dot(n, key), 0.0));
	col = mix(col, vec3(1.0, 0.88, 0.62), fixglow);
	gl_FragColor = vec4(col, 1.0);
}`,vert:`
precision highp float;
uniform mat4 proj, view, model;
uniform float yScale;
attribute vec3 pos;
varying vec3 v_vpos;
void main() {
	vec4 mpos = model * vec4(pos, 1.0);
	mpos.y *= yScale;
	vec4 vp = view * mpos;
	v_vpos = vp.xyz;
	gl_Position = proj * vp;
}`,attributes:{pos:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},elements:[0,1,2,0,2,3,4,5,6,4,6,7,0,1,5,0,5,4,2,3,7,2,7,6,0,3,7,0,7,4,1,2,6,1,6,5],uniforms:{model:e.prop("fixmodel"),fixcol:e.prop("fixcol"),fixglow:e.prop("fixglow")},cull:{enable:!1},blend:{enable:!1}});return function(i){o(i),r(i);let s=[];i.forEach(c=>{c.fixtures&&s.push(...c.fixtures)}),s.length&&a(s),t(i)}}});var Ah=pe((DL,Dx)=>{"use strict";var wi=[-90,0,0],_1=16,k1=27.5,M1=11.6;Dx.exports={O:wi,W:_1,L:k1,RIDGE:M1,BOX:[wi[0]-.8,0,wi[2]-11.5,wi[0]+_1+.8,M1+.5,wi[2]+k1+.8],AIR_BOX:[wi[0],0,wi[2],wi[0]+_1,M1,wi[2]+k1]}});var Lh=pe((GL,jx)=>{"use strict";var{A:ar}=ta(),{C:Sn}=or(),{DOOR:sc}=qi(),Xn=bi(),cc=Ah(),qx=Sn.hallEnd+.35,Hx={arch:[13.6,0,ar.zc-ar.arch.r-.3,14.4,ar.arch.spring+ar.arch.r+.3,ar.zc+ar.arch.r+.3],mouth:[13.3,0,Sn.z0-.3,14.3,8.2,Sn.z1+.3],stair:[-.5,0,Xn.SURR.z0-.2,.5,Xn.SURR.top+.3,Xn.SURR.z1+.2],door:[sc.x0-.4,0,-.5,sc.x1+.4,sc.top+.4,.5],windows:[15.6,.4,Sn.z1-.2,36.9,6.4,Sn.z1+.9],farDoor:[Sn.x1-.2,0,Sn.zc-sc.r-.4,Sn.x1+.9,sc.top+.4,Sn.zc+sc.r+.4]},_i={court:[ar.x0-.4,0,ar.z0-.3,ar.x1+.3,ar.domeTop+.5,ar.z1+.3],stair:[Xn.C.x-Xn.R-2.6,0,Xn.C.z-Xn.R-1.5,.5,15.6,Xn.C.z+Xn.R+1.5],street:[-60,-1,-140,74,60,.6],garden:[10,-1,Sn.z1,46,60,Sn.z1+110],florence:[Sn.x1,-1,Sn.zc-30,Sn.x1+80,60,Sn.zc+30],studio:cc.BOX},IM=[[0,0,0,14,0,qx],[13.6,0,Sn.z0,Sn.x1+.4,0,Sn.z1],[ar.x0-.4,0,ar.z0,ar.x1,0,ar.z1],[Xn.C.x-Xn.R-2.6,0,Xn.C.z-Xn.R,.4,0,Xn.C.z+Xn.R],[cc.BOX[0],0,cc.BOX[2],cc.BOX[3],0,cc.BOX[5]]],FM={hall:{court:["arch"],stair:["stair"],street:["door"],garden:["mouth","windows"],florence:["mouth","farDoor"]},wing:{court:["mouth","arch"],stair:["mouth","stair"],street:["mouth","door"],garden:["windows"],florence:["farDoor"]},court:{stair:["arch","stair"],street:["arch","door"],garden:["arch","mouth","windows"],florence:["arch","mouth","farDoor"]},stair:{court:["stair","arch"],street:["stair","door"],garden:["stair","mouth","windows"],florence:["stair","mouth","farDoor"]}},Cl=new Float64Array(24),Oa=[7,2,2],Bx=0,ki="out",Th=!0;try{/[?&]nocull\b/.test(location.search)&&(Th=!1)}catch(e){}var Ll={court:!0,stair:!0,street:!0,garden:!0,florence:!0,studio:!1},zl={court:!0,stair:!0,street:!0,garden:!0,florence:!0,studio:!1},Gx=!0;function DM(e){let t=s=>[e[s],e[4+s],e[8+s],e[12+s]],o=t(0),n=t(1),r=t(2),a=t(3),i=(s,c,l,f)=>{for(let u=0;u<4;u++)Cl[s*4+u]=c[u]+l*f[u]};i(0,a,1,o),i(1,a,-1,o),i(2,a,1,n),i(3,a,-1,n),i(4,a,1,r),i(5,a,-1,r)}function Xi(e,t){if(!Th)return!0;let o=t?-e[4]:e[1],n=t?-e[1]:e[4];for(let r=0;r<6;r++){let a=Cl[r*4],i=Cl[r*4+1],s=Cl[r*4+2],c=Cl[r*4+3],l=a>0?e[3]:e[0],f=i>0?n:o,u=s>0?e[5]:e[2];if(a*l+i*f+s*u+c<0)return!1}return!0}var E1=(e,t)=>Oa[0]>e[0]-t&&Oa[0]<e[3]+t&&Oa[2]>e[2]-t&&Oa[2]<e[5]+t;function GM(e){if(E1(e,.6))return null;let t=1/0,o=-1/0;for(let n=0;n<4;n++){let r=(n&1?e[3]:e[0])-Oa[0],a=(n&2?e[5]:e[2])-Oa[2],i=Math.atan2(r,a)-Bx;i-=Math.round(i/(2*Math.PI))*2*Math.PI,t=Math.min(t,i),o=Math.max(o,i)}return o-t>Math.PI?null:[t,o]}function $x(e,t,o){let n=-Math.PI,r=Math.PI,a=i=>{let s=GM(i);return s?(n=Math.max(n,s[0]-.03),r=Math.min(r,s[1]+.03),n<=r):!0};for(let i of e){let s=Hx[i];if(!E1(s,.6)&&(!Xi(s,o)||!a(s)))return!1}return Xi(t,o)&&a(t)}function $M(){let e=Oa[0],t=Oa[2],o=cc.BOX;return e>o[0]&&e<o[3]&&t>o[2]&&t<o[5]?"studio":e<0&&t>Xn.C.z-Xn.R-1.5&&e>Xn.C.x-Xn.R-2.6?"stair":e>14.1&&t>ar.z0-.3&&t<ar.z1+.3&&e<ar.x1+.3?"court":e>13.9&&t>Sn.z0-.4&&t<Sn.z1+.1&&e<Sn.x1+.3?"wing":e>=0&&e<=14.1&&t>.3&&t<qx?"hall":"out"}var qM={PORTAL:Hx,ROOM:_i,update(e,t,o){let n=new Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let i=0;for(let s=0;s<4;s++)i+=t[s*4+a]*e[r*4+s];n[r*4+a]=i}DM(n),Oa[0]=o[0],Oa[1]=o[1],Oa[2]=o[2],Bx=Math.atan2(-e[2],-e[10]),ki=$M();for(let r in _i){if(r==="studio"||ki==="studio"){Ll[r]=zl[r]=r==="studio"&&ki==="studio";continue}if(!Th||ki==="out"||ki===r||E1(_i[r],.3))Ll[r]=Xi(_i[r],!1)||ki===r,zl[r]=Xi(_i[r],!0)||ki===r;else{let a=FM[ki][r];Ll[r]=a?$x(a,_i[r],!1):Xi(_i[r],!1),zl[r]=a?$x(a,_i[r],!0):Xi(_i[r],!0)}}Gx=!Th||IM.some(r=>Xi(r,!1))},get zone(){return ki},room(e,t){return t?zl[e]:Ll[e]},box(e,t,o){return o&&!(t?zl[o]:Ll[o])?!1:Xi(e,t)},get floor(){return Gx}};jx.exports=qM});var Wx=pe(($L,Ux)=>{"use strict";var HM=h1(),BM=Lh();function jM(e){let t=new DataView(e);if(String.fromCharCode(t.getUint8(0),t.getUint8(1),t.getUint8(2),t.getUint8(3))!=="STAT")throw new Error("Not a statue file");let n=t.getUint32(4,!0),r=t.getUint32(8,!0),a=[],i=[];for(let u=0;u<3;u++)a.push(t.getFloat32(12+u*4,!0)),i.push(t.getFloat32(24+u*4,!0));let s=36,c=new Uint16Array(e,s,n*3);s+=n*6;let l=new Uint16Array(e,s,r);s+=r*2;let f=new Int8Array(e,s,n*3);return{nV:n,nI:r,mn:a,sz:i,pos:c,idx:l,nrm:f}}Ux.exports=(e,t)=>{let o=[],n=[],r=[],a=[],i=null,s=t.statues.length,c=[],l=(u,h)=>{let p=o.length/3,v=h.height*.75,d=h.base!==void 0?h.base:t.pedestalTop;c.push({offset:a.length,count:u.nI,box:[h.x-v,d-.1,h.z-v,h.x+v,d+h.height+.2,h.z+v]});let m=h.height,g=Math.cos(h.yaw),y=Math.sin(h.yaw),b=h.base!==void 0?h.base:t.pedestalTop;for(let k=0;k<u.nV;k++){let w=(u.mn[0]+u.pos[k*3]/65535*u.sz[0])*m,_=(u.mn[1]+u.pos[k*3+1]/65535*u.sz[1])*m,S=(u.mn[2]+u.pos[k*3+2]/65535*u.sz[2])*m;o.push(h.x+g*w+y*S,b+_,h.z-y*w+g*S);let G=u.nrm[k*3]/127,R=u.nrm[k*3+1]/127,q=u.nrm[k*3+2]/127;n.push(g*G+y*q,R,-y*G+g*q),r.push(h.mat||1,0,0)}for(let k=0;k<u.nI;k++)a.push(p+u.idx[k])},f=()=>{a.length!==0&&(i=HM(e,{position:o,normal:n,mat:r,elements:a,lights:t.lights,get viewer(){return t.viewer}},!1,!0))};return t.statues.forEach(u=>{fetch("res/"+u.file).then(h=>{if(!h.ok)throw new Error("Could not load "+u.file);return h.arrayBuffer()}).then(h=>l(jM(h),u)).catch(h=>console.error(h)).then(()=>{--s===0&&f()})}),function(u){if(!i)return;let h=!!(u&&u.reflected),p=c.filter(v=>BM.box(v.box,h));p.length&&i(p)}}});var ny=pe((qL,A1)=>{"use strict";var UM=Ns(),In=1.29032,qs=[9.2968,2,5.9],WM=[[.767398,.00185,-.10827],[.010515,.769952,.087681],[-.107774,.08829,-.762374]],zh=2147.64,Vx=725,Xx=1288,Yx=1450,Kx=2576,jr=-5.197,Bs=3.865,Yi=10.135,js=-14.679,Nl=-30.229,Rl=7.232,Qx=-45.713,lc=17.1*In,Hs=16.6*In,Ol=16.6*In,Zx=[6.9,17.1],Ch=[2.95,16.6],VM=1.6,XM=0,YM=1,Jx=2,S1=3,ey=4,ty=5,KM=6;function QM(){let e=[],t=[],o=[],n=[],r=UM.createBuilder(e,t,o,n),a=(l,f,u,h,p,v,d=1,m=1)=>{let g=[];for(let y=0;y<=d;y++){let b=[];for(let k=0;k<=m;k++){let w=[l[0]+f[0]*y/d+u[0]*k/m,l[1]+f[1]*y/d+u[1]*k/m,l[2]+f[2]*y/d+u[2]*k/m],_=v(w);b.push(r.vert(w,h,[p,_[0],_[1]]))}g.push(b)}for(let y=0;y<d;y++)for(let b=0;b<m;b++)r.tri(g[y][b],g[y+1][b],g[y][b+1]),r.tri(g[y+1][b],g[y+1][b+1],g[y][b+1])},i=l=>f=>[(qs[2]-f[2])/In-l,f[1]/In];a([-60,0,-.36],[130,0,0],[0,0,-140],[0,1,0],XM,l=>[l[0]/In,l[2]/In],13,14),a([Bs,0,jr],[0,0,js-jr],[0,lc,0],[1,0,0],YM,i(8.6),6,6),a([-40,0,jr],[Bs+40,0,0],[0,lc,0],[0,0,1],Jx,l=>[(Bs-l[0])/In,l[1]/In],8,4),a([-40,0,-.36],[0,0,jr+.36],[0,lc,0],[1,0,0],Jx,l=>[-l[2]/In,l[1]/In]),a([Yi,0,-80],[0,0,jr+80],[0,Hs,0],[-1,0,0],ey,i(8.6),12,6),a([Yi,0,jr],[60,0,0],[0,Hs,0],[0,0,1],ty,l=>[(l[0]-Yi)/In,l[1]/In],8,4),a([70,0,jr],[0,0,-.36-jr],[0,Hs,0],[-1,0,0],ty,l=>[-l[2]/In,l[1]/In]);let s=l=>[(l[0]-qs[0])/In+4.18,l[1]/In];a([-20,0,Nl],[Rl+20,0,0],[0,Ol,0],[0,0,1],S1,s,8,6),a([Rl,0,Nl],[0,0,Qx-Nl],[0,Ol,0],[1,0,0],S1,i(28),4,4),a([Rl,0,Qx],[Yi-Rl,0,0],[0,Hs,0],[0,0,1],ey,l=>[(l[0]-qs[0])/In,l[1]/In],2,4),a([-20,0,js],[0,0,Nl-js],[0,Ol,0],[1,0,0],S1,i(16),4,4);let c=(l,f,u,h)=>a(l,f,u,h,KM,()=>[0,0],4,4);return c([-300,-20,-300],[600,0,0],[0,320,0],[0,0,1]),c([-300,300,-300],[600,0,0],[0,0,300],[0,-1,0]),c([-300,-20,0],[0,0,-300],[0,320,0],[1,0,0]),c([300,-20,-300],[0,0,300],[0,320,0],[-1,0,0]),{position:e,normal:t,elements:o,attr:n}}function $s(e,t,o,n){let r=e.texture({data:[[n]],...o,min:"linear",mag:"linear"});return fetch(t).then(a=>{if(!a.ok)throw new Error("Could not load "+t);return a.blob()}).then(a=>createImageBitmap(a)).then(a=>{r({data:a,...o,min:"mipmap",mipmap:"nice",mag:"linear"})}).catch(a=>console.error(a)),r}var Pa=e=>"vec3("+e.map(t=>t.toFixed(4)).join(", ")+")",ZM=[[[-.35,0,-.35],[14.35,9.2,50]],[[-40,0,js],[Bs,lc,jr]],[[Yi,0,-80],[70,Hs,jr]],[[-20,0,-80],[Rl,Ol,Nl]],[[-40,0,-80],[-20,Ol,js]]],JM=ZM.map(e=>`if (hitBox(ro, rd, ${Pa(e[0])}, ${Pa(e[1])}, 1e4) ) return 0.0;`).join(`
		`),oy="mat3("+[0,1,2].map(e=>[0,1,2].map(t=>WM[t][e].toFixed(6)).join(", ")).join(", ")+")",eE=`
precision highp float;

uniform sampler2D photo, photoNight, photoMask, pinkTex, yellowTex, creamTex, cobbleTex;
uniform float time;
uniform float night;   // 0 by day, 1 at night

varying vec3 v_pos;
varying vec3 v_normal;
varying vec3 v_attr;
varying vec3 v_eye;

const vec3 SUN = ${Pa([-.25,.4,.88].map(e=>e/Math.hypot(-.25,.4,.88)))};

float hash(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
	           mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

float fbm(vec2 p) {
	float s = 0.0, a = 0.5;
	for (int i = 0; i < 5; i++) {
		s += a * vnoise(p);
		p = p * 2.03 + vec2(1.7, 9.2);
		a *= 0.5;
	}
	return s;
}

// does a ray (ro + rd t, 0 < t < tMax) pass through a box?
bool hitBox(vec3 ro, vec3 rd, vec3 bmin, vec3 bmax, float tMax) {
	vec3 inv = 1.0 / rd;
	vec3 t0 = (bmin - ro) * inv;
	vec3 t1 = (bmax - ro) * inv;
	vec3 tn3 = min(t0, t1), tf3 = max(t0, t1);
	float tn = max(max(tn3.x, tn3.y), tn3.z);
	float tf = min(min(tf3.x, tf3.y), tf3.z);
	return tf > max(tn, 0.0) && tn < tMax;
}

float sunRay(vec3 ro, vec3 rd) {
	${JM}
	return 1.0;
}

// three slightly different sun directions give a soft shadow edge
float sunVisible(vec3 p, vec3 n) {
	vec3 ro = p + n * 0.03;
	vec3 side = normalize(cross(SUN, vec3(0.0, 1.0, 0.0)));
	vec3 up = cross(side, SUN);
	return (sunRay(ro, SUN)
	      + sunRay(ro, normalize(SUN + up * 0.035 + side * 0.02))
	      + sunRay(ro, normalize(SUN - up * 0.035 - side * 0.02))) / 3.0;
}

// can the photo's camera see this point? (the side buildings may hide it)
bool photoSees(vec3 p) {
	vec3 ro = ${Pa(qs)};
	vec3 rd = p - ro;
	if (hitBox(ro, rd, ${Pa([-40,0,js])}, ${Pa([Bs-.02,lc,jr])}, 0.995)) return false;
	if (hitBox(ro, rd, ${Pa([Yi+.02,0,-80])}, ${Pa([70,Hs,jr])}, 0.995)) return false;
	return true;
}

// is this point sky in the photo? (only meaningful inside the photo)
bool photoSky(vec3 p) {
	vec3 pc = ${oy} * (p - ${Pa(qs)});
	if (pc.z < 0.2) return false;
	vec2 uv = vec2(
		(${Vx.toFixed(2)} + ${zh.toFixed(3)} * pc.x / pc.z) / ${Yx.toFixed(1)},
		(${Xx.toFixed(2)} - ${zh.toFixed(3)} * pc.y / pc.z) / ${Kx.toFixed(1)}
	);
	if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return false;
	return texture2D(photoMask, uv).r < 0.5;
}

// photo colour and how much to trust it (0..1)
vec4 photoAt(vec3 p, vec3 n, vec3 eye) {
	vec3 pc = ${oy} * (p - ${Pa(qs)});
	if (pc.z < 0.2) return vec4(0.0);
	vec2 uv = vec2(
		(${Vx.toFixed(2)} + ${zh.toFixed(3)} * pc.x / pc.z) / ${Yx.toFixed(1)},
		(${Xx.toFixed(2)} - ${zh.toFixed(3)} * pc.y / pc.z) / ${Kx.toFixed(1)}
	);
	vec2 e = min(uv, 1.0 - uv);
	float w = smoothstep(0.002, 0.02, min(e.x, e.y));
	if (w <= 0.0) return vec4(0.0);
	w *= smoothstep(0.35, 0.75, texture2D(photoMask, uv).r);
	if (w <= 0.0) return vec4(0.0);
	if (!photoSees(p)) return vec4(0.0);
	// if we see this surface much more square-on than the photo did,
	// the photo would look smeared: hand over to the painted facade
	float camCos = abs(dot(normalize(p - ${Pa(qs)}), n));
	float eyeCos = abs(dot(normalize(p - eye), n));
	float stretch = eyeCos / max(camCos, 0.001);
	w *= 1.0 - smoothstep(2.2, 3.6, stretch);
	// by night, the same street after rain (res/street/photo_night.jpg)
	vec3 c = texture2D(photo, uv).rgb;
	if (night > 0.0) c = mix(c, texture2D(photoNight, uv).rgb, night);
	return vec4(c, w);
}

vec3 skyColour(vec3 dir) {
	float h = clamp(dir.y, 0.0, 1.0);
	vec3 horizon = vec3(1.00, 0.80, 0.58);
	vec3 belt = vec3(0.98, 0.72, 0.66);
	vec3 zenith = vec3(0.47, 0.62, 0.84);
	vec3 col = mix(horizon, belt, smoothstep(0.02, 0.18, h));
	col = mix(col, zenith, smoothstep(0.15, 0.65, h));
	// slow drifting clouds, lit gold from below
	vec2 cp = dir.xz / max(dir.y, 0.06) * 0.9 + vec2(time * 0.012, time * 0.004);
	float c = fbm(cp * 0.6);
	c = smoothstep(0.52, 0.80, c) * smoothstep(0.02, 0.12, h);
	vec3 cloud = mix(vec3(1.0, 0.86, 0.70), vec3(1.0, 0.95, 0.88), fbm(cp * 1.7));
	return mix(col, cloud, c * 0.75);
}

void main() {
	float kind = v_attr.x;
	vec2 fuv = v_attr.yz;
	vec3 N = normalize(v_normal);
	vec3 V = v_pos - v_eye;
	float dist = length(V);

	if (kind > 5.5) {
		vec3 sk = skyColour(normalize(V));
		// the night sky: deep blue with a few stars
		vec3 nd = normalize(V);
		vec3 ns = mix(vec3(0.03, 0.045, 0.085), vec3(0.01, 0.016, 0.035), smoothstep(0.0, 0.7, nd.y));
		gl_FragColor = vec4(mix(sk, ns, night), 1.0);
		return;
	}

	// ---------- painted fallback ----------
	vec3 base;
	if (kind < 0.5) {
		base = texture2D(cobbleTex, fuv / ${VM.toFixed(2)}).rgb;
	} else if (kind < 2.5) {
		base = texture2D(pinkTex, vec2(fuv.x / ${Zx[0].toFixed(2)}, 1.0 - fuv.y / ${Zx[1].toFixed(2)})).rgb;
	} else if (kind < 3.5) {
		base = texture2D(yellowTex, vec2(fuv.x / ${Ch[0].toFixed(2)}, 1.0 - fuv.y / ${Ch[1].toFixed(2)})).rgb;
	} else {
		base = texture2D(creamTex, vec2(fuv.x / ${Ch[0].toFixed(2)}, 1.0 - fuv.y / ${Ch[1].toFixed(2)})).rgb;
	}

	// ---------- the photograph, where it can be trusted ----------
	bool projectable = kind < 0.5 || (kind > 0.5 && kind < 1.5) || (kind > 2.5 && kind < 4.5);
	if (kind < 0.5) {
		// the photo only shows ground inside the alley, or beyond its corners
		bool inAlley = v_pos.x > ${(Bs-.05).toFixed(3)} && v_pos.x < ${(Yi+.05).toFixed(3)};
		projectable = inAlley || v_pos.z < ${js.toFixed(3)};
		projectable = projectable && v_pos.z < ${(jr+4.5).toFixed(3)};
	}
	// the yellow building ends at its real roofline
	if (kind > 2.5 && kind < 3.5 && v_pos.y > 15.0 && photoSky(v_pos)) discard;

	float photoW = 0.0;
	if (projectable) {
		vec4 ph = photoAt(v_pos, N, v_eye);
		// (the painted facades go to night on their own: dark, cold)
		base = mix(base, base * vec3(0.16, 0.2, 0.3), night);
		base = mix(base, ph.rgb, ph.a);
		photoW = ph.a;
	} else {
		base = mix(base, base * vec3(0.16, 0.2, 0.3), night);
	}

	// ---------- golden afternoon ----------
	base = pow(base, vec3(0.94)) * vec3(1.05, 1.0, 0.90);

	float ndl = max(dot(N, SUN), 0.0);
	float lit = ndl > 0.0 ? sunVisible(v_pos, N) : 0.0;
	vec3 shade = vec3(0.80, 0.80, 0.86);
	vec3 sun = vec3(1.30, 1.02, 0.66);
	vec3 col = base * (shade + sun * ndl * lit * 0.95);

	// warm haze with distance
	col = mix(col, vec3(1.0, 0.86, 0.68), (1.0 - exp(-dist / 140.0)) * 0.35);

	// ---------- after rain, at night ----------
	if (night > 0.0) {
		// the night photograph already holds its light: no sun on it
		// (lifted a little: seen from inside the gallery it reads darker)
		vec3 nc = base * 2.3;
		if (kind < 0.5) {
			// wet stone: the lamp reflections shimmer as the water moves
			float warmth = clamp((nc.r - nc.b) * 4.0, 0.0, 1.0);
			float ripple = vnoise(vec2(v_pos.x * 7.0, v_pos.z * 1.6 - time * 0.9))
			             * vnoise(vec2(v_pos.x * 2.3 + time * 0.25, v_pos.z * 4.0));
			nc *= 1.0 + warmth * (ripple * 1.5 - 0.4);
			// little glints coming and going on the cobbles
			float g = hash(floor(v_pos.xz * 38.0) + floor(time * 3.0));
			nc += vec3(1.0, 0.75, 0.45) * warmth * step(0.985, g) * 0.5;
		}
		// a thin mist hanging low over the street, drifting
		float mist = vnoise(vec2(v_pos.x * 0.35 + time * 0.08, v_pos.z * 0.25 - time * 0.03)) * (1.0 - smoothstep(0.0, 3.0, v_pos.y));
		nc = mix(nc, vec3(0.10, 0.12, 0.17), mist * 0.35);
		// cold, damp distance
		nc = mix(nc, vec3(0.025, 0.035, 0.06), (1.0 - exp(-dist / 90.0)) * 0.5);
		col = mix(col, nc, night);
	}

	gl_FragColor = vec4(col, 1.0);
}`,tE=`
precision highp float;
uniform mat4 proj, view;
uniform float yScale;
attribute vec3 position, normal, attr;
varying vec3 v_pos, v_normal, v_attr, v_eye;
void main() {
	v_pos = position;
	v_normal = normal;
	v_attr = attr;
	vec3 t = view[3].xyz;
	v_eye = -vec3(dot(view[0].xyz, t), dot(view[1].xyz, t), dot(view[2].xyz, t));
	vec3 p = position;
	p.y *= yScale;
	gl_Position = proj * view * vec4(p, 1.0);
}`,oE=nr();A1.exports=e=>{let t=QM(),o={wrapS:"clamp",wrapT:"clamp",flipY:!1},n={wrapS:"mirror",wrapT:"clamp",flipY:!1},r={wrapS:"repeat",wrapT:"repeat",flipY:!1},a=$s(e,"res/street/photo.jpg",o,[190,160,120]),i=$s(e,"res/street/photo_night.jpg",o,[12,14,22]),s=$s(e,"res/street/photo_mask.png",o,[255,255,255]),c=$s(e,"res/street/facade_pink.jpg",n,[200,150,135]),l=$s(e,"res/street/facade_yellow.jpg",n,[225,180,95]),f=$s(e,"res/street/facade_cream.jpg",n,[215,200,175]),u=$s(e,"res/street/cobbles.jpg",r,[95,95,95]),h=Date.now(),p=e({frag:eE,vert:tE,attributes:{position:t.position,normal:t.normal,attr:t.attr},elements:new Uint32Array(t.elements),uniforms:{photo:a,photoMask:s,pinkTex:c,yellowTex:l,creamTex:f,cobbleTex:u,photoNight:i,night:()=>oE.night,time:()=>(Date.now()-h)/1e3}});return function(){p()}};A1.exports.layout={MOUTH_Z:jr,PINK_X:Bs,RIGHT_X:Yi,PINK_H:lc,CREAM_H:Hs,S:In}});var iy=pe((HL,ay)=>{"use strict";var nE=nr().GLSL,{glassPanes:rE}=qi(),ry=or();function aE(){let e=[],t=[],o=(n,r)=>{for(let a of n)e.push(a),t.push(r)};return o(rE(),[0,0,1]),o(ry.windowGlass(),[0,0,1]),o(ry.farDoorGlass(),[1,0,0]),{position:e,normal:t}}ay.exports=e=>{let t=aE(),o=e({frag:`
		precision highp float;
		${nE}
		varying vec3 v_pos;
		varying vec3 v_eye;
		varying vec3 v_n;
		void main() {
			vec3 V = normalize(v_eye - v_pos);
			float c = abs(dot(V, v_n));
			float fres = pow(1.0 - c, 3.0);
			// a couple of soft diagonal sheens
			float d = (v_pos.x + v_pos.z) * 0.55 + v_pos.y * 0.85;
			float sheen = smoothstep(0.35, 0.0, abs(fract(d * 0.22) - 0.5)) * 0.05
			            + smoothstep(0.08, 0.0, abs(fract(d * 0.22 + 0.17) - 0.5)) * 0.04;
			float a = 0.05 + 0.32 * fres + sheen;
			vec3 col = mix(vec3(0.80, 0.86, 0.90), vec3(1.0, 0.95, 0.86), 0.4);
			gl_FragColor = vec4(toNight(col, 0.35), a);
		}`,vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec3 position, normal;
		varying vec3 v_pos, v_eye, v_n;
		void main() {
			v_pos = position;
			v_n = normal;
			vec3 t = view[3].xyz;
			v_eye = -vec3(dot(view[0].xyz, t), dot(view[1].xyz, t), dot(view[2].xyz, t));
			vec3 p = position;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,attributes:{position:t.position,normal:t.normal},count:t.position.length,cull:{enable:!1},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"zero",dstAlpha:"one"}}});return function(){o()}}});var ky=pe((BL,N1)=>{"use strict";var uy=nr().GLSL,iE=Ns(),T1=Ar(),{wallWithHoles:sE,C:Zi}=or(),at=.28,te={westBack:14.4,westCol:15-at,eastCol:37.4+at,eastBack:41.8,south:Zi.z1+.7,northCol:Zi.z1+.7+16,northBack:Zi.z1+.7+19,cx:(15+37.4)/2,cz:(Zi.z1+.7+Zi.z1+.7+16-at)/2},Lo={x0:te.westCol+at,x1:te.eastCol-at,z0:te.south,z1:te.northCol-at},mr=3.3,Fl=.92,Ji=5.6,sy=6,xa=11.9,Qi=9.6,ao={x0:te.cx-2.9,x1:te.cx+2.9,top:14.4},Dh=7,dy=4,z1=(te.eastCol-te.westCol)/Dh,cE=(te.northCol-te.south)/dy,py=3,Gl=.26,Xs=1.4,Ws=1.1,Rh=3,ti=(()=>{let e=[.3,.82,-.49],t=Math.hypot(...e);return e.map(o=>o/t)})(),Ve={GROUND:0,BRICK:1,STONE:2,MARBLE:3,HEDGE:4,POT:5,ROOF:6,SHUTTER:7,PANE:8,PLASTER:9,BARK:10,IRON:11,SKY:12,LEAD:13,FARBRICK:14,DARK:15,SOIL:16},oi=[],vy=(e,t,o)=>[te.cx+e,t,te.cz+o],Oh=vy(-5.9,0,3.4),es=.85,Ki={c:[Oh[0],4.6*es+.5,Oh[2]],r:[5*es,3.6*es,4.5*es]},my=[{d:[0,4.4,0],r:[3.9,2.6,3.6],n:230},{d:[-2.7,4,-1.2],r:[2.6,2.1,2.4],n:105},{d:[2.7,4.5,-1.6],r:[2.5,2.2,2.3],n:105},{d:[.8,6.9,.8],r:[2.6,2,2.5],n:105},{d:[-1.6,6.1,2],r:[2.2,1.9,2],n:80},{d:[2.3,3.4,1.8],r:[2,1.5,1.9],n:60}].map(e=>({c:[Oh[0]+e.d[0]*es,e.d[1]*es+.5,Oh[2]+e.d[2]*es],r:e.r.map(t=>t*es),n:e.n}));for(let e of my)oi.push({...e,cell:0,leaf:[.5,.7,.46],bloom:[1,1,1],size:[.95,1.35],magnolia:1,shadow:1});var lE=[3.6,6.3,9];for(let e of lE){let t=8.6+e%1.7*.6;oi.push({c:vy(e,t/2+.5,5.2),r:[.9,t/2,.9],cell:1,leaf:[.5,.64,.5],bloom:[1,1,1],n:180,size:[.72,.98],spindle:1,shadow:1})}var fE=[{d:[-8.4,-4],bloom:[1,.62,.78]},{d:[-3.6,-4.6],bloom:[1,.98,.94]},{d:[3.8,-4.3],bloom:[1,.98,.94]},{d:[8.5,-4],bloom:[1,.58,.72]}].map(e=>({x:te.cx+e.d[0],z:te.cz+e.d[1],bloom:e.bloom}));for(let e of fE)oi.push({c:[e.x,.95,e.z],r:[1.25,.95,1.1],cell:3,leaf:[.7,.86,.58],bloom:e.bloom,n:80,size:[.55,.8],shadow:1});var C1=[45,135,225,315].map(e=>{let t=e*Math.PI/180;return[te.cx+Math.cos(t)*2.3,te.cz+Math.sin(t)*2.3]});for(let[e,t]of C1)oi.push({c:[e,1.85,t],r:[.62,.55,.62],cell:3,leaf:[.78,.95,.55],bloom:[1.25,1,.25],n:36,size:[.32,.42],shadow:1});var gy=[];{let e=(o,n,r,a,i,s)=>{let c=Math.hypot(r-o,a-n),l=Math.floor(c/.9);for(let f=0;f<=l;f++){let u=f/l,h=o+(r-o)*u,p=n+(a-n)*u;i!==void 0&&Math.abs((r!==o?h:p)-i)<s||gy.push([h,p])}};e(Lo.x0+.45,Lo.z0+1.2,Lo.x0+.45,Lo.z1-.45,te.cz,1),e(Lo.x1-.45,Lo.z0+1.2,Lo.x1-.45,Lo.z1-.45,te.cz,1),e(Lo.x0+.45,Lo.z1-.45,Lo.x1-.45,Lo.z1-.45,te.cx,1.9)}var hE=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ph=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function hc(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Fn(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),[s,0,0])}function uE(e,t,o){return{vert:(n,r,a)=>e.vert(t(n),o(r),a),tri:e.tri}}var dE={north:[e=>[e[0],e[1],te.northCol-e[2]],e=>[e[0],e[1],-e[2]]],west:[e=>[te.westCol+e[2],e[1],e[0]],e=>[e[2],e[1],e[0]]],east:[e=>[te.eastCol-e[2],e[1],e[0]],e=>[-e[2],e[1],e[0]]]};function xy(e,t,o,n,r){let a=[];for(let i=0;i<o;i++){let s=e+i*t+(i===0?n:.02),c=e+(i+1)*t-(i===o-1?r:.02);a.push([s,c,e+(i+.5)*t])}return a}var pE=xy(te.westCol,z1,Dh,at+Gl,at+Gl),cy=xy(te.south,cE,dy,.32,at+Gl),fc=[te.cx-32.35,te.northCol-77],vE=Array.from({length:Dh-1},(e,t)=>te.westCol+(t+1)*z1),yy=e=>(e[1]-e[0])/2-.2,Dl=e=>(e[0]+e[1])/2;function mE(e,t){let o=Dl(e),n=yy(e);return{u0:e[0],u1:e[1],bottom:t?0:Fl,head:r=>{let a=Math.abs(r-o);return a<n?mr+Math.sqrt(n*n-a*a):mr},step:.05}}function gE(e,t,o){return{u0:e-o,u1:e+o,bot:n=>t-Math.sqrt(Math.max(0,o*o-(n-e)*(n-e))),head:n=>t+Math.sqrt(Math.max(0,o*o-(n-e)*(n-e))),step:.04,mat:[Ve.STONE,0,0]}}function xE(e,t,o,n){return{u0:e-t/2,u1:e+t/2,bottom:o,head:()=>n,step:.5,mat:[Ve.STONE,0,0]}}function ly(e,t,o){let[n,r]=dE[t],a=uE(e,n,r),i=[];o.arches.forEach((f,u)=>i.push(mE(f,u===o.open)));let s=[];for(let f of o.bays||o.arches){let u=Dl(f);o.oculi&&i.push(gE(u,6.85,.3)),s.push({c:u,y0:o.win[0],y1:o.win[1],w:1.05})}for(let f of o.extraWindows||[])s.push(f);for(let f of s)i.push(xE(f.c,f.w,f.y0,f.y1));for(let f of o.extraHoles||[])i.push(f);sE(a,{u0:o.u0,u1:o.u1,w0:-at,w1:at,top:o.top,holes:i,mat:[Ve.BRICK,0,0],revealMat:[Ve.BRICK,0,0],noEnds:o.noEnds,cuts:o.cuts,topStep:.25});let c=(f,u,h,p,v,d,m)=>{let g=n([f,u,h]),y=n([p,v,d]);Fn(e,g[0],g[1],g[2],y[0],y[1],y[2],m)},l=(f,u,h,p,v,d)=>hc(a,f,u,h,p,v,[d,0,0]);for(let f of o.arches){let u=Dl(f),h=yy(f),p=28;for(let v of[at,-at]){let d=v>0?1:-1,m=v+d*.025;for(let g=0;g<p;g++){let y=Math.PI*g/p,b=Math.PI*(g+1)/p,k=(T,B)=>[u+Math.cos(T)*B,mr+Math.sin(T)*B],w=k(y,h),_=k(b,h),S=k(y,h+.26),G=k(b,h+.26);l([w[0],w[1],m],[_[0],_[1],m],[G[0],G[1],m],[S[0],S[1],m],[0,0,d],Ve.STONE);let R=Math.cos((y+b)/2),q=Math.sin((y+b)/2);l([S[0],S[1],v],[G[0],G[1],v],[G[0],G[1],m],[S[0],S[1],m],[R,q,0],Ve.STONE)}}}if(o.arches.forEach((f,u)=>{u!==o.open&&c(f[0]-.02,Fl,-at-.05,f[1]+.02,Fl+.09,at+.05,Ve.STONE)}),c(o.u0,sy,-at,o.u1,sy+.18,at+.09,Ve.STONE),c(o.u0,o.win[0]-.12,at-.01,o.u1,o.win[0],at+.06,Ve.STONE),o.cornice)for(let[f,u,h]of o.cornice)c(f,h-.22,at-.01,u,h,at+.16,Ve.STONE),c(f,h,at-.01,u,h+.16,at+.42,Ve.STONE);for(let{c:f,y0:u,y1:h,w:p,door:v}of s){let d=p/2;if(l([f-d-.01,u,.06],[f+d+.01,u,.06],[f+d+.01,h,.06],[f-d-.01,h,.06],[0,0,1],v?Ve.DARK:Ve.PANE),v){c(f-d-.16,0,at-.01,f-d,h+.16,at+.07,Ve.STONE),c(f+d,0,at-.01,f+d+.16,h+.16,at+.07,Ve.STONE),c(f-d-.16,h,at-.01,f+d+.16,h+.2,at+.09,Ve.STONE),c(f-d,0,.07,f+d,h-.02,.12,Ve.SHUTTER),c(f-.012,0,.12,f+.012,h-.02,.14,Ve.DARK);continue}for(let m of[-1,1]){let g=f+m*d;c(g+m*.02,u+.02,at+.02,g+m*(d+.025),h-.02,at+.06,Ve.SHUTTER)}c(f-d-.09,h,at-.01,f+d+.09,h+.16,at+.05,Ve.STONE),c(f-d-.09,u-.1,at-.01,f+d+.09,u,at+.09,Ve.STONE),c(f-.015,u,.06,f+.015,h,.09,Ve.SHUTTER),c(f-d,(u+h)/2-.015,.06,f+d,(u+h)/2+.015,.09,Ve.SHUTTER)}if(o.oculi)for(let f of o.bays||o.arches){let u=Dl(f);l([u-.31,6.54,0],[u+.31,6.54,0],[u+.31,7.16,0],[u-.31,7.16,0],[0,0,1],Ve.DARK)}for(let f of o.cols){let u=Fl+.09,h=n([f,0,0]);Fn(e,h[0]-.24,u,h[2]-.24,h[0]+.24,u+.12,h[2]+.24,Ve.MARBLE),e.lathe([[.23,u+.12,1],[.24,u+.17],[.2,u+.24],[.215,u+.28],[.17,u+.34,1],[.165,u+.6],[.155,mr-.5],[.15,mr-.38,1],[.175,mr-.34,1],[.17,mr-.3],[.2,mr-.22],[.27,mr-.15],[.29,mr-.12,1]],h[0],h[2],18,{mat:()=>[Ve.MARBLE,0,0]}),Fn(e,h[0]-.29,mr-.12,h[2]-.29,h[0]+.29,mr+.01,h[2]+.29,Ve.STONE)}o.walk&&o.walk(e)}function yE(e){let t=[-1,0,1].map(r=>{let a=te.cx+r*1.7;return{u0:a-.6,u1:a+.6,bottom:11,head:i=>12.9+Math.sqrt(Math.max(0,.36-(i-a)*(i-a))),step:.04,mat:[Ve.STONE,0,0]}});ly(e,"north",{u0:te.westCol-at,u1:te.eastCol+at,top:r=>r>ao.x0+1e-6&&r<ao.x1-1e-6?ao.top:xa,cuts:[ao.x0,ao.x0+1e-5,ao.x1-1e-5,ao.x1],arches:pE,open:py,cols:vE,oculi:!0,win:[8,9.9],extraHoles:t,cornice:[[te.westCol-at-3.3,ao.x0,xa],[ao.x1,te.eastCol+at+3.3,xa],[ao.x0-.2,ao.x1+.2,ao.top]],walk:r=>{Fn(r,Lo.x0,Ji,te.northCol+at,Lo.x1,Ji+.2,te.northBack,Ve.PLASTER),Fn(r,Lo.x0,0,te.northBack,Lo.x1,Ji,te.northBack+.3,Ve.PLASTER);for(let a of[te.cx-7.2,te.cx,te.cx+7.2])hc(r,[a-.8,0,te.northBack-.01],[a+.8,0,te.northBack-.01],[a+.8,2.9,te.northBack-.01],[a-.8,2.9,te.northBack-.01],[0,0,-1],[Ve.DARK,0,0]),Fn(r,a-.98,0,te.northBack-.06,a+.98,3.12,te.northBack,Ve.STONE),hc(r,[a-.8,0,te.northBack-.07],[a+.8,0,te.northBack-.07],[a+.8,2.9,te.northBack-.07],[a-.8,2.9,te.northBack-.07],[0,0,-1],[Ve.DARK,0,0])}}),hc(e,[ao.x0,11,te.northCol+.2],[ao.x1,11,te.northCol+.2],[ao.x1,13.6,te.northCol+.2],[ao.x0,13.6,te.northCol+.2],[0,0,-1],[Ve.DARK,0,0]),Fn(e,ao.x0+.3,10.88,te.northCol-at-.06,ao.x1-.3,11,te.northCol-at+.1,Ve.STONE),Fn(e,te.westBack,Ji+.2,te.northBack,te.eastBack,xa,te.northBack+3.4,Ve.BRICK),Fn(e,te.westBack,Qi,te.northCol-at,te.westCol-at,xa,te.northCol+at,Ve.BRICK),Fn(e,te.eastCol+at,Qi,te.northCol-at,te.eastBack,xa,te.northCol+at,Ve.BRICK),Fn(e,te.westBack,Ji+.2,te.northCol+at+.12,te.eastBack,xa,te.northBack,Ve.BRICK),Pl(e,[te.westBack-.5,xa+.16,te.northCol-at-.42],[ao.x0-te.westBack+.5,0,0],[0,2.6,4.4],Ve.ROOF),Pl(e,[ao.x1,xa+.16,te.northCol-at-.42],[te.eastBack+.5-ao.x1,0,0],[0,2.6,4.4],Ve.ROOF),Pl(e,[ao.x0-.3,ao.top+.16,te.northCol-at-.42],[ao.x1-ao.x0+.6,0,0],[0,1.4,3],Ve.ROOF),fy(e,[ao.x0-.3,ao.top+.16,te.northCol-at-.42],[ao.x0-.3,ao.top+1.56,te.northCol-at+2.58],[ao.x0-.3,ao.top+.16,te.northCol-at+2.58],[-1,0,0],Ve.BRICK),fy(e,[ao.x1+.3,ao.top+.16,te.northCol-at-.42],[ao.x1+.3,ao.top+1.56,te.northCol-at+2.58],[ao.x1+.3,ao.top+.16,te.northCol-at+2.58],[1,0,0],Ve.BRICK),Fn(e,ao.x0,xa,te.northCol+at,ao.x1,ao.top,te.northCol+2.6,Ve.BRICK);for(let[r,a]of[[te.cx-9.8,te.northBack+.6],[te.cx+9.4,te.northBack+.4],[te.cx-4.6,te.northBack+1]])Fn(e,r-.4,12.5,a-.4,r+.4,15.4,a+.4,Ve.BRICK),Fn(e,r-.52,15.4,a-.52,r+.52,15.62,a+.52,Ve.STONE);let o=(r,a,i)=>{let s=r==="west"?-1:1,c=[];cy.forEach((u,h)=>{let p=Dl(u);h===1?c.push({c:p,y0:0,y1:2.9,w:1.4,door:!0}):c.push({c:p,y0:1,y1:2.75,w:1.05}),c.push({c:p,y0:3.85,y1:5.45,w:1.05})}),ly(e,r,{u0:te.south,u1:te.northCol-at,top:()=>Qi,arches:[],bays:cy,cols:[],win:[7.45,8.85],extraWindows:c,noEnds:!0,cornice:[[te.south,te.northCol-at,Qi]]}),Fn(e,a,0,te.south,i+s*(at+.12),Qi,te.northBack+.3,Ve.BRICK);let l=i-s*at;Fn(e,l,0,te.south,l-s*.06,.55,te.northCol-at,Ve.STONE);let f=i-s*(at+.42);Pl(e,[f,Qi+.16,te.south],[0,0,te.northCol-at-te.south],[a-f+s*.4,1.9,0],Ve.ROOF)};o("west",te.westBack,te.westCol),o("east",te.eastBack,te.eastCol);let n=Zi.x1+.7;Fn(e,13.65,7.4,te.south-.02,n,7.62,te.south+.14,Ve.STONE),Fn(e,13.65,10.4,te.south-.02,n,10.6,te.south+.38,Ve.STONE),Pl(e,[13.65,10.6,te.south+.38],[n-13.65,0,0],[0,2.2,-5],Ve.ROOF)}function fy(e,t,o,n,r,a){let i=[a,0,0];e.tri(e.vert(t,r,i),e.vert(o,r,i),e.vert(n,r,i))}function Pl(e,t,o,n,r){let a=Ph([o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]]),i=a[1]<0?a.map(l=>-l):a,s=(l,f)=>[t[0]+o[0]*l+n[0]*f,t[1]+o[1]*l+n[1]*f,t[2]+o[2]*l+n[2]*f];hc(e,s(0,0),s(1,0),s(1,1),s(0,1),i,[r,0,0]);let c=.08;hc(e,s(0,0),s(1,0),[s(1,0)[0],s(1,0)[1]-c,s(1,0)[2]],[s(0,0)[0],s(0,0)[1]-c,s(0,0)[2]],Ph([-n[0],0,-n[2]]),[r,0,0])}function bE(e){let t=te.westBack,o=te.eastBack,n=te.south,r=te.northBack,a=36,i=22,s=[];for(let c=0;c<=a;c++){s.push([]);for(let l=0;l<=i;l++){let f=[t+(o-t)*c/a,0,n+(r-n)*l/i];s[c].push(e.vert(f,[0,1,0],[Ve.GROUND,0,0]))}}for(let c=0;c<a;c++)for(let l=0;l<i;l++)e.tri(s[c][l],s[c+1][l],s[c+1][l+1]),e.tri(s[c][l],s[c+1][l+1],s[c][l+1])}var Il=.46,Vs=.58,Us=[[-.5,0],[-.52,.45],[-.46,.78],[-.3,.95],[0,1],[.3,.95],[.46,.78],[.52,.45],[.5,0]];function wE(e,t,o){let n=Ws+o,r=(e>0?Lo.x1-te.cx:te.cx-Lo.x0)-Xs-o,a=Ws+o,i=(t>0?Lo.z1-te.cz:te.cz-Lo.z0)-Xs-o,s=Rh+o,c=Math.sqrt(s*s-n*n),l=Math.sqrt(s*s-a*a),f=[[n,c],[n,i],[r,i],[r,a],[l,a]],u=Math.atan2(a,l),h=Math.atan2(c,n);for(let p=1;p<10;p++){let v=u+(h-u)*p/10;f.push([Math.cos(v)*s,Math.sin(v)*s])}return f.map(([p,v])=>[te.cx+e*p,te.cz+t*v])}function _E(e,t,o){let n=o[0]-t[0],r=o[1]-t[1],a=Math.hypot(n,r),i=n/a,s=r/a,c=-s,l=i,f=Il*.5,u=-f,h=a+f,p=[],v=Math.max(1,Math.ceil((h-u)/1));for(let d=0;d<=v;d++){let m=u+(h-u)*d/v,g=[];for(let y=0;y<Us.length;y++){let[b,k]=Us[y],w=Math.min(Us.length-2,y),_=Us[Math.max(0,y-1)],S=Us[Math.min(Us.length-1,y+1)],G=(S[0]-_[0])*Il,q=(S[1]-_[1])*Vs,T=-G,B=Math.hypot(q,T)||1,P=[t[0]+i*m+c*b*Il,k*Vs,t[1]+s*m+l*b*Il],H=[c*(-q/B),-T/B,l*(-q/B)];g.push(e.vert(P,H[1]<-.2?[c*Math.sign(b),.3,l*Math.sign(b)]:H,[Ve.HEDGE,0,0]))}p.push(g)}for(let d=0;d<v;d++)for(let m=0;m<Us.length-1;m++)e.tri(p[d][m],p[d+1][m],p[d+1][m+1]),e.tri(p[d][m],p[d+1][m+1],p[d][m+1]);for(let[d,m]of[[0,-1],[v,1]]){let g=p[d],y=e.vert([t[0]+i*(d?h:u),Vs*.5,t[1]+s*(d?h:u)],[i*m,0,s*m],[Ve.HEDGE,0,0]);for(let b=0;b<g.length-1;b++)e.tri(y,g[b],g[b+1])}}function kE(e){for(let t of[-1,1])for(let o of[-1,1]){let n=wE(t,o,.3);for(let r=0;r<n.length;r++)_E(e,n[r],n[(r+1)%n.length])}}function ME(e){let t=te.cx,o=te.cz,n=()=>[Ve.STONE,0,0];e.lathe([[1.45,0,1],[1.45,.14,1],[1.12,.14,1],[1.12,.3,1],[0,.3]],t,o,8,{mat:n}),e.lathe([[.76,.3,1],[.8,.38,1],[.74,.44],[.76,.7],[.82,.9],[.8,1.02,1],[.88,1.06,1],[.88,1.18,1],[.6,1.18,1],[.6,.98]],t,o,24,{mat:n}),e.lathe([[.6,.98,1],[0,.98]],t,o,16,{mat:()=>[Ve.DARK,0,0]});let r={mat:()=>[Ve.IRON,0,0]};e.tube([[t-.72,1.1,o],[t-.72,1.9,o],[t-.7,2.3,o]],()=>.035,8,6,r),e.tube([[t+.72,1.1,o],[t+.72,1.9,o],[t+.7,2.3,o]],()=>.035,8,6,r);let a=[];for(let i=0;i<=10;i++){let s=Math.PI*i/10;a.push([t-Math.cos(s)*.7,2.3+Math.sin(s)*.45,o])}e.tube(a,()=>.03,20,6,r),e.tube([[t-.45,2.25,o],[t,2.38,o],[t+.45,2.25,o]],()=>.02,8,5,r),e.ellipsoid([t,2.32,o],[.03,.13,.13],6,10,r);for(let i of[-1,1]){let s=[];for(let c=0;c<=12;c++){let l=c/12*Math.PI*1.6,f=.16*(1-c/16);s.push([t+i*(.72-.18+Math.cos(l)*f*i*-1+0),1.95+Math.sin(l)*f,o])}e.tube(s,()=>.016,16,5,r)}}function EE(e){for(let[t,o]of C1)e.lathe([[.26,0,1],[.3,.06],[.36,.42],[.38,.5,1],[.44,.52,1],[.44,.64,1],[.38,.66,1],[.37,.6]],t,o,20,{mat:()=>[Ve.POT,0,0]}),e.lathe([[.37,.6,1],[0,.6]],t,o,12,{mat:()=>[Ve.SOIL,0,0]}),e.tube([[t,.6,o],[t+.02,1,o-.01],[t-.01,1.45,o+.02]],n=>.045-n*.02,6,6,{mat:()=>[Ve.BARK,0,0]})}function SE(e){let[t,,o]=Ki.c,n=wy(7),r=[[-1.8,.4,3.6],[1.6,-.9,3.9],[.4,1.9,3.4],[-.6,-1.7,4.2],[2.1,1.2,3.2]];for(let[a,i,s]of r){let c=[[t+a*.05,0,o+i*.05],[t+a*.25,s*.35,o+i*.25],[t+a*.6,s*.7,o+i*.6],[t+a,s,o+i],[t+a*1.35+(n()-.5),s+1.4,o+i*1.35+(n()-.5)]];e.tube(c,l=>.2*(1-l*.75),14,9,{mat:()=>[Ve.BARK,0,0]});for(let l=0;l<2;l++){let f=.55+l*.2,u=[t+a*f,s*f,o+i*f],h=n()*Math.PI*2;e.tube([u,[u[0]+Math.cos(h)*1.3,u[1]+.9,u[2]+Math.sin(h)*1.3],[u[0]+Math.cos(h)*2.3,u[1]+1.4+n(),u[2]+Math.sin(h)*2.3]],p=>.08*(1-p*.7),8,6,{mat:()=>[Ve.BARK,0,0]})}}for(let a of oi.filter(i=>i.spindle))e.tube([[a.c[0],0,a.c[2]],[a.c[0],1.4,a.c[2]]],()=>.12,3,7,{mat:()=>[Ve.BARK,0,0]})}function AE(e){let t=()=>[Ve.FARBRICK,0,0],o=()=>[Ve.LEAD,0,0],n=(a,i,s,c,l,f)=>{e.lathe([[s+.3,20,1],[s+.3,c-1.2,1],[s+.8,c-.9,1],[s+.8,c,1],[s,c,1]],a,i,28,{mat:t});let u=[];for(let p=0;p<=12;p++){let v=p/12*Math.PI/2,d=Math.cos(v)*s,m=Math.sin(v)*l;f&&(d*=1-.18*Math.sin(v*2)),u.push([Math.max(d,s*.12),c+m])}e.lathe(u,a,i,28,{mat:o});let h=c+l;e.lathe([[s*.13,h-.2,1],[s*.13,h+3,1],[s*.18,h+3.2,1],[s*.02,h+6.4]],a,i,10,{mat:o})};Fn(e,14,0,104,52,26,150,Ve.FARBRICK),e.lathe([[3,26],[.1,32]],33,108,4,{mat:t}),n(26,124,7.2,33,9.5,!0),n(40.5,116,6,31,8,!0),n(16.5,117,5.5,30,7.2,!0),e.lathe([[6.4,20,1],[6.4,34,1],[6.9,34.4,1],[6,34.4,1],[.6,46.5,1],[.15,50]],33,132,24,{mat:o});let r=(a,i,s)=>{Fn(e,a-1.8,0,i-1.8,a+1.8,s,i+1.8,Ve.FARBRICK),e.lathe([[1.9,s,1],[1.6,s+3.5,1],[1.2,s+3.5,1],[1.2,s+6,1],[.9,s+6.2,1],[.05,s+13]],a,i,8,{mat:t})};r(20.5,109,36),r(46.5,112,38)}function TE(e){let o=[te.cx,0,te.cz],n=24,r=10,a=[];for(let i=0;i<=n;i++){a.push([]);let s=-Math.PI*.62+Math.PI*1.24*i/n;for(let c=0;c<=r;c++){let l=Math.PI/2*(c/r)-.05,f=[Math.sin(s)*Math.cos(l),Math.sin(l),Math.cos(s)*Math.cos(l)],u=[o[0]+f[0]*420,o[1]+f[1]*420,o[2]+f[2]*420];a[i].push(e.vert(u,[-f[0],-f[1],-f[2]],[Ve.SKY,0,0]))}}for(let i=0;i<n;i++)for(let s=0;s<r;s++)e.tri(a[i][s],a[i+1][s],a[i+1][s+1]),e.tri(a[i][s],a[i+1][s+1],a[i][s+1])}function LE(){let e=[],t=[],o=[],n=[],r=iE.createBuilder(e,t,o,n);return bE(r),yE(r),kE(r),ME(r),EE(r),SE(r),r.save(),r.translate(fc[0],0,fc[1]),AE(r),r.restore(),TE(r),{position:e,normal:t,elements:o,attr:n}}var by=[[[13.65,0,Zi.z0-.7],[Zi.x1+.7,10.6,te.south]],[[te.westBack,Ji,te.northCol-at],[te.eastBack,xa,te.northBack+3.4]],[[ao.x0,xa,te.northCol-at],[ao.x1,ao.top,te.northCol+2.6]],[[te.westBack,0,te.south],[te.westCol+at,Qi,te.northBack+.3]],[[te.eastCol-at,0,te.south],[te.eastBack,Qi,te.northBack+.3]],[[14+fc[0],0,104+fc[1]],[52+fc[0],26,150+fc[1]]]];function zE(e,t,o,n){let r=.001,a=1e9;for(let i=0;i<3;i++){if(Math.abs(t[i])<1e-9){if(e[i]<o[i]||e[i]>n[i])return!1;continue}let s=(o[i]-e[i])/t[i],c=(n[i]-e[i])/t[i];if(s>c&&([s,c]=[c,s]),r=Math.max(r,s),a=Math.min(a,c),r>a)return!1}return!0}function Nh(e,t,o,n){let r=[(e[0]-o[0])/n[0],(e[1]-o[1])/n[1],(e[2]-o[2])/n[2]],a=[t[0]/n[0],t[1]/n[1],t[2]/n[2]],i=a[0]*a[0]+a[1]*a[1]+a[2]*a[2],s=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2]-1,l=s*s-i*c;if(l<=0)return 0;let f=Math.sqrt(l),u=Math.max(0,(-s-f)/i),h=(-s+f)/i;return Math.max(0,h-u)}function L1(e){for(let[t,o]of by)if(zE(e,ti,t,o))return 0;return 1}function wy(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function CE(){let e=[],t=[],o=[],n=[],r=[],a=[],i=[],s=wy(21),c=(v,d,m,g,y,b,k)=>{let w=e.length/3;for(let[_,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(...v),t.push(_,S),o.push(d,m,g),n.push(...y),r.push(...b),a.push(...k);i.push(w,w+1,w+2,w,w+2,w+3)},l=(v,d)=>{let m=1;for(let g of oi){if(g===d||!g.shadow)continue;let y=Nh(v,ti,g.c,g.r);y>0&&(m*=Math.exp(-y*.9))}return m},f=oi.map(v=>({...v,pts:null}));for(let v of f)for(let d=0;d<v.n;d++){let m;do m=[s()*2-1,s()*2-1,s()*2-1];while(m[0]*m[0]+m[1]*m[1]+m[2]*m[2]>1);let g=Math.hypot(m[0],m[1],m[2])||1,y=Math.pow(s(),.35)*.98,b=[m[0]/g*y,m[1]/g*y,m[2]/g*y];if(v.spindle){let P=b[1],H=Math.sqrt(Math.max(.02,1-P*P))*(P>0?1-P*.55:1+P*.25),se=Math.hypot(b[0],b[2])||1,Z=H*Math.min(1,se*1.4);b=[b[0]/se*Z,P,b[2]/se*Z]}v.magnolia&&b[1]<-.55&&(b[1]=-.55+(b[1]+.55)*.35);let k=[v.c[0]+b[0]*v.r[0],v.c[1]+b[1]*v.r[1],v.c[2]+b[2]*v.r[2]],w,_;if(v.magnolia){let P=0;for(let Z of my)P=Math.max(P,Nh(k,ti,Z.c,Z.r));w=Math.exp(-P*1.1);let H=1;for(let Z of oi)if(!Z.magnolia&&Z.shadow){let le=Nh(k,ti,Z.c,Z.r);le>0&&(H*=Math.exp(-le*.9))}w*=L1(k)*H;let se=hE(k,Ki.c);_=Ph([se[0]/Ki.r[0]+b[0]*.5,se[1]/Ki.r[1]+b[1]*.5,se[2]/Ki.r[2]+b[2]*.5]),y=Math.min(1,Math.hypot(se[0]/Ki.r[0],se[1]/Ki.r[1],se[2]/Ki.r[2])*.6+y*.4)}else{let P=Nh(k,ti,v.c,v.r);w=Math.exp(-P*(v.spindle?2.2:1.25)),w*=L1(k)*l(k,oi[f.indexOf(v)]),_=Ph([b[0]/v.r[0],b[1]/v.r[1],b[2]/v.r[2]])}let S=Math.max(0,_[0]*ti[0]+_[1]*ti[1]+_[2]*ti[2]),G=.25+.75*Math.pow(y,1.5)*(.65+.35*(_[1]*.5+.5)),R=v.size[0]+(v.size[1]-v.size[0])*s(),q=.85+s()*.3,T=v.leaf.map(P=>P*q),B=v.cell;v.cell===3&&s()<.35&&(B=2),c(k,R,B,s()*Math.PI*2,[w,G,.35+.65*S],T,v.bloom)}for(let[v,d]of gy){let m=s()<.5;for(let g=0;g<3;g++){let y=[v+(s()-.5)*.7,.28+s()*.22,d+(s()-.5)*.5],b=L1(y)*l(y,null);c(y,.32+s()*.12,s()<.7?3:2,s()*6.28,[b,.6+s()*.3,.8],[.75,.9,.6],m?[1,.55,.75]:[.85,.8,1.15])}}let u=i.length/6,h=Array.from({length:u},(v,d)=>d);for(let v=u-1;v>0;v--){let d=Math.floor(s()*(v+1));[h[v],h[d]]=[h[d],h[v]]}let p=[];for(let v of h)for(let d=0;d<6;d++)p.push(i[v*6+d]);return{center:e,corner:t,par:o,light:n,tint:r,bloom:a,elements:p}}var tt=e=>e.toFixed(4),$l=e=>`vec3(${tt(e[0])}, ${tt(e[1])}, ${tt(e[2])})`,_y=`
const vec3 SUN = ${$l(ti)};
const vec3 SUN_COL = vec3(1.95, 1.76, 1.48);
const vec3 SKY_AMB = vec3(0.47, 0.53, 0.63);
const vec3 BOUNCE = vec3(0.42, 0.36, 0.28);

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float noise3(vec3 p) {
	vec3 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y);
	float b = mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y);
	return mix(a, b, f.z);
}
float fbm(vec2 p) {
	float s = 0.0, a = 0.5;
	for (int i = 0; i < 5; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; }
	return s;
}

vec3 tonemap(vec3 c) {
	c *= 0.92;
	vec3 x = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14);
	return clamp(x, 0.0, 1.0);
}
`,NE=by.map(([e,t])=>`if (hitBox(ro, SUN, ${$l(e)}, ${$l(t)})) return 0.0;`).join(`
	`),RE=oi.filter(e=>e.shadow).map(e=>`tr *= crownShade(ro, ${$l(e.c)}, ${$l(e.r)}, ${e.spindle?"1.8":"1.0"});`).join(`
	`),OE=(e,t,o,n,r,a,i,s,c)=>`
	{
		float t = (${tt(t)} - ro.${e}) / SUN.${e};
		if (t > 0.0) {
			vec3 q = ro + SUN * t;
			float u = q.${e==="z"?"x":"z"};
			if (q.y < ${tt(Ji)} && u > ${tt(o-at)} && u < ${tt(o+n*r+at)}) {
				float k = floor((u - ${tt(o)}) / ${tt(n)});
				float a = ${tt(o)} + k * ${tt(n)} + (k < 0.5 ? ${tt(a)} : 0.02);
				float b = ${tt(o)} + (k + 1.0) * ${tt(n)} - (k > ${tt(r-1.5)} ? ${tt(i)} : 0.02);
				float c = 0.5 * (a + b), r = 0.5 * (b - a) - 0.2;
				float d = abs(u - c);
				float sill = abs(k - ${tt(s)}) < 0.5 ? 0.0 : ${tt(Fl+.09)};
				bool hole = (q.y > sill && q.y < ${tt(mr)} && u > a && u < b && d < 0.5 * (b - a) - 0.17)
					|| (q.y >= ${tt(mr)} && d * d + (q.y - ${tt(mr)}) * (q.y - ${tt(mr)}) < r * r);
				if (!hole && ${c}) return 0.0;
			}
		}
	}`,Ih=Ws+.3,Fh=Ws+.3,ql=Rh+.3,hy=Lo.x1-te.cx-Xs-.3,PE=Lo.z1-te.cz-Xs-.3,IE=te.cz-Lo.z0-Xs-.3,FE=Math.sqrt(ql*ql-Ih*Ih),DE=Math.sqrt(ql*ql-Fh*Fh),GE=[[te.cx,te.cz,.86,1.18],[te.cx,te.cz,1.25,.3],...C1.map(([e,t])=>[e,t,.42,.65])].map(([e,t,o,n])=>`if (hitCyl(ro, vec2(${tt(e)}, ${tt(t)}), ${tt(o)}, ${tt(n)})) return 0.0;`).join(`
	`),$E=`
float segDist(vec2 p, vec2 a, vec2 b) {
	vec2 pa = p - a, ba = b - a;
	float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
	return length(pa - ba * h);
}

// distance to the nearest hedge line
float hedgeDist(vec2 xz) {
	vec2 q = abs(xz - vec2(${tt(te.cx)}, ${tt(te.cz)}));
	float b1 = xz.y > ${tt(te.cz)} ? ${tt(PE)} : ${tt(IE)};
	vec2 A = vec2(${tt(Ih)}, ${tt(FE)}), Bp = vec2(${tt(Ih)}, b1), C = vec2(${tt(hy)}, b1);
	vec2 D = vec2(${tt(hy)}, ${tt(Fh)}), E = vec2(${tt(DE)}, ${tt(Fh)});
	float d = min(min(segDist(q, A, Bp), segDist(q, Bp, C)), min(segDist(q, C, D), segDist(q, D, E)));
	float ang = atan(q.y, q.x);
	if (ang > atan(E.y, E.x) && ang < atan(A.y, A.x)) d = min(d, abs(length(q) - ${tt(ql)}));
	return d;
}

bool hitCyl(vec3 ro, vec2 c, float r, float h) {
	if (ro.y > h) return false;
	vec2 oc = ro.xz - c, d = SUN.xz;
	float A = dot(d, d), B = dot(oc, d), C = dot(oc, oc) - r * r;
	float disc = B * B - A * C;
	if (disc <= 0.0) return false;
	float s = sqrt(disc);
	float tf = (-B + s) / A;
	if (tf <= 0.0) return false;
	float tn = max((-B - s) / A, 0.0);
	return ro.y + SUN.y * tn < h;
}

bool hitBox(vec3 ro, vec3 rd, vec3 a, vec3 b) {
	vec3 inv = 1.0 / rd;
	vec3 t0 = (a - ro) * inv, t1 = (b - ro) * inv;
	vec3 lo = min(t0, t1), hi = max(t0, t1);
	float tn = max(max(lo.x, lo.y), lo.z), tf = min(min(hi.x, hi.y), hi.z);
	return tf > max(tn, 0.001);
}

float crownShade(vec3 ro, vec3 c, vec3 r, float k) {
	vec3 oc = (ro - c) / r, dd = SUN / r;
	float A = dot(dd, dd), B = dot(oc, dd), C = dot(oc, oc) - 1.0;
	float disc = B * B - A * C;
	if (disc <= 0.0) return 1.0;
	float s = sqrt(disc);
	float t0 = max(0.0, (-B - s) / A), t1 = (-B + s) / A;
	float d = max(0.0, t1 - t0);
	if (d <= 0.0) return 1.0;
	// dappled: gaps in the leaves let spots of sun through
	vec3 q = ro + SUN * (t0 + t1) * 0.5;
	float gaps = smoothstep(0.62, 0.8, noise3(q * 1.7)) * 0.8;
	return mix(exp(-d * 1.1 * k), 1.0, gaps * exp(-d * 0.25));
}

float sunVisible(vec3 p, vec3 n) {
	vec3 ro = p + n * 0.03;
	${NE}
	${OE("z",te.northCol,te.westCol,z1,Dh,at+Gl,at+Gl,py,"ro.z > "+tt(te.northCol-at))}
	// on lighter settings only the buildings cast shadows
	if (gardenDetail < 0.5) return 1.0;
	${GE}
	if (ro.y < ${tt(Vs)} && ro.x > ${tt(Lo.x0)} && ro.x < ${tt(Lo.x1)}) {
		for (int i = 1; i <= 4; i++) {
			float t = float(i) / 4.0 * (${tt(Vs)} - ro.y) / SUN.y;
			vec3 q = ro + SUN * t;
			float w = ${tt(Il*.5)} * sqrt(max(0.0, 1.0 - pow(q.y / ${tt(Vs)}, 4.0)));
			if (hedgeDist(q.xz) < w) return 0.0;
		}
	}
	float tr = 1.0;
	${RE}
	return tr;
}
`,qE=`
precision highp float;
${uy}
varying vec3 v_pos, v_normal, v_attr, v_eye;
uniform float time, gardenDetail;
${_y}
${$E}

vec3 skyColor(vec3 d) {
	float h = max(d.y, 0.0);
	vec3 zen = vec3(0.20, 0.42, 0.80);
	vec3 hor = vec3(0.70, 0.80, 0.90);
	vec3 c = mix(hor, zen, pow(h, 0.55));
	float s = max(dot(d, SUN), 0.0);
	c += vec3(1.0, 0.9, 0.7) * (pow(s, 8.0) * 0.25 + pow(s, 200.0) * 2.0);
	// clouds on a high plane
	if (d.y > 0.02 && gardenDetail > 0.5) {
		vec2 uv = d.xz / d.y * 0.9 + vec2(time * 0.004, 0.0);
		float cl = fbm(uv * 0.55 + 3.0);
		cl = smoothstep(0.44, 0.78, cl) * smoothstep(0.02, 0.25, d.y);
		float lit = 0.88 + 0.12 * fbm(uv * 0.55 + 3.3);
		c = mix(c, vec3(1.0, 0.99, 0.97) * lit, cl * 0.9);
	}
	return c;
}

vec3 brick(vec2 q, float pink) {
	float row = floor(q.y / 0.072);
	float off = mod(row, 2.0) * 0.14;
	float col = floor((q.x + off) / 0.28);
	vec2 f = vec2(fract((q.x + off) / 0.28), fract(q.y / 0.072));
	float h = hash(vec2(col, row));
	vec3 c = mix(vec3(0.62, 0.36, 0.24), vec3(0.76, 0.52, 0.34), h);
	c = mix(c, vec3(0.70, 0.40, 0.32), pink);
	c *= 0.82 + 0.3 * hash(vec2(row, col * 1.7));
	float m = step(f.x, 0.05) + step(f.y, 0.14);
	vec3 mortar = vec3(0.74, 0.68, 0.58);
	vec3 b = mix(c, mortar, clamp(m, 0.0, 1.0) * 0.7);
	// old lime wash in patches, and some weathering
	float wash = smoothstep(0.5, 0.8, noise(q * vec2(0.5, 0.9)));
	b = mix(b, vec3(0.80, 0.66, 0.50), wash * 0.4);
	b *= 0.9 + 0.2 * noise(q * vec2(0.13, 0.4));
	return b;
}

void main() {
	float kind = floor(v_attr.x + 0.5);
	vec3 N = normalize(v_normal);
	vec3 V = v_eye - v_pos;
	float dist = length(V);
	V /= dist;

	if (kind == ${Ve.SKY}.0) {
		gl_FragColor = vec4(toNight(tonemap(skyColor(normalize(v_pos - v_eye)) * 1.05), 0.45), 1.0);
		return;
	}

	vec3 P = v_pos;
	vec3 base = vec3(0.7);
	float spec = 0.0;
	float ao = 1.0;
	float far = 0.0;

	// coordinates along a surface for patterns
	vec2 wq = abs(N.x) > 0.5 ? P.zy : (abs(N.z) > 0.5 ? P.xy : P.xz);
	float lod = smoothstep(14.0, 40.0, dist);

	if (kind == ${Ve.GROUND}.0) {
		bool yard = P.x > ${tt(Lo.x0)} && P.x < ${tt(Lo.x1)} && P.z < ${tt(Lo.z1)};
		if (!yard) {
			// stone slabs under the arcades
			vec2 g = P.xz / 0.62;
			vec2 fg = fract(g);
			float h = hash(floor(g));
			base = mix(vec3(0.66, 0.60, 0.52), vec3(0.76, 0.70, 0.62), h);
			base *= 1.0 - 0.25 * (step(fg.x, 0.03) + step(fg.y, 0.03)) * (1.0 - lod);
			spec = 0.15;
		} else {
			float ex = min(P.x - ${tt(Lo.x0)}, ${tt(Lo.x1)} - P.x);
			float ez = min(P.z - ${tt(Lo.z0)}, ${tt(Lo.z1)} - P.z);
			float edge = min(ex, ez);
			float dx = abs(P.x - ${tt(te.cx)}), dz = abs(P.z - ${tt(te.cz)});
			float rc = length(vec2(dx, dz));
			if (edge < ${tt(Xs)}) {
				// brick path laid in rows, with a stone kerb
				vec2 q = ex < ez ? P.zx : P.xz;
				base = brick(q * vec2(1.0, 2.6), 0.4) * 0.9;
				if (abs(edge - ${tt(Xs)}) < 0.08) base = vec3(0.70, 0.66, 0.60);
				spec = 0.05;
			} else if (rc < ${tt(Rh)}) {
				// brick in rings round the wellhead
				float ang = atan(P.z - ${tt(te.cz)}, P.x - ${tt(te.cx)});
				vec2 q = vec2(ang * rc, rc);
				base = brick(q * vec2(1.0, 2.6), 0.5) * 0.92;
				if (abs(rc - ${tt(Rh)}) < 0.1) base = vec3(0.70, 0.66, 0.60);
				spec = 0.05;
			} else if (dx < ${tt(Ws)} || dz < ${tt(Ws)}) {
				// pale gravel
				float g = noise(P.xz * 40.0) * 0.6 + noise(P.xz * 9.0) * 0.4;
				base = mix(vec3(0.66, 0.58, 0.46), vec3(0.86, 0.79, 0.66), mix(g, 0.5, lod));
				base *= 0.94 + 0.12 * noise(P.xz * 1.3);
				float e = min(${tt(Ws)} - min(dx, dz), 1.0);
				base *= 0.9 + 0.1 * smoothstep(0.0, 0.2, e);
			} else {
				// lawn
				float n1 = noise(P.xz * 0.35), n2 = noise(P.xz * 2.1), n3 = noise(P.xz * 23.0);
				base = mix(vec3(0.20, 0.36, 0.10), vec3(0.36, 0.52, 0.16), n1 * 0.6 + n2 * 0.4);
				base = mix(base, vec3(0.42, 0.50, 0.20), smoothstep(0.6, 0.85, n2) * 0.35);
				base *= 0.82 + 0.3 * mix(n3, 0.5, lod);
				// mown stripes
				base *= 0.96 + 0.06 * step(0.5, fract(P.x / 1.6));
				// daisies
				float d = step(0.985, hash(floor(P.xz * 9.0))) * (1.0 - lod);
				base = mix(base, vec3(0.95, 0.94, 0.86), d * 0.8);
			}
			ao *= 0.72 + 0.28 * smoothstep(0.0, 1.6, edge);
			ao *= 0.55 + 0.45 * smoothstep(0.2, 0.75, hedgeDist(P.xz));
			ao *= 0.6 + 0.4 * smoothstep(0.85, 1.6, length(P.xz - vec2(${tt(te.cx)}, ${tt(te.cz)})));
		}
	} else if (kind == ${Ve.BRICK}.0) {
		float pink = smoothstep(0.4, 0.6, noise(wq * 0.05 + 7.0));
		base = mix(brick(wq, 0.25 * pink), vec3(0.68, 0.46, 0.33), lod * 0.6);
		base *= 1.0 - 0.18 * smoothstep(0.0, 1.5, 1.6 - P.y) * noise(wq * 1.5);
		ao *= 0.78 + 0.22 * smoothstep(0.0, 1.2, P.y);
	} else if (kind == ${Ve.STONE}.0) {
		float n = noise(wq * 3.0) * 0.5 + noise(wq * 0.7) * 0.5;
		base = mix(vec3(0.74, 0.70, 0.62), vec3(0.86, 0.83, 0.76), n);
		spec = 0.1;
	} else if (kind == ${Ve.MARBLE}.0) {
		// red Verona marble
		float n = noise3(P * vec3(5.0, 1.5, 5.0)) * 0.6 + noise3(P * 14.0) * 0.4;
		base = mix(vec3(0.56, 0.32, 0.25), vec3(0.68, 0.42, 0.33), n);
		base = mix(base, vec3(0.80, 0.66, 0.56), smoothstep(0.66, 0.74, noise3(P * 9.0 + 3.0)) * 0.35);
		spec = 0.35;
	} else if (kind == ${Ve.HEDGE}.0) {
		float n = noise3(P * 9.0) * 0.55 + noise3(P * 2.5) * 0.45;
		base = mix(vec3(0.05, 0.16, 0.04), vec3(0.22, 0.38, 0.10), n);
		ao *= 0.55 + 0.45 * smoothstep(0.0, ${tt(Vs)}, P.y) * (0.6 + 0.4 * n);
		N = normalize(N + vec3(noise3(P * 13.0) - 0.5, 0.0, noise3(P * 13.0 + 5.0) - 0.5) * 0.9);
	} else if (kind == ${Ve.POT}.0) {
		base = mix(vec3(0.66, 0.34, 0.20), vec3(0.75, 0.44, 0.28), noise(wq * 6.0));
	} else if (kind == ${Ve.SOIL}.0) {
		base = vec3(0.20, 0.14, 0.09);
	} else if (kind == ${Ve.ROOF}.0) {
		// rows of curved clay tiles
		float along = abs(N.x) > abs(N.z) ? P.z : P.x;
		float rib = abs(fract(along / 0.24) - 0.5) * 2.0;
		float h = hash(vec2(floor(along / 0.24), floor(P.y / 0.42)));
		base = mix(vec3(0.58, 0.30, 0.20), vec3(0.72, 0.44, 0.30), h);
		base = mix(base, vec3(0.45, 0.42, 0.36), smoothstep(0.55, 0.85, noise(P.xz * 0.6)) * 0.4);
		base *= mix(0.62 + 0.38 * (1.0 - rib * rib), 0.85, lod);
	} else if (kind == ${Ve.SHUTTER}.0) {
		float slat = fract(P.y / 0.07);
		base = vec3(0.17, 0.30, 0.20) * (0.75 + 0.25 * smoothstep(0.1, 0.5, slat));
	} else if (kind == ${Ve.PANE}.0) {
		vec3 R = reflect(-V, N);
		base = vec3(0.03, 0.035, 0.04);
		vec3 refl = skyColor(normalize(vec3(R.x, abs(R.y), R.z))) * 0.25;
		gl_FragColor = vec4(toNight(tonemap(base + refl * (0.4 + 0.6 * pow(1.0 - abs(dot(N, V)), 3.0))), 0.45), 1.0);
		return;
	} else if (kind == ${Ve.PLASTER}.0) {
		base = mix(vec3(0.82, 0.76, 0.64), vec3(0.88, 0.83, 0.72), noise(wq * 1.3));
		// a darker dado on the back walls
		if (abs(N.y) < 0.5 && P.y < 1.1) base *= 0.82;
	} else if (kind == ${Ve.BARK}.0) {
		base = mix(vec3(0.30, 0.27, 0.24), vec3(0.45, 0.42, 0.38), noise3(P * vec3(8.0, 2.0, 8.0)));
	} else if (kind == ${Ve.IRON}.0) {
		base = vec3(0.07, 0.07, 0.07);
		spec = 0.4;
	} else if (kind == ${Ve.LEAD}.0) {
		base = mix(vec3(0.30, 0.33, 0.35), vec3(0.40, 0.43, 0.45), noise(P.xy * 0.5));
		// ribs on the domes
		float a = atan(P.z - floor(P.z / 50.0) * 50.0, 1.0);
		base *= 0.9 + 0.1 * step(0.5, fract(a * 6.0));
		far = 1.0;
	} else if (kind == ${Ve.FARBRICK}.0) {
		base = mix(vec3(0.66, 0.46, 0.34), vec3(0.74, 0.54, 0.40), noise(P.xy * 0.3));
		// a row of small arches under the eaves and some dark windows
		far = 1.0;
	} else if (kind == ${Ve.DARK}.0) {
		base = vec3(0.025, 0.022, 0.02);
	}

	// ---------- light ----------

	// in the arcade walks the sky is mostly hidden
	bool walk = (P.x < ${tt(te.westCol)} || P.x > ${tt(te.eastCol)} || P.z > ${tt(te.northCol)}) && P.y < ${tt(Ji+.05)} && P.z > ${tt(te.south-.1)} && P.z < ${tt(te.northBack+.5)};
	float skyVis = 0.55 + 0.45 * N.y;
	if (walk) {
		float depth = P.z > ${tt(te.northCol)} ? P.z - ${tt(te.northCol)} : (P.x < ${tt(te.westCol)} ? ${tt(te.westCol)} - P.x : P.x - ${tt(te.eastCol)});
		skyVis = mix(0.36, 0.14, clamp(depth / 3.0, 0.0, 1.0)) * (0.8 + 0.2 * N.y);
		if (N.y < -0.5) skyVis = 0.18;
	}

	float ndl = max(dot(N, SUN), 0.0);
	float sun = ndl > 0.0 ? sunVisible(P, normalize(v_normal)) : 0.0;

	vec3 amb = SKY_AMB * skyVis + BOUNCE * (0.35 - 0.25 * N.y) * (walk ? 1.4 : 1.0);
	vec3 col = base * (amb * ao + SUN_COL * ndl * sun);

	// a little sheen on stone and marble
	vec3 H = normalize(SUN + V);
	col += SUN_COL * spec * pow(max(dot(N, H), 0.0), 40.0) * sun * 0.6;

	// distant buildings fade into the air
	float haze = 1.0 - exp(-dist / (far > 0.5 ? 160.0 : 400.0));
	col = mix(col, vec3(0.68, 0.76, 0.86), haze * (far > 0.5 ? 0.5 : 0.25));

	gl_FragColor = vec4(toNight(tonemap(col), 0.45), 1.0);
}`,HE=`
precision highp float;
uniform mat4 proj, view;
uniform float yScale;
attribute vec3 position, normal, attr;
varying vec3 v_pos, v_normal, v_attr, v_eye;
void main() {
	v_pos = position;
	v_normal = normal;
	v_attr = attr;
	vec3 t = view[3].xyz;
	v_eye = -vec3(dot(view[0].xyz, t), dot(view[1].xyz, t), dot(view[2].xyz, t));
	vec3 p = position;
	p.y *= yScale;
	gl_Position = proj * view * vec4(p, 1.0);
}`,BE=`
precision highp float;
uniform mat4 proj, view;
uniform float yScale, time;
attribute vec3 center, par, light, tint, bloom;
attribute vec2 corner;
varying vec2 v_uv;
varying vec3 v_light, v_tint, v_bloom, v_pos;
void main() {
	vec3 c = center;
	// a gentle breeze
	float sway = sin(time * 1.3 + c.x * 0.7 + c.z * 0.5) * 0.025 * max(c.y - 1.0, 0.0) / 6.0;
	c.x += sway;
	c.z += sway * 0.6;
	c.y *= yScale;
	vec4 vp = view * vec4(c, 1.0);
	float s = par.x, rot = par.z;
	vec2 o = vec2(cos(rot) * corner.x - sin(rot) * corner.y, sin(rot) * corner.x + cos(rot) * corner.y);
	vp.xy += o * s * 0.5 * vec2(1.0, yScale);
	gl_Position = proj * vp;
	float cell = par.y;
	vec2 cuv = corner * 0.5 + 0.5;
	v_uv = (vec2(mod(cell, 2.0), floor(cell / 2.0)) + vec2(cuv.x, 1.0 - cuv.y)) * 0.5;
	v_light = light;
	v_tint = tint;
	v_bloom = bloom;
	v_pos = center;
}`,jE=`
precision highp float;
${uy}
uniform sampler2D leaves;
varying vec2 v_uv;
varying vec3 v_light, v_tint, v_bloom, v_pos;
${_y}
void main() {
	vec4 t = texture2D(leaves, v_uv);
	if (t.a < 0.5) discard;
	float white = smoothstep(0.45, 0.7, min(t.r, min(t.g, t.b)));
	float lum = dot(t.rgb, vec3(0.33));
	vec3 base = mix(t.rgb * v_tint * 1.15, v_bloom * (0.7 + 0.3 * lum), white);
	float sun = v_light.x, occl = v_light.y, facing = v_light.z;
	// leaves glow a little when the sun is behind them
	vec3 col = base * (SKY_AMB * 0.75 * occl + BOUNCE * 0.25 + SUN_COL * sun * (0.25 + 0.75 * facing) * 0.95);
	col += vec3(0.9, 0.95, 0.8) * sun * facing * 0.05;
	gl_FragColor = vec4(toNight(tonemap(col), 0.45), 1.0);
}`;function UE(e,t,o){let n=e.texture({data:[[o]],min:"linear",mag:"linear"});return fetch(t).then(r=>{if(!r.ok)throw new Error("Could not load "+t);return r.blob()}).then(r=>createImageBitmap(r,{premultiplyAlpha:"none"})).then(r=>n({data:r,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",wrapS:"clamp",wrapT:"clamp"})).catch(r=>console.error(r)),n}N1.exports=e=>{let t=LE(),o=CE(),n=UE(e,"res/garden/foliage.webp",[0,0,0,0]),r=Date.now(),a=()=>T1.motion?window.__streetClock!==void 0?window.__streetClock:(Date.now()-r)/1e3:20,i=e({frag:qE,vert:HE,attributes:{position:t.position,normal:t.normal,attr:t.attr},elements:new Uint32Array(t.elements),uniforms:{time:a,gardenDetail:()=>T1.gardenDetail}}),s=e({frag:jE,vert:BE,attributes:{center:o.center,corner:o.corner,par:o.par,light:o.light,tint:o.tint,bloom:o.bloom},elements:new Uint32Array(o.elements),uniforms:{leaves:n,time:a},cull:{enable:!1},count:()=>Math.floor(o.elements.length*T1.leafShare/6)*6});return function(){i(),s()}};N1.exports.layout={G:te,YARD:Lo,SUN:ti}});var Ty=pe((jL,Ay)=>{"use strict";var WE=nr().GLSL,VE=Ns(),{C:Sy}=or(),gr=Sy.x1+.35,I1=Sy.zc,R1=[gr-7.3,2,I1],My=5.2*Math.PI/180,Ey=2100,XE=725,YE=1288,KE=1450,QE=2576,Mi=I1-3.2,qh=I1+3.3,O1=gr+5,P1=gr+11.7,uc=3.9,Hl=gr+22.7,Gh=40;function ZE(){let e=[],t=[],o=[],n=[],r=VE.createBuilder(e,t,o,n),a=(f,u,h,p,v,d)=>{let m=[];for(let g=0;g<=v;g++){m.push([]);for(let y=0;y<=d;y++){let b=[0,1,2].map(k=>f[k]+u[k]*g/v+h[k]*y/d);m[g].push(r.vert(b,p,[0,0,0]))}}for(let g=0;g<v;g++)for(let y=0;y<d;y++)r.tri(m[g][y],m[g+1][y],m[g+1][y+1]),r.tri(m[g][y],m[g+1][y+1],m[g][y+1])},i=qh-Mi,s=.7;a([gr-s,0,Mi],[O1-gr+s,0,0],[0,0,i],[0,1,0],6,4);let c=P1-O1,l=Math.hypot(c,uc);return a([O1,0,Mi],[c,uc,0],[0,0,i],[-uc/l,c/l,0],6,4),a([P1,uc,Mi],[Hl-P1,0,0],[0,0,i],[0,1,0],6,4),a([gr-s,0,Mi],[Hl-gr+s,0,0],[0,Gh,0],[0,0,1],12,12),a([gr-s,0,qh],[Hl-gr+s,0,0],[0,Gh,0],[0,0,-1],12,12),a([Hl,0,Mi],[0,Gh,0],[0,0,i],[-1,0,0],8,4),a([gr-s,Gh,Mi],[Hl-gr+s,0,0],[0,0,i],[0,-1,0],6,4),{position:e,normal:t,elements:o,attr:n}}var Pr=e=>e.toFixed(5),$h=[[gr+3.4,3.7,Mi+.01,1],[gr+8.6,4.1,qh-.01,-1],[gr+14.8,uc+3.3,Mi+.01,1],[gr+19.6,uc+3.6,qh-.01,-1]],JE=`
precision highp float;
${WE}
uniform sampler2D photo;
uniform float time;
varying vec3 v_pos;
varying vec3 v_normal;
const int NLAMP = ${$h.length};
vec4 LAMP[NLAMP];

void main() {
	${$h.map((e,t)=>`LAMP[${t}] = vec4(${Pr(e[0])}, ${Pr(e[1])}, ${Pr(e[2])}, ${Pr(e[3])});`).join(`
	`)}
	vec3 d = v_pos - vec3(${Pr(R1[0])}, ${Pr(R1[1])}, ${Pr(R1[2])});
	float c = ${Pr(Math.cos(My))}, s = ${Pr(Math.sin(My))};
	float fw = d.x * c + d.y * s;
	float up = -d.x * s + d.y * c;
	fw = max(fw, 0.05);
	vec2 px = vec2(${Pr(XE)} + ${Pr(Ey)} * d.z / fw, ${Pr(YE)} - ${Pr(Ey)} * up / fw);
	vec2 uv = px / vec2(${Pr(KE)}, ${Pr(QE)});
	vec2 cuv = clamp(uv, vec2(0.002), vec2(0.998));
	vec3 col = texture2D(photo, cuv).rgb;
	// beyond the edge of the photo, soften what is smeared in from the edge
	float outside = length(max(abs(uv - 0.5) - 0.5, 0.0));
	// (a very blurred sample there, so it reads as a wall in shade, not as streaks)
	vec3 soft = texture2D(photo, cuv, 7.0).rgb * vec3(0.95, 0.9, 0.82);
	col = mix(col, soft, smoothstep(0.0, 0.06, outside));
	// the photo is a little dark for a sunny day
	col = pow(col, vec3(0.9)) * 1.08;
	vec3 lit = toNight(col, 0.28);
	// the street's lamps: old iron lanterns on brackets high on the house
	// walls, burning low; warm pools on the walls and the paving under them
	float lampK = mix(0.22, 1.0, night);
	vec3 albedo = pow(col, vec3(1.1)) * 1.3 + 0.03;
	for (int i = 0; i < ${$h.length}; i++) {
		vec4 L = LAMP[i];                       // x, y, z, side (+1 left wall, -1 right)
		vec3 d = L.xyz - v_pos;
		float dd = dot(d, d);
		float fl = 0.92 + 0.05 * sin(time * 7.3 + float(i) * 2.1) + 0.03 * sin(time * 17.0 + float(i));
		// the wall it hangs on is lit across, the paving from above
		float face = v_normal.y > 0.5 ? max(normalize(d).y, 0.0) : 0.35 + 0.65 * max(dot(v_normal, normalize(d)), 0.0);
		lit += albedo * vec3(1.0, 0.62, 0.30) * face * fl * lampK * 3.2 / (0.6 + dd * 0.45);
	}
	gl_FragColor = vec4(lit, 1.0);
}`,eS=`
precision highp float;
uniform mat4 proj, view;
uniform float yScale;
attribute vec3 position, normal;
varying vec3 v_pos;
varying vec3 v_normal;
void main() {
	v_pos = position;
	v_normal = normal;
	vec3 p = position;
	p.y *= yScale;
	gl_Position = proj * view * vec4(p, 1.0);
}`;Ay.exports=e=>{let t=ZE(),o=e.texture({data:[[[120,105,85]]],min:"linear",mag:"linear"});fetch("res/florence/photo.jpg").then(s=>{if(!s.ok)throw new Error("Could not load the Florence photo");return s.blob()}).then(s=>createImageBitmap(s)).then(s=>o({data:s,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",wrapS:"clamp",wrapT:"clamp"})).catch(s=>console.error(s));let n=e({frag:JE,vert:eS,attributes:{position:t.position,normal:t.normal},elements:new Uint32Array(t.elements),uniforms:{photo:o},cull:{enable:!1}}),r={pos:[],nrm:[],k:[],idx:[]},a=(s,c,l)=>{let[f,u,h]=s,p=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,1],[0,1,0],[-1,0,0]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[0,0,1],[-1,0,0]]];for(let[v,d,m]of p){let g=r.pos.length/3;for(let[y,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.pos.push(f+v[0]*c[0]+d[0]*y*c[0]+m[0]*b*c[0],u+v[1]*c[1]+d[1]*y*c[1]+m[1]*b*c[1],h+v[2]*c[2]+d[2]*y*c[2]+m[2]*b*c[2]),r.nrm.push(...v),r.k.push(l);r.idx.push(g,g+1,g+2,g,g+2,g+3)}};for(let s of $h){let c=s[3],l=s[2]+c*.42;a([s[0],s[1],l],[.11,.17,.11],1);for(let f of[-1,1])for(let u of[-1,1])a([s[0]+f*.11,s[1],l+u*.11],[.014,.18,.014],0);a([s[0],s[1]+.2,l],[.15,.03,.15],0),a([s[0],s[1]+.27,l],[.05,.05,.05],0),a([s[0],s[1]-.19,l],[.09,.025,.09],0),a([s[0],s[1]+.34,s[2]+c*.21],[.015,.015,.21],0),a([s[0],s[1]+.15,s[2]+c*.03],[.04,.24,.03],0)}let i=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec3 position, normal;
		attribute float k;
		varying vec3 v_n, v_pos;
		varying float v_k;
		void main() {
			v_n = normal; v_k = k; v_pos = position;
			vec3 p = position; p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night, time;
		varying vec3 v_n, v_pos;
		varying float v_k;
		void main() {
			float lampK = mix(0.22, 1.0, night);
			float fl = 0.92 + 0.06 * sin(time * 7.3 + v_pos.x) + 0.03 * sin(time * 17.0);
			if (v_k > 0.5) {
				gl_FragColor = vec4(vec3(1.0, 0.62, 0.30) * (0.45 + 1.5 * lampK) * fl, 1.0);
				return;
			}
			// old black iron, catching a little of its own light from below
			vec3 c = vec3(0.025, 0.022, 0.02) * (0.6 + 0.4 * max(v_n.y, 0.0));
			c += vec3(0.30, 0.18, 0.08) * lampK * max(-v_n.y, 0.0) * 0.4;
			gl_FragColor = vec4(c, 1.0);
		}`,attributes:{position:r.pos,normal:r.nrm,k:r.k},elements:new Uint16Array(r.idx),cull:{enable:!1}});return function(){n(),i()}}});var Ry=pe((UL,Ny)=>{"use strict";var tS=nr().GLSL,{A:Bh,BENCH:D1,SHAFT:F1,TREE:Bl,oculusGLSL:oS}=ta(),nS=Ar(),Hh=Bl.sxz,Ly=Bl.sy,zy=Bl.yaw;function rS(e){let t=new DataView(e),o=t.getUint32(4,!0),n=t.getUint32(8,!0),r=t.getUint32(12,!0),a=[0,1,2].map(h=>t.getFloat32(16+h*4,!0)),i=[0,1,2].map(h=>t.getFloat32(28+h*4,!0)),s=40,c=new Uint16Array(e,s,o*3);s+=o*6;let l=new Uint16Array(e,s,o*2);s+=o*4;let f=new Int8Array(e,s,o*3);s+=o*3,s=s+3&-4;let u=new Uint32Array(e,s,r);return{nV:o,nWood:n,nI:r,mn:a,sz:i,pos:c,uv:l,nrm:f,idx:u}}function aS(e){let t=new Float32Array(e.nV*3),o=new Float32Array(e.nV*3),n=new Float32Array(e.nV*2),r=new Float32Array(e.nV),a=Math.cos(zy),i=Math.sin(zy);for(let s=0;s<e.nV;s++){let c=(e.mn[0]+e.pos[s*3]/65535*e.sz[0])*Hh,l=(e.mn[1]+e.pos[s*3+1]/65535*e.sz[1])*Ly,f=(e.mn[2]+e.pos[s*3+2]/65535*e.sz[2])*Hh;t[s*3]=Bh.cx+a*c+i*f,t[s*3+1]=D1.soil+.02+l,t[s*3+2]=Bh.zc-i*c+a*f;let u=e.nrm[s*3]/127/Hh,h=e.nrm[s*3+1]/127/Ly,p=e.nrm[s*3+2]/127/Hh,v=Math.hypot(u,h,p)||1;u/=v,h/=v,p/=v,o[s*3]=a*u+i*p,o[s*3+1]=h,o[s*3+2]=-i*u+a*p,n[s*2]=e.uv[s*2]/65535,n[s*2+1]=e.uv[s*2+1]/65535,r[s]=s>=e.nWood?1:0}return{position:t,normal:o,uv:n,leaf:r,elements:e.idx}}function Cy(e,t,o,n){let r=e.texture({data:[[n]],min:"linear",mag:"linear"});return fetch(t).then(a=>{if(!a.ok)throw new Error("Could not load "+t);return a.blob()}).then(a=>createImageBitmap(a,{premultiplyAlpha:"none"}).catch(()=>new Promise((i,s)=>{let c=new Image;c.onload=()=>i(c),c.onerror=s,c.src=URL.createObjectURL(a)}))).then(a=>r({data:a,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",...o})).catch(a=>console.error(a)),r}var Yn=e=>e.toFixed(4),dc=Bl.crownC,pc=Bl.crownR,iS=`
precision highp float;
uniform mat4 proj, view;
uniform float yScale, time;
attribute vec3 position, normal;
attribute vec2 uv;
attribute float leaf;
varying vec3 v_pos, v_n;
varying vec2 v_uv;
varying float v_leaf, v_shade;
varying vec3 v_eye;

const vec3 SHAFT = vec3(${Yn(F1[0])}, ${Yn(F1[1])}, ${Yn(F1[2])});

void main() {
	vec3 p = position;
	// the air in the court is never quite still. The whole tree leans
	// with it, slowly, more the higher and the further out on a limb
	// (wood and leaves together, so every leaf stays on its twig) ...
	float h = max(p.y - 1.2, 0.0);
	vec2 out2 = p.xz - vec2(${Yn(Bh.cx)}, ${Yn(Bh.zc)});
	float reach = h * (0.5 + 0.35 * length(out2));
	float breeze = sin(time * 0.43 + p.x * 0.35 + p.z * 0.27) * 0.6 + sin(time * 0.19 + 1.7) * 0.4;
	p.x += breeze * 0.010 * reach;
	p.z += (sin(time * 0.37 + p.z * 0.41 + 2.1) * 0.6 + sin(time * 0.23) * 0.4) * 0.008 * reach;
	// ... each bough nods on its own ...
	float bough = sin(time * 0.9 + floor(p.y * 0.8) * 2.4 + atan(out2.y, out2.x) * 2.0);
	p.y += bough * 0.006 * reach;
	// ... and now and then a breath passes through the crown and the
	// leaves it touches shiver
	float gustWave = smoothstep(0.55, 1.0, sin(time * 0.31 + p.x * 0.6 - p.z * 0.4 + p.y * 0.3));
	float shiver = 0.25 + 0.75 * gustWave;
	p.x += leaf * sin(time * 3.1 + p.y * 7.3 + p.z * 5.9) * 0.009 * shiver * min(h, 2.5);
	p.y += leaf * sin(time * 2.7 + p.x * 6.1 + p.z * 4.3) * 0.006 * shiver * min(h, 2.5);
	p.z += leaf * cos(time * 2.3 + p.x * 6.7) * 0.008 * shiver * min(h, 2.5);
	v_pos = p;
	v_n = normal;
	v_uv = uv;
	v_leaf = leaf;
	vec3 tv = view[3].xyz;
	v_eye = -vec3(dot(view[0].xyz, tv), dot(view[1].xyz, tv), dot(view[2].xyz, tv));
	v_eye.y *= yScale;

	// how much of the crown lies between this point and the oculus
	vec3 cc = vec3(${Yn(dc[0])}, ${Yn(dc[1])}, ${Yn(dc[2])});
	vec3 cr = vec3(${Yn(pc[0])}, ${Yn(pc[1])}, ${Yn(pc[2])});
	vec3 oc = (p - cc) / cr, dd = SHAFT / cr;
	float a = dot(dd, dd), b = dot(oc, dd), c = dot(oc, oc) - 1.0;
	float disc = b * b - a * c;
	float inside = 0.0;
	if (disc > 0.0) {
		float sq = sqrt(disc);
		inside = max(0.0, (-b + sq) / a - max(0.0, (-b - sq) / a));
	}
	v_shade = exp(-inside * 1.3);

	p.y *= yScale;
	gl_Position = proj * view * vec4(p, 1.0);
}`,ts=ji(),sS=`
precision highp float;
${tS}
uniform float time;
${ts.lanternGLSL(ts.TREE_LANTERN)}
const vec3 LANTERN_POS = vec3(${ts.LANTERNS[ts.TREE_LANTERN[0]].x.toFixed(3)}, ${ts.LANTERNS[ts.TREE_LANTERN[0]].y.toFixed(3)}, ${ts.LANTERNS[ts.TREE_LANTERN[0]].z.toFixed(3)});
uniform sampler2D leaves, bark;
varying vec3 v_pos, v_n;
varying vec2 v_uv;
varying float v_leaf, v_shade;
varying vec3 v_eye;

${oS()}

float hash3(vec3 p) {
	p = fract(p * 0.1031);
	p += dot(p, p.yzx + 33.33);
	return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
	vec3 i = floor(p), g = fract(p);
	g = g * g * (3.0 - 2.0 * g);
	return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), g.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), g.x), g.y),
	           mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), g.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), g.x), g.y), g.z);
}

float oculusSun(vec3 p) {
	return oculusOpen(p);
}

void main() {
	vec3 N = normalize(v_n);
	vec3 V = normalize(v_eye - v_pos);
	vec3 base;
	float rough = 0.0;
	if (v_leaf > 0.5) {
		vec4 t = texture2D(leaves, v_uv);
		// (seen from across the hall a leaf is smaller than a pixel, and a
		// hard cut-out would thin the crown away to nothing: further off,
		// more of each leaf is kept, so the tree stays as full as it is)
		float away = length(v_eye - v_pos);
		if (t.a < mix(0.5, 0.2, smoothstep(2.5, 11.0, away))) discard;
		base = t.rgb * vec3(0.92, 1.0, 0.86);
		// no two sprays of leaves are the same green: some younger and
		// yellower, some older and darker, a few just turning
		float kind = noise3(v_pos * 1.7);
		float fine = noise3(v_pos * 9.0);
		base *= mix(vec3(0.80, 0.86, 0.78), vec3(1.12, 1.10, 0.92), kind);
		base = mix(base, base * vec3(1.25, 1.02, 0.62), smoothstep(0.80, 0.97, fine) * 0.55);
		base *= 0.9 + 0.2 * fine;
		if (!gl_FrontFacing) N = -N;
	} else {
		// bark from the three sides, blended by the normal
		vec3 w = abs(N);
		w = pow(w, vec3(4.0));
		w /= (w.x + w.y + w.z);
		vec3 q = v_pos * 0.9;
		base = texture2D(bark, q.yz).rgb * w.x + texture2D(bark, q.xz).rgb * w.y + texture2D(bark, q.xy).rgb * w.z;
		// the furrows of the bark are deep and dark, the ridges catch the
		// light; a little moss low down and on the side away from the sun
		float ridge = dot(base, vec3(0.333));
		rough = smoothstep(0.18, 0.55, ridge);
		base *= 0.74 + 0.36 * rough;
		float moss = smoothstep(0.45, 0.75, noise3(v_pos * vec3(2.3, 1.1, 2.3))) * (1.0 - smoothstep(0.4, 2.6, v_pos.y)) * (0.4 + 0.6 * max(-dot(N, SHAFT), 0.0));
		base = mix(base, base * vec3(0.78, 0.95, 0.60) + vec3(0.006, 0.014, 0.003), moss * 0.4);
	}

	// depth in the crown: darker deep inside
	vec3 rel = (v_pos - vec3(${Yn(dc[0])}, ${Yn(dc[1])}, ${Yn(dc[2])})) / vec3(${Yn(pc[0])}, ${Yn(pc[1])}, ${Yn(pc[2])});
	float outer = clamp(length(rel), 0.0, 1.0);
	float ao = mix(0.38, 1.0, outer * outer) * (0.75 + 0.25 * smoothstep(0.4, 2.0, v_pos.y));
	// and the trunk darkens where it meets the soil
	ao *= 0.6 + 0.4 * smoothstep(${Yn(D1.soil)}, ${Yn(D1.soil+.5)}, v_pos.y);

	// soft daylight in the court, coming mostly from above
	float up = 0.6 + 0.4 * N.y;
	float light = (0.40 + 0.24 * up) * ao;

	// the shaft of sun through the oculus, broken into flecks by the
	// leaves above: they drift as the crown moves
	float dapple = mix(1.0, smoothstep(0.30, 0.62, noise3(v_pos * 3.1 + vec3(time * 0.07, 0.0, time * 0.05))), 0.75 * (1.0 - v_shade * 0.6));
	float lit = oculusSun(v_pos) * v_shade * dapple;
	float ndl = v_leaf > 0.5 ? (0.35 + 0.65 * abs(dot(N, SHAFT))) : max(dot(N, SHAFT), 0.0) * (0.6 + 0.4 * rough);
	float sun = lit * ndl;
	light += sun * 1.5;

	vec3 col = base * light * vec3(1.03, 1.0, 0.94);
	if (v_leaf > 0.5) {
		// a leaf with the sun behind it lights up from inside, most of all
		// when you look towards the sun through it
		float behind = max(dot(-N, SHAFT), 0.0);
		float towards = pow(max(dot(-V, SHAFT), 0.0), 2.0);
		col += base * vec3(0.80, 0.95, 0.30) * lit * (0.30 + 0.9 * behind * (0.4 + 1.6 * towards));
		// and its waxy face throws a small cold glint of the sky
		vec3 H = normalize(SHAFT + V);
		col += vec3(0.9, 0.95, 1.0) * pow(max(dot(N, H), 0.0), 42.0) * (0.10 + 0.55 * lit) * ao;
		// the edge of the crown against the bright dome: a thin rim
		col += base * pow(1.0 - abs(dot(N, V)), 3.0) * 0.18 * outer;
	}
	// at night the little lantern on the bench glints on the bark and
	// the undersides of the leaves
	vec3 lan = lanternLight(v_pos, v_leaf > 0.5 ? normalize(LANTERN_POS - v_pos) : N);
	gl_FragColor = vec4(toNight(col, 1.15) + base * lan * 1.2, 1.0);
}`;Ny.exports=e=>{let t=null,o=Cy(e,"res/tree/leaves.webp",{wrapS:"clamp",wrapT:"clamp"},[60,80,40,0]),n=Cy(e,"res/tree/bark.jpg",{wrapS:"repeat",wrapT:"repeat"},[90,80,70]),r=Date.now();return fetch("res/tree.bin").then(a=>{if(!a.ok)throw new Error("Could not load the tree");return a.arrayBuffer()}).then(a=>{let i=aS(rS(a));t=e({vert:iS,frag:sS,attributes:{position:i.position,normal:i.normal,uv:i.uv,leaf:i.leaf},elements:i.elements,uniforms:{leaves:o,bark:n,time:()=>nS.motion?typeof window!="undefined"&&window.__streetClock!==void 0?window.__streetClock:(Date.now()-r)/1e3:0},cull:{enable:!1}})}).catch(a=>console.error(a)),function(){t&&t()}}});var Vh=pe((WL,Fy)=>{"use strict";var vc=bi(),cS="res/audio/go-tomorrow.mp3",lS="res/audio/go-tomorrow.json",Py="gallery-sound",jh=[vc.PIANO.x,1,vc.PIANO.z],fS=vc.R,Ur=!0;try{localStorage.getItem(Py)==="off"&&(Ur=!1)}catch(e){}var yn=null,ur=null,jl=null,Ul=null,os=null,Ei=null,Ys=!1,Uh=null,Oy=[],hS=(typeof performance!="undefined"?performance.now():0)/1e3;function uS(e){let t=Math.floor(e.sampleRate*2.6),o=e.createBuffer(2,t,e.sampleRate),n=12345,r=()=>(n=n*16807%2147483647,n/10737418235e-1-1);for(let a=0;a<2;a++){let i=o.getChannelData(a),s=0;for(let c=0;c<t;c++){let l=c/e.sampleRate,f=.25+.6*Math.exp(-l*2.2);s+=(r()-s)*f,i[c]=s*Math.pow(1-c/t,2.2)*Math.exp(-l*1.5)*(l<.012?l/.012:1)}}return o}function dS(){if(yn)return;yn=new Audio,yn.src=cS,yn.loop=!0,yn.preload="auto",yn.crossOrigin="anonymous";let e=window.AudioContext||window.webkitAudioContext;if(!e){yn.volume=.2;return}try{ur=new e;let t=ur.createMediaElementSource(yn);os=ur.createBiquadFilter(),os.type="lowpass",os.frequency.value=1500,os.Q.value=.4,jl=ur.createGain(),jl.gain.value=0,Ul=ur.createGain(),Ul.gain.value=0;let o=ur.createConvolver();o.buffer=uS(ur),Ei=ur.createGain(),Ei.gain.value=Ur?1:0,t.connect(os),os.connect(jl),jl.connect(Ei),os.connect(o),o.connect(Ul),Ul.connect(Ei),Ei.connect(ur.destination)}catch(t){ur=null,yn.volume=.2}}function Iy(){if(Ys||!Ur)return;dS();let e=()=>yn.play().then(()=>{Ys=!0}).catch(()=>{});ur&&ur.state==="suspended"?ur.resume().then(e,e):e()}typeof window!="undefined"&&(["pointerdown","pointerup","touchend","keydown","click"].forEach(e=>window.addEventListener(e,Iy,{capture:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{!yn||!Ys||(document.hidden?yn.pause():Ur&&yn.play().catch(()=>{}))}),fetch(lS).then(e=>e.ok?e.json():null).then(e=>{if(!e)return;let t=o=>{let n=o.map(i=>i[2]).sort((i,s)=>i-s),r=n[Math.floor(n.length*.03)]||0,a=n[Math.floor(n.length*.97)]||1;return o.map(i=>({t:i[0],w:i[1],x:Math.max(0,Math.min(1,(i[2]-r)/Math.max(a-r,.001)))}))};Uh={left:t(e.l),right:t(e.r),level:e.e,dur:e.d}}).catch(()=>{}));var Wh={AT:jh,listen(e){if(!ur||!Ys)return;let t=e[0]-jh[0],o=e[2]-jh[2],n=Math.hypot(t,o,(e[1]-jh[1])*.5),r=Math.hypot(e[0]-vc.C.x,e[2]-vc.C.z)<fS+.4||e[0]<-.2&&Math.abs(e[2]-vc.C.z)<4,a,i,s;if(r){let l=Math.max(0,Math.min(1,(n-1.2)/5));a=1-.3*l,i=.22+.16*l,s=16e3}else{let l=5.5/Math.max(n,5.5),f=e[0]>14.2&&e[2]<12?.6:1;a=.5*Math.pow(l,1.5)*f,i=.34*Math.pow(l,.95)*f,s=(650+9e3*Math.pow(l,1.3))*(f<1?.7:1)}let c=ur.currentTime;jl.gain.setTargetAtTime(a,c,.35),Ul.gain.setTargetAtTime(i,c,.35),os.frequency.setTargetAtTime(s,c,.35)},time(){let e=Uh&&Uh.dur||158;return yn&&Ys&&!yn.paused||yn&&Ys?yn.currentTime%e:((performance.now()/1e3-hS)%e+e)%e},get cues(){return Uh},get on(){return Ur},set(e){Ur=!!e;try{localStorage.setItem(Py,Ur?"on":"off")}catch(t){}Ur?(Iy(),yn&&Ys&&yn.play().catch(()=>{}),Ei&&Ei.gain.setTargetAtTime(1,ur.currentTime,.2)):Ei?Ei.gain.setTargetAtTime(0,ur.currentTime,.15):yn&&yn.pause(),Oy.forEach(t=>t(Ur))},toggle(){Wh.set(!Ur)},onChange(e){Oy.push(e)},button(e){let t='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg>',o='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',n=document.createElement("button");n.type="button",n.className=e+" sound-toggle";let r=()=>{n.innerHTML=Ur?t:o,n.setAttribute("aria-label",Ur?"Turn the music off":"Turn the music on"),n.title=Ur?"Music on":"Music off",n.setAttribute("aria-pressed",Ur?"true":"false")};return r(),Wh.onChange(r),["mousedown","pointerdown"].forEach(a=>n.addEventListener(a,i=>i.stopPropagation())),n.addEventListener("click",a=>{a.stopPropagation(),Wh.toggle()}),n}};Fy.exports=Wh});var Xy=pe((VL,B1)=>{"use strict";var q1=nr().GLSL,{A:Dy,BENCH:jy,oculusGLSL:Uy}=ta(),Gy=Ar(),Wy=bi(),$y=Vh(),pS=1.74,vS=1.877,xr=pS/vS,Qs={x:Dy.cx-1.22,z:Dy.zc+.02,hipY:jy.seat+.115},Ho=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],Ia=e=>[-e[0],-e[1],-e[2],e[3]],rs=(e,t)=>{let o=Math.hypot(e[0],e[1],e[2])||1,n=Math.sin(t/2);return[e[0]/o*n,e[1]/o*n,e[2]/o*n,Math.cos(t/2)]},Xh=(e,t,o)=>Ho(rs([0,0,1],o*Math.PI/180),Ho(rs([0,1,0],t*Math.PI/180),rs([1,0,0],e*Math.PI/180))),H1=e=>{let t=Math.hypot(...e)||1;return e.map(o=>o/t)},ni=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Vl=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ns=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],$1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Kh=e=>Math.hypot(e[0],e[1],e[2]),Wl=e=>{let t=Kh(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Zh=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],mS=(e,t)=>{let o=[e[0],e[1],e[2]],n=ns(Zh(o,t),2);return Vl(Vl(t,ns(n,e[3])),Zh(o,n))},gS=(e,t)=>{let o=Zh(e,t),n=1+$1(e,t);return n<1e-6?[0,0,1,0]:H1([o[0],o[1],o[2],n])};function na(e,t,o){let[n,r,a,i]=t,s=n*n,c=r*r,l=a*a,f=n*r,u=n*a,h=r*a,p=i*n,v=i*r,d=i*a;return[(1-2*(c+l))*o[0],2*(f+d)*o[0],2*(u-v)*o[0],0,2*(f-d)*o[1],(1-2*(s+l))*o[1],2*(h+p)*o[1],0,2*(u+v)*o[2],2*(h-p)*o[2],(1-2*(s+c))*o[2],0,e[0],e[1],e[2],1]}function Dn(e,t){let o=new Array(16);for(let n=0;n<4;n++)for(let r=0;r<4;r++)o[n*4+r]=e[r]*t[n*4]+e[4+r]*t[n*4+1]+e[8+r]*t[n*4+2]+e[12+r]*t[n*4+3];return o}function G1(e){let t=Math.hypot(e[0],e[1],e[2]),o=Math.hypot(e[4],e[5],e[6]),n=Math.hypot(e[8],e[9],e[10]),r=e[0]/t,a=e[1]/t,i=e[2]/t,s=e[4]/o,c=e[5]/o,l=e[6]/o,f=e[8]/n,u=e[9]/n,h=e[10]/n,p=r+c+h,v;if(p>0){let d=Math.sqrt(p+1)*2;v=[(l-u)/d,(f-i)/d,(a-s)/d,d/4]}else if(r>c&&r>h){let d=Math.sqrt(1+r-c-h)*2;v=[d/4,(s+a)/d,(f+i)/d,(l-u)/d]}else if(c>h){let d=Math.sqrt(1+c-r-h)*2;v=[(s+a)/d,d/4,(u+l)/d,(f-i)/d]}else{let d=Math.sqrt(1+h-r-c)*2;v=[(f+i)/d,(u+l)/d,d/4,(a-s)/d]}return H1(v)}var Qh={LeftUpLeg:[-62,10,0],LeftLeg:[122,0,0],LeftFoot:[30,0,0],RightUpLeg:[0,-3,-2],RightLeg:[4,0,0],RightFoot:[35,-12,0],Neck:[10,0,0],Head:[6,0,0],LeftShoulder:[0,0,6],LeftArm:[-112.4,3.4,62.5],LeftForeArm:[0,-122.6,0],LeftHand:[0,0,-10],RightShoulder:[0,0,0],RightArm:[0,78,-8],RightForeArm:[0,14,0],RightHand:[0,0,0]};for(let e of["Left","Right"]){let t=e==="Left"?-1:1,o=e==="Left"?1:.35;["Index","Middle","Ring","Pinky"].forEach((n,r)=>{Qh[e+"Hand"+n+"1"]=[0,0,t*(18+r*6)*o],Qh[e+"Hand"+n+"2"]=[0,0,t*(26+r*6)*o],Qh[e+"Hand"+n+"3"]=[0,0,t*16*o]})}function Ks(e,t,o){let n=e-t;return n-=Math.round(n),Math.exp(-(n/o)*(n/o))}function qy(e){let t=9+20*Math.cos(2*Math.PI*e),o=4+13*Ks(e,.14,.07)+57*Ks(e,.72,.12),n=5*Ks(e,.06,.04)-9*Ks(e,.42,.12)+17*Ks(e,.62,.05)-3*Ks(e,.85,.1),r=-26*Ks(e,.58,.06);return{hip:t,knee:o,ankle:n,toe:r}}function xS(e){let t=(e%1+1)%1,o=qy(t),n=qy(t+.5),r=Math.cos(2*Math.PI*t),a=Math.sin(2*Math.PI*t);return{swing:{LeftArm:[16*r,0,0],RightArm:[-16*r,0,0],LeftForeArm:[0,-14-8*Math.max(0,-r),0],RightForeArm:[0,14+8*Math.max(0,r),0]},pose:{Hips:[0,5*a,1.5*Math.cos(4*Math.PI*t)],Spine1:[3,-4*a,0],LeftUpLeg:[-o.hip,0,0],LeftLeg:[o.knee,0,0],LeftFoot:[o.ankle,0,0],LeftToeBase:[o.toe,0,0],RightUpLeg:[-n.hip,0,0],RightLeg:[n.knee,0,0],RightFoot:[n.ankle,0,0],RightToeBase:[n.toe,0,0],LeftArm:[0,0,-78],RightArm:[0,0,78],LeftHand:[0,0,-8],RightHand:[0,0,8]},sway:.022*r}}var Hy=`
precision highp float;
uniform mat4 proj, view;
uniform float yScale;
attribute vec3 position, normal;
attribute vec2 uv;
varying vec3 v_pos, v_n, v_eye;
varying vec2 v_uv;
void main() {
	v_pos = position;
	vec3 tt = view[3].xyz;
	v_eye = -vec3(dot(view[0].xyz, tt), dot(view[1].xyz, tt), dot(view[2].xyz, tt));
	v_n = normal;
	v_uv = uv;
	vec3 p = position;
	p.y *= yScale;
	gl_Position = proj * view * vec4(p, 1.0);
}`,Jh=ji(),By=`#extension GL_OES_standard_derivatives : enable
precision highp float;
${q1}
uniform float time;
${Wy.roomGLSL()}
${Jh.lanternGLSL(Jh.TREE_LANTERN)}
uniform sampler2D tex;
uniform float alphaCut, skin, glowLight, kind, alphaScale;
uniform vec3 glowPos;
// in the confessional: the priest's lamp (xyz, strength), and how much of
// the court's own light reaches him (0 there)
uniform vec4 boothLamp;
uniform float court;
// 1 in the stair hall: lit by the candles round the piano
uniform float candle;
varying vec3 v_pos, v_n, v_eye;
varying vec2 v_uv;
${Uy()}
float chash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cnoise(vec2 p) {
	vec2 i = floor(p), g = fract(p);
	g = g * g * (3.0 - 2.0 * g);
	return mix(mix(chash(i), chash(i + vec2(1.0, 0.0)), g.x), mix(chash(i + vec2(0.0, 1.0)), chash(i + vec2(1.0, 1.0)), g.x), g.y);
}
// bends the surface by a height h (no need for the cloth's own directions)
vec3 bump(vec3 N, vec3 p, float h, float k) {
	vec3 dpx = dFdx(p), dpy = dFdy(p);
	float dhx = dFdx(h), dhy = dFdy(h);
	vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
	float det = dot(dpx, r1);
	vec3 g = sign(det) * (dhx * r1 + dhy * r2);
	return normalize(abs(det) * N - k * g);
}
void main() {
	vec4 t = texture2D(tex, v_uv);
	t.a *= alphaScale;
	if (t.a < alphaCut) discard;
	float gloss = 0.0;
	float hairStreak = 0.5;
	float relief = 0.0;     // stitching and knitting stand up off the cloth
	float scarfK = 0.0;
	// the outfit: a long black wool overcoat, a ribbed roll-neck, pleated
	// pinstripe trousers, a leather belt and shoes, a maroon scarf
	// (scripts/avatar/build_outfit.py makes them)
	if (kind > 0.5) {
		float n = fract(sin(dot(floor(v_uv * vec2(900.0, 900.0)), vec2(12.9898, 78.233))) * 43758.5453);
		if (kind < 1.5) {
			t.rgb = vec3(0.038, 0.037, 0.040) * (0.9 + 0.2 * n);
			gloss = 0.05;
			// where it is sewn: a seam down the middle of the back and one
			// down each side, the hem stitched up, the cuffs stitched round
			float seam = 0.0;
			if (abs(v_uv.x) < 1.0) {
				float sx = min(abs(v_uv.x), abs(abs(v_uv.x) - 0.314));
				seam = (1.0 - smoothstep(0.0006, 0.0020, sx)) * (1.0 - smoothstep(1.50, 1.56, v_uv.y));
				seam = max(seam, 1.0 - smoothstep(0.0012, 0.0032, abs(v_uv.y - 0.385)));
			} else if (abs(v_uv.x) < 8.0) {
				seam = 1.0 - smoothstep(0.0012, 0.0032, abs(v_uv.y - 0.700));
			}
			t.rgb *= 1.0 - 0.5 * seam;
			relief = -seam * 0.0012;
		} else if (kind < 2.5) {
			float rib = abs(fract(v_uv.x / 0.007) - 0.5) * 2.0;
			t.rgb = vec3(0.032, 0.031, 0.034) * (0.75 + 0.45 * smoothstep(0.2, 0.8, rib));
			gloss = 0.02;
		} else if (kind < 3.5) {
			float d = abs(fract(v_uv.x / 0.016) - 0.5) * 0.016;
			float stripe = 1.0 - smoothstep(0.0004, 0.0011, d);
			t.rgb = mix(vec3(0.034, 0.034, 0.037), vec3(0.22, 0.22, 0.24), stripe * 0.75);
			gloss = 0.04;
		} else if (kind < 4.5) {
			bool buckle = abs(v_uv.x) < 0.028;
			t.rgb = buckle ? vec3(0.62, 0.62, 0.64) : vec3(0.025, 0.022, 0.02);
			gloss = buckle ? 0.9 : 0.35;
		} else if (kind < 6.5) {
			float l = dot(t.rgb, vec3(0.33));
			t.rgb = vec3(0.022, 0.02, 0.019) + vec3(0.05) * l * l;
			gloss = 0.55;
		} else if (kind > 8.5) {
			// his hair: sculpted locks (scripts/avatar/character.py). uv.x is
			// the lock's number plus the way round it, uv.y the way along it
			// (-1 marks the close dark cap under the locks)
			if (v_uv.x < -0.5) {
				t.rgb = vec3(0.012, 0.010, 0.009);
				hairStreak = 0.35;
			} else {
				float id = floor(v_uv.x), round_ = fract(v_uv.x);
				float h1 = fract(sin(id * 12.9898) * 43758.5453);
				// the strands that make up a lock: fine lines running its length
				float s1 = sin(round_ * 6.2831 * 9.0 + h1 * 6.0 + v_uv.y * 1.5);
				float s2 = sin(round_ * 6.2831 * 23.0 + h1 * 17.0);
				hairStreak = 0.5 + 0.26 * s1 + 0.20 * s2;
				// black, with the brown in it where a strand lightens; no two
				// locks quite the same, and the ends a shade paler
				t.rgb = vec3(0.085, 0.064, 0.050) * (0.40 + 1.05 * hairStreak) * (0.78 + 0.44 * h1) * (0.85 + 0.30 * v_uv.y);
			}
			gloss = 0.0;
		} else if (kind > 7.5) {
			// socks: fine charcoal wool in narrow ribs
			float rib = abs(fract(v_uv.x * 900.0) - 0.5) * 2.0;
			t.rgb = vec3(0.030, 0.029, 0.033) * (0.78 + 0.32 * smoothstep(0.2, 0.8, rib) + 0.1 * n);
			gloss = 0.02;
		} else {
			// the scarf: thick maroon wool, hand knitted. Each rib is a column
			// of little V stitches; the yarn is heathered, no two rows one red
			scarfK = 1.0;
			float cx = v_uv.x / 0.0074;
			float fx = fract(cx) - 0.5;
			float st = abs(fract(v_uv.y / 0.0080 + abs(fx) * 1.5) - 0.5) * 2.0;
			float ridge = smoothstep(0.0, 0.75, 1.0 - abs(fx) * 2.0);
			float knit = ridge * (0.5 + 0.5 * smoothstep(0.1, 0.9, st));
			// (far off the stitches are smaller than a pixel: their average)
			float near = 1.0 - smoothstep(0.35, 1.1, fwidth(cx));
			knit = mix(0.55, knit, near);
			float heather = fract(sin(dot(floor(vec2(cx, v_uv.y / 0.0080)), vec2(12.9898, 78.233))) * 43758.5453);
			t.rgb = vec3(0.40, 0.050, 0.075) * (0.30 + 0.85 * knit) * (0.84 + 0.30 * heather * near + 0.08 * n);
			relief = knit * 0.0016 * near;
			gloss = 0.0;
		}
	}
	vec3 N = normalize(v_n);
	if (!gl_FrontFacing) N = -N;
	vec3 V = normalize(v_eye - v_pos);
	// cloth is never smooth: it lies in soft folds and creases (long
	// ones down the coat and trousers, shorter across the knit), and a
	// woven surface has a grain that breaks the light up
	float cloth = step(0.5, kind) * (1.0 - step(3.5, kind)) + step(6.5, kind) * (1.0 - step(8.5, kind));
	float isHair = step(8.5, kind);
	vec3 hairT = vec3(0.0, 1.0, 0.0);
	if (cloth > 0.5) {
		float folds = cnoise(v_uv * vec2(34.0, 9.0)) * 0.6 + cnoise(v_uv * vec2(70.0, 22.0) + 5.0) * 0.4;
		float grain = cnoise(v_uv * 520.0);
		float fade = 1.0 - smoothstep(0.0005, 0.004, fwidth(v_uv.x) + fwidth(v_uv.y));
		// (the big folds are modelled; these are the small ones between them)
		N = bump(N, v_pos, folds * 0.007 + grain * 0.0006 * fade + relief, 1.0);
		// the hollows of the folds hold a little shadow
		t.rgb *= 0.86 + 0.28 * folds;
	}
	if (isHair > 0.5 && v_uv.x > -0.5) {
		// the strands run the length of the lock; each one tilts the light
		// a little its own way
		vec3 dpx = dFdx(v_pos), dpy = dFdy(v_pos);
		vec3 along = cross(dpy, N) * dFdx(v_uv.y) + cross(N, dpx) * dFdy(v_uv.y);
		float al = length(along);
		if (al > 1e-7) {
			hairT = along / al;
			N = normalize(N + normalize(cross(N, hairT)) * (hairStreak - 0.5) * 0.75);
		}
	}
	// soft daylight in the court, mostly from above
	float up = 0.55 + 0.45 * N.y;
	float light = (0.36 + 0.22 * up) * mix(0.5, 1.0, court);
	// sun through the glass dome, dappled by the tree
	float ndl = max(dot(N, SHAFT), 0.0);
	float sun = ndl * oculusOpen(v_pos) * treeShade(v_pos) * court;
	light += sun * 1.25;
	// a little light from the glowing brush above his head
	vec3 gl = glowPos - v_pos;
	float gd = length(gl);
	light += glowLight * max(dot(N, gl / gd), 0.0) / (1.0 + 6.0 * gd * gd);
	vec3 col = t.rgb * light * vec3(1.03, 1.0, 0.95);
	// skin: a warm glow where light passes through, and a soft sheen
	col += skin * t.rgb * vec3(0.20, 0.06, 0.03) * (0.4 + sun);
	// (his skin is a puppet's: matte, and the light sinks a little way
	// into it, so its shadows are warm and soft, and where it is thin and
	// turns away from you, ears, nostrils, the edge of a cheek, it glows)
	float thin = pow(1.0 - max(dot(N, V), 0.0), 2.2);
	col += skin * t.rgb * vec3(0.55, 0.16, 0.08) * thin * (0.22 + 0.6 * sun) * (1.0 - candle);
	vec3 H = normalize(SHAFT + V);
	col += vec3(1.0, 0.95, 0.85) * pow(max(dot(N, H), 0.0), 40.0) * sun * (0.06 + 0.1 * skin);
	// polish on leather and metal, and a soft sheen on the cloth
	vec3 R = reflect(-V, N);
	col += vec3(0.9, 0.88, 0.85) * gloss * (pow(max(dot(R, SHAFT), 0.0), 30.0) * (0.3 + sun) + 0.08 * smoothstep(0.2, 1.0, R.y));
	// wool has a nap: where the cloth turns away from you its fibres
	// catch whatever light there is, a soft pale edge, never a shine
	col += vec3(0.11, 0.11, 0.12) * cloth * pow(1.0 - max(dot(N, V), 0.0), 2.6) * (0.35 + light);
	col += vec3(0.05, 0.05, 0.055) * step(0.5, kind) * (1.0 - cloth) * pow(1.0 - max(dot(N, V), 0.0), 3.0);
	// the scarf is soft and hairy: its own red glows along its edges
	col += vec3(0.30, 0.045, 0.06) * scarfK * pow(1.0 - max(dot(N, V), 0.0), 1.8) * (0.3 + light);
	col = toNight(col, 0.85);
	// at the piano: nothing but the candles on the floor round him and
	// the pale light falling from the oculus
	if (candle > 0.5) {
		vec3 spc;
		vec3 rl = roomLight(v_pos, N, V, clamp(gloss, 0.0, 1.0), spc);
		col = t.rgb * rl * mix(1.3, 0.95, skin) + spc * (0.15 + gloss);
		col += skin * t.rgb * vec3(0.16, 0.05, 0.02) * rl;
		col += skin * t.rgb * vec3(0.55, 0.16, 0.08) * pow(1.0 - max(dot(N, V), 0.0), 2.2) * rl * 0.7;
		float edge = pow(1.0 - max(dot(N, V), 0.0), 2.6);
		col += (vec3(0.16) * cloth + vec3(0.05) * (1.0 - cloth)) * edge * rl * 1.6;
		col += vec3(0.30, 0.045, 0.06) * scarfK * pow(1.0 - max(dot(N, V), 0.0), 1.8) * rl;
	}
	// the confessional's lamp, warm, in front of him and to the side, with
	// a soft rim on his hair where it wraps round
	if (boothLamp.w > 0.0) {
		vec3 bl = boothLamp.xyz - v_pos;
		float bd = length(bl);
		float lam = max(dot(N, bl / bd), 0.0);
		float wrap = max(dot(N, bl / bd) * 0.5 + 0.5, 0.0);
		col += t.rgb * vec3(1.0, 0.70, 0.40) * boothLamp.w * (lam * 0.8 + wrap * 0.25) / (1.0 + bd * bd * 1.6);
		col += vec3(1.0, 0.75, 0.45) * boothLamp.w * 0.22 * pow(1.0 - max(dot(N, V), 0.0), 2.5) * wrap;
		// and a little of the booth's light through the brass behind him
		vec3 gl2 = vec3(-1.30, 1.75, 43.62) - v_pos;
		float g2 = length(gl2);
		col += t.rgb * vec3(1.0, 0.78, 0.55) * 2.6 * (max(dot(N, gl2 / g2), 0.0) * 0.8 + 0.1) / (1.0 + g2 * g2 * 3.0);
		col += vec3(1.0, 0.8, 0.6) * 0.06 * pow(1.0 - max(dot(N, V), 0.0), 2.0) * max(dot(N, gl2 / g2), 0.0);
	}
	// at night, the little lantern by his head: warm on his face and coat,
	// and a glint on the leather
	if (isHair > 0.5) {
		// hair shines along its length, not like a surface: a narrow pale
		// band where the light meets the strands square on, and a wider,
		// warmer one beside it
		vec3 Lh = normalize(vec3(0.25, 1.0, 0.2));
		vec3 Hh = normalize(Lh + V);
		float a1 = dot(normalize(hairT + N * (hairStreak - 0.5) * 0.4), Hh);
		float a2 = dot(normalize(hairT - N * 0.28), Hh);
		float band1 = pow(max(1.0 - a1 * a1, 0.0), 26.0);
		float band2 = pow(max(1.0 - a2 * a2, 0.0), 7.0);
		float lit = (candle > 0.5 ? 0.85 : 0.45 + sun) * mix(1.0, 0.4, night) * max(dot(N, Lh) * 0.6 + 0.4, 0.0);
		col += (vec3(0.80, 0.76, 0.70) * band1 * 0.30 + vec3(0.36, 0.24, 0.14) * band2 * 0.20) * lit * (0.5 + hairStreak);
		// and each lock is edged with light where it turns away, which is
		// what separates one from the next
		col += vec3(0.13, 0.11, 0.09) * pow(1.0 - max(dot(N, V), 0.0), 2.0) * lit * (0.6 + 0.8 * hairStreak);
		// the locks sink into shadow between one another
		col *= 0.72 + 0.56 * smoothstep(0.25, 0.8, hairStreak);
	}
	vec3 lan = lanternLight(v_pos, N) * (1.0 - candle);
	col += t.rgb * lan * (1.3 + 1.2 * skin) + lan * gloss * 0.4;
	gl_FragColor = vec4(col, t.a);
}`;function yS(e,t){let o=e.texture({data:[[[120,100,90,255]]],min:"linear",mag:"linear"});return fetch(t).then(n=>{if(!n.ok)throw new Error("Could not load "+t);return n.blob()}).then(n=>createImageBitmap(n,{premultiplyAlpha:"none"}).catch(()=>new Promise((r,a)=>{let i=new Image;i.onload=()=>r(i),i.onerror=a,i.src=URL.createObjectURL(n)}))).then(n=>o({data:n,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",wrapS:"clamp",wrapT:"clamp"})).catch(n=>console.error(n)),o}var Vy={w:.13,h:.2},Yh=e=>.011*(1-Math.pow(1-e,3));function bS(){let e=[],t=[],o=[],n=[],r=[],a=(d,m,g,y,b,k,w)=>{let _=e.length/3;[d,m,g,y].forEach((S,G)=>{e.push(...S),t.push(...b),o.push(...w[G]),n.push(k)}),r.push(_,_+1,_+2,_,_+2,_+3)},{w:i,h:s}=Vy,c=s/2,l=[[0,1],[1,1],[1,0],[0,0]],f=-.006,u=i+.001,h=c+.001;a([0,f,-h],[u,f,-h],[u,f,h],[0,f,h],[0,-1,0],1,[[0,1],[1,1],[1,0],[0,0]]),a([0,f+.001,-h],[0,f+.001,h],[u,f+.001,h],[u,f+.001,-h],[0,1,0],2,l),a([-u,f,-h],[0,f,-h],[0,f,h],[-u,f,h],[0,-1,0],2,l),a([-u,f+.001,-h],[-u,f+.001,h],[0,f+.001,h],[0,f+.001,-h],[0,1,0],2,l);let p=8;for(let d of[1,-1]){for(let g=0;g<p;g++){let y=g/p,b=(g+1)/p,k=(.002+y*(i-.002))*d,w=(.002+b*(i-.002))*d,_=Yh(y),S=Yh(b),G=d>0?y:1-y,R=d>0?b:1-b,q=1,T=-(S-_)/(w-k);a([k,_,-c],[w,S,-c],[w,S,c],[k,_,c],[T,q,0],3,[[G,1],[R,1],[R,0],[G,0]]),a([k,f+.001,c],[w,f+.001,c],[w,S,c],[k,_,c],[0,0,1],4,l),a([k,_,-c],[w,S,-c],[w,f+.001,-c],[k,f+.001,-c],[0,0,-1],4,l)}let m=i*d;a([m,f+.001,-c],[m,Yh(1),-c],[m,Yh(1),c],[m,f+.001,c],[d,0,0],4,l)}let v=10;for(let d=0;d<v;d++){let m=d/v,g=(d+1)/v,y=e.length/3;for(let[b,k]of[[m,-c],[g,-c],[g,c],[m,c]])e.push(b,0,k),t.push(0,1,0),o.push(b,(k+c)/s),n.push(5);r.push(y,y+1,y+2,y,y+2,y+3)}return{pos:e,nrm:t,uv:o,kind:n,idx:r}}function wS(){if(typeof document=="undefined")return null;let e=document.createElement("canvas");e.width=512,e.height=768;let t=e.getContext("2d");t.fillStyle="#ebe5d8",t.fillRect(0,0,512,768);let o=7,n=()=>(o=o*16807%2147483647,o/2147483647),r=(i,s,c,l,f,u,h)=>{for(let p=0;p<u;p++){let v=i+(n()-.5)*c*2,d=s+(n()-.5)*l*2,m=20+n()*60,g=t.createRadialGradient(v,d,0,v,d,m);g.addColorStop(0,`rgba(${f},${h})`),g.addColorStop(1,`rgba(${f},0)`),t.fillStyle=g,t.fillRect(v-m,d-m,m*2,m*2)}},a=t.createRadialGradient(236,280,10,256,300,125);a.addColorStop(0,"#3d4866"),a.addColorStop(1,"#232a3d"),t.fillStyle=a,t.beginPath(),t.arc(256,300,122,0,Math.PI*2),t.fill(),t.fillStyle="#b8873f",t.beginPath(),t.moveTo(64,452);for(let i=64;i<=448;i+=16)t.lineTo(i,446+n()*4);for(let i=448;i>=64;i-=16)t.lineTo(i,466+n()*4);t.fill(),t.strokeStyle="#2b2f3a",t.lineCap="round",[[120,392,500,5],[160,352,530,4],[205,307,558,3]].forEach(([i,s,c,l])=>{t.lineWidth=l,t.beginPath(),t.moveTo(i,c),t.lineTo(s,c),t.stroke()});for(let i=0;i<9e3;i++)t.fillStyle=`rgba(90,80,60,${n()*.05})`,t.fillRect(n()*512,n()*768,1,1);return e}var _S=`
precision highp float;
uniform mat4 proj, view, model;
uniform float yScale, turn, fold;
attribute vec3 position, normal;
attribute vec2 uv;
attribute float kind;
varying vec3 v_pos, v_n;
varying vec2 v_uv;
varying float v_kind;
void main() {
	vec3 p = position;
	vec3 n = normal;
	if (kind > 4.5) {
		// the loose page: hinged at the spine, lying on his right when
		// turn = 0 and on his left when turn = 1, bending as it goes
		float a = turn * 3.14159;
		float u = p.x;
		float th = a + sin(a) * 0.55 * (u - 0.5);
		float r = u * ${Vy.w.toFixed(3)};
		p = vec3(-cos(th) * r, sin(th) * r + 0.0125, p.z);
		n = vec3(sin(th), cos(th), 0.0);
	}
	// each half turns about the spine towards +Y, so the open book stands
	// as a roof
	float sg = p.x >= 0.0 ? 1.0 : -1.0;
	float ca = cos(fold), sa = sin(fold) * sg;
	p = vec3(p.x * ca - p.y * sa, p.x * sa + p.y * ca, p.z);
	n = vec3(n.x * ca - n.y * sa, n.x * sa + n.y * ca, n.z);
	vec4 wp = model * vec4(p, 1.0);
	v_pos = wp.xyz;
	v_n = mat3(model) * n;
	v_uv = uv;
	v_kind = kind;
	wp.y *= yScale;
	gl_Position = proj * view * wp;
}`,kS=`
precision highp float;
${q1}
uniform float time;
${Jh.lanternGLSL(Jh.TREE_LANTERN)}
uniform sampler2D cover;
varying vec3 v_pos, v_n;
varying vec2 v_uv;
varying float v_kind;
${Uy()}
void main() {
	vec3 N = normalize(v_n);
	if (!gl_FrontFacing) N = -N;
	vec3 base;
	if (v_kind < 1.5) base = texture2D(cover, v_uv).rgb;
	else if (v_kind < 2.5) base = vec3(0.86, 0.83, 0.76);
	else if (v_kind < 4.5) {
		base = vec3(0.93, 0.90, 0.83);
		if (v_kind < 3.5) {
			// faint lines of print
			float line = step(0.5, fract(v_uv.y * 34.0)) * step(0.12, v_uv.x) * step(v_uv.x, 0.88) * step(0.08, v_uv.y) * step(v_uv.y, 0.92);
			base *= 1.0 - 0.18 * line;
		} else {
			base *= 0.85 + 0.15 * step(0.5, fract(v_pos.y * 900.0));
		}
	} else {
		base = vec3(0.95, 0.92, 0.85);
		float line = step(0.5, fract(v_uv.y * 34.0)) * step(0.12, v_uv.x) * step(v_uv.x, 0.88) * step(0.08, v_uv.y) * step(v_uv.y, 0.92);
		base *= 1.0 - 0.14 * line;
	}
	float light = 0.42 + 0.2 * (0.5 + 0.5 * N.y);
	light += max(dot(N, SHAFT), 0.0) * oculusOpen(v_pos) * treeShade(v_pos) * 1.2;
	gl_FragColor = vec4(toNight(base * light, 0.85) + base * lanternLight(v_pos, N), 1.0);
}`;function MS(){let e=[],t=[],o=[],n=[],r=[],a=[.36,.11,.07],i=[.1,.07,.05],s=[.78,.76,.72],c=[.55,.41,.26],l=[.8,.55,.22],f=[[0,-.15,l,2],[.0012,-.147,l,2],[.004,-.138,l,2],[.0058,-.125,c,2],[.0064,-.112,c,2],[.006,-.104,c,2],[.0066,-.102,s,1],[.0066,-.08,s,1],[.0062,-.074,s,1],[.0068,-.072,s,1],[.007,-.066,s,1],[.0058,-.064,a,0],[.0062,-.04,a,0],[.0058,0,a,0],[.0046,.06,a,0],[.0036,.11,a,0],[.003,.13,i,0],[.0026,.136,i,0],[0,.139,i,0]],u=16;for(let h=0;h<f.length;h++){let[p,v,d,m]=f[h],g=m===2?.45:1;for(let y=0;y<=u;y++){let b=y/u*Math.PI*2;e.push(Math.cos(b)*p,v,Math.sin(b)*p*g);let k=Math.max(h-1,0),w=Math.min(h+1,f.length-1),_=f[w][0]-f[k][0],S=f[w][1]-f[k][1],G=Math.hypot(_,S)||1;t.push(Math.cos(b)*S/G,-_/G,Math.sin(b)*S/G/g),o.push(...d),n.push(m)}}for(let h=0;h<f.length-1;h++)for(let p=0;p<u;p++){let v=h*(u+1)+p,d=v+u+1;r.push(v,d,v+1,v+1,d,d+1)}return{pos:e,nrm:t,col:o,mat:n,idx:r}}var ES=`
precision highp float;
uniform mat4 proj, view, model;
uniform float yScale;
attribute vec3 position, normal, color;
attribute float mat;
varying vec3 v_n, v_col, v_pos, v_eye;
varying float v_mat, v_y;
void main() {
	vec4 wp = model * vec4(position, 1.0);
	v_n = mat3(model) * normal;
	v_col = color;
	v_mat = mat;
	v_y = position.y;
	v_pos = wp.xyz;
	vec3 tt = view[3].xyz;
	v_eye = -vec3(dot(view[0].xyz, tt), dot(view[1].xyz, tt), dot(view[2].xyz, tt));
	wp.y *= yScale;
	gl_Position = proj * view * wp;
}`,SS=`
precision highp float;
${q1}
uniform float pulse;
varying vec3 v_n, v_col, v_pos, v_eye;
varying float v_mat, v_y;
void main() {
	vec3 N = normalize(v_n);
	if (!gl_FrontFacing) N = -N;
	vec3 V = normalize(v_eye - v_pos);
	vec3 L = normalize(vec3(0.2, 1.0, -0.15));
	float diff = 0.45 + 0.55 * max(dot(N, L), 0.0);
	vec3 col = v_col * diff;
	vec3 R = reflect(-V, N);
	if (v_mat < 0.5) col += vec3(0.5, 0.42, 0.35) * pow(max(dot(R, L), 0.0), 24.0) * 0.35;
	else if (v_mat < 1.5) col = v_col * (0.35 + 0.4 * diff) + vec3(0.9, 0.88, 0.82) * (pow(max(dot(R, L), 0.0), 18.0) + 0.25 * smoothstep(0.0, 1.0, R.y));
	else col *= 0.8 + 0.2 * fract(sin(dot(floor(v_pos.xz * 4000.0), vec2(12.9898, 78.233))) * 43758.5453);
	// only the wet paint on the tip holds a faint warm light
	col += vec3(0.30, 0.18, 0.05) * smoothstep(-0.128, -0.150, v_y) * (0.4 + 0.3 * pulse);
	gl_FragColor = vec4(toNight(col, 0.85), 1.0);
}`,AS=`
precision highp float;
uniform mat4 proj, view;
uniform vec3 center;
uniform float size, yScale;
attribute vec2 corner;
varying vec2 v_c;
void main() {
	vec3 c = center;
	c.y *= yScale;
	vec4 vp = view * vec4(c, 1.0);
	vp.xy += corner * size;
	v_c = corner;
	gl_Position = proj * vp;
}`,TS=`
precision highp float;
uniform float pulse;
varying vec2 v_c;
void main() {
	float d = length(v_c);
	float g = exp(-d * d * 6.0) * 0.10 + exp(-d * d * 30.0) * 0.08;
	gl_FragColor = vec4(vec3(1.0, 0.80, 0.45) * g * (0.75 + 0.25 * pulse), 1.0);
}`;B1.exports=e=>{let t="res/avatar/",o=null,n=Date.now(),r=()=>typeof window!="undefined"&&window.__streetClock!==void 0?window.__streetClock:(Date.now()-n)/1e3,a={glowPos:[Qs.x,1.9,Qs.z],glow:0};Promise.all([fetch(t+"avatar.json").then(R=>R.json()),fetch(t+"avatar.bin").then(R=>R.arrayBuffer())]).then(([R,q])=>{o=l(R,q)}).catch(R=>console.error(R));let i=null;Promise.all([fetch(t+"motion.json").then(R=>R.ok?R.json():null),fetch(t+"motion.bin").then(R=>R.ok?R.arrayBuffer():null)]).then(([R,q])=>{if(!R||!q)return;let T={};for(let B in R.clips){let P=R.clips[B],H=P.bones.length,se=new Float32Array(q,P.mean,H*4),Z={};P.bones.forEach((le,ie)=>{Z[le]=[se[ie*4],se[ie*4+1],se[ie*4+2],se[ie*4+3]]}),T[B]=Object.assign({},P,{Q:new Int16Array(q,P.q,P.frames*H*4),H:new Float32Array(q,P.hips,P.frames*3),meanQ:Z})}i=T}).catch(()=>{});function s(R,q){let T=R.frames,B=R.bones.length,P=(q%T+T)%T,H=Math.floor(P)%T,se=(H+1)%T,Z=P-Math.floor(P),le={};for(let Qe=0;Qe<B;Qe++){let wt=(H*B+Qe)*4,Fe=(se*B+Qe)*4,st=R.Q[wt],yt=R.Q[wt+1],Bt=R.Q[wt+2],Zt=R.Q[wt+3],Oo=R.Q[Fe],Be=R.Q[Fe+1],ct=R.Q[Fe+2],pt=R.Q[Fe+3];st*Oo+yt*Be+Bt*ct+Zt*pt<0&&(Oo=-Oo,Be=-Be,ct=-ct,pt=-pt),le[R.bones[Qe]]=H1([st+(Oo-st)*Z,yt+(Be-yt)*Z,Bt+(ct-Bt)*Z,Zt+(pt-Zt)*Z])}let ie=H*3,ve=se*3;return{q:le,hips:[R.H[ie]+(R.H[ve]-R.H[ie])*Z,R.H[ie+1]+(R.H[ve+1]-R.H[ie+1])*Z,R.H[ie+2]+(R.H[ve+2]-R.H[ie+2])*Z]}}let c=e.texture({data:[[[255,255,255,255]]]});function l(R,q){let T=(J,Re)=>new Float32Array(q,J,Re),B=R.bones,P=B.length,H={};B.forEach((J,Re)=>{H[J.name]=Re});let se=[];for(let J=0;J<P;J++)se.push(Array.from(T(R.ibm+J*64,16)));let Z=B.map(J=>na(J.t,J.r,J.s)),le=[];for(let J=0;J<P;J++){let Re=B[J].parent;le[J]=Re<0?Z[J]:Dn(le[Re],Z[J])}let ie=le.map(G1),ve=R.meshes.map(J=>{let Re=T(J.pos,J.n*3),De=T(J.nrm,J.n*3),Ce=T(J.uv,J.n*2),it=new Uint8Array(q,J.jnt,J.n*4),Et=T(J.wgt,J.n*4),_t=new Uint16Array(q,J.idx,J.ni),ut={};for(let xt in J.morphs){let Po=J.morphs[xt];ut[xt]={idx:new Uint16Array(q,Po.idx,Po.n),d:T(Po.d,Po.n*3)}}let Ot=new Float32Array(J.n*3),gt=new Float32Array(J.n*3),jt=new Float32Array(J.n*3),Mt=e.buffer({data:Ot,usage:"dynamic"}),St=e.buffer({data:gt,usage:"dynamic"}),Wt=/avaturn_hair/.test(J.name),dt=/EyeAO|Eyelash/.test(J.name),to=/Body|Head/.test(J.name),_o=J.kind||0;return{m:J,pos:Re,nrm:De,uv:Ce,jnt:it,wgt:Et,idx:_t,morphs:ut,outP:Ot,outN:gt,work:jt,pb:Mt,nbuf:St,tex:J.tex?yS(e,t+J.tex):c,kind:_o,alphaScale:/EyeAO/.test(J.name)?.25:1,blend:J.blend||Wt,alphaCut:Wt?.35:dt?.02:0,skin:to?1:0}}),Qe=e({vert:Hy,frag:By,attributes:{position:e.prop("pb"),normal:e.prop("nb"),uv:e.prop("uv")},elements:e.prop("el"),uniforms:{tex:e.prop("tex"),alphaCut:e.prop("alphaCut"),skin:e.prop("skin"),kind:e.prop("kind"),alphaScale:e.prop("alphaScale"),glowPos:()=>a.glowPos,glowLight:()=>a.glow,boothLamp:()=>_&&!S?_.lamp:[0,0,0,0],court:()=>_||S?0:1,candle:()=>S?1:0},cull:{enable:!1}}),wt=e({vert:Hy,frag:By,attributes:{position:e.prop("pb"),normal:e.prop("nb"),uv:e.prop("uv")},elements:e.prop("el"),uniforms:{tex:e.prop("tex"),alphaCut:e.prop("alphaCut"),skin:e.prop("skin"),kind:e.prop("kind"),alphaScale:e.prop("alphaScale"),glowPos:()=>a.glowPos,glowLight:()=>a.glow,boothLamp:()=>_&&!S?_.lamp:[0,0,0,0],court:()=>_||S?0:1,candle:()=>S?1:0},cull:{enable:!1},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"one",dstAlpha:"one minus src alpha"}}}),Fe=.3;for(let J of ve)if(J.uvBuf=e.buffer(J.uv),/Body/.test(J.m.name)){let Re=[],De=[];for(let Ce=0;Ce<J.idx.length;Ce+=3){let it=J.idx[Ce],Et=J.idx[Ce+1],_t=J.idx[Ce+2];(J.pos[it*3+1]<Fe&&J.pos[Et*3+1]<Fe&&J.pos[_t*3+1]<Fe?De:Re).push(it,Et,_t)}J.el=e.elements({data:new Uint16Array(Re),type:"uint16"}),De.length&&(J.sockEl=e.elements({data:new Uint16Array(De),type:"uint16"}))}else J.el=e.elements({data:J.idx,type:"uint16"});let st=le[H.Hips],yt=rs([1,0,0],-Math.PI/2),Bt=Dn(na([Qs.x-st[12]*xr,Qs.hipY-st[14]*xr,Qs.z+st[13]*xr],yt,[1,1,1]),na([0,0,0],[0,0,0,1],[xr,xr,xr])),Zt=new Array(P),Oo=-1,Be=(J,Re,De)=>Dn(na([J,0,Re],rs([0,1,0],De),[1,1,1]),na([0,0,0],[0,0,0,1],[xr,xr,xr])),ct=["LeftFoot","RightFoot","LeftToeBase","RightToeBase"].map(J=>H[J]),pt=ct.map(J=>le[J][13]*xr);function Rt(J){if(i&&i.walk)return so(J);let Re=xS(J.phase),De={},Ce=gt=>{for(let jt in gt){let Mt=gt[jt],St=Xh(Mt[0],Mt[1],Mt[2]);De[jt]=De[jt]?Ho(De[jt],St):St}};Ce(Re.swing),Ce(Re.pose);let it=Math.cos(J.heading),Et=-Math.sin(J.heading),_t=Be(J.x+it*Re.sway,J.z+Et*Re.sway,J.heading),ut=new Array(P);for(let gt=0;gt<P;gt++){let jt=B[gt],Mt=Z[gt],St=De[jt.name];if(St){let Wt=ie[gt],dt=Ho(Ia(Wt),Ho(St,Wt));Mt=na(jt.t,Ho(jt.r,dt),jt.s)}ut[gt]=jt.parent<0?Dn(_t,Mt):Dn(ut[jt.parent],Mt)}let Ot=1/0;ct.forEach((gt,jt)=>{Ot=Math.min(Ot,ut[gt][13]-pt[jt])});for(let gt=0;gt<P;gt++)ut[gt]=ut[gt].slice(),ut[gt][13]-=Ot,Zt[gt]=Dn(ut[gt],se[gt]);return{blink:0}}function so(J){let Re=i.walk,De=s(Re,(J.phase+Re.phase0)*Re.frames),Ce=Be(J.x,J.z,J.heading),it=new Array(P),Et=H.Hips;for(let ut=0;ut<P;ut++){let Ot=B[ut],gt=Z[ut],jt=De.q[Ot.name];if(jt){let Mt=ie[ut],St=Ho(Ia(Mt),Ho(jt,Mt)),Wt=ut===Et?[Ot.t[0]+De.hips[0],Ot.t[1]+De.hips[1],Ot.t[2]+De.hips[2]]:Ot.t;gt=na(Wt,Ho(Ot.r,St),Ot.s)}it[ut]=Ot.parent<0?Dn(Ce,gt):Dn(it[Ot.parent],gt)}let _t=1/0;ct.forEach((ut,Ot)=>{_t=Math.min(_t,it[ut][13]-pt[Ot])});for(let ut=0;ut<P;ut++)it[ut]=it[ut].slice(),it[ut][13]-=_t,Zt[ut]=Dn(it[ut],se[ut]);return{blink:0}}function zt(J,Re){let De=Math.sin(J*2*Math.PI/4.6),Ce=Math.sin(J*.37)*.6+Math.sin(J*.83+1)*.4,it={LeftUpLeg:[-86,-6,0],RightUpLeg:[-84,7,0],LeftLeg:[88,0,0],RightLeg:[82,0,0],LeftFoot:[-4,0,0],RightFoot:[-2,0,0],Spine:[6,0,0],Spine1:[5+De*.8,0,0],Spine2:[4+De*.6,0,0],Neck:[10,0,0],Head:[12+Ce*2,Ce*2.5,0],LeftArm:[0,0,-72],RightArm:[0,0,72],LeftForeArm:[0,-62,0],RightForeArm:[0,62,0],LeftHand:[0,0,-10],RightHand:[0,0,10]},Et={};for(let Mt in it){let St=it[Mt];Et[Mt]=Xh(St[0],St[1],St[2])}let _t=Be(Re.x,Re.z,Re.heading),ut=new Array(P);for(let Mt=0;Mt<P;Mt++){let St=B[Mt],Wt=Z[Mt],dt=Et[St.name];if(dt){let to=ie[Mt],_o=Ho(Ia(to),Ho(dt,to));Wt=na(St.t,Ho(St.r,_o),St.s)}ut[Mt]=St.parent<0?Dn(_t,Wt):Dn(ut[St.parent],Wt)}let gt=ut[H.Hips][13]-(Re.y+.1);for(let Mt=0;Mt<P;Mt++)ut[Mt]=ut[Mt].slice(),ut[Mt][13]-=gt,Zt[Mt]=Dn(ut[Mt],se[Mt]);let jt=J%4.1;return{blink:jt<.16?Math.sin(jt/.16*Math.PI):0}}let mt=J=>[le[J][12],le[J][13],le[J][14]],ye=(J,Re)=>{let De=Wl(J),Ce=Wl(ni(Re,ns(De,$1(Re,De)))),it=Zh(De,Ce);return G1([De[0],De[1],De[2],0,Ce[0],Ce[1],Ce[2],0,it[0],it[1],it[2],0,0,0,0,1])},ot={};for(let J of["Left","Right"]){let Re=H[J+"Arm"],De=H[J+"ForeArm"],Ce=H[J+"Hand"],it=H[J+"HandMiddle1"];ot[J]={a:Re,f:De,h:Ce,upper:Kh(ni(mt(De),mt(Re)))*xr,fore:Kh(ni(mt(Ce),mt(De)))*xr,dir0:Wl(ni(mt(De),mt(Re))),qf0:ye(ni(mt(Ce),mt(De)),[0,1,0]),qh0:ye(ni(mt(it),mt(Ce)),[0,1,0])}}let Ct={};for(let J of["Left","Right"])Ct[ot[J].a]={side:J,part:0},Ct[ot[J].f]={side:J,part:1},Ct[ot[J].h]={side:J,part:2};function ht(J,Re,De){if(!J||!J.length)return{x:.5,lift:0,press:0,finger:1,busy:0};let Ce=0,it=J.length-1,Et=-1;for(;Ce<=it;){let Po=Ce+it>>1;J[Po].t<=Re?(Et=Po,Ce=Po+1):it=Po-1}let _t=J[J.length-1],ut=J[0],Ot=Et>=0?J[Et]:{t:_t.t-De,x:_t.x,w:_t.w},gt=Et+1<J.length?J[Et+1]:{t:ut.t+De,x:ut.x,w:ut.w},jt=Math.max(.05,gt.t-Ot.t),Mt=Math.min(.14,jt*.45),St=Math.max(0,Math.min(1,(Re-Ot.t-Mt)/Math.max(jt-Mt-.03,.02))),Wt=St*St*(3-2*St),dt=Re-Ot.t,to=(.55+.45*Ot.w)*Math.exp(-dt/.11),_o=gt.t-Re,xt=_o<.05?(.55+.45*gt.w)*(1-_o/.05):0;return{x:Ot.x+(gt.x-Ot.x)*Wt,lift:Math.sin(Math.PI*St)*Math.min(.05,.012+jt*.03)*(jt>2.5?.4:1),press:Math.max(to,xt),finger:xt>to?((Et+1)*7+3)%4:(Math.max(Et,0)*7+3)%4,busy:Math.exp(-dt/.9)}}let Xe={lean:0,turn:0,nod:0,pedal:0,last:-1},vo=["Index","Middle","Ring","Pinky"];function E(J){let Re=Wy.PLAY,De=$y.cues,Ce=$y.time(),it=De&&De.dur||158,Et={Left:ht(De&&De.left,Ce,it),Right:ht(De&&De.right,Ce,it)},_t=.35;if(De&&De.level&&De.level.length){let Jt=Ce*8,co=Math.floor(Jt)%De.level.length,zn=(co+1)%De.level.length;_t=De.level[co]+(De.level[zn]-De.level[co])*(Jt-Math.floor(Jt))}let ut=Xe.last<0?0:Math.min(.1,Math.max(0,J-Xe.last));Xe.last=J;let Ot=Jt=>Math.min(1,ut*Jt);Xe.lean+=(_t-Xe.lean)*Ot(1.2),Xe.turn+=(Et.Right.busy-Et.Left.busy-Xe.turn)*Ot(1.5),Xe.nod+=(Math.max(Et.Right.press,Et.Left.press*.7)-Xe.nod)*Ot(6),Xe.pedal+=((Et.Left.busy>.35?1:.15)-Xe.pedal)*Ot(5);let gt=Math.sin(J*2*Math.PI/4.6),jt=Math.sin(Ce*.41)*.6+Math.sin(Ce*.17+1)*.4,Mt={LeftUpLeg:[-80,-9,0],RightUpLeg:[-77,9,0],LeftLeg:[86,0,0],RightLeg:[64,0,0],LeftFoot:[-2,0,0],RightFoot:[12-10*Xe.pedal,0,0],Spine:[9+3.5*Xe.lean+jt*1.6,Xe.turn*2.5,-Xe.turn*1.6],Spine1:[7+gt*.8+2.5*Xe.lean,Xe.turn*2.5,-Xe.turn*1.2],Spine2:[6+gt*.6+jt*.8,Xe.turn*1.5,0],Neck:[13+3*Xe.lean,Xe.turn*3,0],Head:[15+Xe.nod*3.5+jt*1.5,Xe.turn*5,jt*1.5]};for(let Jt of["Left","Right"]){let co=Jt==="Left"?-1:1,zn=Et[Jt];vo.forEach((V,de)=>{let Ue=de===zn.finger?zn.press:zn.press*.2;Mt[Jt+"Hand"+V+"1"]=[0,0,co*(20+3*de+20*Ue)],Mt[Jt+"Hand"+V+"2"]=[0,0,co*(26+4*de-6*Ue)],Mt[Jt+"Hand"+V+"3"]=[0,0,co*14]}),Mt[Jt+"HandThumb1"]=[0,co*-18,co*10]}let St={};for(let Jt in Mt){let co=Mt[Jt];St[Jt]=Xh(co[0],co[1],co[2])}let Wt=le[H.Hips][13]*xr,dt=Dn(na([Re.stoolX,Re.stoolTop+.1-Wt,Re.stoolFront+.15],rs([0,1,0],Re.heading),[1,1,1]),na([0,0,0],[0,0,0,1],[xr,xr,xr])),to=(Re.keyX0+Re.keyX1)/2,_o={};for(let Jt of["Left","Right"]){let co=Et[Jt],zn=Jt==="Left"?to-.4+.33*co.x:to+.07+.33*co.x;_o[Jt]=[zn,Re.keyTop+.062+co.lift-co.press*.012,Re.keyFront+.075]}let xt=new Array(P),Po={},ha=[0,1,0];for(let Jt=0;Jt<P;Jt++){let co=B[Jt],zn=Z[Jt],V=St[co.name],de=Ct[Jt];if(de){let Ue=ot[de.side];if(de.part===0){let nt=xt[co.parent],rt=Dn(nt,Z[Jt]),Yo=[rt[12],rt[13],rt[14]],Cn=Ho(G1(nt),Ia(ie[co.parent])),_r=ni(_o[de.side],Yo),jo=Kh(_r),$r=(Ue.upper+Ue.fore)*.995;jo>$r&&(_r=ns(_r,$r/jo),jo=$r);let Jo=ns(_r,1/jo),So=(Ue.upper*Ue.upper-Ue.fore*Ue.fore+jo*jo)/(2*jo),rn=Math.sqrt(Math.max(0,Ue.upper*Ue.upper-So*So)),Co=[de.side==="Left"?-.6:.6,-.8,.3];Co=Wl(ni(Co,ns(Jo,$1(Co,Jo))));let Bn=Vl(Yo,Vl(ns(Jo,So),ns(Co,rn)));Ue.T=Vl(Yo,_r),Ue.elbow=Bn;let kr=Wl(ni(Bn,Yo)),lr=Ho(gS(mS(Cn,Ue.dir0),kr),Cn);Po[Jt]=lr,V=Ho(Ia(Cn),lr)}else if(de.part===1){let nt=Ho(ye(ni(Ue.T,Ue.elbow),ha),Ia(Ue.qf0));Po[Jt]=nt,V=Ho(Ia(Po[co.parent]),nt)}else{let nt=Et[de.side],rt=Ho(ye([de.side==="Left"?.12:-.12,-.2-.1*nt.press,-1],ha),Ia(Ue.qh0));Po[Jt]=rt,V=Ho(Ia(Po[co.parent]),rt)}}if(V){let Ue=ie[Jt],nt=Ho(Ia(Ue),Ho(V,Ue));zn=na(co.t,Ho(co.r,nt),co.s)}xt[Jt]=co.parent<0?Dn(dt,zn):Dn(xt[co.parent],zn)}for(let Jt=0;Jt<P;Jt++)Zt[Jt]=Dn(xt[Jt],se[Jt]);a.pianist={head:[xt[H.Head][12],xt[H.Head][13],xt[H.Head][14]]};let ci=J%4.3;return{blink:ci<.16?Math.sin(ci/.16*Math.PI):0}}function ro(J,Re){if(S)return E(J);if(_)return zt(J,_);if(Re)return Rt(Re);let De=Math.sin(J*2*Math.PI/4.2),Ce=J%3.7,it=Ce<.16?Math.sin(Ce/.16*Math.PI):0,Et=Math.sin(J*.45),_t=Math.sin(J*.31+.8),ut=Math.max(0,Math.sin(J*.085)-.75)*4,Ot={RightArm:[0,-22*ut,11*Et],RightForeArm:[0,8+26*ut,0],RightHand:[38*_t,0,6*Math.sin(J*.7)],LeftUpLeg:[0,0,3.2*Math.sin(J*.36)],RightFoot:[5*Math.sin(J*.52+.4),0,0],Head:[0,1.6*Math.sin(J*.21),0]};["Index","Middle","Ring","Pinky"].forEach((dt,to)=>{let _o=Math.sin(J*1.1-to*.5);Ot["RightHand"+dt+"1"]=[0,0,8+12*_o],Ot["RightHand"+dt+"2"]=[0,0,6+10*_o]});let gt={},jt=(dt,to)=>{for(let _o in dt){let xt=dt[_o],Po=Xh(xt[0]*to,xt[1]*to,xt[2]*to);gt[_o]=gt[_o]?Ho(gt[_o],Po):Po}};jt(Qh,1),jt({Spine1:[De*.8,0,0],Spine2:[De*.6,0,0]},1),jt(Ot,1);let Mt=new Array(P),St=new Array(P);for(let dt=0;dt<P;dt++){let to=B[dt],_o=Z[dt],xt=gt[to.name];if(xt){let Po=ie[dt],ha=Ho(Ia(Po),Ho(xt,Po));_o=na(to.t,Ho(to.r,ha),to.s)}Mt[dt]=to.parent<0?Dn(Bt,_o):Dn(Mt[to.parent],_o),St[dt]=null}for(let dt=0;dt<P;dt++)Zt[dt]=Dn(Mt[dt],se[dt]);let Wt=dt=>[dt[12],dt[13],dt[14]];return a.headPos=Wt(Mt[H.Head]),a.hipsPos=Wt(Mt[H.Hips]),a.headM=Mt[H.Head],{blink:it}}function Xt(J,Re){let{pos:De,nrm:Ce,jnt:it,wgt:Et,outP:_t,outN:ut,work:Ot,m:gt}=J,jt=gt.n,Mt=De;if(Re){Ot.set(De);for(let St in J.morphs){let Wt=Re[St]||0;if(Wt<=0)continue;let dt=J.morphs[St];for(let to=0;to<dt.idx.length;to++){let _o=dt.idx[to]*3;Ot[_o]+=dt.d[to*3]*Wt,Ot[_o+1]+=dt.d[to*3+1]*Wt,Ot[_o+2]+=dt.d[to*3+2]*Wt}}Mt=Ot}for(let St=0;St<jt;St++){let Wt=Mt[St*3],dt=Mt[St*3+1],to=Mt[St*3+2],_o=Ce[St*3],xt=Ce[St*3+1],Po=Ce[St*3+2],ha=0,ci=0,Jt=0,co=0,zn=0,V=0;for(let Ue=0;Ue<4;Ue++){let nt=Et[St*4+Ue];if(nt===0)continue;let rt=Zt[it[St*4+Ue]];ha+=nt*(rt[0]*Wt+rt[4]*dt+rt[8]*to+rt[12]),ci+=nt*(rt[1]*Wt+rt[5]*dt+rt[9]*to+rt[13]),Jt+=nt*(rt[2]*Wt+rt[6]*dt+rt[10]*to+rt[14]),co+=nt*(rt[0]*_o+rt[4]*xt+rt[8]*Po),zn+=nt*(rt[1]*_o+rt[5]*xt+rt[9]*Po),V+=nt*(rt[2]*_o+rt[6]*xt+rt[10]*Po)}_t[St*3]=ha,_t[St*3+1]=ci,_t[St*3+2]=Jt;let de=Math.hypot(co,zn,V)||1;ut[St*3]=co/de,ut[St*3+1]=zn/de,ut[St*3+2]=V/de}gt.grid&&!Eo&&!_&&!S&&xo(J),J.sway&&Ni(J),J.pb.subdata(_t),J.nbuf.subdata(ut)}function xo(J){let[Re,De]=J.m.grid,Ce=J.outP,it=J.outN,Et=jy.seat+.012;for(let _t=1;_t<Re;_t++){let ut=Math.pow(1-_t/(Re-1),1.5);for(let Ot=0;Ot<De;Ot++){let gt=(_t*De+Ot)*3;Ce[gt+1]>Et?Ce[gt+1]=Et+(Ce[gt+1]-Et)*Math.max(ut,.15):Ce[gt+1]=Et}}for(let _t=0;_t<it.length;_t+=3)it[_t]=0,it[_t+1]=1,it[_t+2]=0}let Eo=!1,un=(J,Re,De,Ce,it)=>({bone:H[J],rate:Re,damp:De,drag:Ce,most:it,x:[0,0,0],v:[0,0,0],p:null,vel:[0,0,0]}),wr={head:un("Head",15,.32,.012,.035),chest:un("Spine2",9,.38,.03,.1),hips:un("Hips",7,.42,.045,.16)},Hn=-1;function Ua(J){let Re=Hn<0?0:J-Hn;Hn=J;for(let De in wr){let Ce=wr[De],it=Zt[Ce.bone],Et=le[Ce.bone],_t=Et[12],ut=Et[13],Ot=Et[14],gt=[it[0]*_t+it[4]*ut+it[8]*Ot+it[12],it[1]*_t+it[5]*ut+it[9]*Ot+it[13],it[2]*_t+it[6]*ut+it[10]*Ot+it[14]];if(!Ce.p||!(Re>0)||Re>.25||Math.hypot(gt[0]-Ce.p[0],gt[1]-Ce.p[1],gt[2]-Ce.p[2])>.5){Ce.p=gt,Ce.x=[0,0,0],Ce.v=[0,0,0],Ce.vel=[0,0,0];continue}let jt=[(gt[0]-Ce.p[0])/Re,(gt[1]-Ce.p[1])/Re,(gt[2]-Ce.p[2])/Re],Mt=Math.max(1,Math.ceil(Re/.016)),St=Re/Mt;for(let dt=0;dt<3;dt++){let to=Math.max(-30,Math.min(30,(jt[dt]-Ce.vel[dt])/Re)),_o=-jt[dt]*Ce.drag;for(let xt=0;xt<Mt;xt++)Ce.v[dt]+=((_o-Ce.x[dt])*Ce.rate*Ce.rate-2*Ce.damp*Ce.rate*Ce.v[dt]-to)*St,Ce.x[dt]+=Ce.v[dt]*St}let Wt=Math.hypot(Ce.x[0],Ce.x[1],Ce.x[2]);if(Wt>Ce.most){let dt=Ce.most/Wt;Ce.x=[Ce.x[0]*dt,Ce.x[1]*dt,Ce.x[2]*dt]}Ce.p=gt,Ce.vel=jt}}for(let J of ve){let Re=J.m,De=Re.n,Ce=null,it=null;if(Re.kind===9){it="head",Ce=new Float32Array(De);for(let Et=0;Et<De;Et++){let _t=J.uv[Et*2]<-.5?0:J.uv[Et*2+1];Ce[Et]=_t*_t}}else if(Re.name==="scarf"){it="chest",Ce=new Float32Array(De);for(let Et=0;Et<De;Et++)Ce[Et]=f(1.52,1.12,J.pos[Et*3+1])}else if(Re.grid){it="hips",Ce=new Float32Array(De);let Et=Re.grid[0],_t=Re.grid[1];for(let ut=0;ut<De;ut++)Ce[ut]=Math.pow(Math.floor(ut/_t)/(Et-1),1.6)}Ce&&(J.sway=Ce,J.spring=wr[it],J.loose=it)}function Ni(J){if(!Eo&&!S&&!_)return;let Re=J.spring.x,De=J.sway,Ce=J.outP;if(!(Math.abs(Re[0])+Math.abs(Re[1])+Math.abs(Re[2])<1e-5))for(let it=0,Et=De.length;it<Et;it++){let _t=De[it];_t>0&&(Ce[it*3]+=Re[0]*_t,Ce[it*3+1]+=Re[1]*_t,Ce[it*3+2]+=Re[2]*_t)}}function x0(J,Re){Eo=!!Re;let De=ro(J,Re);Ua(J);let Ce={eyeBlinkLeft:De.blink,eyeBlinkRight:De.blink};for(let it of ve)Xt(it,Object.keys(it.morphs).length?Ce:null);a.pose=De}return{parts:ve,update:x0,drawOpaque:Qe,drawBlend:wt,state:a}}function f(R,q,T){let B=Math.min(1,Math.max(0,(T-R)/(q-R)));return B*B*(3-2*B)}let u=bS(),h=wS(),p=h?e.texture({data:h,flipY:!1,min:"linear",mag:"linear"}):c,v=e({vert:_S,frag:kS,attributes:{position:u.pos,normal:u.nrm,uv:u.uv,kind:u.kind},elements:new Uint16Array(u.idx),uniforms:{model:e.prop("model"),turn:0,fold:1.12,cover:p},cull:{enable:!1}}),d=MS(),m=e({vert:ES,frag:SS,attributes:{position:d.pos,normal:d.nrm,color:d.col,mat:d.mat},elements:new Uint16Array(d.idx),uniforms:{model:e.prop("model"),pulse:e.prop("pulse")},cull:{enable:!1}}),g=e({vert:AS,frag:TS,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,uniforms:{center:e.prop("center"),size:e.prop("size"),pulse:e.prop("pulse")},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}},cull:{enable:!1}});function y(R){let q=R.headM,T=ve=>{let Qe=Math.hypot(...ve)||1;return ve.map(wt=>wt/Qe)},B=T([q[4],q[5],q[6]]),P=T([q[8],q[9],q[10]]),H=B,se=P.map(ve=>-ve),Z=[se[1]*H[2]-se[2]*H[1],se[2]*H[0]-se[0]*H[2],se[0]*H[1]-se[1]*H[0]],le=R.headPos,ie=[0,1,2].map(ve=>le[ve]+B[ve]*.06+P[ve]*.185);return[Z[0],Z[1],Z[2],0,se[0],se[1],se[2],0,H[0],H[1],H[2],0,ie[0],ie[1],ie[2],1]}let b=-1,k="",w=null,_=null,S=!1;function G(R){if(!o)return;let q=(Gy.motion,r()),T=w?[w.x,w.z,w.heading,w.phase].map(P=>P.toFixed(4)).join():"";(_||S||T!==k||!w&&Math.abs(q-b)>(Gy.isPhone?1/30:0))&&(o.update(q,w),b=q,k=T);for(let P of o.parts)P.blend||(o.drawOpaque({pb:P.pb,nb:P.nbuf,uv:P.uvBuf,el:P.el,tex:P.tex,alphaCut:P.alphaCut,skin:P.skin,kind:P.kind,alphaScale:P.alphaScale}),P.sockEl&&o.drawOpaque({pb:P.pb,nb:P.nbuf,uv:P.uvBuf,el:P.sockEl,tex:c,alphaCut:0,skin:0,kind:8,alphaScale:1}));let B=o.state;if(B.headM&&!w&&!_&&!S){v({model:y(B)});let P=B.headPos,H=Math.sin(q*1.3)*.02,se=[P[0],P[1]+.62+H,P[2]+.05],Z=q*.6,le=na(se,Ho(rs([0,1,0],Z),rs([0,0,1],.18)),[1.2,1.2,1.2]),ie=.5+.5*Math.sin(q*2);m({model:le,pulse:ie}),a.glowPos=se,a.glow=.06+.03*ie,g({center:[se[0],se[1]-.12,se[2]],size:.1,pulse:ie})}for(let P of o.parts)P.blend&&o.drawBlend({pb:P.pb,nb:P.nbuf,uv:P.uvBuf,el:P.el,tex:P.tex,alphaCut:P.alphaCut,skin:P.skin,kind:P.kind,alphaScale:P.alphaScale})}return G.state=a,G.place=Qs,G.setWalk=R=>{w=R||null,w&&(a.glow=0)},G.setSeat=R=>{_=R||null,a.glow=_?0:a.glow,b=-1},G.setPiano=R=>{R=!!R,R!==S&&(S=R,S&&(a.glow=0),b=-1)},G};B1.exports.PLACE=Qs});var j1=pe((XL,Yy)=>{"use strict";Yy.exports={name:"Muzammil",title:"Hi, I\u2019m Muzammil.",text:`I\u2019m a self-taught artist. I paint emotions. Grief, longing, love, and the quiet ways we keep holding on. I borrow the light and stillness of the Renaissance to talk about very modern feelings.

This gallery is my portfolio, built brick by pixel, so my work has a home that never closes. Every painting comes with a few words, because some feelings need both a frame and a sentence.

You\u2019ll find me in the tree court, catching sunlight and trying not to get too absorbed. Wander the halls, stay as long as you like, and don\u2019t worry about the time. In here, the only thing that\u2019s drying is the paint.`}});var W1=pe((YL,t3)=>{"use strict";var Jy=Ar(),Ky=hl(),as=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function U1(){return Jy.isPhone||!window.matchMedia||!window.matchMedia("(pointer: fine)").matches?!1:window.innerWidth>=900&&window.innerHeight>=520}var LS=`
.visit-btn {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	min-height: 40px;
	padding: 0 18px 0 14px;
	border: 1px solid rgba(233,207,154,.6);
	border-radius: 999px;
	background: rgba(233,207,154,.10);
	color: #f4ecdf;
	font: 500 12px/1 Georgia, serif;
	letter-spacing: .2em;
	text-transform: uppercase;
	cursor: pointer;
	pointer-events: auto;
	transition: background .35s ease, border-color .35s ease, box-shadow .35s ease;
}
.visit-btn:hover {
	background: rgba(233,207,154,.22);
	border-color: #e9cf9a;
	box-shadow: 0 0 24px rgba(233,207,154,.18);
}
.visit-btn:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }
.visit-btn svg { flex: none; }
.visit-btn .visit-play { transition: transform .35s ease; }
.visit-btn:hover .visit-play { transform: scale(1.12); }
.visit-row { display: block; margin: 2px 0 18px; }

.visit {
	position: fixed;
	inset: 0;
	z-index: 400;
	background: #000;
	opacity: 0;
	transition: opacity 1.1s ease;
	overflow: hidden;
	font-family: 'Cormorant Garamond', Georgia, serif;
	color: #f4ecdf;
	cursor: default;
}
.visit.on { opacity: 1; }
.visit video, .visit .visit-art {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}
.visit video { object-fit: cover; opacity: 0; transition: opacity 1.6s ease; }
.visit.playing video { opacity: 1; }
/* the painting itself, fading up out of the film's last frame */
.visit .visit-art {
	object-fit: contain;
	padding: 12vh 8vw calc(8.5vh + 150px);
	box-sizing: border-box;
	opacity: 0;
	transform: scale(1.04);
	transition: opacity 2.4s ease, transform 6s cubic-bezier(.2,.7,.2,1);
	filter: drop-shadow(0 24px 50px rgba(0,0,0,.6));
}
.visit.resolved .visit-art { opacity: 1; transform: none; }
.visit.resolved video { opacity: 0; transition: opacity 2.4s ease; }

/* cinema bars that close in, a vignette and a breath of film grain */
.visit-bar {
	position: absolute;
	left: 0; right: 0;
	height: 0;
	background: #000;
	z-index: 3;
	transition: height 1.4s cubic-bezier(.6,0,.2,1);
}
.visit-bar.top { top: 0; }
.visit-bar.bottom { bottom: 0; }
.visit.on .visit-bar { height: 8.5vh; }
.visit-vignette {
	position: absolute;
	inset: 0;
	z-index: 2;
	pointer-events: none;
	background: radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%);
}
.visit-grain {
	position: absolute;
	inset: -50%;
	width: 200%;
	height: 200%;
	z-index: 2;
	pointer-events: none;
	opacity: .07;
	mix-blend-mode: overlay;
	image-rendering: pixelated;
}

/* words */
.visit-title {
	position: absolute;
	left: 6vw;
	bottom: calc(8.5vh + 28px);
	z-index: 4;
	max-width: 60vw;
	opacity: 0;
	transform: translateY(10px);
	transition: opacity 1.6s ease, transform 1.8s cubic-bezier(.2,.7,.2,1);
	text-shadow: 0 2px 20px rgba(0,0,0,.8);
	pointer-events: none;
}
.visit-title.on { opacity: 1; transform: none; }
.visit-kicker { display: block; font: 500 11px/1.4 Georgia, serif; letter-spacing: .38em; text-transform: uppercase; color: #e9cf9a; }
.visit-name { display: block; margin-top: 8px; font-size: clamp(28px, 3.2vw, 46px); font-weight: 500; line-height: 1.05; }
.visit-meta { display: block; margin-top: 8px; font: 500 12px/1.4 Georgia, serif; letter-spacing: .24em; text-transform: uppercase; opacity: .8; }

.visit-end {
	position: absolute;
	right: 6vw;
	bottom: calc(8.5vh + 28px);
	z-index: 4;
	display: flex;
	gap: 10px;
	opacity: 0;
	transition: opacity 1.4s ease 1.2s;
	pointer-events: none;
}
.visit.resolved .visit-end { opacity: 1; pointer-events: auto; }
.visit-end button, .visit-skip, .visit-close {
	min-height: 40px;
	padding: 0 18px;
	border-radius: 999px;
	border: 1px solid rgba(244,236,223,.35);
	background: rgba(20,15,10,.35);
	color: #f4ecdf;
	font: 500 11px/1 Georgia, serif;
	letter-spacing: .2em;
	text-transform: uppercase;
	cursor: pointer;
	transition: background .3s ease, border-color .3s ease;
}
.visit-end button.primary { border-color: rgba(233,207,154,.6); background: rgba(233,207,154,.14); }
.visit-end button:hover, .visit-skip:hover, .visit-close:hover { background: rgba(60,45,30,.55); border-color: rgba(244,236,223,.6); }
.visit-close {
	position: absolute;
	top: calc(8.5vh + 18px);
	right: 22px;
	z-index: 5;
	width: 40px;
	padding: 0;
	font: 22px/1 Georgia, serif;
	letter-spacing: 0;
	opacity: .7;
}
.visit-skip {
	position: absolute;
	right: 6vw;
	bottom: calc(8.5vh + 28px);
	z-index: 4;
	opacity: 0;
	transition: opacity .8s ease;
}
.visit.playing .visit-skip { opacity: .6; }
.visit.playing .visit-skip:hover { opacity: 1; }
.visit.resolved .visit-skip { display: none; }
.visit button:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
	.visit .visit-art { transform: none; transition: opacity 1.2s ease; }
	.visit-grain { display: none; }
}
`,Qy=!1;function e3(){if(Qy)return;Qy=!0;let e=document.createElement("style");e.textContent=LS,document.head.appendChild(e)}var zS='<svg class="visit-play" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="10.2"/><path d="M10 8.4l6 3.6-6 3.6z" fill="currentColor" stroke="none"/></svg>';function CS(e){return!e||!e.visit||!U1()?"":(e3(),`<button type="button" class="visit-btn" data-visit="${as(e.slug||"")}" aria-label="Visit what remained: watch ${as(e.title)} come to life">${zS}<span>Visit what remained</span></button>`)}function NS(e){let t=e.getContext("2d");e.width=e.height=160;let o=t.createImageData(160,160),n=!0,r=0;return function a(i){if(n){if(i-r>70){r=i;let s=o.data;for(let c=0;c<s.length;c+=4){let l=Math.random()*255;s[c]=s[c+1]=s[c+2]=l,s[c+3]=255}t.putImageData(o,0,0),e.style.transform=`translate(${(Math.random()*6-3).toFixed(1)}%, ${(Math.random()*6-3).toFixed(1)}%)`}requestAnimationFrame(a)}}(0),()=>{n=!1}}var Xl=null;function RS(e){if(Xl||!e||!e.visit)return;e3();let t=document.activeElement;document.body.classList.add("visiting");let o="images/web/"+e.slug+(Jy.isPhone?"-1024":"")+".webp",n=document.createElement("div");n.className="visit",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Visiting "+e.title),n.innerHTML=`
		<video muted playsinline preload="auto" ${e.visit.poster?`poster="${as(e.visit.poster)}"`:""}></video>
		<img class="visit-art" alt="${as(e.title)}, ${as(Ky(e))}" src="${as(o)}">
		<canvas class="visit-grain" aria-hidden="true"></canvas>
		<div class="visit-vignette" aria-hidden="true"></div>
		<div class="visit-bar top" aria-hidden="true"></div>
		<div class="visit-bar bottom" aria-hidden="true"></div>
		<div class="visit-title">
			<span class="visit-kicker">A visit</span>
			<span class="visit-name">${as(e.title)}</span>
			<span class="visit-meta">${as(Ky(e))}</span>
		</div>
		<button type="button" class="visit-close" aria-label="Return to the gallery">\xD7</button>
		<button type="button" class="visit-skip">Skip</button>
		<div class="visit-end">
			<button type="button" class="primary" data-act="back">Return to the gallery</button>
			<button type="button" data-act="again">Watch again</button>
		</div>`,document.body.appendChild(n);let r=n.querySelector("video"),a=n.querySelector(".visit-title"),i=NS(n.querySelector(".visit-grain")),s=[],c=(m,g)=>s.push(setTimeout(m,g)),l=m=>m.stopPropagation();["mousedown","pointerdown","click","wheel","touchstart","touchmove"].forEach(m=>n.addEventListener(m,l));let f=m=>{m.key==="Escape"?(m.preventDefault(),d()):m.key===" "&&!(m.target&&m.target.tagName==="BUTTON")&&(m.preventDefault(),p()),m.stopImmediatePropagation()};window.addEventListener("keydown",f,!0);let u=m=>m.stopImmediatePropagation();window.addEventListener("keyup",u,!0);let h=!1;function p(){h||(h=!0,a.classList.add("on"),n.classList.add("resolved"),c(()=>{let m=n.querySelector('[data-act="back"]');m&&m.focus({preventScroll:!0})},1300))}function v(){h=!1,n.classList.remove("resolved"),a.classList.remove("on");try{r.currentTime=0}catch(g){}let m=r.play();m&&m.catch&&m.catch(()=>p()),n.classList.add("playing"),c(()=>{h||a.classList.add("on")},1600),c(()=>{h||a.classList.remove("on")},6200)}r.addEventListener("timeupdate",()=>{r.duration&&r.currentTime>r.duration-1.2&&p()}),r.addEventListener("ended",p),r.addEventListener("error",p);function d(){if(Xl){Xl=null,s.forEach(clearTimeout),n.classList.remove("on");try{r.pause()}catch(m){}window.removeEventListener("keydown",f,!0),window.removeEventListener("keyup",u,!0),document.body.classList.remove("visiting"),setTimeout(()=>{i(),n.remove(),t&&t.focus&&t.focus({preventScroll:!0})},1150)}}n.querySelector(".visit-close").addEventListener("click",d),n.querySelector(".visit-skip").addEventListener("click",()=>{try{r.pause()}catch(m){}p()}),n.querySelector(".visit-end").addEventListener("click",m=>{let g=m.target.closest("button");g&&(g.dataset.act==="back"&&d(),g.dataset.act==="again"&&(s.forEach(clearTimeout),v()))}),r.src=e.visit.video,Xl={close:d},requestAnimationFrame(()=>{n.classList.add("on"),c(v,1300)})}var Zy={};function OS(e){if(!e||!e.visit||Zy[e.visit.video]||!U1())return;Zy[e.visit.video]=!0;let t=document.createElement("link");t.rel="preload",t.as="video",t.href=e.visit.video,document.head.appendChild(t)}t3.exports={available:U1,button:CS,open:RS,warm:OS,get active(){return!!Xl}}});var r3=pe((KL,n3)=>{"use strict";var PS=Ar(),bc=[0,0],mc=[0,0],Si=null,X1=0;if(typeof window!="undefined"){window.addEventListener("pointermove",t=>{t.pointerType!=="touch"&&(bc[0]=Math.max(-1,Math.min(1,t.clientX/window.innerWidth*2-1)),bc[1]=Math.max(-1,Math.min(1,t.clientY/window.innerHeight*2-1)),X1=performance.now())},{passive:!0});let e=()=>{X1=performance.now()};["wheel","touchstart","touchmove","keydown","pointerdown"].forEach(t=>window.addEventListener(t,e,{passive:!0,capture:!0})),window.addEventListener("deviceorientation",t=>{t.gamma===null||t.beta===null||(Si||(Si=[t.gamma,t.beta]),Si[0]+=(t.gamma-Si[0])*.01,Si[1]+=(t.beta-Si[1])*.01,bc[0]=Math.max(-1,Math.min(1,(t.gamma-Si[0])/14)),bc[1]=Math.max(-1,Math.min(1,(t.beta-Si[1])/14)))},{passive:!0})}var o3=0,gc=null,eu=null,ri=[0,0,0],V1=0,xc=null,yc=0,Zs={eye:[0,0,0],target:[0,0,0],fov:50,roll:0},IS={apply(e,t){let o=Math.min(.1,Math.max(0,t-o3));o3=t;let n=e.eye,r=e.target,a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],i=Math.hypot(a[0],a[1],a[2])||1;a=[a[0]/i,a[1]/i,a[2]/i];let s=[-a[2],0,a[0]],c=Math.hypot(s[0],s[2])||1;s=[s[0]/c,0,s[2]/c];let l=[s[1]*a[2]-s[2]*a[1],s[2]*a[0]-s[0]*a[2],s[0]*a[1]-s[1]*a[0]],f=!gc;if(gc&&o>0){let b=[n[0]-gc[0],n[1]-gc[1],n[2]-gc[2]],k=Math.hypot(b[0],b[1],b[2]);if(k>2.5)f=!0;else{let _=Math.min(1,o*5);for(let S=0;S<3;S++)ri[S]+=(b[S]/o-ri[S])*_}let w=Math.hypot(r[0]-eu[0],r[1]-eu[1],r[2]-eu[2]);yc=k/o<.12&&w/o<.2?yc+o:0}f&&(ri[0]=ri[1]=ri[2]=0,yc=0),gc=n.slice(),eu=r.slice(),V1=Math.hypot(ri[0],ri[1],ri[2]);let u=Math.min(1,o*2.6);mc[0]+=(bc[0]-mc[0])*u,mc[1]+=(bc[1]-mc[1])*u;let h=Math.max(.03,Math.min(.32,i*.05)),p=(PS.isPhone&&!Si?1.5:1)*Math.min(1,yc/2.5),v=(Math.sin(t*.131)*.55+Math.sin(t*.071+1.3)*.45)*h*.55*p,d=Math.sin(t*.097+.6)*h*.16*p,m=mc[0]*h+v,g=-mc[1]*h*.45+d;for(let b=0;b<3;b++)Zs.eye[b]=n[b]+s[b]*m+l[b]*g,Zs.target[b]=r[b]+(s[b]*m+l[b]*g)*.12;n[1]>.05&&(Zs.eye[1]=Math.max(.05,Zs.eye[1]));let y=ri[0]*s[0]+ri[2]*s[2];return Zs.fov=e.fov+Math.min(3.5,V1*.55),Zs.roll=(e.roll||0)+Math.max(-.035,Math.min(.035,-y*.006)),Zs},pull(e,t){(xc===null||!(Math.abs(e.focus-xc)<40))&&(xc=e.focus);let o=1/60;xc+=(e.focus-xc)*Math.min(1,o*3.2),e.focus=xc,e.aperture>0&&(e.aperture*=1+.25*Math.min(1,yc/3))},get speed(){return V1},get resting(){return yc>2&&performance.now()-X1>2e3}};n3.exports=IS});var Y1=pe((QL,a3)=>{a3.exports=1e-6});var K1=pe((ZL,i3)=>{i3.exports=FS;function FS(){var e=new Float32Array(3);return e[0]=0,e[1]=0,e[2]=0,e}});var c3=pe((JL,s3)=>{s3.exports=DS;function DS(e){var t=new Float32Array(3);return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}});var Q1=pe((ez,l3)=>{l3.exports=GS;function GS(e,t,o){var n=new Float32Array(3);return n[0]=e,n[1]=t,n[2]=o,n}});var Z1=pe((tz,f3)=>{f3.exports=$S;function $S(e,t){var o=t[0],n=t[1],r=t[2],a=o*o+n*n+r*r;return a>0&&(a=1/Math.sqrt(a),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a),e}});var J1=pe((oz,h3)=>{h3.exports=qS;function qS(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}});var v3=pe((nz,p3)=>{p3.exports=BS;var u3=Q1(),d3=Z1(),HS=J1();function BS(e,t){var o=u3(e[0],e[1],e[2]),n=u3(t[0],t[1],t[2]);d3(o,o),d3(n,n);var r=HS(o,n);return r>1?0:Math.acos(r)}});var g3=pe((rz,m3)=>{m3.exports=jS;function jS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}});var y3=pe((az,x3)=>{x3.exports=US;function US(e,t,o,n){return e[0]=t,e[1]=o,e[2]=n,e}});var w3=pe((iz,b3)=>{b3.exports=WS;var ep=Y1();function WS(e,t){var o=e[0],n=e[1],r=e[2],a=t[0],i=t[1],s=t[2];return Math.abs(o-a)<=ep*Math.max(1,Math.abs(o),Math.abs(a))&&Math.abs(n-i)<=ep*Math.max(1,Math.abs(n),Math.abs(i))&&Math.abs(r-s)<=ep*Math.max(1,Math.abs(r),Math.abs(s))}});var k3=pe((sz,_3)=>{_3.exports=VS;function VS(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}});var E3=pe((cz,M3)=>{M3.exports=XS;function XS(e,t,o){return e[0]=t[0]+o[0],e[1]=t[1]+o[1],e[2]=t[2]+o[2],e}});var tp=pe((lz,S3)=>{S3.exports=YS;function YS(e,t,o){return e[0]=t[0]-o[0],e[1]=t[1]-o[1],e[2]=t[2]-o[2],e}});var T3=pe((fz,A3)=>{A3.exports=tp()});var op=pe((hz,L3)=>{L3.exports=KS;function KS(e,t,o){return e[0]=t[0]*o[0],e[1]=t[1]*o[1],e[2]=t[2]*o[2],e}});var C3=pe((uz,z3)=>{z3.exports=op()});var np=pe((dz,N3)=>{N3.exports=QS;function QS(e,t,o){return e[0]=t[0]/o[0],e[1]=t[1]/o[1],e[2]=t[2]/o[2],e}});var O3=pe((pz,R3)=>{R3.exports=np()});var I3=pe((vz,P3)=>{P3.exports=ZS;function ZS(e,t,o){return e[0]=Math.min(t[0],o[0]),e[1]=Math.min(t[1],o[1]),e[2]=Math.min(t[2],o[2]),e}});var D3=pe((mz,F3)=>{F3.exports=JS;function JS(e,t,o){return e[0]=Math.max(t[0],o[0]),e[1]=Math.max(t[1],o[1]),e[2]=Math.max(t[2],o[2]),e}});var $3=pe((gz,G3)=>{G3.exports=e8;function e8(e,t){return e[0]=Math.floor(t[0]),e[1]=Math.floor(t[1]),e[2]=Math.floor(t[2]),e}});var H3=pe((xz,q3)=>{q3.exports=t8;function t8(e,t){return e[0]=Math.ceil(t[0]),e[1]=Math.ceil(t[1]),e[2]=Math.ceil(t[2]),e}});var j3=pe((yz,B3)=>{B3.exports=o8;function o8(e,t){return e[0]=Math.round(t[0]),e[1]=Math.round(t[1]),e[2]=Math.round(t[2]),e}});var W3=pe((bz,U3)=>{U3.exports=n8;function n8(e,t,o){return e[0]=t[0]*o,e[1]=t[1]*o,e[2]=t[2]*o,e}});var X3=pe((wz,V3)=>{V3.exports=r8;function r8(e,t,o,n){return e[0]=t[0]+o[0]*n,e[1]=t[1]+o[1]*n,e[2]=t[2]+o[2]*n,e}});var rp=pe((_z,Y3)=>{Y3.exports=a8;function a8(e,t){var o=t[0]-e[0],n=t[1]-e[1],r=t[2]-e[2];return Math.sqrt(o*o+n*n+r*r)}});var Q3=pe((kz,K3)=>{K3.exports=rp()});var ap=pe((Mz,Z3)=>{Z3.exports=i8;function i8(e,t){var o=t[0]-e[0],n=t[1]-e[1],r=t[2]-e[2];return o*o+n*n+r*r}});var eb=pe((Ez,J3)=>{J3.exports=ap()});var ip=pe((Sz,tb)=>{tb.exports=s8;function s8(e){var t=e[0],o=e[1],n=e[2];return Math.sqrt(t*t+o*o+n*n)}});var nb=pe((Az,ob)=>{ob.exports=ip()});var sp=pe((Tz,rb)=>{rb.exports=c8;function c8(e){var t=e[0],o=e[1],n=e[2];return t*t+o*o+n*n}});var ib=pe((Lz,ab)=>{ab.exports=sp()});var cb=pe((zz,sb)=>{sb.exports=l8;function l8(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}});var fb=pe((Cz,lb)=>{lb.exports=f8;function f8(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}});var ub=pe((Nz,hb)=>{hb.exports=h8;function h8(e,t,o){var n=t[0],r=t[1],a=t[2],i=o[0],s=o[1],c=o[2];return e[0]=r*c-a*s,e[1]=a*i-n*c,e[2]=n*s-r*i,e}});var pb=pe((Rz,db)=>{db.exports=u8;function u8(e,t,o,n){var r=t[0],a=t[1],i=t[2];return e[0]=r+n*(o[0]-r),e[1]=a+n*(o[1]-a),e[2]=i+n*(o[2]-i),e}});var mb=pe((Oz,vb)=>{vb.exports=d8;function d8(e,t){t=t||1;var o=Math.random()*2*Math.PI,n=Math.random()*2-1,r=Math.sqrt(1-n*n)*t;return e[0]=Math.cos(o)*r,e[1]=Math.sin(o)*r,e[2]=n*t,e}});var xb=pe((Pz,gb)=>{gb.exports=p8;function p8(e,t,o){var n=t[0],r=t[1],a=t[2],i=o[3]*n+o[7]*r+o[11]*a+o[15];return i=i||1,e[0]=(o[0]*n+o[4]*r+o[8]*a+o[12])/i,e[1]=(o[1]*n+o[5]*r+o[9]*a+o[13])/i,e[2]=(o[2]*n+o[6]*r+o[10]*a+o[14])/i,e}});var bb=pe((Iz,yb)=>{yb.exports=v8;function v8(e,t,o){var n=t[0],r=t[1],a=t[2];return e[0]=n*o[0]+r*o[3]+a*o[6],e[1]=n*o[1]+r*o[4]+a*o[7],e[2]=n*o[2]+r*o[5]+a*o[8],e}});var _b=pe((Fz,wb)=>{wb.exports=m8;function m8(e,t,o){var n=t[0],r=t[1],a=t[2],i=o[0],s=o[1],c=o[2],l=o[3],f=l*n+s*a-c*r,u=l*r+c*n-i*a,h=l*a+i*r-s*n,p=-i*n-s*r-c*a;return e[0]=f*l+p*-i+u*-c-h*-s,e[1]=u*l+p*-s+h*-i-f*-c,e[2]=h*l+p*-c+f*-s-u*-i,e}});var Mb=pe((Dz,kb)=>{kb.exports=g8;function g8(e,t,o,n){var r=o[1],a=o[2],i=t[1]-r,s=t[2]-a,c=Math.sin(n),l=Math.cos(n);return e[0]=t[0],e[1]=r+i*l-s*c,e[2]=a+i*c+s*l,e}});var Sb=pe((Gz,Eb)=>{Eb.exports=x8;function x8(e,t,o,n){var r=o[0],a=o[2],i=t[0]-r,s=t[2]-a,c=Math.sin(n),l=Math.cos(n);return e[0]=r+s*c+i*l,e[1]=t[1],e[2]=a+s*l-i*c,e}});var Tb=pe(($z,Ab)=>{Ab.exports=y8;function y8(e,t,o,n){var r=o[0],a=o[1],i=t[0]-r,s=t[1]-a,c=Math.sin(n),l=Math.cos(n);return e[0]=r+i*l-s*c,e[1]=a+i*c+s*l,e[2]=t[2],e}});var zb=pe((qz,Lb)=>{Lb.exports=b8;var is=K1()();function b8(e,t,o,n,r,a){var i,s;for(t||(t=3),o||(o=0),n?s=Math.min(n*t+o,e.length):s=e.length,i=o;i<s;i+=t)is[0]=e[i],is[1]=e[i+1],is[2]=e[i+2],r(is,is,a),e[i]=is[0],e[i+1]=is[1],e[i+2]=is[2];return e}});var Nb=pe((Hz,Cb)=>{Cb.exports={EPSILON:Y1(),create:K1(),clone:c3(),angle:v3(),fromValues:Q1(),copy:g3(),set:y3(),equals:w3(),exactEquals:k3(),add:E3(),subtract:tp(),sub:T3(),multiply:op(),mul:C3(),divide:np(),div:O3(),min:I3(),max:D3(),floor:$3(),ceil:H3(),round:j3(),scale:W3(),scaleAndAdd:X3(),distance:rp(),dist:Q3(),squaredDistance:ap(),sqrDist:eb(),length:ip(),len:nb(),squaredLength:sp(),sqrLen:ib(),negate:cb(),inverse:fb(),normalize:Z1(),dot:J1(),cross:ub(),lerp:pb(),random:mb(),transformMat4:xb(),transformMat3:bb(),transformQuat:_b(),rotateX:Mb(),rotateY:Sb(),rotateZ:Tb(),forEach:zb()}});var Pb=pe((Bz,Ob)=>{"use strict";function Rb(){let e={};return{on(t,o){return(e[t]=e[t]||[]).push(o),this},emit(t,o){(e[t]||[]).slice().forEach(n=>n(o))}}}Ob.exports=function(t){let o=t.ownerDocument||document,n=Rb(),r=null,a={dx:0,dy:0,dt:0},i=0,s=()=>o.pointerLockElement||o.webkitPointerLockElement||null,c=()=>{if(s())return;let f=t.requestPointerLock||t.webkitRequestPointerLock;if(f)try{let u=f.call(t);u&&u.catch&&u.catch(()=>{})}catch(u){}};t.addEventListener("mousedown",c,!1);let l=()=>{if(!s()){r&&(n.emit("release"),r.emit("end"),r=null);return}r=Rb(),i=Date.now(),n.emit("attain",r)};return o.addEventListener("pointerlockchange",l),o.addEventListener("webkitpointerlockchange",l),o.addEventListener("pointerlockerror",()=>n.emit("error")),(o.body||t).addEventListener("mousemove",f=>{r&&(a.dx=f.movementX||f.webkitMovementX||0,a.dy=f.movementY||f.webkitMovementY||0,a.dt=Date.now()-i,n.emit("data",a),r.emit("data",a))},!1),n.request=c,n.target=s,n.release=()=>{s()&&(o.exitPointerLock||o.webkitExitPointerLock).call(o)},n}});var $b=pe((Wz,Gb)=>{"use strict";var Js=rc(),e0=Nb(),w8=Pb(),jz=Math.PI/4,Uz=Math.PI/6,Ib=2,_8=1,k8=2.4,M8=2.4,E8=1e3,S8=5,A8=7,cp=or().C,Yl=[[7,1.6],[7,cp.zc],[cp.x1-2.95,cp.zc]],ss=Yl.slice(1).map((e,t)=>{let o=Yl[t],n=e[0]-o[0],r=e[1]-o[1],a=Math.hypot(n,r);return{a:o,len:a,dir:[n/a,r/a]}}),lp=ss.reduce((e,t)=>e+t.len,0);function Fb(e){let t=Math.max(0,Math.min(lp,e));for(let n of ss){if(t<=n.len)return[n.a[0]+n.dir[0]*t,n.a[1]+n.dir[1]*t];t-=n.len}let o=Yl[Yl.length-1];return[o[0],o[1]]}function T8(e){let t=0;for(let n=0;n<ss.length;n++){let r=ss[n],a=t+r.len;if(e<a-1e-4||n===ss.length-1){let i=r.dir,c=e<=t+1e-4&&n>0?ss[n-1].dir:r.dir;return{ahead:i,back:[-c[0],-c[1]]}}t=a}let o=ss[ss.length-1].dir;return{ahead:o,back:[-o[0],-o[1]]}}var L8=Math.PI/4,z8=7,C8=140,N8=70,Db=(e,t,o)=>(1-e)*t+e*o,R8=e=>e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;Gb.exports=function({getGridSegments:e,getGridParts:t},o){var n=[0,Math.PI],r=[0,Math.PI],a=0,i=[0,0,0],s=[A8,Ib,Yl[0][1]],c=0,l=1,f=0,u=[.707,0,.707],h=[0,1,0],p=[0,0,0],v=.5,d=Js.identity([]),m=Js.identity([]),g=!1,y=[0,0,0],b=[0,0,0],k=1,w=!1;let _=Be=>{n[1]+=Be*L8},S=(Be,ct,pt)=>{if(Be=Math.max(Math.min(Be,100),-100),ct=Math.max(Math.min(ct,100),-100),n[0]=0,w){a=0;return}for(a+=Be;a>=pt;)_(1),a-=pt;for(;a<=-pt;)_(-1),a+=pt};w8(document.body).on("attain",Be=>{Be.on("data",ct=>{S(ct.dx,ct.dy,C8)})});let R=null,q=null,T=0,B={x:0,y:0},P=58,H=document.createElement("div");H.id="museum-mobile-controls",H.innerHTML=`

		<div
			id="museum-joystick"
			aria-label="Move"
		>
			<div
				id="museum-joystick-knob"
			></div>
		</div>

		<div
			id="museum-look-hint"
		>
			SWIPE TO TURN
		</div>
	`,document.body.appendChild(H);let se=H.querySelector("#museum-joystick"),Z=H.querySelector("#museum-joystick-knob"),le=()=>{Z.style.transform="translate(-50%, -50%)",i[0]=0,i[2]=0},ie=Be=>{let ct=Be.clientX-B.x,pt=Be.clientY-B.y,Rt=Math.hypot(ct,pt);if(Rt>P&&(ct=ct/Rt*P,pt=pt/Rt*P),Z.style.transform=`translate(
				calc(-50% + ${ct}px),
				calc(-50% + ${pt}px)
			)`,Rt<10){i[0]=0,i[2]=0;return}let zt=ct/P,mt=pt/P;i[0]=0,i[2]=Math.abs(mt)>.15?mt:0},ve=(Be,ct)=>{for(let pt=0;pt<Be.length;pt++)if(Be[pt].identifier===ct)return Be[pt];return null},Qe=Be=>!!(Be&&Be.closest&&Be.closest(".painting-plaque, .story-overlay, .story-card, .story-close, button")),wt=Be=>{if(!Qe(Be.target)&&(Be.cancelable&&Be.preventDefault(),!w))for(let ct=0;ct<Be.changedTouches.length;ct++){let pt=Be.changedTouches[ct];if(R===null&&pt.clientX<window.innerWidth*.48){R=pt.identifier;let Rt=se.getBoundingClientRect();B.x=Rt.left+Rt.width/2,B.y=Rt.top+Rt.height/2,ie(pt)}else q===null&&pt.clientX>=window.innerWidth*.48&&(q=pt.identifier,T=pt.clientX,a=0)}},Fe=Be=>{if(Qe(Be.target)||(Be.cancelable&&Be.preventDefault(),w))return;let ct=R===null?null:ve(Be.touches,R);ct&&ie(ct);let pt=q===null?null:ve(Be.touches,q);if(pt){let Rt=pt.clientX-T;T=pt.clientX,S(Rt,0,N8)}},st=Be=>{if(!Qe(Be.target)){Be.cancelable&&Be.preventDefault();for(let ct=0;ct<Be.changedTouches.length;ct++){let pt=Be.changedTouches[ct];pt.identifier===R&&(R=null,le()),pt.identifier===q&&(q=null)}}};document.addEventListener("touchstart",wt,{passive:!1}),document.addEventListener("touchmove",Fe,{passive:!1}),document.addEventListener("touchend",st,{passive:!1}),document.addEventListener("touchcancel",st,{passive:!1});let yt=document.createElement("style");yt.textContent=`

		#museum-mobile-controls {

			display: none;

			position: fixed;

			inset: 0;

			z-index: 15;

			pointer-events: none;

			touch-action: none;

			user-select: none;

		}


		#museum-joystick {

			position: absolute;

			left: 24px;

			bottom: 28px;

			width: 116px;

			height: 116px;

			border-radius: 50%;

			border:
				1px solid
				rgba(
					226,
					195,
					128,
					.42
				);

			background:
				rgba(
					20,
					15,
					10,
					.22
				);

			box-shadow:
				inset 0 0 22px
				rgba(
					255,
					220,
					140,
					.06
				);

			pointer-events:
				auto;

			touch-action:
				none;
		}


		#museum-joystick-knob {

			position: absolute;

			left: 50%;

			top: 50%;

			width: 48px;

			height: 48px;

			border-radius: 50%;

			border:
				1px solid
				rgba(
					244,
					215,
					135,
					.55
				);

			background:
				rgba(
					191,
					145,
					54,
					.38
				);

			box-shadow:
				0 3px 14px
				rgba(
					0,
					0,
					0,
					.3
				),

				inset 0 0 12px
				rgba(
					255,
					235,
					180,
					.12
				);

			transform:
				translate(
					-50%,
					-50%
				);
		}


		#museum-look-hint {

			position: absolute;

			right: 18px;

			bottom: 34px;

			color:
				rgba(
					245,
					232,
					205,
					.32
				);

			font:
				10px
				Georgia,
				serif;

			letter-spacing:
				.16em;

			pointer-events:
				none;
		}


		@media
		(max-width: 900px)
		and
		(pointer: coarse) {

			#museum-mobile-controls {

				display:
					block;
			}
		}
	`,document.head.appendChild(yt);var Bt={};let Zt=Be=>{if(document.body.classList.contains("in-conservatory")){Bt={};return}if(Be.defaultPrevented||Be.ctrlKey||Be.altKey||Be.metaKey)return;let ct=Be.type==="keydown";Bt[Be.code]=ct,ct&&!Be.repeat&&!w&&((Be.code==="KeyA"||Be.code==="ArrowLeft")&&_(-1),(Be.code==="KeyD"||Be.code==="ArrowRight")&&_(1)),g=!1;let pt=Bt.KeyW||Bt.ArrowUp?1:0;i=[0,0,(Bt.KeyS||Bt.ArrowDown?1:0)-pt],Be.preventDefault()};window.addEventListener("keydown",Zt),window.addEventListener("keyup",Zt);var Oo=0;return{pos:s,fmouse:r,forward:u,up:h,setPaused:Be=>{w=!!Be,w&&(i[0]=0,i[2]=0,le())},place:(Be,ct)=>{c=Math.max(0,Math.min(lp,Be));let pt=Fb(c);s[0]=pt[0],s[2]=pt[1],n[1]=ct,r[1]=ct,a=0,l=1},view:()=>d,proj:()=>(Js.perspective(m,o(),window.innerWidth/window.innerHeight,.1,700),m),tick:({time:Be})=>{let ct=Be-Oo;Oo=Be;let pt=[0,0,0],Rt=[];e0.set(u,Math.sin(r[1]),0,-Math.cos(r[1])),e0.set(h,0,1,0);let so=g?M8:k8,zt=Math.sin(n[1]),mt=-Math.cos(n[1]),ye=T8(c),ot=zt*ye.ahead[0]+mt*ye.ahead[1],Ct=zt*ye.back[0]+mt*ye.back[1],ht=l;Math.max(ot,Ct)>.3&&(ht=ot>=Ct?1:-1);let Xe=w?0:-i[2]*so;f+=(Xe-f)*(1-Math.exp(-Math.min(ct,.1)*5.5)),Xe===0&&Math.abs(f)<.01&&(f=0);let vo=f*ht*Math.min(ct,.1);w&&(i[0]=0,i[2]=0,vo=0,f=0),vo!==0&&(l=Math.sign(vo)*Math.sign(-i[2]||1)),c=Math.max(0,Math.min(lp,c+vo));let E=Fb(c);e0.set(p,E[0]-s[0],0,E[1]-s[2]);let ro=e0.len(p);ro===0&&v!==.25&&(v=(Math.abs((v+.5)%1-.5)-.25)*.8+.25,(v+.01)%.25<.02&&(v=.25));let Xt=v;if(v+=ro/(g?S8:E8),s[1]=Ib,e0.add(s,s,p),k<1){k+=ct/_8,k=Math.min(k,1);let xo=R8(k);e0.set(s,Db(xo,y[0],b[0]),s[1],Db(xo,y[2],b[2]))}r[0]=0,r[1]+=(n[1]-r[1])*Math.min(1,Math.min(ct,.1)*z8),Math.abs(n[1]-r[1])<5e-4&&(r[1]=n[1]),Js.identity(d),Js.rotateX(d,d,0),Js.rotateY(d,d,r[1]),Js.translate(d,d,e0.scale(pt,s,-1))}}}});var Hb=pe((Vz,qb)=>{"use strict";var{skylightGLSL:O8,Z_START:P8,Z_END:I8,GLASS_Y:F8}=U0(),{oculusGLSL:D8,A:t0}=ta(),{windowLightGLSL:G8,C:tu}=or(),{doorLightGLSL:$8}=qi(),ou=nr(),cs=Lh(),q8=Ah(),wc=null,ya=e=>e.toFixed(4),fp=.1,hp=700,_c={exposure:.88,shafts:1,bloom:1,vignette:.42,grain:.032};function H8(e,t){let o=t[0],n=t[1],r=t[2],a=t[3],i=t[4],s=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],v=t[12],d=t[13],m=t[14],g=t[15],y=o*s-n*i,b=o*c-r*i,k=o*l-a*i,w=n*c-r*s,_=n*l-a*s,S=r*l-a*c,G=f*d-u*v,R=f*m-h*v,q=f*g-p*v,T=u*m-h*d,B=u*g-p*d,P=h*g-p*m,H=y*P-b*B+k*T+w*q-_*R+S*G;return H?(H=1/H,e[0]=(s*P-c*B+l*T)*H,e[1]=(r*B-n*P-a*T)*H,e[2]=(d*S-m*_+g*w)*H,e[3]=(h*_-u*S-p*w)*H,e[4]=(c*q-i*P-l*R)*H,e[5]=(o*P-r*q+a*R)*H,e[6]=(m*k-v*S-g*b)*H,e[7]=(f*S-h*k+p*b)*H,e[8]=(i*B-s*q+l*G)*H,e[9]=(n*q-o*B-a*G)*H,e[10]=(v*_-d*k+g*y)*H,e[11]=(u*k-f*_-p*y)*H,e[12]=(s*R-i*T-c*G)*H,e[13]=(o*T-n*R+r*G)*H,e[14]=(d*b-v*w-m*y)*H,e[15]=(f*w-u*b+h*y)*H,e):null}function B8(e,t,o){let n=new Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let i=0;for(let s=0;s<4;s++)i+=t[s*4+a]*o[r*4+s];n[r*4+a]=i}for(let r=0;r<16;r++)e[r]=n[r];return e}var j8=`
precision highp float;
attribute vec2 position;
varying vec2 uv;
void main() {
	uv = position * 0.5 + 0.5;
	gl_Position = vec4(position, 0.0, 1.0);
}`;qb.exports=(e,t)=>{let o=!!t.isPhone,n=e.hasExtension("webgl_depth_texture"),r=o?10:18,a=()=>cs.zone==="studio"?4:t.post>=2?2:4,i=o?7:11,s=Fe=>e.texture(Object.assign({width:4,height:4,min:"linear",mag:"linear",wrap:"clamp"},Fe||{})),c=()=>e.framebuffer({color:s(),depth:!1}),l=s(),f=n?e.texture({width:4,height:4,format:"depth",type:"uint32"}):null,u=e.framebuffer({color:l,depth:f||!0}),h=[c(),c()],p=[c(),c()],v=[c(),c()],d=[c(),c()],m=new Array(16).fill(0),g=new Array(16).fill(0),y=[0,0,0],b={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0,glitch:0},k={position:[-1,-1,3,-1,-1,3]},w=(Fe,st,yt)=>e(Object.assign({vert:j8,frag:Fe,attributes:k,count:3,depth:{enable:!1,mask:!1},cull:{enable:!1},blend:{enable:!1},uniforms:st,framebuffer:e.prop("out")},yt||{})),_=[2.6,0,P8-3.2,12.6,F8,I8+.4],S=[t0.x0-.2,0,t0.z0,t0.x1,t0.domeTop,t0.z1],G=[tu.x0,0,tu.z0,tu.x1,7.6,tu.z1],R=[.35,0,.35,13.65,7.6,9],q=q8.AIR_BOX,T=Fe=>`vec3(${ya(Fe[0])}, ${ya(Fe[1])}, ${ya(Fe[2])}), vec3(${ya(Fe[3])}, ${ya(Fe[4])}, ${ya(Fe[5])})`,B=`
	#define STUDIO_SUN vec3(0.0, 1.0, 0.0)
	float studioSun(vec3 p) { return 0.0; }`,P=Fe=>w(`
	precision highp float;
	varying vec2 uv;
	uniform sampler2D depthTex;
	uniform mat4 invVP;
	uniform vec3 eye;
	uniform float time;
	uniform float night;
	uniform vec4 strength;   // skylight, dome, windows, door
	uniform float strength5; // the studio's windows and glass roof

	float hash12(vec2 p) {
		vec3 p3 = fract(vec3(p.x, p.y, p.x) * 0.1031);
		p3 += dot(p3, p3.yzx + 33.33);
		return fract((p3.x + p3.y) * p3.z);
	}
	float vnoise(vec2 p) {
		vec2 i = floor(p);
		vec2 g = fract(p);
		g = g * g * (3.0 - 2.0 * g);
		return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), g.x),
		           mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), g.x), g.y);
	}

	${O8()}
	${D8()}
	${G8()}
	${$8()}
	${Fe}

	// the air is not perfectly even: slow drifting wisps of dust
	float air(vec3 p) {
		vec2 a = p.xz * 0.55 + vec2(p.y * 0.35 + time * 0.05, -p.y * 0.2 - time * 0.03);
		vec2 b = p.zy * 0.9 + vec2(time * 0.04, p.x * 0.3);
		float n = vnoise(a) * vnoise(b + 3.7);
		float day = 0.2 + 1.7 * n * n;
		float nightAir = 0.08 + 2.6 * n * n * n;
		return mix(day, nightAir, night);
	}

	// Henyey-Greenstein: air scatters more light the closer you look
	// towards the sun
	float phase(float c, float g) {
		float g2 = g * g;
		return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5) * 0.25;
	}

	vec2 hitBox(vec3 ro, vec3 rd, vec3 lo, vec3 hi) {
		vec3 inv = 1.0 / rd;
		vec3 t0 = (lo - ro) * inv;
		vec3 t1 = (hi - ro) * inv;
		vec3 tn = min(t0, t1);
		vec3 tf = max(t0, t1);
		return vec2(max(max(tn.x, tn.y), max(tn.z, 0.0)), min(min(tf.x, tf.y), tf.z));
	}

	void main() {
		float d = texture2D(depthTex, uv).r;
		vec4 w = invVP * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
		vec3 P = w.xyz / w.w;
		vec3 rd = P - eye;
		float len = length(rd);
		rd /= len;
		len = min(len, 90.0);

		// a different start for each pixel; the blur afterwards evens it out
		float jit = hash12(gl_FragCoord.xy + fract(time * 7.13) * 61.0);
		const int N = ${r};
		vec3 sum = vec3(0.0);

		// the skylight
		if (strength.x > 0.0) {
			vec2 t = hitBox(eye, rd, ${T(_)});
			t.y = min(t.y, len);
			if (t.y > t.x) {
				float st = (t.y - t.x) / float(N);
				float acc = 0.0;
				for (int i = 0; i < N; i++) {
					vec3 p = eye + rd * (t.x + (float(i) + jit) * st);
					acc += mix(skylightVol(p), skylightAt(p), night) * air(p);
				}
				float ph = phase(dot(rd, SKY_SUN), 0.55) + 0.035;
				sum += mix(vec3(1.0, 0.86, 0.64), vec3(0.62, 0.74, 1.0) * 1.15, night) * acc * st * ph * strength.x;
			}
		}

		// the glass dome over the tree
		if (strength.y > 0.0) {
			vec2 t = hitBox(eye, rd, ${T(S)});
			t.y = min(t.y, len);
			if (t.y > t.x) {
				float st = (t.y - t.x) / float(N);
				float acc = 0.0;
				for (int i = 0; i < N; i++) {
					vec3 p = eye + rd * (t.x + (float(i) + jit) * st);
					if (p.y < ${ya(t0.dome.base)} && p.x > ${ya(t0.x0-.1)}) acc += oculusOpen(p) * treeShade(p) * air(p);
				}
				float ph = phase(dot(rd, SHAFT), 0.6) + 0.05;
				sum += mix(vec3(1.0, 0.88, 0.68), vec3(0.62, 0.74, 1.0) * 1.2, night) * acc * st * ph * strength.y;
			}
		}

		// the corridor windows
		if (strength.z > 0.0) {
			vec2 t = hitBox(eye, rd, ${T(G)});
			t.y = min(t.y, len);
			if (t.y > t.x) {
				float st = (t.y - t.x) / float(N);
				float acc = 0.0;
				for (int i = 0; i < N; i++) {
					vec3 p = eye + rd * (t.x + (float(i) + jit) * st);
					acc += windowLight(p, WIN_SKY) * air(p);
				}
				float ph = phase(dot(rd, WIN_SKY), 0.45) + 0.05;
				sum += mix(vec3(0.86, 0.90, 1.0), vec3(0.55, 0.68, 1.0), night) * acc * st * ph * strength.z;
			}
		}

		// the entrance door
		if (strength.w > 0.0) {
			vec2 t = hitBox(eye, rd, ${T(R)});
			t.y = min(t.y, len);
			if (t.y > t.x) {
				float st = (t.y - t.x) / float(N);
				float acc = 0.0;
				vec3 L = normalize(vec3(-0.22, 0.60, -0.77));
				for (int i = 0; i < N; i++) {
					vec3 p = eye + rd * (t.x + (float(i) + jit) * st);
					acc += doorLight(p, L) * air(p);
				}
				float ph = phase(dot(rd, L), 0.5) + 0.05;
				sum += mix(vec3(1.0, 0.85, 0.66), vec3(1.0, 0.70, 0.40) * 0.45, night) * acc * st * ph * strength.w;
			}
		}

		// the studio: its windows and its glass roof
		if (strength5 > 0.0) {
			vec2 t = hitBox(eye, rd, ${T(q)});
			t.y = min(t.y, len);
			if (t.y > t.x) {
				const int NS = ${i};
				float st = (t.y - t.x) / float(NS);
				float acc = 0.0;
				for (int i = 0; i < NS; i++) {
					vec3 p = eye + rd * (t.x + (float(i) + jit) * st);
					#ifdef STUDIO_AIR_EVEN
					acc += studioSun(p) * (0.75 + 0.25 * air(p));
					#else
					acc += studioSun(p) * air(p);
					#endif
				}
				#ifdef STUDIO_SUN2
				// (a room lit from both sides: the red room, redroom.js)
				float ph = 0.5 * (phase(dot(rd, STUDIO_SUN), 0.4) + phase(dot(rd, STUDIO_SUN2), 0.4)) + 0.05;
				#else
				float ph = phase(dot(rd, STUDIO_SUN), 0.6) + 0.04;
				#endif
				#ifdef SHAFT_TINT
				// (a soft ceiling: a deep colour must not run past what the
				// picture can hold, or it bleaches)
				float sv = acc * st * ph * strength5;
				sum += SHAFT_TINT * sv / (1.0 + sv * 0.8);
				#else
				sum += mix(vec3(1.0, 0.84, 0.62), vec3(0.62, 0.74, 1.0) * 1.15, night) * acc * st * ph * strength5;
				#endif
			}
		}

		gl_FragColor = vec4(sum, 1.0);
	}`,{depthTex:()=>f,invVP:()=>m,eye:()=>y,time:e.context("time"),night:()=>ou.night,strength:()=>se,strength5:()=>Z,...Fe===B?{}:{studioBake:()=>wc.bakedSun(e)}}),H=P(B),se=[0,0,0,0],Z=0;function le(){let Fe=_c.shafts*b.shafts,st=ou.night;return se[0]=cs.box(_)?.06*Fe*(1+.9*st):0,se[1]=cs.box(S,!1,"court")?.1*Fe*(1+.9*st):0,se[2]=cs.box(G)?.07*Fe*(1+.4*st):0,se[3]=cs.box(R)?.04*Fe*(1-.75*st):0,cs.zone==="studio"?(se[0]=se[1]=se[2]=se[3]=0,Z=.065*Fe*(1+1*st)):Z=0,se[0]+se[1]+se[2]+se[3]+Z>5e-4}let ie=w(`
	precision highp float;
	varying vec2 uv;
	uniform sampler2D src;
	uniform vec2 dir;
	void main() {
		vec3 c = texture2D(src, uv).rgb * 0.2270270;
		c += texture2D(src, uv + dir * 1.3846154).rgb * 0.3162162;
		c += texture2D(src, uv - dir * 1.3846154).rgb * 0.3162162;
		c += texture2D(src, uv + dir * 3.2307692).rgb * 0.0702703;
		c += texture2D(src, uv - dir * 3.2307692).rgb * 0.0702703;
		gl_FragColor = vec4(c, 1.0);
	}`,{src:e.prop("src"),dir:(Fe,st)=>[st.dir[0]/st.size[0],st.dir[1]/st.size[1]]}),ve=w(`
	precision highp float;
	varying vec2 uv;
	uniform sampler2D src;
	uniform vec2 texel;
	uniform float threshold;
	void main() {
		vec3 c = texture2D(src, uv + texel * vec2(-1.0, -1.0)).rgb;
		c += texture2D(src, uv + texel * vec2(1.0, -1.0)).rgb;
		c += texture2D(src, uv + texel * vec2(-1.0, 1.0)).rgb;
		c += texture2D(src, uv + texel * vec2(1.0, 1.0)).rgb;
		c *= 0.25;
		if (threshold > 0.0) {
			// only what is bright: the glass, the sun on the floor, the lamps
			vec3 lin = c * c;
			float l = dot(lin, vec3(0.2126, 0.7152, 0.0722));
			float k = smoothstep(threshold, threshold + 0.35, l);
			c = lin * k;
		}
		gl_FragColor = vec4(c, 1.0);
	}`,{src:e.prop("src"),texel:(Fe,st)=>[.5/st.size[0],.5/st.size[1]],threshold:e.prop("threshold")}),Qe=w(`
	precision highp float;
	varying vec2 uv;
	uniform sampler2D scene, depthTex, soft, bloomA, bloomB, shafts;
	uniform vec2 res;
	uniform float time, exposure, vignette, grain, letterbox, fade, aperture, focus, hasDepth, bloomK, night, glitch;
	uniform vec3 fadeColor;

	float hash12(vec2 p) {
		vec3 p3 = fract(vec3(p.x, p.y, p.x) * 0.1031);
		p3 += dot(p3, p3.yzx + 33.33);
		return fract((p3.x + p3.y) * p3.z);
	}

	float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

	// edge smoothing (FXAA, the small version)
	vec3 fxaa(vec2 p) {
		vec2 px = 1.0 / res;
		vec3 rgbNW = texture2D(scene, p + vec2(-1.0, -1.0) * px).rgb;
		vec3 rgbNE = texture2D(scene, p + vec2(1.0, -1.0) * px).rgb;
		vec3 rgbSW = texture2D(scene, p + vec2(-1.0, 1.0) * px).rgb;
		vec3 rgbSE = texture2D(scene, p + vec2(1.0, 1.0) * px).rgb;
		vec3 rgbM = texture2D(scene, p).rgb;
		float lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE), lM = luma(rgbM);
		float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
		float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
		vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
		float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
		float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
		dir = clamp(dir * rcp, -8.0, 8.0) * px;
		vec3 a = 0.5 * (texture2D(scene, p + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(scene, p + dir * (2.0 / 3.0 - 0.5)).rgb);
		vec3 b = a * 0.5 + 0.25 * (texture2D(scene, p + dir * -0.5).rgb + texture2D(scene, p + dir * 0.5).rgb);
		float lB = luma(b);
		return (lB < lMin || lB > lMax) ? a : b;
	}

	float linearDepth(float d) {
		float z = d * 2.0 - 1.0;
		return 2.0 * ${ya(fp)} * ${ya(hp)} / (${ya(hp+fp)} - z * ${ya(hp-fp)});
	}

	// a filmic curve (ACES, fitted): soft shoulder, rich toe
	vec3 aces(vec3 x) {
		return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
	}

	void main() {
		vec2 p = uv;

		// letterbox: the picture is framed by black bars top and bottom
		float bar = letterbox * 0.11;
		if (p.y < bar || p.y > 1.0 - bar) {
			gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
			return;
		}

		// the picture breaking up: lines slipping sideways, blocks torn out
		// and shifted, the frame rolling
		float gfr = floor(time * 18.0);
		if (glitch > 0.0) {
			float row = floor(p.y * mix(14.0, 60.0, hash12(vec2(gfr, 1.0))));
			float slip = step(1.0 - glitch * 0.65, hash12(vec2(row, gfr)));
			p.x = fract(p.x + (hash12(vec2(row * 2.3, gfr + 7.0)) - 0.5) * 0.25 * glitch * slip);
			vec2 blk = floor(p * vec2(12.0, 8.0));
			if (hash12(blk + gfr * 1.3) > 1.0 - glitch * 0.35) p = fract(p + (vec2(hash12(blk + gfr), hash12(blk.yx + gfr)) - 0.5) * 0.18 * glitch);
			p.y = fract(p.y + glitch * glitch * 0.3 * step(0.7, hash12(vec2(gfr, 4.0))) * hash12(vec2(gfr, 5.0)));
		}

		vec3 c = fxaa(p);
		if (glitch > 0.0) {
			// the colours parting
			float sh = 0.012 * glitch * (0.5 + hash12(vec2(gfr, 9.0)));
			c.r = texture2D(scene, p + vec2(sh, 0.0)).r;
			c.b = texture2D(scene, p - vec2(sh, 0.0)).b;
		}

		// a real lens: towards the corners the colours part by a hair
		vec2 off = p - 0.5;
		float edge = dot(off, off);
		float fringe = smoothstep(0.06, 0.45, edge);
		if (fringe > 0.0) {
			c.r = mix(c.r, texture2D(scene, p - off * edge * 0.010).r, fringe);
			c.b = mix(c.b, texture2D(scene, p + off * edge * 0.010).b, fringe);
		}

		// depth of field: blend towards the soft picture away from the subject
		if (aperture > 0.0 && hasDepth > 0.5) {
			float z = linearDepth(texture2D(depthTex, p).r);
			// (things nearer than the subject soften a little less, so a leaf
			// drifting before a painting still reads)
			float coc = clamp(abs(z - focus) / max(max(z, focus), 0.5) * aperture, 0.0, 1.0);
			c = mix(c, texture2D(soft, p).rgb, smoothstep(0.0, 1.0, coc));
		}

		// into linear light
		vec3 lin = pow(c, vec3(2.2));

		// darker, more ambient: the room sinks, the light stays light
		float L = dot(lin, vec3(0.2126, 0.7152, 0.0722));
		lin *= mix(0.62, 1.0, smoothstep(0.04, 0.55, L)) * exposure;

		// the light shafts and the glow add light
		lin += texture2D(shafts, p).rgb;
		// (the wide glow is halation: warm round the sun, cold round the moon)
		lin += (texture2D(bloomA, p).rgb * 0.45 + texture2D(bloomB, p).rgb * 0.6 * mix(vec3(1.06, 0.94, 0.80), vec3(0.86, 0.94, 1.08), night)) * bloomK;

		// a soft shoulder instead of a hard clip
		vec3 over = max(lin - 0.7, 0.0);
		lin = min(lin, 0.7) + 0.3 * (1.0 - exp(-over / 0.3));

		vec3 col = pow(lin, vec3(1.0 / 2.2));

		// a gentle S-curve, warm shadows, a touch less saturation
		col = col * col * (3.0 - 2.0 * col) * (0.35 + 0.15 * night) + col * (0.65 - 0.15 * night);
		float l2 = luma(col);
		// by night the shadows turn cold and blue-green, like moonlit film
		col = mix(col, col * mix(vec3(1.05, 0.99, 0.90), vec3(0.86, 0.97, 1.10), night), (1.0 - smoothstep(0.0, 0.5, l2)) * 0.7);
		col = mix(vec3(l2), col, 0.93 - 0.13 * night);

		// vignette
		vec2 q = (p - 0.5) * vec2(res.x / res.y, 1.0);
		float vig = 1.0 - smoothstep(0.35, 1.25, length(q * vec2(0.82, 1.0)) * 1.15) * vignette;
		col *= vig;

		// film grain, stronger in the shadows
		float n = hash12(gl_FragCoord.xy + fract(time * 13.37) * 113.0) - 0.5;
		col += n * grain * (1.0 - 0.6 * luma(col));

		if (glitch > 0.0) {
			// scan lines, a crush of snow, and the odd frame gone wrong
			col *= 1.0 - 0.35 * glitch * step(0.5, fract(gl_FragCoord.y * 0.5));
			float sn = hash12(floor(gl_FragCoord.xy / 3.0) + gfr * 31.0);
			col = mix(col, vec3(sn), glitch * 0.35 * step(0.55, hash12(vec2(floor(p.y * 40.0), gfr))));
			if (hash12(vec2(gfr, 11.0)) > 1.0 - glitch * 0.12) col = vec3(1.0) - col;
			col = mix(col, floor(col * 4.0) / 4.0, glitch * 0.5);
		}
		col = mix(col, fadeColor, fade);
		gl_FragColor = vec4(col, 1.0);
	}`,{scene:()=>l,depthTex:()=>f||l,soft:()=>h[0],bloomA:()=>p[0],bloomB:()=>v[0],shafts:()=>d[0],res:()=>[u.width,u.height],time:e.context("time"),exposure:()=>_c.exposure*b.exposure,vignette:()=>Math.min(1,_c.vignette+b.vignette+.22*ou.night+(cs.zone==="studio"?.2:0)),night:()=>ou.night,grain:()=>_c.grain,bloomK:()=>_c.bloom,letterbox:()=>b.letterbox,fade:()=>b.fade,fadeColor:()=>b.fadeColor,glitch:()=>b.glitch||0,aperture:()=>t.post>=2?b.aperture:0,focus:()=>b.focus,hasDepth:n?1:0},{framebuffer:null}),wt=e({framebuffer:()=>u});return{shot:b,look:_c,hasDepth:n,useStudio(Fe){wc!==Fe&&(wc=Fe,H=P(Fe?Fe.sunGLSL():B))},capture(Fe,st,yt){let Bt=Math.max(.4,Math.min(1,t.scale||1)),Zt=Math.max(2,Math.round(Fe.drawingBufferWidth*Bt/2)*2),Oo=Math.max(2,Math.round(Fe.drawingBufferHeight*Bt/2)*2);(u.width!==Zt||u.height!==Oo)&&u.resize(Zt,Oo);let Be=Math.max(1,Math.ceil(Zt/2)),ct=Math.max(1,Math.ceil(Oo/2));h.forEach(pt=>pt.resize(Be,ct)),p.forEach(pt=>pt.resize(Math.max(1,Math.ceil(Zt/4)),Math.max(1,Math.ceil(Oo/4)))),v.forEach(pt=>pt.resize(Math.max(1,Math.ceil(Zt/8)),Math.max(1,Math.ceil(Oo/8)))),d.forEach(pt=>pt.resize(Math.max(1,Math.ceil(Zt/a())),Math.max(1,Math.ceil(Oo/a())))),B8(g,st.proj,st.view),H8(m,g),y[0]=st.eye[0],y[1]=st.eye[1],y[2]=st.eye[2],wt(()=>{e.clear({color:[0,0,0,1],depth:1}),yt()})},present(){let Fe=st=>[st.width,st.height];n&&t.post>=1&&le()?(H({out:d[0]}),ie({out:d[1],src:d[0],dir:[1,0],size:Fe(d[0])}),ie({out:d[0],src:d[1],dir:[0,1],size:Fe(d[0])})):e.clear({color:[0,0,0,1],framebuffer:d[0]}),ve({out:h[0],src:l,size:[u.width,u.height],threshold:0}),ie({out:h[1],src:h[0],dir:[1,0],size:Fe(h[0])}),ie({out:h[0],src:h[1],dir:[0,1],size:Fe(h[0])}),ve({out:p[0],src:h[0],size:Fe(h[0]),threshold:cs.zone==="studio"&&wc&&wc.POST&&wc.POST.threshold||.42}),ie({out:p[1],src:p[0],dir:[1,0],size:Fe(p[0])}),ie({out:p[0],src:p[1],dir:[0,1],size:Fe(p[0])}),ve({out:v[0],src:p[0],size:Fe(p[0]),threshold:0}),ie({out:v[1],src:v[0],dir:[1.5,0],size:Fe(v[0])}),ie({out:v[0],src:v[1],dir:[0,1.5],size:Fe(v[0])}),Qe({out:null})}}}});var Vb=pe((Xz,Wb)=>{"use strict";var Bb=nr().GLSL,U8=Ns(),up=qi(),{C:W8,FAR_DOOR:V8}=or(),X8=100*Math.PI/180,jb=e=>[V8.x-e[2],e[1],W8.zc-7+e[0]],Ub=e=>[-e[2],e[1],e[0]];function Y8(e){let t=[],o=[],n=[],r=[],a=U8.createBuilder(t,o,n,r);up.addFrames(a,e);let i=up.glassPanes(e),s=c=>{let l=[];for(let f=0;f<c.length;f+=3)l.push([c[f],c[f+1],c[f+2]]);return l};return{position:s(t),normal:s(o),elements:n,glass:i}}Wb.exports=e=>{let t=up.DOOR,o=["left","right"].map(f=>{let u=Y8(f),h=u.position.length;return{part:f,hinge:f==="left"?t.x0:t.x1,sign:f==="left"?-1:1,src:u.position.map(p=>p.slice()),srcN:u.normal.map(p=>p.slice()),srcG:u.glass.map(p=>p.slice()),pos:e.buffer({data:new Float32Array(h*3),usage:"dynamic"}),nrm:e.buffer({data:new Float32Array(h*3),usage:"dynamic"}),gpos:e.buffer({data:new Float32Array(u.glass.length*3),usage:"dynamic"}),gnrm:e.buffer({data:new Float32Array(u.glass.length*3),usage:"dynamic"}),el:e.elements({data:new Uint32Array(u.elements),type:"uint32"}),glassCount:u.glass.length,outP:new Float32Array(h*3),outN:new Float32Array(h*3),outG:new Float32Array(u.glass.length*3),outGN:new Float32Array(u.glass.length*3)}}),n=null;function r(f){if(f!==n){n=f;for(let u of o){let h=u.sign*f,p=Math.cos(h),v=Math.sin(h),d=y=>{let b=y[0]-u.hinge,k=y[2];return[u.hinge+b*p+k*v,y[1],-b*v+k*p]},m=y=>[y[0]*p+y[2]*v,y[1],-y[0]*v+y[2]*p];u.src.forEach((y,b)=>{let k=jb(d(y));u.outP.set(k,b*3),u.outN.set(Ub(m(u.srcN[b])),b*3)});let g=Ub(m([0,0,1]));u.srcG.forEach((y,b)=>{u.outG.set(jb(d(y)),b*3),u.outGN.set(g,b*3)}),u.pos.subdata(u.outP),u.nrm.subdata(u.outN),u.gpos.subdata(u.outG),u.gnrm.subdata(u.outGN)}}}r(0);let a=`
	precision highp float;
	uniform mat4 proj, view;
	uniform float yScale;
	attribute vec3 position, normal;
	varying vec3 v_pos, v_n, v_eye;
	void main() {
		v_pos = position;
		v_n = normal;
		vec3 t = view[3].xyz;
		v_eye = -vec3(dot(view[0].xyz, t), dot(view[1].xyz, t), dot(view[2].xyz, t));
		v_eye.y *= yScale;
		vec3 p = position;
		p.y *= yScale;
		gl_Position = proj * view * vec4(p, 1.0);
	}`,i=e({vert:a,frag:`
		precision highp float;
		${Bb}
		varying vec3 v_pos, v_n, v_eye;
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			vec3 L = normalize(vec3(1.0, 0.6, 0.2));
			float d = max(dot(N, L), 0.0);
			vec3 col = vec3(0.045, 0.045, 0.048) * (0.35 + 0.5 * d);
			vec3 H = normalize(L + V);
			col += vec3(0.30, 0.29, 0.27) * pow(max(dot(N, H), 0.0), 24.0) * 0.18;
			gl_FragColor = vec4(toNight(col, 0.22), 1.0);
		}`,attributes:{position:e.prop("pos"),normal:e.prop("nrm")},elements:e.prop("el"),cull:{enable:!1}}),s=e({vert:a,frag:`
		precision highp float;
		${Bb}
		varying vec3 v_pos, v_n, v_eye;
		void main() {
			vec3 V = normalize(v_eye - v_pos);
			float c = abs(dot(V, normalize(v_n)));
			float fres = pow(1.0 - c, 3.0);
			float d = (v_pos.x + v_pos.z) * 0.55 + v_pos.y * 0.85;
			float sheen = smoothstep(0.35, 0.0, abs(fract(d * 0.22) - 0.5)) * 0.05;
			float a = 0.05 + 0.32 * fres + sheen;
			gl_FragColor = vec4(toNight(mix(vec3(0.80, 0.86, 0.90), vec3(1.0, 0.95, 0.86), 0.4), 0.22), a);
		}`,attributes:{position:e.prop("pos"),normal:e.prop("nrm")},count:e.prop("count"),cull:{enable:!1},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"zero",dstAlpha:"one"}}}),c=0,l=()=>{r(c*X8);for(let f of o)i({pos:f.pos,nrm:f.nrm,el:f.el})};return l.glass=()=>{for(let f of o)s({pos:f.gpos,nrm:f.gnrm,count:f.glassCount})},l.setOpen=f=>{c=f||0},l.openNow=()=>c,l}});var Yb=pe((Yz,Xb)=>{"use strict";var K8=nr().GLSL,{skylightGLSL:Q8}=U0(),{oculusGLSL:Z8}=ta(),{windowLightGLSL:J8}=or(),Fa=.22;function eA(){let e=[],t=[],o=[],n=[],i=(f,u)=>{let h=Fa*.2*Math.pow(Math.sin(Math.PI*Math.pow(f,.85)),.9)*(u>0?1.06:.94),p=f*Fa-Fa*.12,v=u*h,d=Math.abs(u)*h*.42-.14*f*f*Fa;d+=Math.sin(f*17+(u>0?0:2.1))*.012*Fa*u*u;let m=(f-.3)*.55,g=Math.cos(m),y=Math.sin(m),b=d*g-v*y,k=d*y+v*g;return[p,b,k+.05*Fa*f*f]},s=(f,u)=>{let p=i(Math.min(1,f+.01),u),v=i(Math.max(0,f-.01),u),d=i(f,Math.min(1,u+.01)),m=i(f,Math.max(-1,u-.01)),g=[p[0]-v[0],p[1]-v[1],p[2]-v[2]],y=[d[0]-m[0],d[1]-m[1],d[2]-m[2]],b=[y[1]*g[2]-y[2]*g[1],y[2]*g[0]-y[0]*g[2],y[0]*g[1]-y[1]*g[0]],k=Math.hypot(b[0],b[1],b[2])||1,w=b[1]<0?-1:1;return[b[0]/k*w,b[1]/k*w,b[2]/k*w]};for(let f=0;f<=18;f++){let u=f/18;for(let h=0;h<=5*2;h++){let p=h/5-1;e.push(i(u,p)),t.push(s(Math.min(.97,Math.max(.03,u)),p)),o.push([u,p])}}let c=5*2+1;for(let f=0;f<18;f++)for(let u=0;u<c-1;u++){let h=f*c+u,p=h+1,v=h+c,d=v+1;n.push([h,v,p],[p,v,d])}let l=e.length;return e.push([-Fa*.12,0,-.003],[-Fa*.12,0,.003],[-Fa*.24,-.01,.0015],[-Fa*.24,-.01,-.0015]),t.push([0,1,0],[0,1,0],[0,1,0],[0,1,0]),o.push([0,0],[0,0],[-.1,0],[-.1,0]),n.push([l,l+2,l+1],[l,l+3,l+2]),{pos:e,nrm:t,uv:o,idx:n}}Xb.exports=e=>{let t=eA(),o=e({vert:`
		precision highp float;
		uniform mat4 proj, view, model;
		uniform float yScale;
		attribute vec3 position;
		attribute vec3 normal;
		attribute vec2 uv;
		varying vec3 v_pos, v_normal;
		varying vec2 v_uv;
		varying vec3 v_eye;
		void main() {
			vec4 w = model * vec4(position, 1.0);
			v_pos = w.xyz;
			v_normal = normalize(mat3(model) * normal);
			v_uv = uv;
			vec3 t = view[3].xyz;
			v_eye = -vec3(dot(view[0].xyz, t), dot(view[1].xyz, t), dot(view[2].xyz, t));
			v_eye.y *= yScale;
			w.y *= yScale;
			gl_Position = proj * view * w;
		}`,frag:`
		precision highp float;
		${K8}
		uniform float time;
		uniform float yScale, visible;
		varying vec3 v_pos, v_normal;
		varying vec2 v_uv;
		varying vec3 v_eye;

		${Q8()}
		${Z8()}
		${J8()}

		void main() {
			if (yScale < 0.0 && v_pos.y < 0.0) discard;
			vec3 N = normalize(v_normal);
			vec3 V = normalize(v_eye - v_pos);
			if (!gl_FrontFacing) N = -N;

			// colour: olive green, lighter along the midrib, darker at the edge
			float across = abs(v_uv.y);
			vec3 base = mix(vec3(0.20, 0.30, 0.10), vec3(0.32, 0.40, 0.15), 1.0 - across);
			base = mix(base, vec3(0.55, 0.58, 0.32), (1.0 - smoothstep(0.0, 0.08, across)) * 0.6);
			// a hint of autumn towards the tip
			base = mix(base, vec3(0.55, 0.42, 0.14), smoothstep(0.55, 1.0, v_uv.x) * 0.35);
			// the side veins, branching forward from the midrib: paler
			// lines on the face, and the blade between them a shade deeper
			float sideVein = 1.0 - smoothstep(0.0, 0.05, abs(fract(v_uv.x * 8.0 - across * 2.4) - 0.5) - 0.40);
			base = mix(base * 0.90, base * 1.18 + vec3(0.03, 0.03, 0.0), sideVein * (1.0 - across) * 0.55);
			// the underside is paler and greyer, as an olive leaf's is
			if (!gl_FrontFacing) base = mix(base, vec3(0.50, 0.55, 0.42), 0.55);
			// a dry, darker edge
			base *= 1.0 - 0.25 * smoothstep(0.82, 1.0, across);

			// the sun from the skylight or the dome, whichever reaches it
			float sky = skylightVol(v_pos);
			float dome = 0.0;
			if (v_pos.x > 14.0) dome = oculusOpen(v_pos) * treeShade(v_pos);
			vec3 L = v_pos.x > 14.0 ? SHAFT : SKY_SUN;
			float sun = max(sky, dome);
			// in the corridor: daylight from the garden windows
			float win = windowLight(v_pos, WIN_SKY);
			if (win > sun) { sun = win * 0.8; L = WIN_SKY; }

			float front = max(dot(N, L), 0.0);
			float back = max(dot(-N, L), 0.0);
			// light passing through the leaf, strongest looking towards the sun
			float through = (back + 0.35 * front) * pow(max(dot(-V, L), 0.0), 2.0);

			// the room's own soft light, and a rim where it turns from you
			vec3 col = base * (0.62 + 0.25 * max(N.y, 0.0) + 0.35 * corridorGlow(v_pos));
			col += vec3(0.85, 0.80, 0.65) * pow(1.0 - abs(dot(N, V)), 3.0) * 0.3;
			col += base * vec3(1.15, 1.05, 0.85) * sun * (front * 1.3 + 0.2);
			col += vec3(0.70, 0.82, 0.25) * sun * through * 3.6;
			// in the dim hall, away from any sun, it still catches the soft
			// light of the room (and of the picture lights) along its edges
			float shade = 1.0 - clamp(sun * 2.0, 0.0, 1.0);
			col += (vec3(0.13, 0.17, 0.06) + vec3(0.30, 0.27, 0.18) * pow(1.0 - abs(dot(N, V)), 2.0)) * shade;
			// a waxy glint
			vec3 H = normalize(L + V);
			col += vec3(1.0, 0.95, 0.85) * sun * pow(max(dot(N, H), 0.0), 40.0) * 0.6;

			col = toNight(col, 0.55);
			// at night it glows from within, gold-green, brightest along
			// its veins and midrib, flickering faintly, like something
			// carrying the last of the light
			float vein = 1.0 - smoothstep(0.0, 0.07, across);
			float side = 1.0 - smoothstep(0.0, 0.035, abs(fract(v_uv.x * 7.0 - across * 2.2) - 0.5) - 0.42);
			float pulse = 0.88 + 0.12 * sin(time * 1.7) * sin(time * 0.63 + 1.0);
			vec3 glow = vec3(0.62, 0.88, 0.30) * (0.55 + 0.9 * vein + 0.35 * side * (1.0 - across))
				+ vec3(1.0, 0.85, 0.45) * pow(1.0 - abs(dot(N, V)), 2.0) * 0.5;
			col += glow * 1.35 * pulse * night;
			gl_FragColor = vec4(col * visible, 1.0);
		}`,attributes:{position:t.pos,normal:t.nrm,uv:t.uv},elements:t.idx,uniforms:{model:e.prop("model"),visible:1},cull:{enable:!1}}),n=nr(),r=e({vert:`
		precision highp float;
		uniform mat4 proj, view, model;
		uniform float yScale;
		attribute vec2 corner;
		varying vec2 v_uv;
		void main() {
			vec3 c = (model * vec4(${(Fa*.35).toFixed(3)}, 0.0, 0.0, 1.0)).xyz;
			vec3 right = vec3(view[0][0], view[1][0], view[2][0]);
			vec3 up = vec3(view[0][1], view[1][1], view[2][1]);
			vec3 p = c + (right * corner.x + up * corner.y) * 0.55;
			v_uv = corner;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night, time;
		varying vec2 v_uv;
		void main() {
			float r = length(v_uv);
			float pulse = 0.88 + 0.12 * sin(time * 1.7) * sin(time * 0.63 + 1.0);
			vec3 col = vec3(0.70, 0.95, 0.40) * (pow(max(1.0 - r, 0.0), 2.5) * 0.28 + pow(max(1.0 - r, 0.0), 10.0) * 0.5);
			gl_FragColor = vec4(col * night * pulse, 1.0);
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,uniforms:{model:e.prop("model"),night:()=>n.night},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});return function(a){a&&a.visible&&(o({model:a.model}),n.night>.01&&r({model:a.model}))}}});var Zb=pe((Kz,Qb)=>{"use strict";var{skylightGLSL:tA,Z_START:Kb,Z_END:oA}=U0(),{oculusGLSL:nA,A:kc}=ta(),{windowLightGLSL:rA,C:o0}=or();Qb.exports=(e,t)=>{let o=t.isPhone?900:2600,n=t.isPhone?350:900,r=t.isPhone?450:1300,a=t.isPhone?13:22,i=7,s=()=>(i=i*16807%2147483647,(i-1)/2147483646),c=o0.x0+.6,l=o0.x1-.3,f=[];for(let v=0;v<o;v++)f.push([2.5+s()*10.5,.3+s()*8,Kb-3.5+s()*(oA-Kb+4.5),s()]);for(let v=0;v<n;v++)f.push([kc.x0+.3+s()*(kc.x1-kc.x0-.6),.3+s()*7.5,kc.z0+.3+s()*(kc.z1-kc.z0-.6),s()]);for(let v=0;v<r;v++)f.push([c+s()*(l-c),.2+s()*5.6,o0.z0+.25+s()*(o0.z1-o0.z0-.5),s()]);let u=v=>v.toFixed(4),h=[[0,-50,0,0],[0,-50,0,0],[0,-50,0,0],[0,-50,0,0]],p=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float time, pixelScale, night, focus, aperture;
		uniform vec4 wake0, wake1, wake2, wake3;
		uniform vec3 wakeDir;
		uniform vec2 gust;
		attribute vec4 seed;
		varying float v_light;
		varying float v_seed;
		varying float v_bokeh;

		${tA()}
		${nA()}
		${rA()}

		// the leaf's wake: motes near its path are dragged along and
		// swirl round it
		vec3 stir(vec3 p, vec4 w) {
			vec3 d = p - w.xyz;
			float k = w.w * exp(-dot(d, d) * 3.2);
			return (cross(wakeDir, d) * 2.4 + wakeDir * 0.30 + vec3(0.0, 0.10, 0.0)) * k;
		}

		void main() {
			vec3 p = seed.xyz;
			float s = seed.w * 6.2831;
			bool wing = p.x > 14.0 && p.z > 30.0;
			// slow drifting, the way dust hangs and turns in still air (two
			// unrelated rhythms each way, so the pattern never repeats)
			p += vec3(sin(time * 0.11 + s * 3.0) * 0.30 + sin(time * 0.047 + s * 7.0) * 0.18,
			          sin(time * 0.07 + s * 5.0) * 0.22 - 0.02 * time * (0.5 + seed.w),
			          cos(time * 0.09 + s * 2.0) * 0.30 + cos(time * 0.039 + s * 9.0) * 0.18) * (wing ? 0.6 : 1.0);
			if (wing) {
				p.y = mod(p.y - 0.2, 5.6) + 0.2;
				// the gust from the far door carries the corridor's air along
				// with it, tumbling as it goes
				p.x = ${u(c)} + mod(p.x - ${u(c)} - gust.x * (0.55 + 0.9 * seed.w), ${u(l-c)});
				p.y += sin(time * 5.0 + s * 11.0) * 0.22 * gust.y;
				p.z += cos(time * 4.3 + s * 13.0) * 0.30 * gust.y;
				p.z = clamp(p.z, ${u(o0.z0+.1)}, ${u(o0.z1-.1)});
			} else {
				p.y = mod(p.y - 0.3, 8.0) + 0.3;
			}

			p += stir(p, wake0) + stir(p, wake1) + stir(p, wake2) + stir(p, wake3);

			float light;
			if (wing) light = windowLight(p, WIN_SKY) * 0.9;
			else if (p.x > 14.0) light = oculusOpen(p) * treeShade(p);
			else light = skylightAt(p);
			v_seed = seed.w;

			vec4 vp = view * vec4(p, 1.0);
			float dist = max(-vp.z, 0.05);
			gl_Position = proj * vp;

			// motes that catch no light are not drawn at all
			if (light <= 0.02 || vp.z > -0.08) {
				gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
				gl_PointSize = 0.0;
				v_light = 0.0;
				v_bokeh = 0.0;
				return;
			}

			// in focus: a fine point. Out of focus (or right by the lens): a
			// soft disc, as much dimmer as it is larger
			float sharp = clamp(pixelScale * (0.8 + 1.1 * seed.w) / dist, 1.0, 5.0);
			float coc = aperture > 0.0 ? clamp(abs(dist - focus) / max(max(dist, focus), 0.5) * aperture, 0.0, 1.0) : 0.0;
			float near = 1.0 - smoothstep(0.25, 1.6, dist);
			float blur = clamp(coc * 0.7 + near, 0.0, 1.0);
			float size = sharp + blur * ${u(a)} * (0.6 + 0.4 * seed.w);
			gl_PointSize = size;
			v_bokeh = blur;
			v_light = light * pow(sharp / size, 1.25) * (1.0 + 2.2 * blur);
		}`,frag:`
		precision highp float;
		uniform float time;
		uniform float night;
		varying float v_light;
		varying float v_seed;
		varying float v_bokeh;
		void main() {
			float r = length(gl_PointCoord - 0.5) * 2.0;
			// a point of light, or (out of focus) a flat disc with a faintly
			// brighter rim, the way a lens draws it
			float point = exp(-r * r * 3.2) * (1.0 - smoothstep(0.85, 1.0, r));
			float disc = (1.0 - smoothstep(0.86, 1.0, r)) * (0.72 + 0.34 * smoothstep(0.45, 0.92, r));
			float a = mix(point, disc, smoothstep(0.08, 0.5, v_bokeh));
			// each mote glints as it turns: two rhythms of its own, so the
			// air never pulses in step
			float t1 = sin(time * (0.9 + v_seed * 2.3) + v_seed * 40.0);
			float t2 = sin(time * (0.37 + v_seed * 1.1) + v_seed * 17.0);
			float tw = 0.35 + 0.65 * smoothstep(-0.6, 1.0, t1 * t2 + 0.35 * t1);
			// warm gold motes in the sun; silver ones, a little brighter against
			// the dark, in the moonlight
			gl_FragColor = vec4(mix(vec3(1.0, 0.93, 0.80), vec3(0.78, 0.86, 1.0) * 0.85, night) * a * v_light * tw * 0.8, 1.0);
		}`,attributes:{seed:f},count:f.length,primitive:"points",uniforms:{time:e.context("time"),pixelScale:v=>v.viewportHeight*.006,focus:(v,d)=>d&&d.focus||6,aperture:(v,d)=>d&&d.aperture||0,wake0:(v,d)=>(d&&d.wake||h)[0],wake1:(v,d)=>(d&&d.wake||h)[1],wake2:(v,d)=>(d&&d.wake||h)[2],wake3:(v,d)=>(d&&d.wake||h)[3],wakeDir:(v,d)=>d&&d.wakeDir||[0,0,1],gust:(v,d)=>d&&d.gust||[0,0]},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}},cull:{enable:!1}});return v=>p(v||{})}});var r5=pe((Qz,n5)=>{"use strict";var{C:o5}=or(),Jb=nr(),e5=15.3,aA=37.1,t5=o5.z1+.9,iA=o5.z1+.7+16-.6;n5.exports=(e,t)=>{let o=t.isPhone?36:80,n=11,r=()=>(n=n*16807%2147483647,(n-1)/2147483646),a=[];for(let l=0;l<o;l++){let f=.35+Math.pow(r(),1.8)*2.4;a.push([e5+r()*(aA-e5),f,t5+r()*(iA-t5),r()])}let i=[],s=[];a.forEach(l=>{[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(f=>{i.push(f[0],f[1]),s.push(...l)})});let c=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float time, yScale;
		attribute vec2 corner;
		attribute vec4 seed;
		varying float v_glow;
		varying vec2 v_uv;
		void main() {
			float s = seed.w * 6.2831;
			// a slow wandering path, different for each
			vec3 p = seed.xyz + vec3(
				sin(time * (0.11 + seed.w * 0.07) + s) * 0.9 + sin(time * 0.37 + s * 3.0) * 0.18,
				sin(time * (0.17 + seed.w * 0.05) + s * 2.0) * 0.25,
				cos(time * (0.09 + seed.w * 0.06) + s) * 0.9 + cos(time * 0.41 + s * 1.7) * 0.15);
			// glowing, then dark for a while: each on its own rhythm
			float period = 3.5 + seed.w * 4.0;
			float ph = fract(time / period + seed.w * 7.31);
			v_glow = 0.06 + 0.94 * smoothstep(0.0, 0.1, ph) * (1.0 - smoothstep(0.45, 0.75, ph));
			vec3 right = vec3(view[0][0], view[1][0], view[2][0]);
			vec3 up = vec3(view[0][1], view[1][1], view[2][1]);
			float size = 0.17;
			p += (right * corner.x + up * corner.y) * size;
			v_uv = corner;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night;
		varying float v_glow;
		varying vec2 v_uv;
		void main() {
			float r = length(v_uv);
			// a bright little core and a soft halo
			float core = 1.0 - smoothstep(0.0, 0.22, r);
			float halo = pow(max(1.0 - r, 0.0), 2.2);
			vec3 col = vec3(0.80, 1.0, 0.42) * (core * 4.0 + halo * 1.3);
			gl_FragColor = vec4(col * v_glow * night, 1.0);
		}`,attributes:{corner:i,seed:s},count:i.length/2,uniforms:{time:e.context("time"),night:()=>Jb.night},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});return function(){Jb.night>.01&&c()}}});var au=pe((Zz,ia)=>{"use strict";var a5=nr(),ai=bi(),sA=rc(),fs=Math.PI,ft=e=>(+e).toFixed(4),Da=e=>`vec3(${ft(e[0])}, ${ft(e[1])}, ${ft(e[2])})`,$o={x0:-2.05,z0:41.45,z1:47.55,top:5.1},go=-.55,$n=-2,tn=42.25,Tn=43.65,_a=45.35,Ir=46.75,Kn=2.75,ra=.12,cA=(go+$n)/2,zo={x:-1.3,y:1.42,w:.42,h:.52,z:Tn,cell:.026},Gt={x0:-1.85,x1:-.75,top:.98,z0:Tn-.3,z1:Tn-.02},ba={x0:-1.44,x1:-1.16,y0:Gt.top-.002,y1:Gt.top+.018},aa={cx:-1.3,cz:Tn-.165,w:.2,d:.255,y:Gt.top+.0012},ir={x:-1.03,z:Tn-.14,r:.042,h:.075},Bo={x:-.86,z:Tn-.12,h:.085,r:.019};Bo.flame=[Bo.x,Gt.top+.012+Bo.h+.028,Bo.z];var ru={a:[ir.x-.004,Gt.top+.03,ir.z+.004],b:[ir.x-.13,Gt.top+.34,ir.z-.12]},on=[-1.5,2.42,44.66],An=[-1.78,1.95,tn+.09],wa={x:-1.32,z:44.08,y:.64,heading:.32},c5={window:{eye:[-1.3,1.33,42.8],target:[zo.x,1.37,Tn],fov:54},paper:{eye:[-1.3,1.4,43.23],target:[aa.cx,Gt.top,aa.cz+.01],fov:40},front:{eye:[1.6,1.62,43],target:[-.9,1.35,43],fov:55},bay:{eye:[4.2,2.1,44.6],target:[-1,1.9,44.5],fov:55}},yr={z0:(tn+Tn)/2+.03,z1:(tn+Tn)/2+.56,y0:.98,y1:1.78,x:go+.03,cell:.047};c5.peek={eye:[-1.2,1.42,42.95],target:[ai.PLAY.stoolX-ai.OFF[0],.85,ai.PLAY.keyFront+.2],fov:30};var ls={ink:null,inkDirty:!1,fold:0,slide:0,shown:!0,active:!1};function i5(){return`
	// a quatrefoil hole in the brass (g: metres across the window from its centre)
	float grilleHole(vec2 g) {
		vec2 q = fract(g / ${ft(zo.cell)} + 0.5) - 0.5;
		float d = min(min(length(q - vec2(0.17, 0.0)), length(q + vec2(0.17, 0.0))),
		              min(length(q - vec2(0.0, 0.17)), length(q + vec2(0.0, 0.17))));
		d = min(d, length(q) - 0.04);
		return 1.0 - smoothstep(0.15, 0.19, d);
	}
	// how much of the lamp's light reaches p (on the penitent's side) through the window
	float throughGrille(vec3 p, float soft) {
		vec3 d = p - ${Da(on)};
		if (d.z > -0.001) return 0.0;
		float t = (${ft(zo.z)} - ${ft(on[2])}) / d.z;
		vec2 g = (${Da(on)} + d * t).xy - vec2(${ft(zo.x)}, ${ft(zo.y)});
		float inWin = (1.0 - smoothstep(${ft(zo.w/2-.01)}, ${ft(zo.w/2)} + soft, abs(g.x))) *
		              (1.0 - smoothstep(${ft(zo.h/2-.01)}, ${ft(zo.h/2)} + soft, abs(g.y)));
		// the lamp is not a point: the pattern blurs the further it falls
		// from the brass
		float pen = 0.045 * abs(p.z - ${ft(zo.z)}) / abs(${ft(zo.z)} - ${ft(on[2])}) / ${ft(zo.cell)};
		vec2 qc = fract(g / ${ft(zo.cell)} + 0.5) - 0.5;
		float hd = min(min(length(qc - vec2(0.17, 0.0)), length(qc + vec2(0.17, 0.0))),
		              min(length(qc - vec2(0.0, 0.17)), length(qc + vec2(0.0, 0.17))));
		hd = min(hd, length(qc) - 0.04);
		float b = pen * 0.35;
		float hole = 1.0 - smoothstep(0.17 - b, 0.19 + b, hd);
		hole = mix(hole, 0.45, smoothstep(0.35, 1.2, pen));
		hole = mix(hole, 0.62, smoothstep(0.0, 0.05, soft));
		return inWin * hole;
	}
	// the candle's light is hidden by the ink pot and the quill
	float candleShadow(vec3 p) {
		vec3 c = ${Da(Bo.flame)};
		vec3 d = c - p;
		float s = 1.0;
		// the pot: a short upright cylinder
		vec2 a = vec2(${ft(ir.x)}, ${ft(ir.z)}) - p.xz;
		vec2 dd = d.xz;
		float t = clamp(dot(a, dd) / max(dot(dd, dd), 1e-5), 0.0, 1.0);
		float r = length(p.xz + dd * t - vec2(${ft(ir.x)}, ${ft(ir.z)}));
		float y = p.y + d.y * t;
		s *= mix(1.0, 0.25, (1.0 - smoothstep(${ft(ir.r*.7)}, ${ft(ir.r*1.6)}, r)) * (1.0 - smoothstep(${ft(Gt.top+ir.h*.8)}, ${ft(Gt.top+ir.h*1.3)}, y)));
		// the quill: a thin capsule
		vec3 qa = ${Da(ru.a)}, qb = ${Da(ru.b)};
		// closest approach between the ray p->c and the quill's axis
		vec3 u = d, v = qb - qa, w = p - qa;
		float A = dot(u, u), B = dot(u, v), C = dot(v, v), D = dot(u, w), E = dot(v, w);
		float den = max(A * C - B * B, 1e-6);
		float sc = clamp((B * E - C * D) / den, 0.0, 1.0), tc = clamp((A * E - B * D) / den, 0.0, 1.0);
		float qd = length(w + u * sc - v * tc);
		float width = mix(0.002, 0.016, smoothstep(0.25, 0.6, tc)) * (1.0 - smoothstep(0.9, 1.0, tc));
		s *= mix(1.0, 0.55, 1.0 - smoothstep(width, width + 0.006 + 0.02 * (1.0 - sc), qd));
		return s;
	}
	float candleFlicker() {
		return 0.82 + 0.10 * sin(time * 8.3) + 0.06 * sin(time * 17.9 + 1.3) * sin(time * 2.7) + 0.04 * sin(time * 31.0);
	}
	// the confessional's light at p: the hall, the priest's lamp (through the
	// brass), and at night the candle on the ledge
	vec3 boothLight(vec3 p, vec3 N, vec3 V, float gloss, out vec3 spec) {
		spec = vec3(0.0);
		bool inB1 = p.z < ${ft(Tn)} && p.z > ${ft(tn-.04)} && p.x < ${ft(go+.02)};
		bool inPriest = p.z >= ${ft(Tn)} && p.z < ${ft(_a)} && p.x < ${ft(go)};
		bool inB2 = p.z >= ${ft(_a)} && p.z < ${ft(Ir+.04)} && p.x < ${ft(go)};
		// how open to the hall it is
		float open = 1.0;
		if (inB1) open = mix(0.7, 1.1, smoothstep(${ft($n)}, ${ft(go)}, p.x));
		if (inPriest) open = 0.16;
		if (inB2) open = 0.10;
		// deeper into the bay, a little less of the hall's light
		open *= mix(0.62, 1.0, smoothstep(${ft($o.x0)}, 0.3, p.x));
		// the stair hall's candlelight (it stands there now: see stairhall.js)
		vec3 rs;
		vec3 col = roomLight(p + ${Da(ai.OFF)}, N, V, gloss, rs) * 1.25 * open;
		spec += rs * open;
		// the lamp, warm, behind the brass
		vec3 Ld = ${Da(on)} - p;
		float dl = length(Ld);
		vec3 L = Ld / dl;
		float T = inPriest ? 1.0 : (inB1 ? throughGrille(p, 0.0) : 0.0);
		vec3 lampCol = vec3(1.0, 0.70, 0.40) * mix(3.2, 1.0, night);
		vec3 lamp = lampCol * T * max(dot(N, L), 0.0) / (1.0 + dl * dl * 1.6);
		col += lamp;
		spec += lampCol * T * pow(max(dot(N, normalize(L + V)), 0.0), mix(8.0, 60.0, gloss)) * gloss / (1.0 + dl * dl * 1.6);
		// the little lamp in the open booth
		if (inB1) {
			vec3 Sd = ${Da(An)} - p;
			float ds = length(Sd);
			vec3 Ls = Sd / ds;
			vec3 sc = vec3(1.0, 0.72, 0.42) * mix(1.5, 0.35, night);
			col += sc * (max(dot(N, Ls), 0.0) * 0.8 + 0.2) / (0.15 + ds * ds * 1.6);
			spec += sc * pow(max(dot(N, normalize(Ls + V)), 0.0), mix(8.0, 60.0, gloss)) * gloss * 0.6 / (0.15 + ds * ds * 1.6);
		}
		// the candle
		if (night > 0.01) {
			vec3 Cd = ${Da(Bo.flame)} - p;
			float dc = length(Cd);
			vec3 Lc = Cd / dc;
			float fl = candleFlicker();
			float sh = candleShadow(p);
			vec3 cc = vec3(1.0, 0.60, 0.28) * fl * sh * night * (inPriest || inB2 ? 0.0 : 1.0);
			col += cc * (max(dot(N, Lc), 0.0) * 0.85 + 0.15) * 0.42 / (0.02 + dc * dc * 1.2);
			spec += cc * pow(max(dot(N, normalize(Lc + V)), 0.0), mix(8.0, 70.0, gloss)) * gloss * 0.10 / (0.02 + dc * dc * 1.2);
		}
		// the gallery's lanterns, outside the booths
		return col;
	}`}var Gn={WOOD:0,CARVED:1,VELVET:2,CUSHION:3,BRASS:4,INKGLASS:5,QUILL:6,LAMPGLASS:7,DARKWOOD:8};function l5(){let e=[],t=[],o=[],n=[],r=[],a=(l,f)=>[l[0]-f[0],l[1]-f[1],l[2]-f[2]],i=(l,f)=>[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],s=l=>{let f=Math.hypot(l[0],l[1],l[2])||1;return[l[0]/f,l[1]/f,l[2]/f]},c={pos:e,nrm:t,kind:o,uv:n,idx:r,norm:s,cross:i,sub:a};return c.v=(l,f,u,h)=>(e.push(l[0],l[1],l[2]),t.push(f[0],f[1],f[2]),o.push(u),n.push(h?h[0]:0,h?h[1]:0),e.length/3-1),c.quad=(l,f,u,h,p,v)=>{let d=s(i(a(f,l),a(h,l)));v=v||[[0,0],[1,0],[1,1],[0,1]];let m=c.v(l,d,p,v[0]),g=c.v(f,d,p,v[1]),y=c.v(u,d,p,v[2]),b=c.v(h,d,p,v[3]);r.push(m,g,y,m,y,b)},c.box=(l,f,u,h,p,v,d)=>{let m=(g,y,b,k,w,_,S,G)=>c.quad(g,y,b,k,d,[[w,S],[_,S],[_,G],[w,G]]);m([h,f,u],[h,f,v],[h,p,v],[h,p,u],u,v,f,p),m([l,f,v],[l,f,u],[l,p,u],[l,p,v],v,u,f,p),m([l,p,u],[h,p,u],[h,p,v],[l,p,v],l,h,u,v),m([l,f,v],[h,f,v],[h,f,u],[l,f,u],l,h,v,u),m([l,f,v],[h,f,v],[h,p,v],[l,p,v],l,h,f,p),m([h,f,u],[l,f,u],[l,p,u],[h,p,u],h,l,f,p)},c.tube=(l,f,u,h)=>{h=h||6;let p=e.length/3;for(let v=0;v<l.length;v++){let d=l[Math.max(0,v-1)],m=l[Math.min(l.length-1,v+1)],g=s(a(m,d)),y=Math.abs(g[1])>.9?[1,0,0]:[0,1,0],b=s(i(g,y)),k=i(b,g),w=typeof f=="function"?f(v/(l.length-1)):f;for(let _=0;_<=h;_++){let S=_/h*fs*2,G=Math.cos(S),R=Math.sin(S),q=[b[0]*G+k[0]*R,b[1]*G+k[1]*R,b[2]*G+k[2]*R];c.v([l[v][0]+q[0]*w,l[v][1]+q[1]*w,l[v][2]+q[2]*w],q,u,[v/(l.length-1),_/h])}}for(let v=0;v<l.length-1;v++)for(let d=0;d<h;d++){let m=p+v*(h+1)+d,g=m+h+1;r.push(m,m+1,g,m+1,g+1,g)}},c.lathe=(l,f,u,h,p)=>{p=p||20;let v=e.length/3;for(let d=0;d<u.length;d++){let[m,g]=u[d],y=u[Math.max(0,d-1)],b=u[Math.min(u.length-1,d+1)],k=b[0]-y[0],w=b[1]-y[1];for(let _=0;_<=p;_++){let S=_/p*fs*2,G=Math.cos(S),R=Math.sin(S),q=s([w*G,-k,w*R]);c.v([l+G*m,g,f+R*m],q,h,[_/p,d/(u.length-1)])}}for(let d=0;d<u.length-1;d++)for(let m=0;m<p;m++){let g=v+d*(p+1)+m,y=g+p+1;r.push(g,y,g+1,g+1,y,y+1)}},c.spire=(l,f,u,h,p,v)=>{let d=[[-h,-h],[h,-h],[h,h],[-h,h]];for(let m=0;m<4;m++){let g=d[m],y=d[(m+1)%4],b=[l+g[0],u,f+g[1]],k=[l+y[0],u,f+y[1]],w=[l,p,f],_=s(i(a(w,b),a(k,b))),S=c.v(b,_,v,[0,0]),G=c.v(k,_,v,[1,0]),R=c.v(w,_,v,[.5,1]);r.push(S,R,G)}},c.orient=()=>{for(let l=0;l<r.length;l+=3){let[f,u,h]=[r[l],r[l+1],r[l+2]],p=m=>[e[m*3],e[m*3+1],e[m*3+2]],v=i(a(p(u),p(f)),a(p(h),p(f))),d=[0,1,2].map(m=>t[f*3+m]+t[u*3+m]+t[h*3+m]);v[0]*d[0]+v[1]*d[1]+v[2]*d[2]<0&&(r[l+1]=h,r[l+2]=u)}return c},c}function nu(e,t,o,n){if(e<=t)return o;let r=e-t;return r>=n?0:Math.max(0,Math.sqrt(n*n-r*r)-(n-o))}var Zo={ys:1.78,a:.56,r:.78};Zo.apex=Zo.ys+Math.sqrt(Zo.r*Zo.r-(Zo.r-Zo.a)*(Zo.r-Zo.a));function lA(){let e=l5(),t=Gn.WOOD,o=Gn.CARVED,n=Gn.DARKWOOD,r=.06;e.box($n,0,tn,go+.08,ra,Ir,n),e.box($n,Kn-.06,tn-.04,go+.1,Kn,Ir+.04,t),e.box(go,Kn-.2,tn-.06,go+.12,Kn-.06,Ir+.06,t),e.box(go+.02,Kn,tn-.08,go+.14,Kn+.07,Ir+.08,n),e.box($n,ra,tn,$n+.04,Kn-.06,Ir,t);for(let[f,u,h]of[[tn-r,tn,-1],[Ir,Ir+r,1]]){e.box($n,0,f,go+.08,Kn,u,t);let p=h<0?f-.018:u;e.box($n+.18,.45,Math.min(p,p+.018),go-.12,2.35,Math.max(p,p+.018),n),e.box($n+.26,.55,Math.min(p,p+.03*h),go-.2,2.25,Math.max(p,p+.03*h),t)}{let f=Tn-.02,u=Tn+.02,h=zo.x-zo.w/2,p=zo.x+zo.w/2,v=zo.y-zo.h/2,d=zo.y+zo.h/2;e.box($n,ra,f,go,ba.y0,u,t),e.box($n,ba.y0,f,ba.x0,ba.y1,u,t),e.box(ba.x1,ba.y0,f,go,ba.y1,u,t),e.box($n,ba.y1,f,go,v,u,t),e.box($n,v,f,h,d,u,t),e.box(p,v,f,go,d,u,t),e.box($n,d,f,go,Kn-.06,u,t);let m=.05,g=f-.025;e.box(h-m,v-m,g,p+m,v,f,n),e.box(h-m,d,g,p+m,d+m,f,n),e.box(h-m,v,g,h,d,f,n),e.box(p,v,g,p+m,d,f,n),e.box(h-m-.02,d+m,g-.015,p+m+.02,d+m+.03,f,t),e.box(ba.x0-.01,ba.y1,f-.006,ba.x1+.01,ba.y1+.008,f,Gn.BRASS)}{let f=yr,u=go+.008,h=go+.052;e.box(u,f.y0,f.z0-.035,h,f.y1,f.z0,n),e.box(u,f.y0,f.z0,h,f.y0+.04,f.z1,n),e.box(u,f.y1-.04,f.z0,h,f.y1,f.z1,n),e.box(u+.008,ra,f.z0-.035,h-.008,f.y0,f.z1,t),e.box(h-.008,ra+.12,f.z0+.03,h,f.y0-.08,f.z1-.06,n),e.box(u-.004,f.y0-.012,f.z0-.045,h+.012,f.y0,f.z1,Gn.BRASS)}e.box($n,ra,_a-.02,go,Kn-.06,_a+.02,t),e.box(Gt.x0,Gt.top-.035,Gt.z0,Gt.x1,Gt.top,Gt.z1,t),e.tube([[Gt.x0,Gt.top-.018,Gt.z0],[Gt.x1,Gt.top-.018,Gt.z0]],.02,t,8);for(let f of[Gt.x0+.1,Gt.x1-.1]){let u=[];for(let h=0;h<=8;h++){let p=h/8;u.push([f,Gt.top-.04-.22*p,Gt.z1-.02-.22*Math.cos(p*fs/2)])}e.tube(u,.018,n,6)}e.box($n+.06,.12,tn,go-.1,.44,tn+.42,n),e.box($n+.08,.44,tn+.01,go-.12,.52,tn+.41,Gn.CUSHION),e.box($n+.06,.12,Ir-.42,go-.1,.44,Ir,n),e.box(An[0]-.05,An[1]-.16,tn,An[0]+.05,An[1]-.02,tn+.012,Gn.BRASS),e.tube([[An[0],An[1]-.09,tn+.012],[An[0],An[1]-.09,An[2]-.01],[An[0],An[1]-.05,An[2]]],.006,Gn.BRASS,6),e.lathe(An[0],An[2],[[0,An[1]-.05],[.028,An[1]-.035],[.034,An[1]+.01],[.024,An[1]+.06],[.026,An[1]+.065]],Gn.LAMPGLASS,16),e.box(wa.x-.22,.12,wa.z-.24,wa.x+.22,wa.y-.05,wa.z+.16,n),e.box(wa.x-.24,wa.y-.05,wa.z-.26,wa.x+.24,wa.y,wa.z+.18,Gn.CUSHION),e.tube([[on[0],Kn-.06,on[2]],[on[0],on[1]+.07,on[2]]],.005,Gn.BRASS,5),e.lathe(on[0],on[2],[[0,on[1]+.09],[.03,on[1]+.08],[.02,on[1]+.06]],Gn.BRASS,12),e.lathe(on[0],on[2],[[0,on[1]-.06],[.035,on[1]-.04],[.045,on[1]],[.035,on[1]+.05],[.018,on[1]+.07]],Gn.LAMPGLASS,16);let a=go,i=go+r;function s(f,u,h){let p=(f+u)/2,v=40,d=[];for(let g=0;g<=v;g++)d.push(ra+(Kn-.2-ra)*g/v);let m=[];d.forEach(g=>m.push(g));for(let g=1;g<24;g++)m.push(Zo.ys+(Zo.apex-Zo.ys)*g/24);m.sort((g,y)=>g-y);for(let g=0;g<m.length-1;g++){let y=m[g],b=m[g+1];if(b-y<1e-4)continue;let k=h?nu(y,Zo.ys,Zo.a,Zo.r):0,w=h?nu(b,Zo.ys,Zo.a,Zo.r):0,_=(S,G)=>[S,G];e.quad([i,y,p-k],[i,y,f],[i,b,f],[i,b,p-w],t,[_(p-k,y),_(f,y),_(f,b),_(p-w,b)]),e.quad([i,y,u],[i,y,p+k],[i,b,p+w],[i,b,u],t,[_(u,y),_(p+k,y),_(p+w,b),_(u,b)]),(k>0||w>0)&&(e.quad([a,y,p-k],[i,y,p-k],[i,b,p-w],[a,b,p-w],n),e.quad([i,y,p+k],[a,y,p+k],[a,b,p+w],[i,b,p+w],n),e.quad([a,y,f],[a,y,p-k],[a,b,p-w],[a,b,f],t),e.quad([a,y,p+k],[a,y,u],[a,b,u],[a,b,p+w],t))}if(e.box(a,Kn-.2,f,i,Kn-.06,u,t),e.box(i,Kn-.42,f+.05,i+.012,Kn-.24,u-.05,o),h){let g=[];for(let y=0;y<=30;y++){let b=y/30,k=b<.5?ra+(Zo.apex-ra)*(b*2):Zo.apex-(Zo.apex-ra)*((b-.5)*2),w=b<.5?-1:1;g.push([i+.01,Math.min(k,Zo.apex-.002),p+w*(nu(k,Zo.ys,Zo.a,Zo.r)+.03)])}e.tube(g,.022,n,6)}}s(tn,Tn,!0),s(_a,Ir,!0);{let f=Tn,u=_a,h=(f+u)/2;e.box(a,ra,f,i,Kn-.06,u,t);let p={ys:1.85,a:.55,r:.8},v=[];for(let d=0;d<=40;d++){let m=d/40,g=p.ys+Math.sqrt(p.r*p.r-(p.r-p.a)*(p.r-p.a)),y=m<.5?.35+(g-.35)*(m*2):g-(g-.35)*((m-.5)*2),b=m<.5?-1:1;v.push([i+.012,Math.min(y,g-.002),h+b*nu(y,p.ys,p.a,p.r)])}v.push(v[0]),e.tube(v,.02,n,6),e.box(i,.95,h-.22,i+.015,1.3,h+.22,o),e.box(i,.35,h-.42,i+.01,.75,h+.42,n),e.tube([[i+.03,1.12,u-.13],[i+.06,1.12,u-.13],[i+.06,1.12,u-.2]],.009,Gn.BRASS,6)}[tn-.02,Tn,_a,Ir+.02].forEach((f,u)=>{let h=u===1||u===2,p=.075,v=Kn+(h?.62:.4);e.box(go+.06,0,f-p,go+.06+2*p,v,f+p,t),e.box(go+.04,v-.04,f-p-.02,go+.08+2*p,v,f+p+.02,n);let d=go+.06+p,m=h?.62:.5;e.spire(d,f,v,p*.95,v+m,t);for(let g=1;g<=3;g++){let y=v+m*g/4.2,b=p*.95*(1-g/4.2)+.02;for(let[k,w]of[[1,0],[-1,0],[0,1],[0,-1]])e.tube([[d+k*(b-.02),y-.02,f+w*(b-.02)],[d+k*(b+.015),y+.03,f+w*(b+.015)]],.008,n,4)}e.lathe(d,f,[[0,v+m-.02],[.03,v+m+.03],[.022,v+m+.07],[0,v+m+.1]],t,10)});let l=(f,u,h)=>{let p=(f+u)/2,v=go+.075,d=Kn+.07,m=d+h,g=[1,0,0],y=e.v([v,d,f],g,o,[f,d]),b=e.v([v,d,u],g,o,[u,d]),k=e.v([v,m,p],g,o,[p,m]);e.idx.push(y,b,k);let w=e.v([v-.04,d,f],[-1,0,0],t),_=e.v([v-.04,d,u],[-1,0,0],t),S=e.v([v-.04,m,p],[-1,0,0],t);e.idx.push(w,S,_);let G=[],R=[];for(let P=0;P<=10;P++){let H=P/10;G.push([v+.02,d+h*H,f+(p-f)*H]),R.push([v+.02,d+h*H,u+(p-u)*H])}e.tube(G,.022,n,6),e.tube(R,.022,n,6);for(let P=2;P<=8;P+=2)for(let H of[G[P],R[P]])e.tube([H,[H[0]+.01,H[1]+.06,H[2]+(H===G[P]?-.02:.02)]],.01,n,4);e.lathe(v,p,[[0,m],[.035,m+.06],[.022,m+.12],[0,m+.16]].map(([P,H])=>[P,H]),t,10);let q=Math.min(.17,h*.32),T=d+h*.38,B=[];for(let P=0;P<=24;P++){let H=P/24*fs*2;B.push([v+.012,T+Math.sin(H)*q,p+Math.cos(H)*q])}e.tube(B,.012,n,5)};l(tn-.02,Tn,.52),l(Tn,_a,.82),l(_a,Ir+.02,.52),e.lathe(ir.x,ir.z,[[0,Gt.top],[.036,Gt.top+.001],[ir.r,Gt.top+.012],[ir.r*1.02,Gt.top+.035],[.036,Gt.top+.052],[.02,Gt.top+.062],[.016,Gt.top+.068]],Gn.INKGLASS,24),e.lathe(ir.x,ir.z,[[.016,Gt.top+.064],[.021,Gt.top+.066],[.022,Gt.top+.075],[.016,Gt.top+.076],[0,Gt.top+.072]],Gn.BRASS,20);{let f=ru.a,u=ru.b,h=26,p=y=>{let b=Math.sin(y*fs)*.025;return[f[0]+(u[0]-f[0])*y+b*.6,f[1]+(u[1]-f[1])*y+b*.4,f[2]+(u[2]-f[2])*y+b]},v=[];for(let y=0;y<=h;y++)v.push(p(y/h));e.tube(v,y=>.0028*(1-.7*y)+6e-4,Gn.QUILL,5);let d=e.norm(e.sub(u,f)),m=e.norm(e.cross(d,[.2,1,.1])),g=e.cross(m,d);for(let y of[-1,1]){let b=e.pos.length/3;for(let k=0;k<=h;k++){let w=k/h,_=p(w),S=w<.28?0:(y>0?.03:.02)*Math.sin(fs*Math.pow((w-.28)/.72,.75)),G=S*.25,R=[_[0]+m[0]*y*S-g[0]*G,_[1]+m[1]*y*S-g[1]*G,_[2]+m[2]*y*S-g[2]*G];e.v(_,g,Gn.QUILL,[w,0]),e.v(R,g,Gn.QUILL,[w,y])}for(let k=0;k<h;k++){let w=b+k*2;e.idx.push(w,w+2,w+1,w+1,w+2,w+3)}}}return e.orient()}function fA(e,t){let n=$o.top,r=$o.x0;e(r-.35,0,$o.z0-.35,r,n+.35,$o.z1+.35),e(r,0,$o.z0-.35,-.35,n,$o.z0),e(r,0,$o.z1,-.35,n,$o.z1+.35),e(r,n,$o.z0,-.35,n+.35,$o.z1),e(.35,0,$o.z0-.42,.35+.16,n,$o.z0),e(.35,0,$o.z1,.35+.16,n,$o.z1+.42),e(.35,n,$o.z0-.5,.35+.18,n+.42,$o.z1+.5),e(.35,n+.42,$o.z0-.6,.35+.26,n+.52,$o.z1+.6),e(.35,0,$o.z0-.5,.35+.22,.42,$o.z0),e(.35,0,$o.z1,.35+.22,.42,$o.z1+.5),e(-.35-.01,0,$o.z0,.35+.12,.02,$o.z1),t(r,$o.z0,-.35,$o.z1)}ia.exports=e=>{let t=ji(),o=a5.GLSL,n=lA(),r=`
	precision highp float;
	${o}
	uniform float time;
	${t.lanternGLSL()}
	${ai.roomGLSL()}
	${i5()}
	float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
	float vnoise(vec2 p) {
		vec2 i = floor(p), f = fract(p);
		vec2 u = f * f * (3.0 - 2.0 * f);
		return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
	}`,a=`
	precision highp float;
	uniform mat4 proj, view;
	uniform float yScale, time;
	attribute vec3 position, normal;
	attribute float kind;
	attribute vec2 uv;
	varying vec3 v_pos, v_n, v_eye;
	varying float v_kind;
	varying vec2 v_uv;
	void main() {
		v_pos = position; v_n = normal; v_kind = kind; v_uv = uv;
		v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
		vec3 p = position; p.y *= yScale;
		gl_Position = proj * view * vec4(p, 1.0);
	}`,i=e({vert:a,frag:`${r}
		varying vec3 v_pos, v_n, v_eye;
		varying float v_kind;
		varying vec2 v_uv;
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			float k = v_kind;
			vec3 base;
			float gloss = 0.25;
			// the face's own plane, for the grain
			vec2 q = abs(N.x) > 0.6 ? v_pos.zy : (abs(N.z) > 0.6 ? v_pos.xy : v_pos.xz);
			if (k < 0.5 || (k > 7.5 && k < 8.5) || (k > 0.5 && k < 1.5)) {
				// walnut: long grain, darker in the pores, polished
				float gr = vnoise(vec2(q.x * 7.0, q.y * 0.6)) * 0.6 + vnoise(vec2(q.x * 31.0, q.y * 2.0)) * 0.4;
				float ring = sin(q.x * 34.0 + gr * 9.0 + vnoise(q * vec2(4.0, 0.4)) * 6.0) * 0.5 + 0.5;
				base = mix(vec3(0.20, 0.105, 0.055), vec3(0.37, 0.21, 0.11), gr * 0.7 + ring * 0.3);
				if (k > 7.5) base *= 0.62;     // the darker mouldings
				gloss = 0.45;
				if (k > 0.5 && k < 1.5) {
					// carved: a row of quatrefoils, cut in
					vec2 c = fract(v_uv * vec2(5.5, 5.5)) - 0.5;
					float d = min(min(length(c - vec2(0.2, 0.0)), length(c + vec2(0.2, 0.0))), min(length(c - vec2(0.0, 0.2)), length(c + vec2(0.0, 0.2))));
					float cut = smoothstep(0.24, 0.20, d) - smoothstep(0.17, 0.13, d) * 0.6;
					base *= 1.0 - 0.55 * cut;
					base *= 0.85;
				}
			} else if (k < 2.5 || (k > 2.5 && k < 3.5)) {
				// velvet: deep maroon (the cushions a little redder)
				base = k < 2.5 ? vec3(0.34, 0.018, 0.022) : vec3(0.30, 0.030, 0.030);
				base *= 0.9 + 0.2 * vnoise(q * 60.0);
				gloss = 0.0;
			} else if (k < 4.5) {
				base = vec3(0.42, 0.30, 0.14);
				gloss = 0.85;
			} else if (k < 5.5) {
				// the ink pot: almost black green glass
				base = vec3(0.012, 0.022, 0.018);
				gloss = 1.0;
			} else if (k < 6.5) {
				// the quill: ivory, greying towards the edge, with fine barbs
				float across = abs(v_uv.y);
				float barbs = 0.5 + 0.5 * sin((v_uv.x * 160.0 - across * 40.0));
				base = mix(vec3(0.82, 0.78, 0.68), vec3(0.48, 0.42, 0.36), smoothstep(0.4, 1.0, across) * 0.7 + smoothstep(0.75, 1.0, v_uv.x) * 0.3);
				base *= 0.85 + 0.15 * barbs;
				// the end of the feather is torn a little
				if (across > 0.9 - 0.25 * vnoise(vec2(v_uv.x * 40.0, 1.0))) discard;
				base = mix(base, vec3(0.02, 0.015, 0.012), 1.0 - smoothstep(0.02, 0.10, v_uv.x));  // ink on the nib
				gloss = 0.1;
			} else {
				// the lamp's glass, lit from within
				vec3 glow = vec3(1.0, 0.72, 0.42) * mix(2.2, 1.6, night);
				gl_FragColor = vec4(glow, 1.0);
				return;
			}
			vec3 spec;
			vec3 light = boothLight(v_pos, N, V, gloss, spec);
			vec3 col = base * light;
			// velvet: a soft bright rim where it turns away from you
			if (k > 1.5 && k < 3.5) col += base * light * 2.4 * pow(1.0 - max(dot(N, V), 0.0), 2.5);
			col += spec * (k > 3.5 && k < 5.5 ? 1.0 : 0.35);
			// polish: a soft reflection of the room
			col += gloss * vec3(0.05, 0.045, 0.04) * pow(1.0 - max(dot(N, V), 0.0), 4.0) * mix(1.0, 0.3, night);
			// the glass: the room and the lamp glinting in it
			if (k > 4.5 && k < 5.5) col += vec3(0.12, 0.13, 0.12) * pow(1.0 - max(dot(N, V), 0.0), 3.0);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{position:n.pos,normal:n.nrm,kind:n.kind,uv:n.uv},elements:n.idx});function s(le,ie,ve,Qe){let wt=[],Fe=[],st=[],yt=[],Bt=[],Be=go-.02,ct=Zo.apex+.08,pt=ra+.015;for(let Rt=0;Rt<=40;Rt++){let so=Rt/40,zt=ct+(pt-ct)*so;for(let mt=0;mt<=90;mt++){let ye=mt/90,ot=ve?.2+.13*so*so:ie-le,Ct=le+ye*ot,ht=ve?.05+.02*so:.035+.01*Math.sin(ye*7),Xe=ye*Qe*fs*2+Math.sin(so*2+ye*5)*.6,vo=Be-ht*(.5+.5*Math.sin(Xe))-(ve?.02*so:0),ro=[1,0,-(-ht*.5*Math.cos(Xe)*Qe*fs*2/ot)],Xt=Math.hypot(ro[0],ro[1],ro[2]);wt.push(vo,zt,Ct),Fe.push(ro[0]/Xt,0,ro[2]/Xt),st.push(2),yt.push(Math.sin(Xe),so)}}for(let Rt=0;Rt<40;Rt++)for(let so=0;so<90;so++){let zt=Rt*91+so,mt=zt+90+1;Bt.push(zt,mt,zt+1,zt+1,mt,mt+1)}for(let Rt=0;Rt<Bt.length;Rt+=3){let[so,zt,mt]=[Bt[Rt],Bt[Rt+1],Bt[Rt+2]],ye=Xe=>[wt[Xe*3],wt[Xe*3+1],wt[Xe*3+2]],ot=[0,1,2].map(Xe=>ye(zt)[Xe]-ye(so)[Xe]),Ct=[0,1,2].map(Xe=>ye(mt)[Xe]-ye(so)[Xe]);ot[1]*Ct[2]-ot[2]*Ct[1]<0&&(Bt[Rt+1]=mt,Bt[Rt+2]=zt)}return{pos:wt,nrm:Fe,kind:st,uv:yt,idx:Bt}}let c=s(tn+.02,tn+.4,!0,6),l=s(_a+.04,Ir-.04,!1,9),f={pos:c.pos.concat(l.pos),nrm:c.nrm.concat(l.nrm),kind:c.kind.concat(l.kind),uv:c.uv.concat(l.uv),idx:c.idx.concat(l.idx.map(le=>le+c.pos.length/3))},u=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale, time;
		attribute vec3 position, normal;
		attribute vec2 uv;
		varying vec3 v_pos, v_n, v_eye;
		varying vec2 v_uv;
		void main() {
			vec3 p = position;
			// the hem stirs, very slightly
			float hang = uv.y * uv.y;
			p.x += hang * 0.006 * sin(time * 0.7 + p.z * 4.0);
			p.z += hang * 0.004 * sin(time * 0.5 + p.z * 3.0 + 1.0);
			v_pos = p; v_n = normal; v_uv = uv; v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${r}
		varying vec3 v_pos, v_n, v_eye;
		varying vec2 v_uv;
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			// deep in a fold the cloth is darker
			float crest = 0.5 + 0.5 * v_uv.x;
			vec3 base = vec3(0.19, 0.020, 0.038) * (0.9 + 0.15 * vnoise(v_pos.zy * vec2(80.0, 6.0)));
			vec3 spec;
			// (the curtains hang just inside the front: they take the hall's light)
			vec3 light = boothLight(v_pos + vec3(0.12, 0.0, 0.0), N, V, 0.0, spec);
			float ao = mix(0.35, 1.0, crest);
			vec3 col = base * light * ao;
			// velvet: the pile catches the light where the cloth turns away
			float rim = pow(1.0 - max(dot(N, V), 0.0), 2.2);
			col += vec3(0.55, 0.16, 0.18) * light * rim * 0.55 * (0.4 + 0.6 * crest);
			// and the hem is a little dustier
			col *= mix(1.0, 0.8, smoothstep(0.92, 1.0, v_uv.y));
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{position:f.pos,normal:f.nrm,uv:f.uv},elements:f.idx}),h=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec2 corner;
		varying vec3 v_pos, v_eye;
		void main() {
			vec3 p = vec3(${ft(zo.x)} + corner.x * ${ft(zo.w/2)}, ${ft(zo.y)} + corner.y * ${ft(zo.h/2)}, ${ft(zo.z)});
			v_pos = p; v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${r}
		varying vec3 v_pos, v_eye;
		void main() {
			vec2 g = v_pos.xy - vec2(${ft(zo.x)}, ${ft(zo.y)});
			float hole = grilleHole(g);
			if (hole > 0.5) discard;
			vec3 N = vec3(0.0, 0.0, v_eye.z < ${ft(zo.z)} ? -1.0 : 1.0);
			vec3 V = normalize(v_eye - v_pos);
			vec3 spec;
			vec3 light = boothLight(v_pos + N * 0.01, N, V, 0.8, spec);
			// dark old bronze, its edges catching the lamp behind it
			vec3 base = vec3(0.16, 0.10, 0.05);
			vec3 col = base * light + spec * 0.6;
			float edge = smoothstep(0.25, 0.5, hole);
			col += vec3(1.0, 0.66, 0.34) * edge * mix(0.35, 0.22, night);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,cull:{enable:!1}}),p=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec2 corner;
		varying vec3 v_pos, v_eye;
		void main() {
			vec3 p = vec3(${ft(yr.x)}, ${ft((yr.y0+yr.y1)/2)} + corner.y * ${ft((yr.y1-yr.y0)/2-.04)}, ${ft((yr.z0+yr.z1)/2)} + corner.x * ${ft((yr.z1-yr.z0)/2)});
			v_pos = p; v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${r}
		varying vec3 v_pos, v_eye;
		void main() {
			vec2 g = (v_pos.zy - vec2(${ft((yr.z0+yr.z1)/2)}, ${ft((yr.y0+yr.y1)/2)})) * ${ft(zo.cell/yr.cell)};
			float hole = grilleHole(g);
			if (hole > 0.5) discard;
			vec3 N = vec3(v_eye.x < ${ft(yr.x)} ? -1.0 : 1.0, 0.0, 0.0);
			vec3 V = normalize(v_eye - v_pos);
			vec3 spec;
			vec3 light = boothLight(v_pos + N * 0.01, N, V, 0.8, spec);
			vec3 base = vec3(0.16, 0.10, 0.05);
			vec3 col = base * light + spec * 0.6;
			// the rims of the holes catch the candles in the hall beyond
			float edge = smoothstep(0.25, 0.5, hole);
			col += vec3(1.0, 0.62, 0.30) * edge * (N.x < 0.0 ? 0.30 : 0.10);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,cull:{enable:!1}}),v=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec2 corner;
		varying vec2 v_c;
		void main() {
			vec3 p = vec3(${ft(zo.x)} + corner.x * 0.75, ${ft(zo.y)} + corner.y * 0.9, ${ft(_a-.03)});
			v_c = corner;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night;
		varying vec2 v_c;
		void main() {
			float r = length(v_c * vec2(0.8, 1.0));
			vec3 col = vec3(1.0, 0.62, 0.30) * pow(max(1.0 - r, 0.0), 1.6) * mix(0.16, 0.10, night);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}}),d=14,m=[];for(let le=0;le<d;le++)[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(ie=>m.push(ie[0],ie[1],(le+.5)/d));let g=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec3 c;
		varying vec3 v_pos;
		void main() {
			// slices across the booth, from the window back towards the bench
			vec3 p = vec3(${ft(cA)} + c.x * ${ft((go-$n)/2-.02)}, 0.9 + (c.y + 1.0) * 0.8, ${ft(Tn-.03)} - c.z * 1.25);
			v_pos = p;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night, time;
		${i5().split("// the candle's light is hidden")[0]}
		varying vec3 v_pos;
		void main() {
			float T = throughGrille(v_pos, 0.0);
			float d = length(v_pos - ${Da(on)});
			// dust drifting in the beam
			float dust = 0.65 + 0.35 * sin(v_pos.x * 23.0 + time * 0.3) * sin(v_pos.y * 17.0 - time * 0.21) * sin(v_pos.z * 19.0 + time * 0.17);
			vec3 col = vec3(1.0, 0.68, 0.36) * T * dust * 0.035 / (0.4 + d * d * 0.5) * mix(1.0, 0.7, night);
			gl_FragColor = vec4(col, 1.0);
		}`.replace("float grilleHole","float grilleHole"),attributes:{c:{buffer:e.buffer(m),size:3}},count:m.length/3,depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}},cull:{enable:!1}}),y=(()=>{if(typeof document=="undefined")return null;let le=document.createElement("canvas");le.width=512,le.height=652;let ie=le.getContext("2d");ie.fillStyle="#cdb38a",ie.fillRect(0,0,le.width,le.height);let ve=7,Qe=()=>(ve=ve*1664525+1013904223>>>0,ve/4294967296);for(let Fe=0;Fe<2400;Fe++){ie.fillStyle=`rgba(${Qe()<.5?"90,62,30":"245,230,200"},${.03+Qe()*.05})`;let st=Qe()*le.width,yt=Qe()*le.height;ie.fillRect(st,yt,1+Qe()*14,1)}for(let Fe=0;Fe<26;Fe++){let st=Qe()*le.width,yt=Qe()*le.height,Bt=20+Qe()*90,Zt=ie.createRadialGradient(st,yt,0,st,yt,Bt);Zt.addColorStop(0,`rgba(120,80,35,${.04+Qe()*.06})`),Zt.addColorStop(1,"rgba(120,80,35,0)"),ie.fillStyle=Zt,ie.fillRect(st-Bt,yt-Bt,Bt*2,Bt*2)}let wt=ie.createRadialGradient(le.width/2,le.height/2,le.width*.3,le.width/2,le.height/2,le.height*.72);return wt.addColorStop(0,"rgba(110,70,30,0)"),wt.addColorStop(1,"rgba(110,70,30,0.38)"),ie.fillStyle=wt,ie.fillRect(0,0,le.width,le.height),le})(),b=y?e.texture({data:y,min:"linear",mag:"linear",flipY:!1}):e.texture(),k=e.texture({shape:[8,8],data:new Uint8Array(8*8*4)}),w=[18,24],_=[],S=[];for(let le=0;le<=w[1];le++)for(let ie=0;ie<=w[0];ie++)_.push(ie/w[0],le/w[1]);for(let le=0;le<w[1];le++)for(let ie=0;ie<w[0];ie++){let ve=le*(w[0]+1)+ie,Qe=ve+w[0]+1;S.push(ve,ve+1,Qe,ve+1,Qe+1,Qe)}let G=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale, fold, slide;
		attribute vec2 st;
		varying vec3 v_pos, v_n, v_eye;
		varying vec2 v_st;
		void main() {
			// s across (texture left = +x), t from the near edge (0) to the far (1)
			float s = st.x, t = st.y;
			float x = ${ft(aa.cx+aa.w/2)} - s * ${ft(aa.w)};
			float zNear = ${ft(aa.cz-aa.d/2)};
			vec3 p = vec3(x, ${ft(aa.y)}, zNear + t * ${ft(aa.d)});
			vec3 n = vec3(0.0, 1.0, 0.0);
			// a slight cockle
			p.y += 0.0012 * sin(s * 7.0 + t * 3.0) * sin(t * 5.0);
			// the near half folds up and over onto the far half
			if (t < 0.5) {
				float a = fold * 3.14159 * 0.985;
				float dd = (0.5 - t) * ${ft(aa.d)};
				float zf = zNear + 0.5 * ${ft(aa.d)};
				p.z = zf - dd * cos(a);
				p.y = ${ft(aa.y)} + dd * sin(a) + 0.0016 * fold;
				n = vec3(0.0, cos(a), sin(a));
			}
			// then the whole of it slides through the slit
			p.z += slide * 0.40;
			p.y += 0.004 * fold;
			v_pos = p; v_n = n; v_st = st; v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${r}
		uniform sampler2D paperTex, inkTex;
		uniform float fold;
		varying vec3 v_pos, v_n, v_eye;
		varying vec2 v_st;
		void main() {
			// beyond the slit it is inside the wall
			if (v_pos.z > ${ft(Tn+.015)}) discard;
			vec3 N = normalize(v_n);
			bool top = gl_FrontFacing;
			if (!top) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			vec2 tuv = vec2(v_st.x, 1.0 - v_st.y);
			vec3 base = texture2D(paperTex, tuv).rgb;
			if (top) {
				vec4 ink = texture2D(inkTex, tuv);
				base = mix(base, vec3(0.06, 0.035, 0.02), ink.a * 0.92);
			} else {
				base *= 0.92;
			}
			vec3 spec;
			vec3 light = boothLight(v_pos, N, V, 0.05, spec);
			// a little light through the sheet from behind
			vec3 col = base * light;
			// the crease
			col *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.025, abs(v_st.y - 0.5))) * smoothstep(0.0, 0.2, fold);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{st:{buffer:e.buffer(_),size:2}},elements:S,uniforms:{fold:()=>ls.fold,slide:()=>ls.slide,paperTex:b,inkTex:k},cull:{enable:!1}}),R=l5();R.lathe(Bo.x,Bo.z,[[0,Gt.top],[.048,Gt.top+.002],[.052,Gt.top+.012],[.046,Gt.top+.014],[.022,Gt.top+.012],[0,Gt.top+.012]],Gn.BRASS,24),R.lathe(Bo.x,Bo.z,[[0,Gt.top+.012],[Bo.r,Gt.top+.012],[Bo.r*1.02,Gt.top+.012+Bo.h*.6],[Bo.r,Gt.top+.012+Bo.h],[Bo.r*.75,Gt.top+.012+Bo.h-.004],[0,Gt.top+.012+Bo.h-.008]],9,20),R.tube([[Bo.x,Gt.top+.012+Bo.h-.008,Bo.z],[Bo.x+.001,Gt.top+.012+Bo.h+.012,Bo.z]],.0012,8,4),R.orient();let q=e({vert:a,frag:`${r}
		varying vec3 v_pos, v_n, v_eye;
		varying float v_kind;
		varying vec2 v_uv;
		void main() {
			vec3 N = normalize(v_n);
			if (!gl_FrontFacing) N = -N;
			vec3 V = normalize(v_eye - v_pos);
			vec3 spec;
			float isBrass = step(3.5, v_kind) * step(v_kind, 4.5);
			float isWick = step(7.5, v_kind) * step(v_kind, 8.5);
			vec3 base = isBrass > 0.5 ? vec3(0.42, 0.30, 0.14) : (isWick > 0.5 ? vec3(0.02) : vec3(0.86, 0.80, 0.66));
			vec3 light = boothLight(v_pos, N, V, isBrass > 0.5 ? 0.85 : 0.1, spec);
			vec3 col = base * light + spec * (isBrass > 0.5 ? 1.0 : 0.2);
			// the wax glows near the flame
			if (isBrass < 0.5 && isWick < 0.5) {
				float up = smoothstep(${ft(Gt.top+Bo.h*.4)}, ${ft(Gt.top+.012+Bo.h)}, v_pos.y);
				col += vec3(1.0, 0.55, 0.22) * up * 0.22 * candleFlicker();
			}
			gl_FragColor = vec4(col * night, 1.0);
		}`,attributes:{position:R.pos,normal:R.nrm,kind:R.kind,uv:R.uv},elements:R.idx}),T=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale, time, halo;
		attribute vec2 corner;
		varying vec2 v_uv;
		varying float v_fl;
		void main() {
			v_fl = 0.85 + 0.09 * sin(time * 11.0) + 0.06 * sin(time * 27.0);
			float sway = 0.0025 * sin(time * 3.1) + 0.0015 * sin(time * 8.7);
			vec3 right = vec3(view[0][0], view[1][0], view[2][0]);
			vec2 size = halo > 0.5 ? vec2(0.07, 0.07) : vec2(0.0075, 0.021) * v_fl;
			vec3 p = ${Da(Bo.flame)} + right * corner.x * size.x + vec3(0.0, 1.0, 0.0) * corner.y * size.y;
			p.x += sway * (corner.y + 1.0) * 0.5 * (1.0 - halo);
			v_uv = corner;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night, halo;
		varying vec2 v_uv;
		varying float v_fl;
		void main() {
			vec3 col;
			if (halo > 0.5) {
				float r = length(v_uv);
				col = vec3(1.0, 0.58, 0.24) * pow(max(1.0 - r, 0.0), 3.0) * 0.09 * v_fl;
			} else {
				vec2 q = vec2(v_uv.x / (1.0 - 0.55 * max(v_uv.y, 0.0)), v_uv.y);
				float r = length(q * vec2(1.0, 0.85));
				float body = 1.0 - smoothstep(0.55, 1.0, r);
				float core = 1.0 - smoothstep(0.0, 0.5, length((v_uv - vec2(0.0, -0.35)) * vec2(1.6, 1.0)));
				col = mix(vec3(1.0, 0.52, 0.16), vec3(1.0, 0.90, 0.66), core) * (body * 1.3 + core * 0.7);
				col += vec3(0.15, 0.25, 0.6) * (1.0 - smoothstep(0.0, 0.35, length(v_uv - vec2(0.0, -0.85)))) * 0.4;
			}
			gl_FragColor = vec4(col * night, 1.0);
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,uniforms:{halo:e.prop("halo")},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}}),B=[0,0],P=e({uniforms:{view:e.prop("view")}}),H=new Float32Array(16);function se(le){sA.translate(H,le.view,ai.OFF),P({view:H},()=>Z(le))}function Z(le){let ie=le&&le.reflected;if(i(),u(),h(),p(),ls.ink&&ls.inkDirty){let ve=ls.ink;B[0]!==ve.width||B[1]!==ve.height?(k({data:ve,min:"linear",mag:"linear",flipY:!1}),B=[ve.width,ve.height]):k.subimage(ve),ls.inkDirty=!1}ls.shown&&G(),a5.night>.01&&(q(),ie||(T({halo:1}),T({halo:0}))),ie||(v(),g())}return se};ia.exports.addBay=fA;ia.exports.BAY=$o;ia.exports.OFF=ai.OFF;ia.exports.STATE=ls;var s5=e=>[e[0]+ai.OFF[0],e[1]+ai.OFF[1],e[2]+ai.OFF[2]];ia.exports.SHOTS=Object.fromEntries(Object.entries(c5).map(([e,t])=>[e,Object.assign({},t,{eye:s5(t.eye),target:s5(t.target)})]));ia.exports.SEAT=wa;ia.exports.LAMP=on;ia.exports.SCONCE=An;ia.exports.GRILLE=zo;ia.exports.PAPER=aa;ia.exports.ZONE={FRONT:go,BACK:$n,ZA:tn,ZB:Tn,ZC:_a,ZD:Ir}});var vp=pe((Jz,h5)=>{"use strict";var f5=[{slug:"the-hardest-gift-i-gave",title:"The Hardest Gift I Gave",line:"Borrow her eyes for a while.",page:"rooms/hardest-gift/"},{slug:"a-private-eulogy",title:"A Private Eulogy",line:"Step through the door of her thoughts."},{slug:"love-me-like-i-am-already-dead",title:"Love me like I am Already Dead",line:"The Conservatory of Unsaid Things."}],dp=null;function pp(e){let t=f5.find(o=>o.slug===e);dp===null&&(dp=document.documentElement.dataset.door?"Muzammil \xB7 Oil Paintings \xB7 A Virtual Gallery":document.title);try{history.replaceState(history.state,"",(t?t.slug:"./")+location.search)}catch(o){}document.title=t?t.title+" \xB7 Muzammil":dp}function hA(e){let t=document.documentElement.dataset.door,o=document.getElementById("door");if(!t||!o)return;let n=o.querySelector("button");["pointerdown","pointerup","wheel","touchstart","touchmove","touchend","click","keydown"].forEach(i=>o.addEventListener(i,s=>s.stopPropagation(),{passive:!0})),e.before(t);let r=performance.now(),a=()=>{let i=e.find(t);if(!i){if(performance.now()-r>25e3){o.remove(),pp("");return}setTimeout(a,150);return}e.warm(i),o.classList.add("ready"),n.disabled=!1,n.addEventListener("click",()=>{n.disabled=!0,o.classList.add("open"),setTimeout(()=>o.remove(),1300),pp(""),e.go(i)},{once:!0})};e.whenReady(a)}h5.exports={DOORS:f5,address:pp,open:hA}});var p5=pe((e7,d5)=>{"use strict";var u5="gift-asked",uA=()=>{try{return!!sessionStorage.getItem(u5)}catch(e){return!1}},mp=!1,dA='<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4C12 4 6 9 5 19"/><path d="M20 4c0 7-5 12-12 13"/><path d="M5 19l-2 2"/></svg>',pA=`
.gift-ask {
	position: fixed; inset: 0; z-index: 420; display: flex; align-items: center; justify-content: center; overflow: auto;
	background: rgba(6,3,4,.55); color: #f4ecdf; opacity: 0; transition: opacity .6s ease;
	font-family: 'Cormorant Garamond', Georgia, serif; backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.gift-ask.on { opacity: 1; }
.gift-card {
	position: relative; box-sizing: border-box; width: min(524px, 94vw); margin: auto; padding: 34px 30px 24px; text-align: center;
	background: rgba(24,10,12,.82); border: 1px solid rgba(190,40,60,.45); border-radius: 4px; box-shadow: 0 30px 80px rgba(0,0,0,.6);
}
.gift-k { display: block; margin-bottom: 18px; font: 500 11px/1.4 Georgia, serif; letter-spacing: .26em; text-transform: uppercase; color: #d98a96; }
.gift-q { margin: 0 0 22px; font-size: 23px; line-height: 1.4; font-style: italic; }
.gift-form { display: flex; flex-direction: column; align-items: center; margin: 0; }
.gift-in {
	box-sizing: border-box; width: 100%; padding: 12px 14px; resize: none; text-align: center; font: 18px/1.4 Georgia, serif;
	background: rgba(0,0,0,.35); color: #f4ecdf; border: 1px solid rgba(244,236,223,.3); border-radius: 3px;
}
.gift-in:focus { outline: none; border-color: #d9475d; }
.gift-in::placeholder { color: rgba(244,236,223,.42); font-style: italic; }
.gift-n { margin: 10px 0 20px; font-size: 15.5px; line-height: 1.35; font-style: italic; opacity: .75; text-wrap: balance; }
.gift-send {
	height: 48px; padding: 0 26px; display: inline-flex; align-items: center; gap: 10px; border-radius: 999px; cursor: pointer;
	border: 1px solid rgba(190,40,60,.75); background: rgba(140,15,35,.35); color: #f4ecdf; font: 500 12px/1 Georgia, serif; letter-spacing: .18em; text-transform: uppercase;
}
.gift-send:hover { background: rgba(170,20,45,.55); }
.gift-send:disabled { opacity: .4; cursor: default; }
.gift-skip { margin-top: 12px; min-height: 44px; padding: 0 16px; background: none; border: 0; color: #f4ecdf; opacity: .8; cursor: pointer; font: italic 500 18px/1 'Cormorant Garamond', Georgia, serif; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(244,236,223,.35); }
.gift-skip:hover, .gift-skip:focus-visible { opacity: 1; }
.gift-thanks { margin: 26px 0; }
.gift-x { position: absolute; top: 8px; right: 10px; width: 34px; height: 34px; background: none; border: 0; color: rgba(244,236,223,.6); font-size: 22px; cursor: pointer; }
.gift-x:hover { color: #f4ecdf; }
/* on the room's own black first screen: no card, her title's letters */
.gift-ask.bare { z-index: 7; background: #020101; backdrop-filter: none; -webkit-backdrop-filter: none; font-family: Marcellus, Georgia, serif; }
.bare .gift-card { background: none; border: 0; box-shadow: none; }
.bare .gift-k { color: #e9cf9a; opacity: .85; }
.bare .gift-q { color: #f6ead0; font-size: clamp(25px, 3.2vw, 36px); line-height: 1.3; font-style: normal; }
.bare .gift-in:focus { border-color: #e2c590; }
.bare .gift-n { font: italic 14.5px/1.45 Georgia, serif; }
.bare .gift-send { border-color: rgba(226,197,144,.6); background: rgba(226,197,144,.10); }
.bare .gift-send:hover { background: rgba(226,197,144,.2); }
.bare .gift-skip { font: 17px/1 Marcellus, Georgia, serif; }
`;function vA(e){if(mp){e.done();return}if(document.querySelector(".gift-ask"))return;if(!document.getElementById("gift-css")){let c=document.createElement("style");c.id="gift-css",c.textContent=pA,document.head.appendChild(c)}let t=document.createElement("div");t.className="gift-ask"+(e.bare?" bare":""),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-labelledby","gift-q"),t.innerHTML=`<div class="gift-card">
		${e.close?'<button type="button" class="gift-x" aria-label="Close, and stay in the gallery">\xD7</button>':""}
		<span class="gift-k">Before you borrow her eyes</span>
		<p class="gift-q" id="gift-q">What is the hardest gift<br>you have ever given?</p>
		<form class="gift-form" autocomplete="off">
			<textarea class="gift-in" rows="3" maxlength="600" aria-labelledby="gift-q" aria-describedby="gift-n" placeholder="One word is enough"></textarea>
			<p class="gift-n" id="gift-n">Only if your heart allows it. The hardest gifts are given quietly, and yours will carry no name.</p>
			<button type="submit" class="gift-send" disabled>${dA}<span>Leave it here</span></button>
			<button type="button" class="gift-skip">Enter without answering</button>
		</form>
	</div>`,document.body.appendChild(t),document.body.classList.add("cons-asking"),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("on")));let o=c=>t.querySelector(c),n=o(".gift-in"),r=o(".gift-send"),a=()=>{t.classList.remove("on"),t.style.pointerEvents="none",document.body.classList.remove("cons-asking"),setTimeout(()=>t.remove(),600),window.removeEventListener("keydown",i,!0)},i=c=>{c.stopPropagation(),c.key==="Escape"&&e.close&&a(),c.key==="Enter"&&(c.ctrlKey||c.metaKey)&&c.target===n&&!r.disabled&&o("form").requestSubmit()};window.addEventListener("keydown",i,!0),["pointerdown","pointerup","wheel","touchstart","touchmove","touchend","click"].forEach(c=>t.addEventListener(c,l=>l.stopPropagation(),{passive:!0})),e.close&&o(".gift-x").addEventListener("click",a),n.addEventListener("input",()=>{r.disabled=!n.value.trim()}),window.matchMedia&&window.matchMedia("(pointer: fine)").matches&&setTimeout(()=>n.focus(),350);let s=()=>{try{sessionStorage.setItem(u5,"1")}catch(c){}e.done(),e.bare?a():setTimeout(a,700)};o(".gift-skip").addEventListener("click",()=>{e.touched&&e.touched(),s()}),o("form").addEventListener("submit",c=>{c.preventDefault();let l=n.value.trim();if(!(!l||mp)){mp=!0,e.touched&&e.touched();try{fetch(e.api,{method:"POST",keepalive:!0,headers:{"content-type":"application/json"},body:JSON.stringify({a:l})}).catch(()=>{})}catch(f){}o(".gift-card").innerHTML='<p class="gift-q gift-thanks" role="status">Thank you.<br>It will be kept gently.</p>',setTimeout(s,2200)}})}d5.exports={ask:vA,asked:uA}});var Ep=pe((t7,C5)=>{"use strict";var Ec=nr(),mA=Ah(),gp="love-me-like-i-am-already-dead",gA=3621206063,xA=e=>{let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619)>>>0;return t>>>0},Jl=/[?&]redroom\b/.test(location.search),v5="a-private-eulogy",yA=[.5,.31],us=Jl||/[?&]studio\b/.test(location.search),n0=[.32,.02,.05],bA=[.3,.37],Ql=e=>Math.max(0,Math.min(1,e)),r0=e=>(e=Ql(e),e*e*(3-2*e)),wA=e=>(e=Ql(e),e*e*e),i0=(e,t,o)=>e+(t-e)*o,m5=(e,t,o)=>[i0(e[0],t[0],o),i0(e[1],t[1],o),i0(e[2],t[2],o)],a0={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0,glitch:0},_A=`
.cons-btn {
	display: inline-flex; align-items: center; gap: 10px;
	min-height: 40px; margin: 2px 0 14px; padding: 0 18px 0 14px;
	border: 1px solid rgba(190,40,60,.7); border-radius: 999px;
	background: rgba(120,10,25,.18); color: #f4ecdf;
	font: 500 12px/1.2 Georgia, serif; letter-spacing: .16em; text-transform: uppercase;
	cursor: pointer; pointer-events: auto;
	transition: background .35s ease, border-color .35s ease, box-shadow .35s ease;
}
.cons-btn:hover { background: rgba(150,15,35,.32); border-color: #d9475d; box-shadow: 0 0 26px rgba(200,30,60,.25); }
.cons-btn:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }
.cons-btn svg { flex: none; }
.cons-ask {
	position: fixed; inset: 0; z-index: 420;
	display: flex; align-items: center; justify-content: center;
	background: rgba(6,3,4,.55); opacity: 0; transition: opacity .6s ease;
	font-family: 'Cormorant Garamond', Georgia, serif; color: #f4ecdf;
	backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.cons-ask.on { opacity: 1; }
.cons-card {
	position: relative; width: min(460px, 88vw); padding: 34px 32px 30px;
	background: rgba(24,10,12,.82); border: 1px solid rgba(190,40,60,.45); border-radius: 4px;
	box-shadow: 0 30px 80px rgba(0,0,0,.6); text-align: center;
}
.cons-kicker { display: block; font: 500 11px/1.4 Georgia, serif; letter-spacing: .26em; text-transform: uppercase; color: #d98a96; margin-bottom: 18px; }
.cons-q { font-size: 23px; line-height: 1.4; font-style: italic; margin: 0 0 22px; }
.cons-form { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
.cons-in {
	flex: 1 1 180px; min-width: 0; height: 42px; padding: 0 14px;
	background: rgba(0,0,0,.35); color: #f4ecdf; border: 1px solid rgba(244,236,223,.3); border-radius: 3px;
	font: 18px Georgia, serif; text-align: center;
}
.cons-in:focus { outline: none; border-color: #d9475d; }
.cons-go, .cons-flower {
	height: 42px; padding: 0 20px; border-radius: 999px; cursor: pointer;
	border: 1px solid rgba(190,40,60,.75); background: rgba(140,15,35,.35); color: #f4ecdf;
	font: 500 12px/1 Georgia, serif; letter-spacing: .18em; text-transform: uppercase;
}
.cons-go:hover, .cons-flower:hover { background: rgba(170,20,45,.55); }
.cons-flower { height: 48px; padding: 0 26px; display: inline-flex; align-items: center; gap: 10px; }
.cons-msg { min-height: 1.4em; margin: 16px 0 0; font-size: 17px; font-style: italic; color: #e9b8c0; opacity: 0; transition: opacity .5s ease; }
.cons-msg.on { opacity: 1; }
.cons-x {
	position: absolute; top: 8px; right: 10px; width: 34px; height: 34px;
	background: none; border: 0; color: rgba(244,236,223,.6); font-size: 22px; cursor: pointer;
}
.cons-x:hover { color: #f4ecdf; }
.cons-shake { animation: cons-shake .45s ease; }
@keyframes cons-shake { 20%, 60% { transform: translateX(-7px); } 40%, 80% { transform: translateX(7px); } }

/* in the room */
body.in-conservatory .tour,
body.in-conservatory #museum-mobile-controls,
body.in-conservatory .painting-plaque { display: none !important; }
.cons-ui { position: fixed; top: 16px; right: 16px; z-index: 410; display: flex; gap: 10px; opacity: 0; transition: opacity 1s ease; pointer-events: none; }
.cons-ui.on { opacity: 1; pointer-events: auto; }
.cons-ui button, .st-ui {
	height: 40px; min-width: 40px; padding: 0 14px; border-radius: 999px;
	border: 1px solid rgba(244,236,223,.4); background: rgba(12,10,8,.35); color: #f4ecdf;
	font: 500 11px/1 Georgia, serif; letter-spacing: .18em; text-transform: uppercase; cursor: pointer;
	backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.cons-ui .cons-sky { font-size: 18px; padding: 0; width: 40px; letter-spacing: 0; text-transform: none; }
.cons-name {
	position: fixed; left: 50%; top: 13vh; transform: translateX(-50%); z-index: 405;
	font: italic 400 clamp(20px, 3.2vw, 34px)/1.3 'Cormorant Garamond', Georgia, serif; color: #f4ecdf;
	text-shadow: 0 2px 24px rgba(0,0,0,.85); letter-spacing: .04em; text-align: center; white-space: nowrap;
	opacity: 0; transition: opacity 2.2s ease; pointer-events: none;
}
.cons-name.on { opacity: .92; }
.cons-note {
	position: fixed; left: 50%; bottom: 12vh; transform: translate(-50%, 10px); z-index: 410;
	width: min(440px, 86vw); padding: 22px 26px 24px; text-align: center;
	background: rgba(20,8,10,.72); border: 1px solid rgba(190,40,60,.4); border-radius: 4px;
	font-family: 'Cormorant Garamond', Georgia, serif; color: #f4ecdf;
	opacity: 0; transition: opacity 1.2s ease, transform 1.2s ease; pointer-events: none;
	backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.cons-note.on { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
.cons-note p { margin: 0 0 16px; font-size: 20px; line-height: 1.4; font-style: italic; }
`,_5='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8.5c-2.2 0-3.6-1.6-3.6-3.4C8.4 3.6 10 2.5 12 3.6c2-1.1 3.6 0 3.6 1.5 0 1.8-1.4 3.4-3.6 3.4z"/><path d="M12 8.5V21"/><path d="M12 15c-2.5-.2-4-1.6-4.4-3.4 2.3.1 3.8 1.1 4.4 3.4z"/><path d="M12 13c1.8-.4 3-1.6 3.3-3 -1.7.1-2.9 1-3.3 3z"/></svg>',kA='<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V9a6 6 0 0 1 12 0v12"/><path d="M4 21h16"/><path d="M14.5 13.5v1"/></svg>',iu={},nn=Jl?"red":"cons";function wp(e){return e=e||nn,iu[e]||(iu[e]=new Promise((t,o)=>{let n=e==="red"?"__redRoom":"__conservatoryRoom";if(window[n]){t(window[n]);return}let r=document.createElement("script");r.src=e==="red"?"redroom.js?v=0a378f1fb9":"conservatory.js?v=f027c45b8f",r.async=!0,r.onload=()=>window[n]?t(window[n]):o(new Error("The room did not load")),r.onerror=()=>{iu[e]=null,o(new Error("The room could not be fetched"))},document.head.appendChild(r)})),iu[e]}var MA={cons:["res/pond/lilypad.webp","res/pond/petals.webp","res/studio/rock_col.webp","res/studio/rock_nrm.webp","res/studio/oldstone_col.webp","res/studio/oldstone_nrm.webp","res/studio/floor_col.webp","res/studio/floor_nrm.webp","res/nymph.bin","res/studio/grave.webp","res/studio/grave.bin","res/conservatory/flower.webp","res/conservatory/flower.bin","res/conservatory/rose_lo.bin","res/tree/leaves.webp","res/studio/plants.webp","res/studio/vleaves.webp","res/studio/rose_col.webp","res/studio/rose.bin","res/pond/gravel.jpg","res/koi.webp","res/koi.bin"],red:["res/redroom/memories.webp","res/redroom/polaroids.webp","res/redroom/print.webp","res/redroom/woman_all.bin","res/redroom/woman_0.webp","res/redroom/veil.bin","res/redroom/tv_crt.bin","res/redroom/tv_old.bin","res/redroom/tv_sony.bin","res/redroom/proj_body.bin","res/redroom/proj_0.webp","res/redroom/enlarger_all.bin","res/redroom/enlarger_0.webp","res/redroom/camera_all.bin","res/redroom/rose_all.bin","res/redroom/rose_0.webp"]},g5={};function x5(e){if(g5[e]||us||typeof fetch=="undefined")return;g5[e]=!0;let t=()=>{wp(e).then(()=>{if(e!=="red")return;(a=>window.requestIdleCallback?window.requestIdleCallback(a,{timeout:2500}):setTimeout(a,600))(()=>{bn==="idle"&&k5("red").catch(()=>{})})}).catch(()=>{});let o=MA[e].slice(),n=()=>{let r=o.shift();if(!r)return;let a;try{a=fetch(r,{priority:"low"})}catch(i){a=fetch(r)}a.then(i=>i.blob()).catch(()=>{}).finally(n)};n(),n()};window.requestIdleCallback?window.requestIdleCallback(t,{timeout:1500}):setTimeout(t,300)}function k5(e){return wp(e).then(t=>{if(ii[e]=t,!Ti[e]){let o=performance.now();Ti[e]=t.studio(Zl),/tourdebug/.test(location.search)&&console.log("room built in "+Math.round(performance.now()-o)+" ms"),EA(e)}return t})}var xp=null;function EA(e){if(!xp||!Ti[e])return;let t=Ti[e];xp(()=>{t.prewarm?t.prewarm():t({reflected:!0})})}var M5="api/roses",E5="cons-roses-v1",y5="cons-rose-day",S5=()=>{try{let e=JSON.parse(localStorage.getItem(E5));return Array.isArray(e)?e:[]}catch(e){return[]}};function SA(){return fetch(M5,{cache:"no-store"}).then(e=>{if(!e.ok)throw new Error("no roses");return e.json()}).then(e=>({first:e.first||0,roses:Array.isArray(e.roses)?e.roses:[],shared:!0})).catch(()=>({first:0,roses:S5(),shared:!1}))}function _p(e,t){return SA().then(o=>{let n=ii.cons;return n&&n.studio.setRoses(o.roses,o.first,t||0,e),o})}function AA(){let e=new Date().toISOString().slice(0,10),t=null;try{t=localStorage.getItem(y5)}catch(r){}if(t===e&&!/tourdebug/.test(location.search))return;try{localStorage.setItem(y5,e)}catch(r){}let o=Math.random(),n=()=>{try{let r=S5();return r.push({t:Date.now(),s:o}),localStorage.setItem(E5,JSON.stringify(r.slice(-300))),r}catch(r){return[{t:Date.now(),s:o}]}};fetch(M5,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({s:o})}).then(r=>{if(!r.ok)throw new Error("not kept");return r.json()}).then(r=>{if(!Array.isArray(r.roses))throw new Error("not kept");let a=ii.cons;a&&a.studio.setRoses(r.roses,r.first||0,r.added?1:0,!!r.added)}).catch(()=>{let r=n(),a=ii.cons;a&&a.studio.setRoses(r,0,1,!0)})}var Zl=null,su=null,dr=null,ef=null,Ti={},ii={};function lu(e){!ii[e]||!Ti[e]||(dr=ii[e],ef=Ti[e],su&&su.useStudio&&su.useStudio(dr.studio))}var b5=null,ca=null,bn="idle",A5=0,Mc=0,hs=null,sa=null,Ai=null,Kl=null,Ga=null,br=null,qn=null,TA=!1;function $a(e,t,o){let n=document.createElement(e);return t&&(n.className=t),o!==void 0&&(n.innerHTML=o),n}function s0(e){bn=e,A5=Mc}function fu(e){return e=e||nn,wp(e).then(t=>{if(ii[e]=t,!Ti[e]){let o=performance.now();Ti[e]=t.studio(Zl),/tourdebug/.test(location.search)&&console.log("room built in "+Math.round(performance.now()-o)+" ms")}return e===nn&&lu(e),t})}var yp=!1;function LA(e){if(e&&e.slug===gp&&x5("cons"),e&&e.slug===v5&&x5("red"),e&&e.slug===v5&&!us)return PA(e);if(e&&e.slug===L5&&!us)return RA(e);if(!e||e.slug!==gp||us||yp)return null;let t=$a("button","cons-btn",kA+"<span>The Conservatory of Unsaid Things</span>");return t.type="button",t.setAttribute("aria-label","The Conservatory of Unsaid Things: answer its question to go in"),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{o.stopPropagation(),IA(e)}),t}var zA=Td(),T5=vp(),CA=p5(),L5="the-hardest-gift-i-gave",NA='<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4C12 4 6 9 5 19"/><path d="M20 4c0 7-5 12-12 13"/><path d="M5 19l-2 2"/></svg>';function RA(e){let t=$a("button","cons-btn",NA+"<span>Borrow her eyes for a while</span>");return t.type="button",t.setAttribute("aria-label","Borrow her eyes for a while: go into the room of The Hardest Gift I Gave"),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{o.stopPropagation(),CA.ask({api:"api/gifts",close:!0,done:()=>zA.go(L5,"to-her-room")})}),t}var OA='<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 0-5 2.6-5 6.2 0 2.5-1 4.4-2.6 6.3C6.6 18 9 21 12 21s5.4-3 7.6-5.5C18 13.6 17 11.7 17 9.2 17 5.6 15 3 12 3z"/><path d="M9.5 9.5c.7 1.6 1.6 2.5 2.5 2.5s1.8-.9 2.5-2.5"/></svg>';function PA(e){let t=$a("button","cons-btn",OA+"<span>Step through the door of her thoughts</span>");return t.type="button",t.setAttribute("aria-label","Step through the door of her thoughts: go into the room of A Private Eulogy"),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{if(o.stopPropagation(),bn==="idle"){try{let n=window.AudioContext||window.webkitAudioContext;n&&!window.__redAudio&&(window.__redAudio=new n),window.__redAudio&&window.__redAudio.state==="suspended"&&window.__redAudio.resume()}catch(n){}fu("red").catch(n=>console.error(n)),nn="red",lu("red"),kp(e)}}),t}function IA(e){if(bn!=="idle"||yp)return;document.body.classList.add("cons-asking"),setTimeout(()=>{k5("cons").catch(s=>console.error(s))},120);let t=$a("div","cons-ask");t.setAttribute("role","dialog"),t.setAttribute("aria-label","The Conservatory of Unsaid Things");let o=$a("div","cons-card",`
		<button type="button" class="cons-x" aria-label="Close">\xD7</button>
		<span class="cons-kicker">The Conservatory of Unsaid Things</span>
		<p class="cons-q">They are offered only at the end,<br>and heal nothing they touch.<br>What are they?</p>
		<form class="cons-form" autocomplete="off">
			<input class="cons-in" type="text" aria-label="Your answer" spellcheck="false" autocapitalize="off">
			<button type="submit" class="cons-go">Answer</button>
		</form>
		<p class="cons-msg" aria-live="polite"></p>`);t.appendChild(o),document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("on"));let n=o.querySelector(".cons-in"),r=o.querySelector(".cons-msg"),a=()=>{t.classList.remove("on"),document.body.classList.remove("cons-asking"),setTimeout(()=>t.remove(),600),window.removeEventListener("keydown",i,!0)},i=s=>{s.stopPropagation(),s.key==="Escape"&&a()};window.addEventListener("keydown",i,!0),["pointerdown","wheel","touchstart","touchmove"].forEach(s=>t.addEventListener(s,c=>c.stopPropagation(),{passive:!0})),t.addEventListener("click",s=>{s.target===t&&a()}),o.querySelector(".cons-x").addEventListener("click",a),setTimeout(()=>n.focus(),350),o.querySelector("form").addEventListener("submit",s=>{s.preventDefault();let c=n.value.trim().replace(/[.!?]+$/,"").toLowerCase();if(xA(c)===gA){nn="cons",lu("cons"),fu("cons").then(()=>_p(!1,0)).catch(l=>console.error(l)),o.innerHTML=`
				<button type="button" class="cons-x" aria-label="Close">\xD7</button>
				<span class="cons-kicker">The Conservatory of Unsaid Things</span>
				<p class="cons-q">Flowers.</p>
				<button type="button" class="cons-flower">${_5}<span>Bring a flower while it still matters</span></button>`,o.querySelector(".cons-x").addEventListener("click",a),o.querySelector(".cons-flower").addEventListener("click",()=>{a(),kp(e)}),setTimeout(()=>{let l=o.querySelector(".cons-flower");l&&l.focus()},50);return}yp=!0,n.disabled=!0,o.querySelector(".cons-go").disabled=!0,r.textContent="Not this time.",r.classList.add("on"),document.querySelectorAll(".cons-btn").forEach(l=>l.remove()),setTimeout(a,1800)})}function kp(e){let t=e.paintingPosition,o=e.width||1.6,n=e.height||1.1,r=e.side==="right",a=r?[-1,0,0]:[1,0,0],i=r?[0,0,1]:[0,0,-1],s=nn==="red"?yA:bA,c=(s[0]-.5)*o,l=(.5-s[1])*n;sa={at:[t[0]+i[0]*c-a[0]*.04,t[1]+l,t[2]+i[2]*c],n:a},hs=null,TA=!1,Kl=null,document.body.classList.add("in-conservatory"),T5.address(e.slug),s0("zoom"),FA()}function FA(){if(Ga){Ga.classList.add("on");let o=Ga.querySelector(".cons-sky");o&&(o.style.display=nn==="red"?"none":""),nn!=="red"&&!qn&&(qn=$a("div","cons-name","The Conservatory of Unsaid Things"),document.body.appendChild(qn)),window.addEventListener("keydown",bp);return}Ga=$a("div","cons-ui");let e=$a("button","cons-sky",Ec.night>.5?"\u2600":"\u263E");e.type="button",e.setAttribute("aria-label","Day or night"),e.addEventListener("click",o=>{o.stopPropagation(),Ec.toggle(),setTimeout(()=>{e.textContent=Ec.night>.5?"\u2600":"\u263E"},50)});let t=$a("button","cons-back","\u2190 Back to the gallery");t.type="button",t.setAttribute("aria-label","Back to the gallery"),t.addEventListener("click",o=>{o.stopPropagation(),Mp()}),Ga.appendChild(e),Ga.appendChild(t),nn==="red"&&(e.style.display="none"),["pointerdown","pointerup"].forEach(o=>Ga.addEventListener(o,n=>n.stopPropagation())),document.body.appendChild(Ga),requestAnimationFrame(()=>Ga.classList.add("on")),nn!=="red"&&(qn=$a("div","cons-name","The Conservatory of Unsaid Things"),document.body.appendChild(qn)),window.addEventListener("keydown",bp)}var bp=e=>{e.key==="Escape"&&(bn==="room"||bn==="wait")&&Mp()};function w5(){br&&br.remove(),br=$a("div","cons-note",`
		<p>You brought a flower while it still matters.<br>Lay it down.</p>
		<button type="button" class="cons-flower">${_5}<span>Place the flower</span></button>`),["pointerdown","pointerup"].forEach(e=>br.addEventListener(e,t=>t.stopPropagation())),br.querySelector("button").addEventListener("click",e=>{e.stopPropagation(),ca&&ca.placeFlower(),setTimeout(()=>{bn==="room"&&nn==="cons"&&AA()},6500),br.classList.remove("on"),setTimeout(()=>{br&&(br.remove(),br=null)},1300)}),document.body.appendChild(br),requestAnimationFrame(()=>br.classList.add("on"))}function Mp(){bn!=="room"&&bn!=="wait"||(s0("leave"),br&&br.classList.remove("on"),qn&&qn.classList.remove("on"))}var cu=!1;function DA(){bn==="room"&&(cu=!0,z5())}function z5(){ca&&(ca.dispose(),ca=null),dr&&(dr.studio.setFlower(-1),dr.studio.setGuide({vis:!1})),br&&(br.remove(),br=null),Ga&&Ga.classList.remove("on"),qn&&(qn.remove(),qn=null),window.removeEventListener("keydown",bp),document.body.classList.remove("in-conservatory"),T5.address(""),s0("back")}function GA(e,t,o){if(Mc=e,us){if(!ca)return null;let r=ca.update(e);return{eye:r.eye,target:r.target,fov:r.fov,roll:r.roll,moving:r.moving,look:Object.assign({},a0,r.look)}}if(bn==="idle")return o&&(Ai=o),null;let n=e-A5;if(bn==="zoom"){if(!hs&&(hs=t?{eye:t.eye.slice(),target:t.target.slice(),fov:t.fov,roll:t.roll||0}:null,Ai=o||a0,!hs))return null;let a=Ql(n/2.8),i=r0(a),s=wA(a),c=[sa.at[0]+sa.n[0]*.09,sa.at[1],sa.at[2]+sa.n[2]*.09],l=m5(hs.eye,c,i0(i,1,s*.6)),f=m5(hs.target,sa.at,r0(a*1.6)),u=Ai&&Ai.letterbox||0,h=Object.assign({},a0,Ai,{fade:r0((a-.72)/.28),fadeColor:nn==="red"?[0,0,0]:n0,aperture:0,letterbox:nn==="red"?u:i0(u,.55,r0(a))});return a>=1&&s0("wait"),{eye:l,target:f,fov:i0(hs.fov,26,i),roll:i0(hs.roll,0,i),look:h,moving:!0}}if(bn==="wait"){let r=dr&&ef&&dr===ii[nn]&&ef===Ti[nn];if(r&&nn!=="red"&&dr.tour.introStart){Kl===null&&(Kl=Mc);let c=Mc-Kl;(dr.studio.ready()&&c>.6||c>3)&&(ca=dr.tour({intro:!0,onLanded:w5,onFlowerSettled:()=>{}}),qn&&setTimeout(()=>{qn&&bn==="room"&&qn.classList.add("on"),setTimeout(()=>{qn&&qn.classList.remove("on")},5200)},2600),Kl=null,s0("room"));let l=dr.tour.introStart(),f=.92+.08*Math.sin(Mc*2.1);return{eye:l.eye,target:l.target,fov:l.fov,roll:0,look:Object.assign({},a0,{letterbox:.55,fade:1,fadeColor:[n0[0]*f,n0[1]*f,n0[2]*f]}),moving:!0}}r&&dr.studio.ready()&&n>(nn==="red"?.9:.35)&&(ca=nn==="red"?dr.tour({onExpel:DA}):dr.tour({intro:!0,onLanded:w5,onFlowerSettled:()=>{}}),qn&&setTimeout(()=>{qn&&bn==="room"&&qn.classList.add("on"),setTimeout(()=>{qn&&qn.classList.remove("on")},5200)},2600),s0("room"));let i=[sa.at[0]+sa.n[0]*.09,sa.at[1],sa.at[2]+sa.n[2]*.09],s=nn==="red"?1:.92+.08*Math.sin(Mc*2.1);return{eye:i,target:sa.at,fov:26,roll:0,look:Object.assign({},a0,Ai,{fade:1,fadeColor:nn==="red"?[0,0,0]:[n0[0]*s,n0[1]*s,n0[2]*s],letterbox:nn==="red"?Ai&&Ai.letterbox||0:.55}),moving:nn!=="red"}}if(bn==="room"||bn==="leave"){let r=ca.update(e),a=Object.assign({},a0,r.look);if(bn==="leave"){let i=Ql(n/.9);a.fade=Math.max(a.fade||0,r0(i)),a.fadeColor=[0,0,0],i>=1&&z5()}return{eye:r.eye,target:r.target,fov:r.fov,roll:r.roll,moving:r.moving,look:a}}if(bn==="back"){let a=Ql(n/(cu?2.4:1.2));if(a>=1)return s0("idle"),cu=!1,null;if(!t)return null;let i=0,s=1-r0(a);return cu&&(s=1-r0(n/.9),i=Math.max(0,.7*(1-n/.8))+(n>1.7&&n<1.82?.55:0)),{eye:t.eye,target:t.target,fov:t.fov,roll:t.roll||0,look:Object.assign({},a0,o||Ai,{fade:s,fadeColor:[0,0,0],glitch:i}),moving:!0}}return null}typeof window!="undefined"&&/tourdebug/.test(location.search)&&(window.__consDebug={go(e,t){nn=t,lu(t),fu(t).then(()=>{t==="cons"&&_p(!1,0)}).catch(o=>console.error(o)),kp(e)},leave:Mp,roses(e,t,o){let n=[];for(let r=0;r<e;r++)n.push({t:r,s:r*.618%1});ii.cons&&ii.cons.studio.setRoses(n,0,t||0,!!o)},place(){ca&&ca.placeFlower()}});C5.exports={SLUG:gp,PREVIEW:us,box:mA,init(e){Zl=e.regl,su=e.post,xp=e.warm||null;let t=document.createElement("style");t.textContent=_A,document.head.appendChild(t),b5=Zl.texture({width:1,height:1,data:[0,0,0,0]}),us&&$A()},button:LA,update:GA,get draw(){return ef},get active(){return bn!=="idle"||us},get alwaysMirror(){return nn==="red"&&!!ef&&(Jl||bn==="room"||bn==="wait")},bake(){return dr?dr.studio.bakedSun(Zl):b5}};function $A(){let e=document.createElement("style");if(e.textContent=".tour, #museum-mobile-controls, .painting-plaque { display: none !important; } .st-ui { position: fixed; top: 18px; right: 18px; z-index: 30; width: 42px; padding: 0; font-size: 20px; letter-spacing: 0; }",document.head.appendChild(e),fu().then(()=>{ca=dr.tour({}),Jl||_p(!1,0)}).catch(o=>console.error(o)),Jl)return;let t=document.createElement("button");t.type="button",t.className="st-ui",t.setAttribute("aria-label","Day or night"),t.textContent="\u263E",document.body.appendChild(t),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{o.stopPropagation(),Ec.toggle(),setTimeout(()=>{t.textContent=Ec.night>.5?"\u2600":"\u263E"},50)}),window.addEventListener("keydown",o=>{o.key==="n"&&Ec.toggle()})}});var Sp=pe((o7,R5)=>{"use strict";function qA(e){let t=e>>>0||1;return function(){return t=t*1664525+1013904223>>>0,t/4294967296}}var N5={stroke:.05,letter:.045,word:.15,comma:.28,stop:.45,line:.25,para:.6},HA=["th","ng","er"];function BA(e,t,o){o=Object.assign({ink:"#2a1d12",xh:14,speed:23,lineHeight:2.85,seed:7,width:.12,pace:.45},o||{});let n=e.getContext("2d"),r={};Object.keys(N5).forEach(d=>{r[d]=N5[d]*o.pace});let a=[],i=0,s=0,c=0,l=[];function f(d,m){let g=qA(o.seed),y=o.xh,b={},k=H=>{let se=t[H];if(!se)return null;let Z=Math.floor(g()*se.length);return se.length>1&&Z===b[H]&&(Z=(Z+1)%se.length),b[H]=Z,se[Z]},w=H=>{if(t[H])return{g:k(H),sc:1};let se=H.toLowerCase();return t[se]?{g:k(se),sc:/[A-Z]/.test(H)?1.32:1}:null},_=[],S=.15,G=0,R=0,q=(g()-.5)*.02,T=m/y,B=d.split(/\n\s*\n/);B.forEach((H,se)=>{H.replace(/\s+/g," ").trim().split(" ").forEach(le=>{let ie=[];for(let Fe=0;Fe<le.length;Fe++){let st=le.substr(Fe,2).toLowerCase();if(HA.indexOf(st)>=0&&t[st]&&g()<.55&&le[Fe]===le[Fe].toLowerCase()){ie.push({ch:st,gl:{g:k(st),sc:1}}),Fe++;continue}let yt=w(le[Fe]);yt&&yt.g&&ie.push({ch:le[Fe],gl:yt})}let ve=ie.map(()=>.17+g()*.07),Qe=ie.reduce((Fe,st,yt)=>Fe+st.gl.g.w*st.gl.sc+ve[yt],0);G>0&&G+Qe>T&&(G=0,R++,S+=r.line,q=(g()-.5)*.02),ie.forEach((Fe,st)=>{let yt=Fe.gl.g,Bt=Fe.gl.sc*(.95+g()*.1),Zt=(g()-.5)*.06,Oo=(g()-.5)*.08+q*G,Be=G,ct=R*o.lineHeight+1.9+Oo,pt=Math.cos(Zt),Rt=Math.sin(Zt),so=mt=>[(Be+(mt[0]*pt-mt[1]*Rt)*Bt)*y,(ct+(mt[0]*Rt+mt[1]*pt)*Bt)*y],zt=(mt,ye)=>{let ot=0;for(let ht=1;ht<mt.length;ht++)ot+=Math.hypot(mt[ht][0]-mt[ht-1][0],mt[ht][1]-mt[ht-1][1]);let Ct=Math.max(o.minDur||(ye?.06:.07),ot/(o.speed*y));_.push({pts:mt,L:ot,start:S,dur:Ct,dot:ye}),S+=Ct};if(yt.s.forEach((mt,ye)=>{ye>0&&(S+=r.stroke),zt(mt.map(so),!1)}),yt.dot){let mt=yt.s[0][0];yt.s.forEach(ot=>ot.forEach(Ct=>{Ct[1]<mt[1]&&(mt=Ct)}));let ye=so([mt[0]+.1,-1.36]);S+=r.stroke*1.4,zt([ye,[ye[0]+y*.05,ye[1]+y*.03]],!0)}S+=r.letter*(.6+g()*.8),G+=yt.w*Bt+ve[st]});let wt=le[le.length-1];S+=/[.!?]/.test(wt)?r.stop:/[,;:]/.test(wt)?r.comma:r.word,G+=.55+g()*.2}),se<B.length-1&&(G=0,R+=1.6,S+=r.para)});let P=(R+1)*o.lineHeight*y+y*1.55;return{strokes:_,total:S,height:P}}function u(d,m){if(o.fixed){let g=o.fixed;n.setTransform(1,0,0,1,g.mx,g.my),n.clearRect(-g.mx,-g.my,e.width,e.height)}else{let g=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(d*g),e.height=Math.round(m*g),e.style.height=m+"px",e.style.width=d+"px",n.setTransform(g,0,0,g,0,0),n.clearRect(0,0,d,m)}n.strokeStyle=o.ink,n.fillStyle=o.ink,n.lineCap="round",n.lineJoin="round",o.shadow&&(n.shadowColor=o.shadow,n.shadowBlur=o.shadowBlur||6)}let h=d=>d<.5?2*d*d:1-Math.pow(-2*d+2,2)/2;function p(d,m){let g=l[d.i]||0;if(m<=g)return;let y=o.width*o.xh,b=0;for(let k=1;k<d.pts.length;k++){let w=d.pts[k-1],_=d.pts[k],S=Math.hypot(_[0]-w[0],_[1]-w[1]),G=b,R=b+S;if(b=R,R<=g||S===0)continue;if(G>=m)break;let q=Math.max(0,(g-G)/S),T=Math.min(1,(m-G)/S),B=[w[0]+(_[0]-w[0])*q,w[1]+(_[1]-w[1])*q],P=[w[0]+(_[0]-w[0])*T,w[1]+(_[1]-w[1])*T],H=(G+R)/2/(d.L||1),se=.72+.28*Math.sin(Math.PI*Math.min(1,Math.max(0,H)));n.lineWidth=y*se,n.globalAlpha=.86+.14*se,n.beginPath(),n.moveTo(B[0],B[1]),n.lineTo(P[0],P[1]),n.stroke()}d.dot&&g===0&&(n.globalAlpha=1,n.beginPath(),n.arc(d.pts[0][0],d.pts[0][1],y*.75,0,Math.PI*2),n.fill()),l[d.i]=m}function v(d){let m=(d-c)/1e3;for(let g=0;g<a.length;g++){let y=a[g];if(y.start>m)break;let b=Math.min(1,(m-y.start)/y.dur);p(y,h(b)*y.L)}if(o.onPen){let g=0;for(;g+1<a.length&&a[g+1].start<=m;)g++;a[g]&&o.onPen(a[g].pts[0][1])}m<i?s=requestAnimationFrame(v):o.onDone&&o.onDone()}return{write(d,m){cancelAnimationFrame(s);let g=o.fixed?e.width-2*o.fixed.mx:e.parentElement.clientWidth,y=f(d,g);a=y.strokes,i=y.total;let b=typeof o.maxTime=="function"?o.maxTime(d):o.maxTime;if(b&&i>b){let w=b/i;a.forEach(_=>{_.start*=w,_.dur*=w}),i=b}a.forEach((w,_)=>{w.i=_}),l=[],u(g,y.height);let k=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(m||k){a.forEach(w=>p(w,w.L));return}return c=performance.now(),s=requestAnimationFrame(v),i},finish(){cancelAnimationFrame(s),a.forEach(d=>p(d,d.L)),o.onDone&&o.onDone()},stop(){cancelAnimationFrame(s)}}}R5.exports=BA});var Tp=pe((n7,O5)=>{"use strict";var Ap=nr(),jA='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',UA='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/></svg>';O5.exports=function(t){let o=document.createElement("button");o.type="button",o.className=t+" light-toggle";let n=()=>{let r=Ap.isNight;o.innerHTML=r?jA:UA,o.setAttribute("aria-label",r?"Switch to day":"Switch to night"),o.title=r?"Day":"Night",o.setAttribute("aria-pressed",r?"true":"false")};return n(),Ap.onChange(n),["mousedown","pointerdown"].forEach(r=>o.addEventListener(r,a=>a.stopPropagation())),o.addEventListener("click",r=>{r.stopPropagation(),Ap.toggle()}),o}});var D5=pe((r7,F5)=>{"use strict";var Ln=au(),WA=bi(),VA=Sp(),XA="81efb912-50a2-4fcd-b5e8-c3a28eecbe93",P5=100,Li=e=>Math.max(0,Math.min(1,e)),Wr=(e,t,o)=>{let n=Li((o-e)/(t-e));return n*n*(3-2*n)},qa=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,ka=(e,t,o)=>e+(t-e)*o,of=(e,t,o)=>[ka(e[0],t[0],o),ka(e[1],t[1],o),ka(e[2],t[2],o)];function c0(e,t){let o=e.length-1,n=Li(t)*o,r=Math.min(o-1,Math.floor(n)),a=n-r,i=e[Math.max(0,r-1)],s=e[r],c=e[r+1],l=e[Math.min(o,r+2)];return[0,1,2].map(f=>.5*(2*s[f]+(-i[f]+c[f])*a+(2*i[f]-5*s[f]+4*c[f]-l[f])*a*a+(-i[f]+3*s[f]-3*c[f]+l[f])*a*a*a))}var hu=e=>({eye:e.eye.slice(),target:e.target.slice(),fov:e.fov,roll:0});function Lp(e,t,o){return{eye:of(e.eye,t.eye,o),target:of(e.target,t.target,o),fov:ka(e.fov,t.fov,o),roll:ka(e.roll||0,t.roll||0,o)}}var nf=WA.PLAY,Ha=[nf.stoolX,1,nf.keyFront+.25],uu=[nf.stoolX,nf.keyTop+.03,nf.keyFront-.05],Cp=e=>{let t=(15+110*e)*Math.PI/180,o=2.1+.4*e;return[Ha[0]+Math.cos(t)*o,1.15+.4*e,Ha[2]+Math.sin(t)*o]},Sc=[{eye:Cp(1),target:[Ha[0],.92,Ha[2]-.15],fov:46,aperture:.6},{eye:[-6.93,3.2,45.85],target:[-6.93,.77,45.3],fov:34,aperture:.6,to:uu},{eye:[Ha[0]+1,1.14,Ha[2]+1.72],target:[uu[0]+.05,.8,uu[2]+.05],fov:40,aperture:1,to:uu}],I5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),du=e=>({fade:0,letterbox:.55,exposure:1.3,focus:I5(e.eye,e.to||Ha),aperture:e.aperture,vignette:.42,shafts:0}),zp={fade:0,letterbox:.55,exposure:2.1,focus:6.2,aperture:.55,vignette:.45,shafts:0},Ac={fade:0,letterbox:.55,exposure:2,focus:.82,aperture:1.1,vignette:.48,shafts:0},tf={fade:0,letterbox:.55,exposure:1.8,focus:.42,aperture:1.3,vignette:.5,shafts:0},YA=`
.conf-ui { position: absolute; inset: 0; pointer-events: none; z-index: 6; font-family: 'Cormorant Garamond', Georgia, serif; color: #f4ecdf; }
.conf-ui > * { position: absolute; left: 50%; transform: translateX(-50%); opacity: 0; visibility: hidden; transition: opacity 1s ease, visibility 0s linear 1s; }
.conf-ui > .on { opacity: 1; visibility: visible; transition: opacity 1.1s ease; pointer-events: auto; }
.conf-write { bottom: max(6vh, 44px); width: min(500px, calc(100vw - 32px)); padding: 18px 22px 14px; box-sizing: border-box;
	background: linear-gradient(180deg, rgba(14,10,8,.55), rgba(14,10,8,.78)); border: 1px solid rgba(233,207,154,.22); border-radius: 3px;
	backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); text-shadow: 0 1px 12px rgba(0,0,0,.6); }
.conf-kicker { margin: 0; font: 500 11px/1.4 Georgia, serif; letter-spacing: .32em; text-transform: uppercase; color: #e9cf9a; }
.conf-lead { margin: 8px 0 12px; font-style: italic; font-size: clamp(17px, 1.6vw, 20px); line-height: 1.4; opacity: .9; }
.conf-write textarea { display: block; width: 100%; box-sizing: border-box; min-height: 92px; max-height: 30vh; resize: none;
	background: transparent; border: 0; border-bottom: 1px solid rgba(244,236,223,.25); outline: none; padding: 6px 2px 10px;
	color: #f4ecdf; font: italic 500 clamp(18px, 1.7vw, 21px)/1.5 'Cormorant Garamond', Georgia, serif; caret-color: #e9cf9a; }
.conf-write textarea::placeholder { color: rgba(244,236,223,.4); }
.conf-write textarea:focus { border-bottom-color: rgba(233,207,154,.7); }
.conf-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 14px; }
.conf-btn { min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(233,207,154,.55); background: rgba(233,207,154,.14);
	color: #f4ecdf; font: 500 12px/1 Georgia, serif; letter-spacing: .16em; text-transform: uppercase; cursor: pointer; transition: background .3s ease, opacity .3s ease; }
.conf-btn:hover { background: rgba(233,207,154,.28); }
.conf-btn:disabled { opacity: .35; cursor: default; }
.conf-btn.quiet { border-color: transparent; background: transparent; padding: 0 6px; opacity: .7; }
.conf-btn:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }
.conf-hint { bottom: max(8vh, 56px); font-style: italic; font-size: clamp(16px, 1.5vw, 19px); text-align: center; text-shadow: 0 1px 14px rgba(0,0,0,.8); }
.conf-hint.on { pointer-events: none; animation: conf-breathe 3.2s ease-in-out infinite; }
@keyframes conf-breathe { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
.conf-final { bottom: max(9vh, 60px); text-align: center; text-shadow: 0 1px 16px rgba(0,0,0,.8); }
.conf-final p { margin: 0 0 6px; font-style: italic; font-size: clamp(20px, 2vw, 26px); }
.conf-final p.small { font-size: clamp(15px, 1.3vw, 17px); opacity: .75; margin-bottom: 18px; }
.conf-close { top: max(16px, env(safe-area-inset-top)); left: auto; right: 16px; transform: none; }
body.confessing .tour-card, body.confessing .tour-progress, body.confessing .tour-hint, body.confessing .tour-links, body.confessing .tour-mark { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }
@media (prefers-reduced-motion: reduce) { .conf-hint.on { animation: none; } }
`;F5.exports=function(t){let{root:o,avatar:n}=t,r=document.createElement("style");r.textContent=YA,document.head.appendChild(r);let a=document.createElement("div");a.className="conf-ui",a.innerHTML=`
		<div class="conf-write" role="dialog" aria-label="Leave a note for the artist">
			<p class="conf-kicker">The confessional</p>
			<p class="conf-lead">Leave something behind. No one but me will read it.</p>
			<textarea rows="4" aria-label="Your note" placeholder="Write it here\u2026" spellcheck="true"></textarea>
			<div class="conf-row">
				<button type="button" class="conf-btn quiet" data-act="leave">Not now</button>
				<button type="button" class="conf-btn" data-act="send" disabled>Slide the note</button>
			</div>
		</div>
		<div class="conf-hint" aria-live="polite"></div>
		<button type="button" class="conf-btn quiet conf-close" data-act="leave">Return to the gallery</button>
		<div class="conf-final">
			<p>It\u2019s with me now.</p>
			<p class="small">Whatever it was, you don\u2019t have to carry it out of here.</p>
			<button type="button" class="conf-btn" data-act="leave">Return to the gallery</button>
		</div>`,o.appendChild(a);let i=a.querySelector(".conf-write"),s=a.querySelector("textarea"),c=a.querySelector('[data-act="send"]'),l=a.querySelector(".conf-hint"),f=a.querySelector(".conf-close"),u=a.querySelector(".conf-final"),h=window.matchMedia&&window.matchMedia("(pointer: fine)").matches,p=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;s.addEventListener("input",()=>{let ye=s.value.match(new RegExp("^\\s*(\\S+\\s+){0,"+(P5-1)+"}\\S+"));(s.value.trim()?s.value.trim().split(/\s+/).length:0)>P5&&ye&&(s.value=ye[0]),c.disabled=!s.value.trim()}),["keydown","keyup","keypress"].forEach(ye=>s.addEventListener(ye,ot=>ot.stopPropagation())),a.addEventListener("pointerdown",ye=>ye.stopPropagation()),a.addEventListener("click",ye=>{let ot=ye.target.closest("button");ot&&(ye.stopPropagation(),ot.dataset.act==="send"&&se(),ot.dataset.act==="leave"&&ie())});let v=!1,d="",m=0,g=null,y=null,b="",k=null,w=0,_="",S=document.createElement("canvas");S.width=512,S.height=652;function G(ye){ye!==_&&(_=ye,i.classList.toggle("on",ye==="write"),l.classList.toggle("on",ye==="hint"),f.classList.toggle("on",v&&ye==="hint"&&(d==="room"||d==="peek")),u.classList.toggle("on",ye==="final"),ye==="write"&&setTimeout(()=>{if(d==="write")try{s.focus({preventScroll:!0})}catch(ot){}},900))}function R(ye){d=ye,m=0}function q(ye,ot){if(v)return;v=!0,g={eye:ye.eye.slice(),target:ye.target.slice(),fov:ye.fov,roll:ye.roll||0},y=Object.assign({},ot),b="",s.value="",c.disabled=!0,Ln.STATE.fold=0,Ln.STATE.slide=0,Ln.STATE.shown=!0,Ln.STATE.active=!0;let Ct=S.getContext("2d");Ct.setTransform(1,0,0,1,0,0),Ct.clearRect(0,0,S.width,S.height),Ln.STATE.ink=S,Ln.STATE.inkDirty=!0,document.body.classList.add("confessing");let ht=Sc[0],Xe=p?.3:5.5,vo=p?.3:3.6;T.i=0,T.u=0,T.T=Xe+vo,T.moving=!0,T.rest=0,T.raw=!0,T.lookFrom=y,T.lookTo=du(ht);let E=[g.eye,[3.4,1.75,44.5],[.3,1.72,44.7],[-2.8,1.5,45.4],Cp(0)],ro=[g.target,[-3,1.9,44.5],[-6.5,1.3,44.9],[Ha[0],1,Ha[2]-.1],ht.target];T.path=Xt=>{let xo=Xt*(Xe+vo);if(xo<Xe){let wr=xo/Xe,Hn=1-Math.cos(wr*Math.PI/2);return{eye:c0(E,Hn),target:c0(ro,Wr(0,1,Hn*1.05)),fov:ka(g.fov,52,Wr(.4,1,Hn)),roll:(g.roll||0)*(1-Hn)}}let Eo=(xo-Xe)/vo,un=1-Math.pow(1-Eo,2.4);return{eye:Cp(un),target:ht.target,fov:ka(52,ht.fov,un),roll:.05*Math.sin(Math.PI*un)}},R("room"),G("")}let T={i:0,u:0,T:1,moving:!1,rest:0,raw:!1,path:null,lookFrom:null,lookTo:null},B=()=>h?"Scroll on":"Swipe up";function P(ye){let ot=wt,Ct=Sc[ye],ht={eye:ot.eye.slice(),target:ot.target.slice(),fov:ot.fov,roll:ot.roll||0},Xe=of(ht.eye,Ct.eye,.5),vo=[Xe[0]-Ha[0],0,Xe[2]-Ha[2]],E=Math.hypot(vo[0],vo[2])||1,ro=[Xe[0]+vo[0]/E*.6,Xe[1]+.3,Xe[2]+vo[2]/E*.6];T.path=Xt=>{let xo=1-Xt;return{eye:[0,1,2].map(Eo=>xo*xo*ht.eye[Eo]+2*xo*Xt*ro[Eo]+Xt*Xt*Ct.eye[Eo]),target:of(ht.target,Ct.target,Wr(0,1,Xt)),fov:ka(ht.fov,Ct.fov,Xt),roll:ht.roll*xo}},T.lookFrom=H||du(Sc[T.i]),T.lookTo=du(Ct),T.i=ye,T.u=0,T.moving=!0,T.rest=0,T.raw=!1,T.T=p?.4:Math.max(2.8,Math.min(4.4,I5(ht.eye,Ct.eye)*1+1.6)),G("")}let H=null;function se(){if(d!=="write"||(b=s.value.trim(),!b))return;s.blur(),G("");let ye=Math.max(10,Math.min(22,24-b.length/28));k=VA(S,t.glyphs(),{ink:"rgba(30,16,8,0.97)",xh:ye,width:.15,seed:11+b.length,speed:60,pace:.2,minDur:.03,maxTime:ot=>2.4+ot.length/160,fixed:{mx:46,my:40},onPen:()=>{Ln.STATE.inkDirty=!0},onDone:()=>{Ln.STATE.inkDirty=!0}}),R("down")}function Z(){try{let ye={access_key:XA,subject:"A note left in the confessional",from_name:"Your gallery",message:b,page:location.href,when:new Date().toString()};fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(ye),keepalive:!0}).catch(()=>{})}catch(ye){}}function le(){d==="ready"&&(Z(),R("fold"),G(""))}function ie(){!v||d==="leave"||(G(""),s.blur(),ve=wt,Qe=H,R("leave"))}let ve=null,Qe=null,wt=null,Fe=Ln.SHOTS.window,st=Ln.OFF,yt=ye=>[ye[0]+st[0],ye[1],ye[2]],Bt=[[3.4,1.75,44.5],[.3,1.72,44.5],[-2.5,1.66,45],[-4.6,1.6,46.55],[-7,1.58,47.15],[-9.3,1.55,46.4],yt([1.25,1.5,43.25]),yt([-.55,1.36,42.92])],Zt=[[-3,1.9,44.5],[-6.5,1.5,44.6],[-7,1,44.4],[-7.6,.95,44],[-10.5,1.5,44.6],yt([-1,1.55,43.6]),yt([-1.4,1.35,43.1]),yt([-1.5,1.33,43.3])];function Oo(ye){let ot=qa(Li(ye)),Ct=[g.eye,...Bt,Fe.eye],ht=[g.target,...Zt,Fe.target];return{eye:c0(Ct,ot),target:c0(ht,Wr(0,1,ot*1.03)),fov:ka(g.fov,Fe.fov,Wr(.6,.97,ot)),roll:(g.roll||0)*(1-ot)}}function Be(ye,ot){if(p)return ye;let Ct=performance.now()/1e3,ht=.004*ot,Xe=Math.sin(Ct*.61)*.6+Math.sin(Ct*1.37+1.3)*.4,vo=Math.sin(Ct*.47+2.1)*.6+Math.sin(Ct*1.13+.4)*.4;return{eye:[ye.eye[0]+Xe*ht,ye.eye[1]+vo*ht*.7,ye.eye[2]],target:[ye.target[0]+vo*ht*1.5,ye.target[1]+Xe*ht,ye.target[2]],fov:ye.fov,roll:ye.roll}}function ct(ye,ot,Ct){let ht={};for(let Xe in ot)ht[Xe]=typeof ot[Xe]=="number"&&typeof ye[Xe]=="number"?ka(ye[Xe],ot[Xe],Ct):ot[Xe];return ht}function pt(ye){ye*=window.__confSpeed||1,m+=ye;let ot=hu(Fe),Ct=hu(Ln.SHOTS.paper),ht,Xe,vo=hu(Ln.SHOTS.peek);if(d==="room")T.moving?(T.u=Math.min(1,T.u+ye/T.T),ht=T.path(T.raw?T.u:qa(T.u)),Xe=ct(T.lookFrom,T.lookTo,Wr(.1,.9,T.u)),T.raw&&(Xe.fade=(y.fade||0)*(1-Wr(0,.12,T.u))),T.u>=1&&(T.moving=!1,T.rest=0,l.textContent=B(),G("hint"))):(T.rest+=ye,ht=Be(hu(Sc[T.i]),2.5),Xe=du(Sc[T.i]));else if(d==="enter"){let ro=Li(m/(p?.6:9)),Xt=qa(ro),xo=[Rt.eye,[-7.6,1.9,47.6],[-9.6,1.85,45.6],yt([.75,1.5,42.95]),yt([-.25,1.42,42.82]),yt([-.9,1.42,42.82]),vo.eye];ht={eye:c0(xo,Xt),target:of(Rt.target,vo.target,Wr(0,.35,Xt)),fov:ka(Rt.fov,vo.fov,Wr(.3,1,Xt)),roll:0},Xe=ct(so,zp,Wr(.2,.9,ro)),ro>=1&&R("peek")}else if(d==="peek")ht=Be(vo,1.5),Xe=zp,m>(p?.5:3.2)&&R("turn");else if(d==="turn"){let E=Li(m/(p?.4:3.2));ht=Lp(vo,ot,qa(E)),Xe=ct(zp,Ac,qa(E)),E>=1&&(R("write"),G("write"))}else if(d==="write")ht=Be(ot,1),Xe=Ac;else if(d==="down"){let E=Li(m/(p?.4:2));ht=Lp(ot,Ct,qa(E)),Xe=ct(Ac,tf,qa(E)),E>=1&&(w=k.write(b,p)||0,Ln.STATE.inkDirty=!0,R("writing"))}else if(d==="writing")ht=Be(Ct,.6),Xe=tf,m>w+.8&&(R("ready"),l.textContent=h?"Scroll to fold it and pass it through":"Swipe up to fold it and pass it through",G("hint"));else if(d==="ready")ht=Be(Ct,.6),Xe=tf;else if(d==="fold"){let E=Li(m/(p?.3:1.5));Ln.STATE.fold=qa(E),ht=Be(Ct,.6),Xe=tf,E>=1&&R("slide")}else if(d==="slide"){let ro=Li(m/(p?.6:3.4));Ln.STATE.slide=qa(Wr(0,.7,ro));let Xt=qa(Wr(.35,1,ro));ht=Lp(Ct,ot,Xt),Xe=ct(tf,Ac,Xt),ro>=1&&(Ln.STATE.shown=!1,R("final"),G("final"))}else if(d==="final")ht=Be(ot,1),Xe=Ac;else if(d==="leave"){let E=p?.6:ve.eye[0]<st[0]-.3?12:7,ro=Li(m/E),Xt={eye:g.eye,target:g.target,fov:g.fov,roll:g.roll},xo=qa(ro),Eo=ve.eye[0]<st[0]-.3,un=Eo?[ve.eye,yt([-.55,1.4,42.8]),yt([1.4,1.55,43.3]),[-9.3,1.58,46.4],[-7,1.6,47.15],[-4.6,1.62,46.55],[-2.2,1.68,44.8],[.6,1.72,44.5],Xt.eye]:[ve.eye,[-3.4,1.7,46.2],[-1.2,1.7,44.8],[.6,1.72,44.5],Xt.eye],wr=Eo?[ve.target,yt([1.5,1.45,43.4]),[-7,1.2,44.6],[-4,1.5,47],[-1.5,1.7,45.5],[1,1.8,44.5],[4,1.8,44.5],[7,1.9,44.2],Xt.target]:[ve.target,[-1.5,1.7,45.2],[2,1.8,44.5],[6,1.9,44.3],Xt.target];if(ht={eye:c0(un,xo),target:c0(wr,xo),fov:ka(ve.fov,Xt.fov,xo),roll:Xt.roll*xo},Xe=ct(Qe||Ac,y,Wr(.1,.7,ro)),Xe.fade=(y.fade||0)*Wr(.82,1,ro),ro>=1){v=!1,Ln.STATE.active=!1,Ln.STATE.shown=!0,Ln.STATE.fold=0,Ln.STATE.slide=0;let Hn=S.getContext("2d");Hn.setTransform(1,0,0,1,0,0),Hn.clearRect(0,0,S.width,S.height),Ln.STATE.inkDirty=!0,document.body.classList.remove("confessing"),t.onExit&&t.onExit()}}return wt=ht,H=Xe,{camera:ht,look:Xe}}let Rt=null,so=null;function zt(){if(d==="room"){if(T.moving||T.rest<.4)return;T.i<Sc.length-1?P(T.i+1):(Rt=wt,so=H,G(""),R("enter"));return}if(d==="peek"){m>.4&&R("turn");return}d==="ready"?le():d==="writing"&&k&&(k.finish(),m=Math.max(m,w))}function mt(){d==="room"&&!T.moving&&T.rest>.4&&T.i>0&&P(T.i-1)}return{start:q,update:pt,leave:ie,get active(){return v},get stage(){return d},wheel(ye){ye>8?zt():ye<-8&&mt()},swipe(ye){ye>0?zt():ye<0&&mt()},tap(){zt()},key(ye){return["ArrowDown","ArrowRight","PageDown"," ","Enter"].indexOf(ye)>=0?(zt(),!0):["ArrowUp","ArrowLeft","PageUp"].indexOf(ye)>=0?(mt(),!0):ye==="Escape"?(ie(),!0):!1},_setNote(ye){s.value=ye,s.dispatchEvent(new Event("input"))}}}});var V5=pe((a7,W5)=>{"use strict";var Tc=rc(),pu=j1(),Np=Yf(),KA=hl(),Rp=W1(),QA=Ar(),vu=!QA.isPhone&&!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches),{A:la}=ta(),{C:sr,PAINTING_X:Nc}=or(),Xr=e=>Math.max(0,Math.min(1,e)),qe=(e,t,o)=>e+(t-e)*o,Fo=(e,t,o)=>[qe(e[0],t[0],o),qe(e[1],t[1],o),qe(e[2],t[2],o)],no=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Op=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Fr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ie=(e,t,o)=>{let n=Xr((o-e)/(t-e));return n*n*(3-2*n)};function ZA(e,t,o,n,r,a){if(r<=0)return[e,o];let i=2/n,s=i*r,c=1/(1+s+.48*s*s+.235*s*s*s),l=a*n,f=Math.max(-l,Math.min(l,e-t)),u=e-f,h=(o+i*f)*r,p=(o-i*h)*c,v=u+(f+h)*c;return t-e>0==v>t&&(v=t,p=0),[v,p]}var G5=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,JA=e=>e*e*e,Pp=e=>1-Math.pow(1-e,3),hn=e=>-(Math.cos(Math.PI*e)-1)/2;function wn(e,t){let o=e.length-1,n=Xr(t)*o,r=Math.min(o-1,Math.floor(n)),a=n-r,i=e[Math.max(0,r-1)],s=e[r],c=e[r+1],l=e[Math.min(o,r+2)],f=a*a,u=f*a;return[0,1,2].map(h=>.5*(2*s[h]+(-i[h]+c[h])*a+(2*i[h]-5*s[h]+4*c[h]-l[h])*f+(-i[h]+3*s[h]-3*c[h]+l[h])*u))}var Qt=(e,t,o,n)=>({eye:e,target:t,fov:o,roll:n||0});function d0(e,t,o){return Qt(Fo(e.eye,t.eye,o),Fo(e.target,t.target,o),qe(e.fov,t.fov,o),qe(e.roll,t.roll,o))}var $p=()=>Ie(.75,1.3,window.innerWidth/window.innerHeight),Dr=(e,t)=>d0(e,t,$p()),mu=[7,3.95,sr.hallEnd-.05],eT=[sr.x1,2.9,sr.zc],zc=[16.75,4.55,6.75],qp=[6.92,2.72,14.5],Ba=[7.3,.015,47.1],tT=[zc,[16.2,4,7],[15.3,3.45,6.4],[14.1,3.2,5.7],[12.2,3.35,6.6],[10,3.75,9.6],[8.2,3.8,12.2],[7.3,3.4,13.8],qp],oT=[qp,[7.3,4.6,19.5],[7.6,4.9,23.5],[6.6,4.3,28.5],[7.5,3.2,34],[6.8,2.1,39.5],[7.4,1,44.2],[7.2,.3,46.4],Ba],f0=[Nc[0],3,sr.z0],h0=[Nc[1],3,sr.z0],Fp=47.45,U5=4.6,nT=13.2,rT=1.57,rf=[7.55,1.25,46.75],Hp=[17.25,2.42,46],Bp=[26.05,1.95,46],af=[36.15,.015,44],bu=()=>qe(6.8,6.15,$p()),aT=[rf,[9.6,1.65,46.2],[12.3,2.05,45.1],[14.6,2.35,44.5],[16.2,2.3,44.7],Hp],iT=[Hp,[20.2,2.05,45.6],[23.2,1.8,45],Bp],u0=[Nc[2],3,sr.z0],Dp=[34.8,1.35,46],ps=[7.89,.03,19.03],$5=.36,q5=13.64,cr=[{side:"left",z:34.5},{side:"left",z:23.5,slug:"a-private-eulogy"},{side:"left",z:14.6},{side:"right",z:14.6},{side:"right",z:23.5,slug:"the-hardest-gift-i-gave"},{side:"right",z:34.5,slug:"love-me-like-i-am-already-dead"}];function Ma(e){let t=e.side==="left"?1:-1;return Fo([7-t*1,3,e.z+t*.2],[7-t*.6,3.25,e.z+t*.13],$p())}function sT(e){return e.side==="left"?Dr(Qt([8.6,3.9,e.z],[$5,1.45,e.z],76),Qt([8,3.6,e.z+.7],[$5,3.95,e.z-2],46,-.008)):Dr(Qt([5.4,3.9,e.z],[q5,1.45,e.z],76),Qt([6,3.6,e.z-.7],[q5,3.95,e.z+2],46,-.008))}var cT=()=>[af,[35.6,.5,44.6],[33.2,1.5,45.6],[29,2.3,46.1],[23.5,2.7,45.9],[18.5,2.9,45.4],[14.8,3.1,44.3],[11,3.3,41.8],[7.4,3.4,38.8],[5.4,3.3,36.6],Ma(cr[0])],lT=()=>[Ma(cr[2]),[3,3.2,13.2],[1.7,3,12],[2.6,3.2,10],[5,3.6,8.9],[7,3.8,8.6],[9,3.6,8.9],[11.4,3.2,10],[12.3,3,12],[11,3.1,13.4],Ma(cr[3])],fT=()=>[Ma(cr[5]),[9,3.4,31],[7.8,2.8,27.5],[6.8,1.9,24.5],[7.4,1,21],[7.75,.35,19.6],ps],H5={2:{pos:()=>qp,amp:[.18,.07,.12],tumble:.5},7:{pos:()=>rf,amp:[.12,.09,.1],tumble:.55},8:{pos:()=>Hp,amp:[.1,.08,.08],tumble:.5},9:{pos:()=>Bp,amp:[.09,.06,.07],tumble:.45},10:{pos:()=>Dp,amp:[.07,.04,.06],tumble:.35},12:{pos:()=>Ma(cr[0]),amp:[.12,.08,.1],tumble:.5},13:{pos:()=>Ma(cr[1]),amp:[.12,.08,.1],tumble:.5},14:{pos:()=>Ma(cr[2]),amp:[.12,.08,.1],tumble:.5},15:{pos:()=>Ma(cr[3]),amp:[.12,.08,.1],tumble:.5},16:{pos:()=>Ma(cr[4]),amp:[.12,.08,.1],tumble:.5},17:{pos:()=>Ma(cr[5]),amp:[.12,.08,.1],tumble:.5}},ds=[{name:"corridor",ui:"intro",look:{letterbox:1,exposure:1,focus:14,aperture:.25,vignette:.1},cam(e){let t=.9*(1-Math.exp(-e/14)),o=[0,Math.sin(e*.37)*.025,Math.sin(e*.23)*.06],n=Dr(Qt([sr.x0+.9,1.85,sr.zc+.25],[sr.x1,2.85,sr.zc-.1],64),Qt([sr.x0+1.2,2,sr.zc+.35],[sr.x1,2.6,sr.zc-.15],50));return n.eye=no(no(n.eye,[t,0,0]),o),n}},{name:"about",ui:"about",look:{letterbox:.55,exposure:1.32,focus:2.9,aperture:.9,vignette:.12,shafts:.65},cam(e){let t=[Math.sin(e*.21)*.08,Math.sin(e*.33)*.03,-.25*(1-Math.exp(-e/12))],o=Dr(Qt([16.6,1.9,9.2],[17.3,.4,5.6],64),Qt([15,1.35,7.75],[17.55,1.05,5.5],44,-.02));return o.eye=no(o.eye,t),o}},{name:"sky",ui:"sky",look:{letterbox:.55,exposure:1,focus:2.1,aperture:.45,vignette:.1,shafts:1},cam(e){let t=[Math.sin(e*.12)*.35,Math.sin(e*.2)*.04,(1-Math.cos(e*.12))*.25],o=Dr(Qt([7,1.35,13],[7.2,7.6,20.4],74,.05),Qt([6.6,1.5,12.6],[7.3,7.2,20.8],56,.07));return o.eye=no(o.eye,t),o}},{name:"master",ui:"master",look:{letterbox:.55,exposure:1.12,focus:8,aperture:.6,vignette:.3,shafts:.5},cam(e){let t=[Math.sin(e*.17)*.05,Math.sin(e*.29)*.02,-.35*(1-Math.exp(-e/16))],o=Dr(Qt([7,3.6,43.7],[7,3.85,mu[2]],74),Qt([7,3.6,41.3],[7,3.95,mu[2]],46));return o.eye=no(o.eye,t),o}},{name:"story",ui:"story",look:{letterbox:.55,exposure:1,focus:8.1,aperture:.9,vignette:.4,shafts:.4},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Dr(Qt([7,3.9,40.3],[7,1.35,mu[2]],76),Qt([6.3,3.6,41.2],[3.7,3.95,mu[2]],46,-.008));return o.eye=no(o.eye,t),o}},{name:"leaf",ui:"leaf",look:{letterbox:.55,exposure:1.15,focus:1.25,aperture:1.3,vignette:.35,shafts:.4},cam(e){let t=[Math.sin(e*.2)*.02,Math.sin(e*.3)*.006,0],o=Dr(Qt([7.15,.15,46],[7.3,.04,Ba[2]],50),Qt([7.05,.14,45.9],[7.25,.05,Ba[2]],32));return o.eye=no(o.eye,t),o}},{name:"steps",ui:"steps",look:{letterbox:.9,exposure:1.2,focus:1.6,aperture:1.4,vignette:.4,shafts:.4},cam(e){let t=[Math.sin(e*.2)*.015,0,0],o=Dr(Qt([7.15,.1,46.3],[7.05,.1,Fp],50),Qt([7.1,.12,45.85],[7,.2,Fp],30));return o.eye=no(o.eye,t),o}},{name:"float",ui:"float",look:{letterbox:.55,exposure:1.1,focus:2.2,aperture:.8,vignette:.3,shafts:.6},cam(e){let t=[Math.sin(e*.17)*.05,Math.sin(e*.27)*.02,0],o=Dr(Qt([7.3,.85,45.65],[7.6,1.38,47.1],64),Qt([7.25,.82,45.8],[7.65,1.35,47.1],44));return o.eye=no(o.eye,t),o}},{name:"painting1",ui:"p1",look:{letterbox:.55,exposure:1,focus:5.8,aperture:.7,vignette:.32,shafts:.8},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Dr(Qt([f0[0],2.3,46.85],[f0[0],1.25,f0[2]],74),Qt([f0[0]-.6,2.55,46.85],[f0[0]+1.9,2.9,f0[2]],46,.008));return o.eye=no(o.eye,t),o}},{name:"painting2",ui:"p2",look:{letterbox:.55,exposure:1,focus:5.8,aperture:.7,vignette:.32,shafts:.8},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Dr(Qt([h0[0],1.95,46.85],[h0[0],1,h0[2]],74),Qt([h0[0]-.6,2.1,46.85],[h0[0]+1.9,2.75,h0[2]],46,.008));return o.eye=no(o.eye,t),o}},{name:"painting3",ui:"p3",look:{letterbox:.55,exposure:1,focus:5.8,aperture:.7,vignette:.32,shafts:.9},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Dr(Qt([u0[0],1.4,46.85],[u0[0],.6,u0[2]],74),Qt([u0[0]-.6,1.45,46.85],[u0[0]+1.9,2,u0[2]],46,.008));return o.eye=no(o.eye,t),o}},{name:"door",ui:"door",look:{letterbox:.8,exposure:1.05,focus:1.45,aperture:1.1,vignette:.35,shafts:1},cam(e){let t=[Math.sin(e*.2)*.02,Math.sin(e*.3)*.006,0],o=Dr(Qt([34.75,.5,44.15],[sr.x1,.8,43.95],66),Qt([34.75,.45,44.3],[sr.x1,.35,43.95],50));return o.eye=no(o.eye,t),o}},...cr.map((e,t)=>({name:"hall"+t,ui:"h"+t,look:{letterbox:.55,exposure:1,focus:7.6,aperture:.7,vignette:.35,shafts:.7},cam(o){let n=[Math.sin(o*.15)*.04,Math.sin(o*.25)*.015,Math.sin(o*.11)*.04],r=sT(e);return r.eye=no(r.eye,n),r}})),{name:"rest",ui:"end",look:{letterbox:.55,exposure:1.05,focus:2.4,aperture:.5,vignette:.4,shafts:1.15},cam(e){let t=e*.025,o=Dr(Qt([7.75,2.6,18.6],[7.89,0,19.08],60),Qt([7.75,2.3,18.45],[7.89,0,19.08],46)),n=o.eye[0]-ps[0],r=o.eye[2]-ps[2];return o.eye=[ps[0]+n*Math.cos(t)-r*Math.sin(t),o.eye[1],ps[2]+n*Math.sin(t)+r*Math.cos(t)],o}}],hT=[1,.96,.88];function B5(e,t){return{dur:t,cam(o,n,r){let a=hn(o),i=d0(n,r,a),s=cr[e].side==="left"?1:-1;return i.eye=no(i.eye,[s*.6*Math.sin(Math.PI*a),.15*Math.sin(Math.PI*a),0]),i},look(o,n,r){let a={};for(let i in r)typeof r[i]=="number"&&(a[i]=qe(n[i],r[i],o));return a.aperture=qe(n.aperture,r.aperture,o)*(1-.5*Math.sin(Math.PI*o)),a},leaf(o){let n=hn(o),r=Ma(cr[e]),a=Ma(cr[e+1]),i=cr[e].side==="left"?1:-1,s=no(Fo(r,a,.5),[i*1.2,.5,0]),c=wn([r,Fo(r,s,.6),s,Fo(a,s,.6),a],n);return{phase:"fly",pos:no(c,[0,Math.sin(o*Math.PI*5)*.07*Math.sin(Math.PI*o),0]),tumble:.5+.35*Math.sin(Math.PI*o)}}}}var Ip=[{dur:6.2,cam(e,t,o){if(e<.5){let s=JA(e/.5),c=Fo(t.eye,[sr.x1-3.2,2.6,sr.zc],s),l=Fo(t.target,eT,Ie(0,.6,e/.5));return Qt(c,l,qe(t.fov,t.fov-8,s),qe(t.roll,.04,s))}let n=Pp((e-.5)/.5),r=[[la.cx+.4,10.4,la.zc+.6],[la.cx-.6,7.6,la.zc+1.3],[la.cx-1.9,4.6,la.zc+1.75],o.eye],a=[[la.cx-.1,0,la.zc-.2],[la.cx-1,.4,la.zc-.1],[la.cx-1.1,.8,la.zc-.2],o.target];return Qt(wn(r,n),wn(a,n),qe(o.fov+14,o.fov,n),qe(-.25,o.roll,n))},look(e,t,o){let n=Ie(.22,.5,e),r=1-Ie(.5,.74,e);return{fade:e<.5?n:r,fadeColor:hT,exposure:qe(t.exposure,o.exposure,Ie(.5,.9,e))*(1+2.2*(e<.5?Ie(.15,.5,e):1-Ie(.5,.8,e))),letterbox:qe(t.letterbox,o.letterbox,Ie(.3,.7,e)),aperture:e<.5?t.aperture*(1-e*2):o.aperture*Ie(.6,1,e),focus:qe(4,o.focus,Ie(.5,1,e)),shafts:qe(t.shafts,o.shafts,Ie(.4,.6,e)),vignette:qe(t.vignette,o.vignette,e)}},leaf(){return{phase:"home"}}},{dur:9,cam(e,t,o,n){let r=[t.eye,[15.6,2.4,8.3],[15.4,2.7,7.1],[12.6,2.6,5.4],[9.6,2,7.4],[7.6,1.6,10.6],o.eye],a=wn(r,hn(e)),i=Ie(0,.12,e)*(1-Ie(.82,1,e)),s=Fo(Fo(t.target,o.target,Ie(.55,1,e)),n.pos,i),c=qe(t.fov,o.fov,Ie(.3,1,e))-6*Math.sin(Math.PI*e),l=qe(t.roll,o.roll,e)+.05*Math.sin(Math.PI*2*e);return Qt(a,s,c,l)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{exposure:qe(t.exposure,o.exposure,Ie(.25,.75,e)),letterbox:qe(t.letterbox,o.letterbox,e),focus:qe(a,o.focus,Ie(.8,1,e)),aperture:qe(.7,o.aperture,Ie(.8,1,e)),shafts:qe(t.shafts,o.shafts,Ie(.3,.8,e)),vignette:qe(t.vignette,o.vignette,e)}},leaf(e){let t=G5(e),o=Math.sin(e*Math.PI*7)*.14*Math.sin(Math.PI*e);return{phase:"fly",pos:no(wn(tT,t),[0,Math.sin(e*Math.PI*9)*.05*Math.sin(Math.PI*e),o]),tumble:1-.5*Ie(.8,1,e)}}},{dur:11.5,cam(e,t,o,n){let r=wn([t.eye,[7,1.9,19],[7.1,1.6,27.5],[6.9,1.1,36],[7,.7,42.5],[7.05,.5,45.7]],Ie(0,.8,e)*.6+hn(Xr(e/.8))*.4),a=wn([[7.05,.5,45.7],[7,1.2,45.3],[7,2.6,43.8],o.eye],hn(Ie(.8,1,e))),i=e<.8?r:a,s=Fo(Fo(t.target,n.pos,Ie(.03,.22,e)),o.target,Ie(.82,1,e)),c=qe(t.fov,o.fov,Ie(.15,.7,e))-6*Ie(.6,.8,e)*(1-Ie(.85,1,e)),l=qe(t.roll,o.roll,Ie(0,.6,e))-.04*Math.sin(Math.PI*e);return Qt(i,s,c,l)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{exposure:qe(t.exposure,o.exposure,Ie(.5,1,e)),letterbox:qe(t.letterbox,o.letterbox,e),focus:qe(a,o.focus,Ie(.84,1,e)),aperture:qe(1.1,o.aperture,Ie(.84,1,e)),shafts:qe(t.shafts,o.shafts,Ie(.2,.9,e)),vignette:qe(t.vignette,o.vignette,Ie(.5,1,e))}},leaf(e){let t=qe(G5(e),e,.35),o=wn(oT,Ie(0,.78,t)),n=Math.sin(e*Math.PI*8)*.35*(1-Ie(.55,.76,e)),r=Ie(.7,.8,e);return{phase:"fly",pos:no(o,[n,Math.abs(Math.cos(e*Math.PI*8))*.12*(1-r),0]),tumble:1-r,swing:n}}},{dur:2.6,cam(e,t,o){let n=hn(e),r=d0(t,o,n);return r.eye=no(r.eye,[0,0,-.35*Math.sin(Math.PI*n)]),r},look(e,t,o){let n=hn(e),r={};for(let a in o)typeof o[a]=="number"&&(r[a]=qe(t[a],o[a],n));return r},leaf(){return{phase:"floor"}}},{dur:4.5,cam(e,t,o){let n=hn(e),r=wn([t.eye,[6.9,1.7,43.9],[7.05,.45,45.4],o.eye],n),a=Fo(t.target,o.target,Ie(.1,.85,e));return Qt(r,a,qe(t.fov,o.fov,Ie(.2,1,e)),qe(t.roll,o.roll,n))},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=qe(t[r],o[r],Ie(.2,1,e)));return n},leaf(){return{phase:"floor"}}},{dur:5.5,cam(e,t,o){return d0(t,o,hn(e))},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=qe(t[r],o[r],hn(e)));return n},leaf(){return{phase:"floor"}},walker(e){return qe(U5,bu(),e)}},{dur:11,kick:e=>Xr((e-Lc())/(1-Lc())),cam(e,t,o,n){let r=Lc(),a=Ie(0,r,e)*(1-Ie(r+.12,r+.35,e)),i=j5(Math.min(e,Cc)),s=no(t.target,[(i-t.target[0])*.15*a,0,0]),c=Ie(r+.12,1,e),l=wn([t.eye,t.eye,no(t.eye,[0,.12,-.3]),o.eye],c);return s=Fo(s,n.pos,Ie(r+.06,r+.24,e)*(1-Ie(.9,1,e))),s=Fo(s,o.target,Ie(.88,1,e)),Qt(l,s,qe(t.fov,o.fov,c),qe(t.roll,o.roll,c))},look(e,t,o,n,r){let a=Lc(),i=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]),s=Ie(0,.12,e)*(1-Ie(a+.25,a+.5,e));return{letterbox:qe(qe(t.letterbox,o.letterbox,Ie(a,1,e)),1.75,s),exposure:qe(t.exposure,o.exposure,Ie(a,1,e)),focus:e<a?t.focus:qe(t.focus,i,Ie(a,a+.2,e)),aperture:qe(t.aperture,o.aperture,Ie(a,1,e)),vignette:qe(t.vignette,o.vignette,e),shafts:qe(t.shafts,o.shafts,e)}},leaf(e){let t=Xr((e-Lc())/(1-Lc()));if(t<=0)return{phase:"floor"};let o=Ie(0,.85,t)*.85+Pp(Ie(0,.15,t))*.15;return{phase:"fly",pos:no(Ba,[(rf[0]-Ba[0])*o+Math.sin(t*9)*.08*(1-t),(rf[1]-Ba[1])*o,(rf[2]-Ba[2])*o+Math.sin(t*7)*.06*(1-t)]),tumble:1.3-.75*t}},walker(e){return e<.985?j5(e):null}},{dur:9,cam(e,t,o,n){let r=hn(e),a=wn([t.eye,[9.4,1.35,45.6],[12.4,2,45.9],[15,2.45,46.5],o.eye],r),i=1-Ie(.6,.92,e),s=Fo(Fo(t.target,n.pos,Ie(0,.15,e)),o.target,1-i),c=qe(t.fov,o.fov,Ie(.3,1,e)),l=qe(t.roll,o.roll,r)+.04*Math.sin(Math.PI*e);return Qt(a,s,c,l)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:qe(t.letterbox,o.letterbox,e),exposure:qe(t.exposure,o.exposure,Ie(.3,.8,e)),focus:qe(a,o.focus,Ie(.6,.95,e)),aperture:qe(t.aperture,o.aperture,Ie(.6,1,e)),vignette:qe(t.vignette,o.vignette,e),shafts:qe(t.shafts,o.shafts,Ie(.3,.8,e))}},leaf(e){let t=hn(e);return{phase:"fly",pos:no(wn(aT,t),[0,Math.sin(e*Math.PI*5)*.08*Math.sin(Math.PI*e),Math.sin(e*Math.PI*4)*.12*Math.sin(Math.PI*e)]),tumble:.55+.4*Math.sin(Math.PI*e)}}},{dur:6.5,cam(e,t,o){let n=hn(e),r=d0(t,o,n);return r.eye=no(r.eye,[0,.12*Math.sin(Math.PI*n),.1*Math.sin(Math.PI*n)]),r},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=qe(t[r],o[r],e));return n.aperture=qe(t.aperture,o.aperture,e)*(1-.5*Math.sin(Math.PI*e)),n},leaf(e){let t=hn(e);return{phase:"fly",pos:no(wn(iT,t),[0,Math.sin(e*Math.PI*4)*.07*Math.sin(Math.PI*e),0]),tumble:.5+.3*Math.sin(Math.PI*e)}}},{dur:6.5,cam(e,t,o){let n=hn(e),r=d0(t,o,n);return r.eye=no(r.eye,[0,.1*Math.sin(Math.PI*n),.1*Math.sin(Math.PI*n)]),r},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=qe(t[r],o[r],e));return n.aperture=qe(t.aperture,o.aperture,e)*(1-.5*Math.sin(Math.PI*e)),n},leaf(e){let t=hn(e);return{phase:"fly",pos:no(wn([Bp,[29.2,1.75,45.5],[32.2,1.5,45.4],Dp],t),[0,Math.sin(e*Math.PI*4)*.06*Math.sin(Math.PI*e),0]),tumble:.45+.25*Math.sin(Math.PI*e)}}},{dur:6,cam(e,t,o,n){let r=hn(e),a=wn([t.eye,[34.2,1.15,45.6],[34.5,.7,44.8],o.eye],r),i=Ie(.05,.3,e)*(1-Ie(.8,1,e)),s=Fo(Fo(t.target,o.target,Ie(.6,1,e)),n.pos,i);return Qt(a,s,qe(t.fov,o.fov,Ie(.2,1,e)),qe(t.roll,o.roll,r))},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:qe(t.letterbox,o.letterbox,e),exposure:qe(t.exposure,o.exposure,e),focus:qe(a,o.focus,Ie(.8,1,e)),aperture:qe(.9,o.aperture,Ie(.8,1,e)),vignette:qe(t.vignette,o.vignette,e),shafts:qe(t.shafts,o.shafts,e)}},leaf(e){let t=wn([Dp,[35.3,.9,45.2],[35.75,.4,44.4],[36,.08,44.05],af],Ie(0,.85,e)),o=Math.sin(e*Math.PI*6)*.25*(1-Ie(.35,.82,e)),n=Ie(.78,.88,e);return{phase:"fly",pos:no(t,[0,Math.abs(Math.cos(e*Math.PI*6))*.07*(1-n),o]),tumble:.7*(1-n),swing:o}}},{dur:12,door(e){let t=Xr((e-.02)/.09);return Pp(t)+.07*Math.sin(Xr((e-.08)/.18)*Math.PI)*(1-Xr((e-.08)/.3))},cam(e,t,o,n){let r=Math.sin(e*340)*.012*Ie(.02,.05,e)*(1-Ie(.08,.16,e)),a=Ie(.06,1,e),i=wn([t.eye,[34.3,1,43.6],[31.5,1.9,43.4],[26.5,2.4,43.6],[21,2.6,43.6],[16.5,2.8,43.2],[12.6,3.1,41.2],[9.6,3.4,38],o.eye],a*.55+hn(a)*.45),s=no(n.pos,[1,-.2,-1.45]);i=Fo(i,s,Ie(.1,.22,e)*(1-Ie(.52,.72,e)));let c=Ie(.06,.16,e)*(1-Ie(.86,1,e)),l=Fo(t.target,n.pos,c);l=Fo(l,o.target,Ie(.86,1,e));let f=qe(t.fov,o.fov,Ie(.1,1,e))+6*Math.sin(Math.PI*Ie(.08,.9,e)),u=qe(t.roll,o.roll,e)+.06*Math.sin(Math.PI*2*Ie(.1,.9,e))+r;return Qt(no(i,[0,r,0]),l,f,u)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]),i=Ie(.02,.06,e)*(1-Ie(.08,.3,e));return{letterbox:qe(t.letterbox,o.letterbox,Ie(.1,.4,e)),exposure:qe(t.exposure,o.exposure,e)*(1+.8*i),focus:qe(a,o.focus,Ie(.86,1,e)),aperture:qe(.8,o.aperture,Ie(.86,1,e)),vignette:qe(t.vignette,o.vignette,e),shafts:qe(t.shafts,o.shafts,e)+i}},leaf(e){let t=Xr((e-.05)/.95);if(t<=0)return{phase:"floor"};let o=wn(cT(),t*.6+hn(t)*.4),n=Math.sin(e*Math.PI*9)*.12*Math.sin(Math.PI*t);return{phase:"fly",pos:no(o,[0,n*.6,n]),tumble:1.4-.8*t}}},...[0,1].map(e=>B5(e,7.5)),{dur:10,cam(e,t,o,n){let r=hn(e),a=wn([t.eye,[7.6,3.2,16.2],[7,2.9,17.2],[6.5,3.2,16],o.eye],r),i=Ie(0,.15,e)*(1-Ie(.85,1,e)),s=Fo(Fo(t.target,o.target,Ie(.5,1,e)),n.pos,i);return Qt(a,s,qe(t.fov,o.fov,r)+4*Math.sin(Math.PI*r),qe(t.roll,o.roll,r))},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:qe(t.letterbox,o.letterbox,e),exposure:qe(t.exposure,o.exposure,e),focus:qe(a,o.focus,Ie(.85,1,e)),aperture:qe(.6,o.aperture,Ie(.85,1,e)),vignette:qe(t.vignette,o.vignette,e),shafts:qe(t.shafts,o.shafts,e)}},leaf(e){let t=hn(e),o=wn(lT(),t);return{phase:"fly",pos:no(o,[0,Math.sin(e*Math.PI*6)*.06*Math.sin(Math.PI*e),0]),tumble:.6+.4*Math.sin(Math.PI*e)}}},...[3,4].map(e=>B5(e,7.5)),{dur:10,cam(e,t,o,n){let r=hn(e),a=wn([t.eye,[7.6,4,30.5],[7.3,4.4,25.5],[7.1,4,21.8],o.eye],r),i=Ie(0,.2,e)*(1-Ie(.9,1,e)),s=Fo(Fo(t.target,o.target,Ie(.5,1,e)),n.pos,i);return Qt(a,s,qe(t.fov,o.fov,r),qe(t.roll,o.roll,r))},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:qe(t.letterbox,o.letterbox,e),exposure:qe(t.exposure,o.exposure,e),focus:qe(a,o.focus,Ie(.85,1,e)),aperture:qe(.7,o.aperture,Ie(.85,1,e)),vignette:qe(t.vignette,o.vignette,e),shafts:qe(t.shafts,o.shafts,e)}},leaf(e){let t=wn(fT(),Ie(0,.86,e)),o=Math.sin(e*Math.PI*7)*.3*(1-Ie(.4,.84,e)),n=Ie(.8,.9,e);return{phase:"fly",pos:no(t,[o,Math.abs(Math.cos(e*Math.PI*7))*.08*(1-n),0]),tumble:.8*(1-n),swing:o}}}],Gp=9.2,Cc=.72;function j5(e){return e<Cc?qe(bu(),Gp,e/Cc):qe(Gp,nT,(e-Cc)/(1-Cc))}function Lc(){return Cc*Xr((Ba[0]+.15-bu())/(Gp-bu()))}var yu={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0},gu=e=>Object.assign({},yu,ds[e].look),uT=`
.tour {
	position: fixed;
	inset: 0;
	z-index: 50;
	touch-action: none;
	user-select: none;
	-webkit-user-select: none;
	-webkit-tap-highlight-color: transparent;
	color: #f4ecdf;
	font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
	cursor: pointer;
}
.tour[hidden] { display: none; }
.tour * { box-sizing: border-box; }

/* the gallery's name, quietly in the corner */
.tour-mark {
	position: absolute;
	top: max(18px, env(safe-area-inset-top));
	left: 22px;
	font: 500 13px/1 'Cormorant Garamond', Georgia, serif;
	letter-spacing: .42em;
	text-transform: uppercase;
	opacity: .78;
	pointer-events: none;
}

.tour-free {
	position: absolute;
	top: max(10px, env(safe-area-inset-top));
	right: 14px;
	min-height: 44px;
	padding: 0 16px;
	border: 1px solid rgba(244,236,223,.32);
	border-radius: 999px;
	background: rgba(20,15,10,.28);
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	color: #f4ecdf;
	font: 500 12px/1 Georgia, serif;
	letter-spacing: .16em;
	text-transform: uppercase;
	cursor: pointer;
	transition: background .3s ease, border-color .3s ease;
}
.tour-free:hover { background: rgba(60,45,30,.45); border-color: rgba(244,236,223,.55); }
.tour-free:focus-visible, .tour-btn:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }

/* Instagram and email, beside "Explore freely" */
.tour-links {
	position: absolute;
	top: max(10px, env(safe-area-inset-top));
	right: 14px;
	display: flex;
	align-items: center;
	gap: 8px;
}
.tour-links .tour-free { position: static; }
.tour-note { display: inline-flex; align-items: center; gap: 8px; }
.tour-note svg { flex: none; opacity: .9; }
.tour-icon {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 44px;
	height: 44px;
	border: 1px solid rgba(244,236,223,.32);
	border-radius: 50%;
	background: rgba(20,15,10,.28);
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	color: #f4ecdf;
	transition: background .3s ease, border-color .3s ease;
}
.tour-icon:hover { background: rgba(60,45,30,.45); border-color: rgba(244,236,223,.55); }
button.tour-icon { padding: 0; cursor: pointer; font: inherit; }
.tour-icon:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }

/* the same, as a line of words on the About and closing cards */
.tour-contact {
	display: flex;
	flex-wrap: wrap;
	gap: 6px 18px;
	margin: 0 0 16px;
	pointer-events: auto;
	font-size: 16px;
	letter-spacing: .02em;
}
.tour-contact a {
	display: inline-flex;
	align-items: center;
	gap: 7px;
	min-height: 32px;
	color: #e9cf9a;
	text-decoration: none;
	border-bottom: 1px solid rgba(233,207,154,.0);
	transition: border-color .3s ease;
}
.tour-contact a:hover { border-bottom-color: rgba(233,207,154,.6); }
.tour-endcard .tour-contact { justify-content: center; margin: 18px 0 0; }

/* the opening words: a soft shadow behind them keeps them legible
   against the bright door */
.tour-intro::before {
	content: '';
	position: absolute;
	left: 50%; top: 50%;
	width: min(760px, 120vw);
	height: 150%;
	transform: translate(-50%, -50%);
	background: radial-gradient(closest-side, rgba(12,9,6,.5), rgba(12,9,6,0));
	z-index: -1;
	pointer-events: none;
}
.tour-motto {
	margin-top: 10px;
	line-height: 1.35;
	letter-spacing: .02em;
}

/* progress: one short line per shot */
.tour-progress {
	position: absolute;
	left: 50%;
	bottom: max(18px, env(safe-area-inset-bottom));
	transform: translateX(-50%);
	display: flex;
	gap: 4px;
	pointer-events: none;
}
.tour-progress i {
	display: block;
	width: 10px;
	height: 2px;
	border-radius: 1px;
	background: rgba(244,236,223,.28);
	transition: background .6s ease, width .6s ease;
}
.tour-progress i.on { background: #e9cf9a; width: 22px; }

/* the swipe hint */
.tour-hint {
	position: absolute;
	left: 50%;
	bottom: calc(max(18px, env(safe-area-inset-bottom)) + 18px);
	transform: translateX(-50%);
	font: italic 500 15px/1.2 'Cormorant Garamond', Georgia, serif;
	letter-spacing: .06em;
	opacity: 0;
	transition: opacity 1.2s ease;
	pointer-events: none;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6px;
	text-shadow: 0 1px 12px rgba(0,0,0,.6);
	white-space: nowrap;
}
.tour-hint.on { opacity: .85; }
.tour-hint svg { animation: tour-nudge 2.4s ease-in-out infinite; }
@keyframes tour-nudge { 0%, 100% { transform: translateY(0); opacity: .5; } 50% { transform: translateY(-6px); opacity: 1; } }

/* a block of words; each line rises into place in turn */
.tour-card {
	position: absolute;
	opacity: 0;
	visibility: hidden;
	transition: opacity .9s ease, visibility 0s linear .9s;
	pointer-events: none;
	text-shadow: 0 1px 18px rgba(0,0,0,.55);
}
.tour-card.on {
	opacity: 1;
	visibility: visible;
	transition: opacity .9s ease;
}
.tour-line {
	display: block;
	opacity: 0;
	transform: translateY(14px);
	filter: blur(4px);
	transition: opacity 1.2s ease, transform 1.4s cubic-bezier(.2,.7,.2,1), filter 1.2s ease;
}
.tour-card.on .tour-line { opacity: 1; transform: none; filter: none; }
/* (long texts rise in without the blur: lighter on phones) */
.tour-body .tour-line { filter: none; }
.tour-card:not(.on), .tour-card:not(.on) .tour-line, .tour-card:not(.on) .tour-rule, .tour-card:not(.on) .tour-letters .tour-word span {
	transition-delay: 0s !important;
	transition-duration: .45s !important;
}

.tour-kicker {
	font: 500 12px/1.4 Georgia, serif;
	letter-spacing: .38em;
	text-transform: uppercase;
	color: #e9cf9a;
}
.tour-title {
	margin: 0;
	font-weight: 500;
	font-size: clamp(40px, 6.2vw, 88px);
	line-height: .98;
	letter-spacing: .01em;
}
.tour-sub {
	font-style: italic;
	font-size: clamp(19px, 2vw, 26px);
	opacity: .9;
}
.tour-rule {
	display: block;
	height: 1px;
	width: 0;
	margin: 18px 0 16px;
	background: linear-gradient(90deg, #e9cf9a, rgba(233,207,154,0));
	transition: width 1.6s cubic-bezier(.2,.7,.2,1);
}
.tour-card.on .tour-rule { width: 120px; }

/* 0: the opening title, centred */
.tour-intro {
	left: 0; right: 0;
	top: 50%;
	transform: translateY(-50%);
	text-align: center;
	padding: 0 24px;
}
.tour-intro .tour-rule { margin: 20px auto 16px; background: linear-gradient(90deg, rgba(233,207,154,0), #e9cf9a, rgba(233,207,154,0)); }
.tour-intro.on .tour-rule { width: 160px; }

/* 1: about, to the right of the artist (below him on a phone) */
.tour-about {
	right: clamp(24px, 6vw, 96px);
	top: 50%;
	transform: translateY(-50%);
	width: min(430px, 40vw);
}
.tour-about p {
	margin: 0 0 14px;
	font-size: clamp(17px, 1.45vw, 20px);
	line-height: 1.55;
	color: rgba(244,236,223,.92);
}
.tour-about .tour-title { font-size: clamp(34px, 3.6vw, 54px); }

/* 2: the skylight, a single line low on the screen */
.tour-sky {
	left: 0; right: 0;
	bottom: 22%;
	text-align: center;
	padding: 0 24px;
}
.tour-sky .tour-sub { font-size: clamp(21px, 2.4vw, 30px); }

/* 3: the masterpiece, a small caption */
.tour-master {
	left: 0; right: 0;
	bottom: 15%;
	text-align: center;
}

/* 10: the end, centred above the leaf */
.tour-endcard {
	left: 0; right: 0;
	top: 18%;
	text-align: center;
	padding: 0 24px;
	pointer-events: auto;
}
.tour-endcard .tour-rule { margin: 16px auto 14px; background: linear-gradient(90deg, rgba(233,207,154,0), #e9cf9a, rgba(233,207,154,0)); }
.tour-endcard.on .tour-rule { width: 160px; }
.tour-endcard .tour-end { justify-content: center; margin-top: 22px; }
.tour-endcard .tour-kicker { letter-spacing: .22em; }

/* 4: the story, beside the painting (below it on a phone) */
.tour-story {
	right: clamp(24px, 5vw, 80px);
	top: 50%;
	transform: translateY(-50%);
	width: min(500px, 42vw);
	max-height: 76vh;
	display: flex;
	flex-direction: column;
	pointer-events: auto;
}
.tour-story .tour-title { font-size: clamp(36px, 4vw, 60px); }
.tour-letters .tour-word { display: inline-block; white-space: nowrap; }
.tour-letters .tour-word span {
	display: inline-block;
	opacity: 0;
	transform: translateY(.35em);
	filter: blur(6px);
	transition: opacity .9s ease, transform 1.1s cubic-bezier(.2,.7,.2,1), filter .9s ease;
}
.tour-story.on .tour-letters .tour-word span { opacity: 1; transform: none; filter: none; }
.tour-body {
	overflow-y: auto;
	touch-action: pan-y;
	-webkit-overflow-scrolling: touch;
	overscroll-behavior: contain;
	padding-right: 10px;
	cursor: auto;
	-webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14px, #000 calc(100% - 40px), transparent 100%);
	mask-image: linear-gradient(180deg, transparent 0, #000 14px, #000 calc(100% - 40px), transparent 100%);
	scrollbar-width: thin;
	scrollbar-color: rgba(233,207,154,.4) transparent;
	user-select: text;
	-webkit-user-select: text;
}
.tour-body p {
	margin: 0 0 14px;
	white-space: pre-line;
	font-size: clamp(17px, 1.35vw, 20px);
	line-height: 1.6;
	color: rgba(244,236,223,.9);
}
.tour-end {
	display: flex;
	gap: 10px;
	flex-wrap: wrap;
	margin-top: 14px;
}
.tour-btn {
	min-height: 44px;
	padding: 0 18px;
	border-radius: 999px;
	border: 1px solid rgba(233,207,154,.55);
	background: rgba(233,207,154,.12);
	color: #f4ecdf;
	font: 500 12px/1 Georgia, serif;
	letter-spacing: .16em;
	text-transform: uppercase;
	cursor: pointer;
	transition: background .3s ease;
}
.tour-btn:hover { background: rgba(233,207,154,.26); }
.tour-btn.quiet { border-color: rgba(244,236,223,.28); background: transparent; }

/* short, wide screens (a small laptop window, a phone on its side) */
@media (min-aspect-ratio: 1/1) and (max-height: 560px) {
	.tour-about { max-height: 70vh; overflow: hidden; }
	.tour-about p { font-size: 14px; line-height: 1.45; margin-bottom: 8px; }
	.tour-about p:nth-of-type(n+2) { display: none; }
	.tour-about .tour-title, .tour-story .tour-title { font-size: 28px; }
	.tour-rule { margin: 8px 0 10px; }
	.tour-story { max-height: 78vh; }
	.tour-body p { font-size: 14px; line-height: 1.45; }
	.tour-btn { min-height: 38px; }
}
@media (max-width: 340px) {
	/* (very narrow screens: the corner belongs to the Instagram and email buttons) */
	.tour-mark { display: none; }
}
@media (max-width: 520px) {
	.tour-links { gap: 6px; }
	.tour-icon { width: 40px; height: 40px; }
	.tour-links .tour-free { padding: 0 12px; letter-spacing: .12em; }
	/* five round buttons in the row: a touch smaller, so his name beside them stays clear */
	.tour-links { gap: 5px; }
	.tour-icon { width: 36px; height: 36px; }
	.tour-links .tour-note { width: 36px; min-height: 36px; height: 36px; padding: 0; justify-content: center; border-radius: 50%; }
	.tour-note span { display: none; }
	.tour-contact { font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) {
	.tour-hint svg { animation: none; }
}
@media (max-aspect-ratio: 1/1) {
	.tour-about, .tour-story {
		left: 18px; right: 18px;
		top: auto;
		bottom: calc(max(18px, env(safe-area-inset-bottom)) + 30px);
		transform: none;
		width: auto;
	}
	.tour-about { max-height: 48vh; overflow: hidden; bottom: calc(max(18px, env(safe-area-inset-bottom)) + 66px); }
	.tour-about p { font-size: 16px; line-height: 1.5; margin-bottom: 10px; }
	.tour-about p:nth-of-type(n+3) { display: none; }
	.tour-story { max-height: 50vh; }
	.tour-story .tour-title { font-size: 34px; }
	.tour-body p { font-size: 16.5px; }
	.tour-rule { margin: 12px 0 12px; }
	.tour-sky { bottom: 24%; }
	.tour-master { bottom: 13%; }
}
`;function Vr(e,t,o){let n=document.createElement(e);return t&&(n.className=t),o!==void 0&&(n.innerHTML=o),n}var l0=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function xu(e,t,o){e.querySelectorAll(".tour-line").forEach((n,r)=>{n.style.transitionDelay=(t+r*o).toFixed(2)+"s"})}W5.exports=function(t){let o=/tourdebug/.test(location.search),{fps:n}=t;if(!document.querySelector("link[data-tour-font]")){let V=document.createElement("link");V.rel="stylesheet",V.href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap",V.setAttribute("data-tour-font",""),document.head.appendChild(V)}let r=Sp(),a=null;fetch("res/hand.json").then(V=>V.ok?V.json():null).then(V=>{a=V}).catch(()=>{});let i=document.createElement("style");i.textContent=uT+`
	.hand-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: normal; }
	.tour-body canvas.hand { display: block; cursor: pointer; }`,i.textContent+=`
	body.touring #museum-mobile-controls,
	body.touring .painting-plaque { display: none !important; }`,document.head.appendChild(i);let s=Vr("div","tour");s.setAttribute("role","region"),s.setAttribute("aria-label","Guided tour of the gallery. Swipe, scroll or press the arrow keys to move on.");let c=Vr("div","tour-mark",l0(pu.name)),l=Vr("button","tour-free","Explore freely");l.type="button";let f=Vr("div","tour-links",Np.icons("tour-icon"));f.insertBefore(Tp()("tour-icon"),f.firstChild),f.insertBefore(Vh().button("tour-icon"),f.firstChild.nextSibling);let u=Vr("button","tour-free tour-note",'<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4c-7 1-11.5 5.5-13 13l-1.5 3 3-1.5c7.500-1.500 12-6 13-13z"/><path d="M5.5 20L13 12.500"/></svg><span>Leave a note</span>');u.type="button",u.setAttribute("aria-label","Leave a note: go to the piano room and the confessional"),f.appendChild(u),vu&&f.appendChild(l);let h=Vr("div","tour-progress",ds.map(()=>"<i></i>").join("")),p=Vr("div","tour-hint",'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 15l6-6 6 6"></path></svg><span></span>'),v=p.querySelector("span"),d=Vr("div","tour-card tour-intro",`
		<span class="tour-line tour-kicker">A virtual gallery</span>
		<span class="tour-rule"></span>
		<h1 class="tour-line tour-title">${l0(pu.name)}</h1>
		<span class="tour-line tour-sub tour-motto">Every painting here<br>is a distance<br>I could not cross</span>`);xu(d,.4,.35);let m=pu.text.split(/\n\s*\n/).map(V=>`<p class="tour-line">${l0(V.trim())}</p>`).join(""),g=Vr("div","tour-card tour-about",`
		<span class="tour-line tour-kicker">The artist</span>
		<h2 class="tour-line tour-title">${l0(pu.title)}</h2>
		<span class="tour-rule"></span>
		${Np.line("tour-line tour-contact")}
		${m}`);xu(g,.25,.28);let y=Vr("div","tour-card tour-sky",`
		<span class="tour-line tour-sub">Follow the leaf.<br>It knows where the light goes to grieve.</span>`);xu(y,.6,.3);let b=Vr("div","tour-card tour-master","");function k(V){let de=Vr("div","tour-card tour-story",`
			<span class="tour-line tour-kicker"></span>
			<h2 class="tour-title tour-letters"></h2>
			<span class="tour-rule"></span>
			<span class="tour-line visit-row"></span>
			<div class="tour-body"></div>`),Ue=de.querySelector(".tour-title"),nt=de.querySelector(".tour-body");return de.filled=!1,de.body=nt,de.fill=()=>{let rt=V();if(!rt||de.filled)return;de.filled=!0;let Yo=rt.title||"";de.querySelector(".tour-kicker").textContent=KA(rt)||"Oil on canvas";let Cn=de.querySelector(".visit-row");Cn.innerHTML=Rp.button(rt),Cn.hidden=!Cn.innerHTML;let _r=Cn.querySelector(".visit-btn");_r&&(_r.addEventListener("click",rn=>{rn.stopPropagation(),Rp.open(rt)}),de.warm=()=>Rp.warm(rt));let jo=Ep().button(rt);jo&&(Cn.appendChild(jo),Cn.hidden=!1);let $r=0;Ue.innerHTML=Yo.split(" ").map(rn=>'<span class="tour-word">'+rn.split("").map(Co=>`<span style="transition-delay:${(.35+$r++*.045).toFixed(3)}s">${l0(Co)}</span>`).join("")+"</span>").join(" "),Ue.setAttribute("aria-label",Yo);let Jo=.35+Yo.length*.045+.2;de.querySelector(".tour-rule").style.transitionDelay=Jo.toFixed(2)+"s";let So=String(rt.description||"").split(/\n\s*\n/).filter(rn=>rn.trim());if(de.querySelector(".tour-kicker").style.transitionDelay="0.1s",a&&So.length){nt.innerHTML=So.map(Qn=>`<p class="hand-text">${l0(Qn.trim())}</p>`).join("")+'<div class="hand-wrap"><canvas class="hand" aria-hidden="true"></canvas></div>';let rn=nt.querySelector("canvas"),Co=So.map(Qn=>Qn.trim()).join(`

`),Bn=!1,kr=!1,lr=0;nt.addEventListener("wheel",()=>{Bn=!0},{passive:!0}),nt.addEventListener("touchmove",()=>{Bn=!0},{passive:!0});let an=parseFloat(getComputedStyle(nt).fontSize)||17,fr=r(rn,a,{ink:"rgba(244,236,223,0.93)",shadow:"rgba(0,0,0,0.55)",shadowBlur:7,xh:Math.max(8.5,an*.56),width:.14,speed:80,pace:.12,minDur:.022,maxTime:Qn=>3.5+Qn.length/420,seed:3+Yo.length,onPen:Qn=>{if(Bn)return;let lo=Qn-nt.clientHeight*.55;lo>nt.scrollTop+4&&(nt.scrollTop+=Math.min(16,lo-nt.scrollTop))}});rn.addEventListener("click",Qn=>{Qn.stopPropagation(),clearTimeout(lr),kr?fr.finish():(kr=!0,fr.write(Co,!0))}),de.write=()=>{if(clearTimeout(lr),Bn=!1,kr){fr.write(Co,!0);return}fr.write("",!0),lr=setTimeout(()=>{kr=!0,fr.write(Co)},Jo*.6*1e3)},de.stopWrite=()=>{clearTimeout(lr),fr.stop()};let Mr=0;window.addEventListener("resize",()=>{clearTimeout(Mr),Mr=setTimeout(()=>{kr&&de.classList.contains("on")&&fr.write(Co,!0)},250)})}else nt.innerHTML=So.map(rn=>`<p class="tour-line">${l0(rn.trim())}</p>`).join(""),nt.querySelectorAll(".tour-line").forEach((rn,Co)=>{rn.style.transitionDelay=(Jo+.3+Math.min(Co,6)*.35).toFixed(2)+"s"})},de}let w=()=>t.paintings?t.paintings():[],_=V=>w().find(de=>de.side==="corridor"&&Math.abs(de.paintingPosition[0]-V)<.5),S=k(()=>w().find(V=>V.side==="end")),G=()=>Vr("div","tour-card",""),R=k(()=>_(f0[0])),q=k(()=>_(h0[0])),T=k(()=>_(u0[0])),B=cr.map(V=>k(()=>w().find(de=>de.side===V.side&&Math.abs(de.paintingPosition[2]-V.z)<.5))),P=Vr("div","tour-card tour-endcard",`
		<span class="tour-line tour-kicker">Thank you for walking with me</span>
		<span class="tour-rule"></span>
		<span class="tour-line tour-sub">${vu?"The rest of the gallery is yours to wander.":"Swipe back to return to any painting."}</span>
		<span class="tour-line tour-sub tour-confess-line">Before you leave, the confessional is open.<br>Leave me a note; no one else will read it.</span>
		<div class="tour-line tour-end"><button type="button" class="tour-btn" data-act="confess">Leave something behind</button></div>
		${Np.line("tour-line tour-contact")}
		<div class="tour-line tour-end">
			${vu?'<button type="button" class="tour-btn" data-act="free">Walk the gallery</button>':""}
			<button type="button" class="tour-btn quiet" data-act="list">All paintings</button>
			<button type="button" class="tour-btn quiet" data-act="replay">Replay</button>
		</div>`);xu(P,.5,.35);let H=[d,g,y,b,S,G(),G(),G(),R,q,T,G(),...B,P];s.append(...H,c,f,h,p),document.body.appendChild(s);let se=D5()({root:s,avatar:t.avatar,glyphs:()=>a,onExit:()=>{ht=-1,ut&&(dt={start:E},ut=!1)}});document.body.classList.add("touring");let Z=window.matchMedia&&window.matchMedia("(pointer: fine)").matches,le=Z?"Scroll":"Swipe",ie=ds.map((V,de)=>de===0?Z?"Scroll to begin":"Swipe up to begin":de===1?le+" to follow the leaf":de===2?le+" to follow the light":de===3?le+" for its story":de===6||de===7||de===ds.length-1?"":le+" on"),ve=[0];Ip.forEach(V=>ve.push(ve[ve.length-1]+V.dur));let Qe=ve[ve.length-1],wt=210,Fe=95,st=.35,yt=1.4,Bt=.32,Zt=1,Oo=1.3,Be=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ct=2.2,pt=.7,Rt=.9,so=!0,zt=0,mt=0,ye=0,ot=-10,Ct=!1,ht=-1,Xe=0,vo=0,E=0,ro=null,Xt=Object.assign({},gu(0)),xo=ds[0].cam(0),Eo={phase:"home",pos:zc.slice(),tumble:0},un=0,wr=V=>{let de=0;for(let Ue=1;Ue<ve.length;Ue++)Math.abs(ve[Ue]-V)<Math.abs(ve[de]-V)&&(de=Ue);return de};function Hn(V){let de=H[V];de&&de.fill&&(de.fill(),de.body.scrollTop=0,de.offsetWidth),H.forEach((Ue,nt)=>{let rt=Ue.classList.contains("on");Ue.classList.toggle("on",nt===V),nt===V&&!rt&&Ue.write&&Ue.write(),nt!==V&&rt&&Ue.stopWrite&&Ue.stopWrite()}),de&&de.warm&&de.warm(),v.textContent=ie[V]||"",p.classList.toggle("on",!!ie[V])}function Ua(){H.forEach(V=>{V.stopWrite&&V.classList.contains("on")&&V.stopWrite(),V.classList.remove("on")}),p.classList.remove("on")}let Ni=null,x0=-1;function J(V){if(se.active||!so||ro)return;let de=E-ot>st;if(ot=E,de||!Ni){let Ue=0,nt=Qe;for(let rt=0;rt<ve.length;rt++)if(ve[rt]<=zt-.02&&(Ue=ve[rt]),ve[rt]>=zt+.02){nt=ve[rt];break}Ni={lo:Ue,hi:nt}}E<x0||(Ct=!1,ye=Math.max(Ni.lo,Math.min(Ni.hi,ye+V)),ye=Math.max(zt-ct,Math.min(zt+ct,ye)))}function Re(V){if(se.active||!so||ro)return;let de=Ct?ye:zt,Ue;if(V>0)Ue=ve.findIndex(nt=>nt>de+.05);else{Ue=-1;for(let nt=ve.length-1;nt>=0;nt--)if(ve[nt]<de-.05){Ue=nt;break}}Ue<0||(ye=ve[Ue],Ct=!0,ot=E)}let De=null,Ce=V=>V.stopPropagation();["touchstart","touchmove","touchend","mousedown","mouseup","click","contextmenu"].forEach(V=>s.addEventListener(V,Ce)),s.addEventListener("pointerdown",V=>{if(V.stopPropagation(),!(V.target.closest("button, a")||V.target.closest(".tour-body"))){De={x:V.clientX,y:V.clientY,lx:V.clientX,ly:V.clientY,t:performance.now(),moved:0,v:0,lt:performance.now()};try{s.setPointerCapture(V.pointerId)}catch(de){}}}),s.addEventListener("pointermove",V=>{if(!De)return;let de=V.clientX-De.lx,Ue=V.clientY-De.ly;De.lx=V.clientX,De.ly=V.clientY;let nt=Math.abs(Ue)>=Math.abs(de)?-Ue:-de;De.moved+=Math.abs(nt);let rt=performance.now(),Yo=nt/Fe;De.v=De.v*.6+Yo/Math.max(.008,(rt-De.lt)/1e3)*.4,De.lt=rt,De.moved>6&&J(Yo)});let it=V=>{let de=De;if(De=null,!!de){if(se.active){de.moved<10&&performance.now()-de.t<500?se.tap():de.y-(V?V.clientY:de.ly)>30&&se.swipe(1);return}de.moved<10&&performance.now()-de.t<500?Re(1):performance.now()-de.lt<120&&J(Math.max(-1.6,Math.min(1.6,de.v*.22)))}};s.addEventListener("pointerup",V=>{V.stopPropagation(),it(V)}),s.addEventListener("pointercancel",()=>{De=null}),s.addEventListener("wheel",V=>{if(se.active){if(V.target.closest(".conf-ui"))return;V.preventDefault(),se.wheel(V.deltaY);return}if(V.target.closest(".tour-body")){let Ue=V.target.closest(".tour-body"),nt=Ue.scrollTop+Ue.clientHeight>=Ue.scrollHeight-2&&V.deltaY>0,rt=Ue.scrollTop<=0&&V.deltaY<0;if(!nt&&!rt)return}V.preventDefault();let de=V.deltaMode===1?V.deltaY*16:V.deltaMode===2?V.deltaY*window.innerHeight:V.deltaY;J(de/wt)},{passive:!1}),window.addEventListener("keydown",V=>{if(!so||ro||document.body.classList.contains("visiting")||document.body.classList.contains("in-conservatory")||document.body.classList.contains("cons-asking"))return;if(se.active){if(V.stopImmediatePropagation(),V.target&&/TEXTAREA|INPUT|BUTTON/.test(V.target.tagName))return;se.key(V.key)&&V.preventDefault();return}let de=V.key;if(["ArrowDown","ArrowRight","PageDown"," ","Enter"].indexOf(de)>=0){if((de==="Enter"||de===" ")&&V.target&&V.target.tagName==="BUTTON")return;V.preventDefault(),V.stopImmediatePropagation(),Re(1)}else["ArrowUp","ArrowLeft","PageUp"].indexOf(de)>=0?(V.preventDefault(),V.stopImmediatePropagation(),Re(-1)):de==="Escape"?(V.preventDefault(),St()):/^[wasdzq]$/i.test(de)&&V.stopImmediatePropagation()},!0),window.addEventListener("keyup",V=>{so&&!ro&&/^(Arrow|[wasdzq]$)/i.test(V.key)&&V.stopImmediatePropagation()},!0),l.addEventListener("click",V=>{V.stopPropagation(),St()}),["mousedown","pointerdown"].forEach(V=>u.addEventListener(V,de=>de.stopPropagation())),u.addEventListener("click",V=>{V.stopPropagation(),Ot()});let Et=Qt([8.6,1.75,44.3],[-3,1.85,44.5],55,0),_t=null,ut=!1;function Ot(){if(!so||ro||se.active||_t)return;Ua(),ht=-2;let V=xo.eye;if(V[0]>.5&&V[0]<13.5&&V[2]>36&&V[2]<50){ut=!1,se.start(xo,Xt);return}_t={t:0}}P.addEventListener("click",V=>{let de=V.target.closest("button");de&&(V.stopPropagation(),de.dataset.act==="free"&&St(),de.dataset.act==="replay"&&Wt(),de.dataset.act==="list"&&Cd().show(!1),de.dataset.act==="confess"&&(Ua(),ht=-2,se.start(xo,Xt)))});let gt=[null,[la.zc-1.6,Math.PI/2],[11.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[42.5+Nc[0]-7,0],[42.5+Nc[1]-7,0],[42.5+Nc[2]-7,0],[1e3,Math.PI/2],...cr.map(V=>[V.z-1.6,V.side==="left"?-Math.PI/2:Math.PI/2]),[ps[2]-1.6,Math.PI]],jt=null,Mt=0;function St(){if(!so||ro||!vu)return;let V=wr(zt),de=gt[V];jt=V<=1?{phase:"home",pos:zc.slice()}:V>=3&&V<=6?{phase:"floor",pos:Ba.slice()}:V===11?{phase:"floor",pos:af.slice()}:V===18?{phase:"floor",pos:ps.slice()}:null,Mt=V>=12?1:0,de&&n.place&&n.place(de[0],de[1]),ro={start:E,fromCam:xo,fromLook:Object.assign({},Xt)},Ua(),s.hidden=!0,document.body.classList.remove("touring"),t.onExit&&t.onExit()}function Wt(){zt=ye=0,mt=0,Ct=!1,ht=-1,Xe=0,vo=0,Eo={phase:"home",pos:zc.slice(),tumble:0},dt={start:E}}let dt={start:-1},to=!1,_o=[],xt={prev:null,vel:[0,0,0],axis:[1,0,0],dir:null,bank:0,rock:0,spin:0,fresh:!0};function Po(V){un+=V*(Eo.phase==="floor"?0:1);let de=Eo.tumble===void 0?0:Eo.tumble,Ue=Tc.fromTranslation(_o,Eo.pos);if(Eo.phase==="home")Ue=Tc.rotateY(Ue,Ue,2.2+Math.sin(un*.9)*.15),Ue=Tc.rotateZ(Ue,Ue,-1+Math.sin(un*1.3)*.12),Ue=Tc.rotateX(Ue,Ue,.4);else if(Eo.phase==="floor")Ue=Tc.rotateY(Ue,Ue,.65),Ue=Tc.rotateX(Ue,Ue,.16);else{let nt=Eo.pos;if(xt.prev&&V>0){let pr=[nt[0]-xt.prev[0],nt[1]-xt.prev[1],nt[2]-xt.prev[2]];if(Math.hypot(pr[0],pr[1],pr[2])<1.5){let qc=Math.min(1,V*6);for(let bs=0;bs<3;bs++)xt.vel[bs]+=(pr[bs]/V-xt.vel[bs])*qc}else xt.vel=[0,0,0]}xt.prev=nt.slice();let rt=xt.vel,Yo=Math.hypot(rt[0],rt[1],rt[2]),Cn=Ie(.25,1.4,Yo),_r=Ie(.5,2,-rt[1]),jo=un*.35*(.3+de)+.65,$r=[Math.cos(jo),0,Math.sin(jo)];Yo>.001&&($r=Fo($r,Fr(rt,-1/Yo),Cn));let Jo=Math.min(1,V*4);xt.axis=Fo(xt.axis,$r,xt.fresh?1:Jo);let So=xt.axis,rn=Math.hypot(So[0],So[1],So[2])||1;So=Fr(So,1/rn);let Co=xo.eye,Bn=[Co[0]-nt[0],Co[1]-nt[1],Co[2]-nt[2]],kr=Math.hypot(Bn[0],Bn[1],Bn[2])||1,lr=qe(.6,.22,Cn),an=[Bn[0]/kr*lr,1+Bn[1]/kr*lr,Bn[2]/kr*lr],fr=So[0]*an[0]+So[1]*an[1]+So[2]*an[2];an=Op(an,Fr(So,fr));let Mr=Math.hypot(an[0],an[1],an[2])||1;an=Fr(an,1/Mr);let Qn=[So[1]*an[2]-So[2]*an[1],So[2]*an[0]-So[0]*an[2],So[0]*an[1]-So[1]*an[0]],lo=Math.hypot(rt[0],rt[2]),Ko=0;if(lo>.15&&xt.dir&&V>0){let pr=[rt[0]/lo,rt[2]/lo];Ko=(xt.dir[0]*pr[1]-xt.dir[1]*pr[0])/V,xt.dir=pr}else lo>.15&&(xt.dir=[rt[0]/lo,rt[2]/lo]);xt.bank+=(Math.max(-.8,Math.min(.8,Ko*.3))*Cn-xt.bank)*Math.min(1,V*3),xt.rock+=V*(1.5+2.4*Cn),xt.spin+=V*_r*7*(.4+de);let ua=Math.sin(xt.rock)*(.26+.45*de)*(1-.5*_r)+xt.bank+xt.spin,xs=Math.sin(xt.rock*.63+1)*(.16+.3*de)+(Eo.swing||0)*.9,Wa=Math.cos(ua),ys=Math.sin(ua),vf=no(Fr(an,Wa),Fr(Qn,ys)),Ri=no(Fr(Qn,Wa),Fr(an,-ys));Wa=Math.cos(xs),ys=Math.sin(xs);let y0=no(Fr(So,Wa),Fr(vf,ys)),Gc=no(Fr(vf,Wa),Fr(So,-ys)),Lu=Math.sin(xt.rock+1.5708)*.035*(.3+de)*(1-.5*Cn),li=no(nt,Fr(Qn,Lu)),$c=[y0[0],y0[1],y0[2],0,Gc[0],Gc[1],Gc[2],0,Ri[0],Ri[1],Ri[2],0,li[0],li[1],li[2],1];for(let pr=0;pr<16;pr++)Ue[pr]=$c[pr];xt.fresh=!1}return Eo.phase!=="fly"&&(xt.prev=null,xt.vel=[0,0,0],xt.fresh=!0,xt.spin=0,xt.bank=0,xt.dir=null),{visible:!0,model:Ue}}function ha(V){for(let de in yu)Xt[de]=V[de]!==void 0?V[de]:yu[de]}function ci(V,de){if(V<=1)return{phase:"home",pos:zc.slice(),tumble:0};let Ue=H5[V];if(Ue){let nt=Ue.amp;return{phase:"fly",pos:no(Ue.pos(),[Math.sin(de*.55)*nt[0],Math.sin(de*.8)*nt[1],(1-Math.cos(de*.45))*nt[2]]),tumble:Ue.tumble}}return{phase:"floor",pos:(V>=18?ps:V>=10?af:Ba).slice(),tumble:0}}let Jt=0,co=null;function zn(V){let de=Math.min(.1,Math.max(0,V-Jt));if(Jt=V,E=V,to||(to=!0,dt.start=V),ro)return null;if(_t&&(_t.t+=de,_t.t>=.7&&(_t=null,ut=!0,se.start(Et,Object.assign({},yu,{fade:1,fadeColor:[0,0,0]})))),se.active){let lo=se.update(de);return xo=lo.camera,ha(lo.look),o&&window.__camOverride&&(xo=window.__camOverride),o&&window.__lookOverride&&Object.assign(Xt,window.__lookOverride),{camera:xo,walker:null,door:1,look:Xt,leaf:Po(de)}}if(!Ct&&!De&&E-ot>pt){let lo=wr(ye);Math.abs(ve[lo]-ye)<Rt&&(ye=ve[lo])}let Ue=ye-zt;if(Ct){let Ko=Math.sign(Ue)*Math.min(Zt,Math.sqrt(2*Oo*Math.abs(Ue)))-mt;mt+=Math.sign(Ko)*Math.min(Math.abs(Ko),Oo*de),zt+=mt*de,(Ue>0&&zt>=ye||Ue<0&&zt<=ye||Math.abs(ye-zt)<1e-4)&&(zt=ye,mt=0,Ct=!1)}else{let lo=ZA(zt,ye,mt,Bt,de,3);zt=lo[0],mt=lo[1],Math.abs(ye-zt)<1e-4&&Math.abs(mt)<.001&&(zt=ye,mt=0)}let nt=0;for(;nt<Ip.length-1&&zt>=ve[nt+1];)nt++;let rt=Ip[nt],Yo=Xr((zt-ve[nt])/rt.dur),Cn=ds[nt],_r=ds[nt+1],jo=wr(zt);jo!==Xe&&(Xe=jo,vo=0);let $r=Math.abs(zt-ve[jo])<.02;$r&&(vo+=de);let Jo=1-Ie(0,1.2,Math.abs(zt-ve[jo])),So=rt.leaf(Yo);if(So.pos?Eo=Object.assign({},So):Eo=Object.assign({},So,{pos:So.phase==="home"?zc.slice():(nt>=10?af:Ba).slice()}),H5[jo]&&Jo>0){let lo=ci(jo,vo);Eo.pos=Fo(Eo.pos,lo.pos,Jo)}let rn=rt.walker&&(Yo>.01||nt===6)?rt.walker(Yo):null;co=rn==null?null:{x:rn,z:Fp,heading:Math.PI/2,phase:(rn-U5)/rT};let Co=rt.cam(Yo,Cn.cam(0),_r.cam(0),Eo);if(Jo>0&&vo>0){let lo=ds[jo],Ko=lo.cam(0),ua=lo.cam(vo);Co=Qt(no(Co.eye,Fr(Op(ua.eye,Ko.eye),Jo)),no(Co.target,Fr(Op(ua.target,Ko.target),Jo)),Co.fov+(ua.fov-Ko.fov)*Jo,Co.roll+(ua.roll-Ko.roll)*Jo)}if(Jo>0&&!Be){let lo=E,Ko=.006*Jo,ua=Math.sin(lo*.61)*.6+Math.sin(lo*1.37+1.3)*.4,xs=Math.sin(lo*.47+2.1)*.6+Math.sin(lo*1.13+.4)*.4,Wa=Math.sin(lo*.53+4)*.5+Math.sin(lo*.97+2.6)*.5;Co=Qt(no(Co.eye,[ua*Ko,xs*Ko*.7,Wa*Ko]),no(Co.target,[xs*Ko*1.8,ua*Ko*1.4,0]),Co.fov,Co.roll+Wa*.0012*Jo)}xo=Co;let Bn=gu(nt),kr=gu(nt+1),lr=Object.assign({},Bn,rt.look(Yo,Bn,kr,Eo,Co.eye));if(Jo>0){let lo=gu(jo);for(let Ko in lo)typeof lo[Ko]=="number"&&(lr[Ko]=qe(lr[Ko],lo[Ko],Jo))}ha(lr);let fr=$r&&Math.abs(ye-zt)<.02?jo:-1;fr!==ht&&(fr>=0&&(x0=E+yt),ht=fr,fr>=0?Hn(fr):Ua()),h.querySelectorAll("i").forEach((lo,Ko)=>lo.classList.toggle("on",Ko===jo));let Mr=ht>=0?H[ht]:null;Mr&&Mr.fill&&!Mr.filled&&(Mr.fill(),Mr.filled&&(Mr.classList.remove("on"),Mr.offsetWidth,Mr.classList.add("on")));let Qn=Xr((V-dt.start)/2.6);return Qn<1&&(Xt.fade=Math.max(Xt.fade,1-Ie(0,1,Qn)),Xt.fadeColor=[0,0,0]),o&&window.__camOverride&&(xo=window.__camOverride),o&&window.__lookOverride&&Object.assign(Xt,window.__lookOverride),{camera:xo,walker:co,door:rt.door?rt.door(Yo):nt>=12?1:0,look:_t?Object.assign(Xt,{fade:Math.max(Xt.fade||0,Xr(_t.t/.6)),fadeColor:[0,0,0]}):Xt,leaf:Po(de)}}return o&&(window.__tour={go:Re,exit:St,wind:J,confess(){Ua(),ht=-2,se.start(xo,Xt)},note:()=>Ot(),conf:se,paper:au().STATE,seek(V,de){zt=ye=ve[V]+(ve[V+1]-ve[V])*de,mt=0,Ct=!1,ot=E+1e6,dt.start=E-10,to=!0},jump(V){zt=ye=ve[V],mt=0,Ct=!1,vo=0,ot=E,dt.start=E-10,to=!0},state:()=>({current:wr(zt),scroll:+zt.toFixed(3),target:+ye.toFixed(3),shown:ht,move:Math.abs(ye-zt)>.02?{p:zt}:null,camNow:xo,leaf:Eo,look:Xt})}),{update:zn,arrive(V){let de=cr.findIndex(Ue=>Ue.slug===V);de<0||(zt=ye=ve[12+de],mt=0,Ct=!1,vo=0,ot=E,to=!0,dt.start=E-10)},get active(){return so&&!ro},handover(V){if(!ro)return null;let de=Xr((V-ro.start)/1.8);return de>=1?(so=!1,null):{from:ro.fromCam,fromLook:ro.fromLook,k:hn(de)}},restingDoor:()=>Mt,restingLeaf(){return jt?(Eo=jt,Po(0)):null},mix:d0,cam:Qt}}});var Au=t2(),ff=Td(),tv=document.documentElement.classList.contains("returning");tv&&(ff.cameFrom("home-again"),ff.shut(),setTimeout(()=>ff.open(),24e3));var ja=Ar(),ov=Cd(),hf=ja.reflection,dT=!1,lw=(e,t,o,n,r)=>n+(e-t)*(r-n)/(o-t),nv=()=>lw(window.innerWidth/window.innerHeight,16/9,9/16,1.7,Math.PI/3);navigator.userAgent.match(/(iPad)|(iPhone)|(iPod)|(android)|(webOS)/i)&&(nv=()=>lw(window.innerWidth/window.innerHeight,16/9,9/16,1.5,Math.PI/3));var fw=()=>2*Math.atan(Math.tan(nv()*.5)*window.innerHeight/window.innerWidth),pT=y2(),uf=new pT;uf.showPanel(0);dT&&document.body.appendChild(uf.dom);var Do,Dc,Eu,si,Xp,Xo;function vT(){try{let e=document.createElement("canvas"),t=e.getContext("webgl")||e.getContext("experimental-webgl");return!!(t&&t.getExtension("OES_standard_derivatives"))}catch(e){return!1}}if(!vT()){Au.finish(),tv&&ff.open();{let e=document.getElementById("door");e&&e.remove()}throw ov.show(!0),new Error("This device cannot draw the 3D gallery; showing the list instead.")}Do=b2()({extensions:["OES_element_index_uint","OES_standard_derivatives"],optionalExtensions:["EXT_texture_filter_anisotropic","WEBGL_depth_texture"],attributes:{alpha:!1,antialias:!1},pixelRatio:ja.pixelRatio});window.addEventListener("pageshow",e=>{if(!(!e.persisted||!Do._gl||!Do._gl.isContextLost())){try{sessionStorage.setItem("blink","home-again")}catch(t){}location.reload()}});location.hash==="#list"&&ov.show(!1);window.addEventListener("hashchange",()=>{location.hash==="#list"&&ov.show(!1)});Dc=sg()();var mT=h1();Eu=mT(Do,Dc,hf);si=Rx()(Do,Dc);Xp=Fx()(Do);var X5=Wx()(Do,Dc),Y5=ny()(Do),K5=iy()(Do),Q5=ky()(Do),Z5=Ty()(Do),J5=Ry()(Do),ms=Xy()(Do),Yp=j1(),hw=Yf(),gT=hl(),Kp=W1(),Su=nr(),_n=Lh(),Qp=r3(),uw=Vh(),{A:Fc}=ta();Xo=$b()(Dc,fw);var m0=Hb()(Do,ja),vs=Vb()(Do),ew=Yb()(Do),xT=Zb()(Do,ja),yT=r5()(Do,ja),tw=ji()(Do),wu=au()(Do),lf=bi(),Rc=lf(Do),Kr=Ep(),bT=Do.framebuffer({width:32,height:32,depth:!0}),wT=Do({framebuffer:bT,viewport:{x:0,y:0,width:32,height:32}}),Zp=[],dw=e=>Zp.push(e),_T=0;Kr.init({regl:Do,post:m0,warm:dw});/tourdebug/.test(location.search)&&(window.__enterCons=()=>{let e=si.interactables().find(t=>t.slug===Kr.SLUG);return e&&window.__consDebug.go(e,"cons"),!!e});/tourdebug/.test(location.search)&&(window.__storyRed=()=>{let e=si.interactables().find(t=>t.slug==="a-private-eulogy");return!!(e&&Kr.button(e))});/tourdebug/.test(location.search)&&(window.__enterRed=()=>{let e=si.interactables().find(o=>o.slug==="a-private-eulogy"),t=e&&Kr.button(e);return t&&t.click(),!!t});var Pc=e=>{let t=Kr.draw;t&&t(e)};Pc.reflect=(e,t)=>{let o=Kr.draw;o&&o.reflect(e,t)};var Ea=V5()({fps:Xo,paintings:()=>si.interactables(),avatar:ms,onExit:()=>Xo.setPaused(!1)});Xo.setPaused(!0);tv?(Ea.arrive("the-hardest-gift-i-gave"),Au.whenReady(()=>setTimeout(()=>{ff.open(),document.documentElement.classList.remove("returning")},350))):vp().open({whenReady:Au.whenReady,before:e=>Ea.arrive(e),find:e=>si.interactables().find(t=>t.slug===e),warm:e=>{Kr.button(e)},go:e=>{let t=Kr.button(e);t&&t.click()}});/tourdebug/.test(location.search)&&(window.__post=m0);var zi=[],pf=[],Sa=[7,2,1.6];Dc.viewer=Sa;var ow=Do({cull:{enable:!0,face:"back"},uniforms:{view:()=>zi,proj:()=>pf,yScale:1,mirrorOn:()=>hf?1:0,night:()=>Su.night,studioBake:()=>Kr.bake(),candleT:Do.context("time"),time:Do.context("time"),shFl0:e=>lf.flicker(e.time,0),shFl1:e=>lf.flicker(e.time,1),shFl2:e=>lf.flicker(e.time,2),shFl3:e=>lf.flicker(e.time,3)}}),nw=Do({cull:{enable:!0,face:"front"},uniforms:{yScale:-1}}),pw=document.createElement("style");pw.textContent=`

/* -----------------------------------------------------------
   PAGE
----------------------------------------------------------- */

html,
body {
	margin: 0;
	width: 100%;
	height: 100%;
	overflow: hidden;
	background: #080706;
}

canvas {
	display: block;
	width: 100vw;
	height: 100vh;
}




/* ===========================================================
   TITLE CARD (appears when you walk up to a painting)
   Plain, beige brown, see-through
=========================================================== */

.painting-plaque {
	position: fixed;
	left: 50%;
	bottom: 28px;
	z-index: 30;
	transform: translateX(-50%) translateY(10px);
	width: min(520px, calc(100vw - 30px));
	max-width: 520px;
	min-width: 0;
	box-sizing: border-box;
	padding: 14px 22px;
	border: none;
	border-radius: 4px;
	background: rgba(158,130,98,.62);
	color: #fffaf0;
	font: 500 13px/1.3 Georgia, serif;
	letter-spacing: .05em;
	text-align: center;
	cursor: pointer;
	opacity: 0;
	visibility: hidden;
	pointer-events: none;
	touch-action: manipulation;
	-webkit-tap-highlight-color: transparent;
	user-select: none;
	-webkit-user-select: none;
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	transition: opacity .28s ease, transform .28s ease, background .28s ease;
}

.painting-plaque.visible {
	opacity: 1;
	visibility: visible;
	pointer-events: auto;
	transform: translateX(-50%) translateY(0);
}

.painting-plaque:hover {
	background: rgba(170,141,107,.72);
}

.painting-plaque:active {
	transform: translateX(-50%) scale(.985);
}


/* ===========================================================
   DESCRIPTION OVERLAY
=========================================================== */

.story-overlay {
	position: fixed;
	inset: 0;
	z-index: 100;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: clamp(20px, 5vw, 70px);
	background: rgba(18,13,8,.30);
	opacity: 0;
	visibility: hidden;
	pointer-events: none;
	touch-action: auto;
	transition: opacity .38s ease, visibility 0s linear .38s;
}

.story-overlay.open {
	opacity: 1;
	visibility: visible;
	pointer-events: auto;
	transition: opacity .38s ease;
}


/* ===========================================================
   DESCRIPTION CARD
   Plain beige brown, translucent, no ornament
=========================================================== */

.story-card {
	position: relative;
	width: min(760px, 88vw);
	max-height: 82vh;
	overflow-y: auto;
	padding: 40px clamp(25px, 5vw, 56px) 44px;
	box-sizing: border-box;
	border: none;
	border-radius: 4px;
	background: rgba(150,122,92,.78);
	backdrop-filter: blur(4px);
	-webkit-backdrop-filter: blur(4px);
	box-shadow: 0 12px 40px rgba(0,0,0,.25);
	color: #fffaf0;
	transform: translateY(12px);
	transition: transform .4s ease;
	touch-action: auto;
	-webkit-overflow-scrolling: touch;
}

.story-overlay.open .story-card {
	transform: translateY(0);
}

.story-title {
	margin: 0 38px 22px 0;
	color: #ffffff;
	font: normal clamp(24px, 3vw, 36px) / 1.15 Georgia, serif;
	letter-spacing: .01em;
}

.story-meta {
	margin: 0 0 8px;
	font: 500 12px/1.4 Georgia, serif;
	letter-spacing: .26em;
	text-transform: uppercase;
	color: rgba(255,244,222,.85);
}

.story-contact {
	display: flex;
	flex-wrap: wrap;
	gap: 6px 18px;
	margin: -8px 0 18px;
	font: normal 15px/1.4 Georgia, serif;
}
.story-contact[hidden], .story-meta[hidden] { display: none; }
.story-contact a {
	display: inline-flex;
	align-items: center;
	gap: 7px;
	min-height: 32px;
	color: #fffaf0;
	text-decoration: underline;
	text-decoration-color: rgba(255,250,240,.35);
	text-underline-offset: 3px;
}

/* Instagram and email in the corner while walking freely */
.museum-links {
	position: fixed;
	top: max(12px, env(safe-area-inset-top));
	right: 14px;
	z-index: 40;
	display: flex;
	gap: 8px;
}
body.touring .museum-links { display: none; }
.museum-link {
	padding: 0;
	cursor: pointer;
	font: inherit;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 42px;
	height: 42px;
	border-radius: 50%;
	border: 1px solid rgba(255,248,235,.35);
	background: rgba(20,15,10,.32);
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	color: #fffaf0;
}

.story-body {
	margin: 0;
	white-space: pre-line;
	font: normal clamp(15px, 1.5vw, 18px) / 1.72 Georgia, serif;
	color: rgba(255,250,240,.96);
}

.story-close {
	position: absolute;
	top: 12px;
	right: 14px;
	width: 34px;
	height: 34px;
	border: 1px solid rgba(255,248,235,.40);
	border-radius: 50%;
	background: transparent;
	color: #fffaf0;
	cursor: pointer;
	font: 24px/29px Georgia, serif;
	touch-action: manipulation;
	z-index: 5;
	transition: background .2s ease;
}

.story-close:hover {
	background: rgba(255,248,235,.16);
}


/* ===========================================================
   ABOUT: the camera glides into the tree court, so the card
   sits to the right and leaves the view clear
=========================================================== */

.story-overlay.about-mode {
	justify-content: flex-end;
	background: transparent;
}

.story-overlay.about-mode .story-card {
	width: min(440px, 38vw);
	max-height: 86vh;
	transform: translateX(16px);
}

.story-overlay.about-mode.open .story-card {
	transform: translateX(0);
}


/* ===========================================================
   MOBILE
=========================================================== */

@media (max-width: 600px) {



	.painting-plaque {

		bottom: 20px;

		width:
			calc(
				100vw - 24px
			);

		max-width: none;

		min-width: 0;

		font-size: 12px;

		padding:
			13px
			16px;
	}


	.story-overlay {

		align-items:
			flex-end;

		padding:
			12px;
	}


	.story-card {

		width:
			calc(
				100vw - 24px
			);

		max-height:
			86vh;

		padding:
			36px
			22px
			32px;
	}


	.story-title {

		font-size:
			27px;

		margin-right:
			42px;
	}


	.story-body {

		font-size:
			16px;

		line-height:
			1.75;
	}


	.story-close {

		top: 10px;

		right: 10px;
	}

	.story-overlay.about-mode .story-card {
		width: calc(100vw - 24px);
		max-height: 46vh;
		transform: translateY(16px);
	}

	.story-overlay.about-mode.open .story-card {
		transform: translateY(0);
	}
}
`;document.head.appendChild(pw);var Aa=document.createElement("button");Aa.className="painting-plaque";Aa.type="button";Aa.setAttribute("aria-label","Read painting");document.body.appendChild(Aa);var Gr=document.createElement("div");Gr.className="story-overlay";Gr.innerHTML=`

	<article
		class="story-card"
		role="dialog"
		aria-modal="true"
		aria-labelledby="story-title"
	>

		<button
			class="story-close"
			type="button"
			aria-label="Close"
		>
			\xD7
		</button>

		<p class="story-meta" id="story-meta"></p>

		<h2
			class="story-title"
			id="story-title"
		></h2>

		${hw.line("story-contact")}

		<div class="visit-row story-visit"></div>

		<p
			class="story-body"
			id="story-body"
		></p>

	</article>
`;document.body.appendChild(Gr);var gs=document.createElement("div");gs.className="museum-links";gs.innerHTML=hw.icons("museum-link");gs.insertBefore(Tp()("museum-link"),gs.firstChild);gs.insertBefore(uw.button("museum-link"),gs.firstChild.nextSibling);["mousedown","pointerdown","click"].forEach(e=>gs.addEventListener(e,t=>t.stopPropagation()));document.body.appendChild(gs);var kT=Gr.querySelector("#story-title"),MT=Gr.querySelector("#story-body"),rw=Gr.querySelector("#story-meta"),ET=Gr.querySelector(".story-contact"),Ic=Gr.querySelector(".story-visit");Ic.addEventListener("click",e=>{e.target.closest(".visit-btn")&&g0&&Kp.open(g0)});var ST=Gr.querySelector(".story-close"),g0=null,Yr={p:0,target:0,last:0},vw={title:Yp.title,description:Yp.text,isAbout:!0},Ci=null;function rv(e){if(e){if(g0=e,kT.textContent=e.title||"",MT.textContent=e.description||"",rw.textContent=e.isAbout?"":gT(e),rw.hidden=!!e.isAbout,ET.hidden=!e.isAbout,Ic.innerHTML=e.isAbout?"":Kp.button(e),!e.isAbout&&e.paintingPosition){let t=Kr.button(e);t&&e.slug!==Kr.SLUG&&(t.addEventListener("click",()=>Tu()),Ic.appendChild(t))}Ic.hidden=!Ic.innerHTML,Ic.hidden||Kp.warm(e),Gr.classList.toggle("about-mode",!!e.isAbout),Gr.classList.add("open"),Yr.target=e.isAbout?1:0,Ci=e,Aa.classList.remove("visible"),Xo.setPaused(!0)}}function Tu(){Gr.classList.remove("open"),Yr.target=0,g0=null,Ci=null,Xo.setPaused(!1)}function mw(e){e&&(e.preventDefault(),e.stopPropagation()),Ci&&rv(Ci)}Aa.addEventListener("pointerup",mw,!0);Aa.addEventListener("touchend",mw,{passive:!1,capture:!0});Aa.addEventListener("click",e=>{e&&(e.preventDefault(),e.stopPropagation()),g0===null&&Ci&&rv(Ci)},!0);ST.addEventListener("click",Tu);Gr.addEventListener("click",e=>{e.target===Gr&&Tu()});window.addEventListener("keydown",e=>{e.code==="Escape"&&Gr.classList.contains("open")&&Tu()});function aw(e,t){let o=t[0],n=t[1],r=t[2];return[e[0]*o+e[4]*n+e[8]*r+e[12],e[1]*o+e[5]*n+e[9]*r+e[13],e[2]*o+e[6]*n+e[10]*r+e[14],e[3]*o+e[7]*n+e[11]*r+e[15]]}function AT(){if(g0)return;if(Ea.active){Ci=null,Aa.classList.remove("visible");return}let e=si.interactables(),t=Xo.forward[0],o=Xo.forward[2],n=Math.hypot(t,o)||1,r=null,a=1/0;for(let i of e){let s=i.paintingPosition,c=0,l=0;i.side==="left"?c=1:i.side==="right"?c=-1:i.side==="corridor"?l=1:l=-1;let f=s[0]-Xo.pos[0],u=s[2]-Xo.pos[2],h=-(f*c+u*l),p=Math.abs(f*l-u*c),v=-(t*c+o*l)/n,d=i.side==="end"?11:8,m=(i.width||2)/2;v>.9&&h>.5&&h<d&&p<m+.8&&h<a&&(r=i,a=h)}if(!r){let i=Xo.pos[0],s=Xo.pos[2];t/n>.85&&i<13.6&&s>Fc.z0-.5&&s<Fc.z1+.5&&(r=Object.assign({},vw,{plaqueTitle:Yp.name}))}r?(Ci=r,Aa.textContent=r.isAbout?"ABOUT  \xB7  "+r.plaqueTitle:"READ  \xB7  "+r.title,Aa.classList.add("visible")):(Ci=null,Aa.classList.remove("visible"))}var av=rc();function TT(){let e=ms.state;if(!e||!e.glowPos)return null;let t=aw(Xo.view(),[e.glowPos[0],e.glowPos[1]-.08,e.glowPos[2],1]),o=aw(Xo.proj(),t);return o[3]<=.05?null:[(o[0]/o[3]*.5+.5)*window.innerWidth,(.5-o[1]/o[3]*.5)*window.innerHeight,o[3]]}var Jp=null;window.addEventListener("pointerdown",e=>{Jp={x:e.clientX,y:e.clientY,t:performance.now()}},!0);window.addEventListener("pointerup",e=>{let t=Jp;if(Jp=null,!t||g0||Ea.active||!e.target||!/^(CANVAS|BODY)$/.test(e.target.tagName)||Math.hypot(e.clientX-t.x,e.clientY-t.y)>12||performance.now()-t.t>600)return;let o=TT();if(!o)return;let n=!!document.pointerLockElement,r=n?window.innerWidth/2:e.clientX,a=n?window.innerHeight/2:e.clientY,i=Math.max(e.pointerType==="touch"?60:40,260/o[2]);Math.hypot(r-o[0],a-o[1])<i&&(e.preventDefault(),e.stopPropagation(),rv(vw))},!0);function LT(e){let t=Math.min(Math.max(e-Yr.last,0),.1);Yr.last=e;let o=t/1.6;if(Yr.p=Yr.target>Yr.p?Math.min(1,Yr.p+o):Math.max(0,Yr.p-o),Yr.p<=0)return;let n=Yr.p<.5?2*Yr.p*Yr.p:1-Math.pow(-2*Yr.p+2,2)/2,r=window.innerHeight>window.innerWidth,a=ms.state,i=a&&a.hipsPos?a.hipsPos[0]:Fc.cx-1.2,s=a&&a.hipsPos?a.hipsPos[2]:Fc.zc,c=r?[i-2.3,2,s-.1]:[i-1.55,1.55,s+.3],l=r?[i+.1,.2,s-.1]:[i+.1,.7,s+.6],f=Xo.pos,u=Xo.forward,h=[f[0],f[1],f[2]],p=[f[0]+u[0],f[1]+u[1],f[2]+u[2]],v=(y,b)=>y.map((k,w)=>k+(b[w]-k)*n),d=[Fc.cx-6.2,1.7,Fc.zc],m=1-n,g=h.map((y,b)=>m*m*y+2*m*n*d[b]+n*n*c[b]);av.lookAt(Xo.view(),g,v(p,l),[0,1,0])}var i7=Kr.PREVIEW,p0={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0,glitch:0},v0=null,df=!1,_u=!1;function zT(e,t,o,n){let r=[o[0]-t[0],o[1]-t[1],o[2]-t[2]],a=Math.hypot(r[0],r[1],r[2])||1,i=[-r[2]/a,0,r[0]/a],s=Math.hypot(i[0],i[2])||1;i=[i[0]/s,0,i[2]/s];let c=Math.cos(n),l=Math.sin(n);return av.lookAt(e,t,o,[i[0]*l,c,i[2]*l])}function CT(e){let t=window.innerWidth/window.innerHeight,o=m0.shot,n=Ea.active?Ea.update(e):null,r=n?null:Ea.handover(e),a=null,i=p0;if(n){a=n.camera,i=n.look,v0=n.leaf;let s=window.__walkOverride&&/tourdebug/.test(location.search)?window.__walkOverride:n.walker||null;ms.setWalk(s),df=!!s,vs.setOpen(n.door||0)}else v0=Ea.restingLeaf(),ms.setWalk(null),df=!1,vs.setOpen(Ea.restingDoor());if(r){let s=Xo.pos,c=Xo.forward,l=Ea.cam([s[0],s[1],s[2]],[s[0]+c[0],s[1]+c[1],s[2]+c[2]],fw()*180/Math.PI,0);a=Ea.mix(r.from,l,r.k),i={};for(let f in p0)i[f]=Array.isArray(p0[f])?p0[f]:r.fromLook[f]+(p0[f]-r.fromLook[f])*r.k}if(a&&n&&(a=Qp.apply(a,e)),!(/tourdebug/.test(location.search)&&window.__camOverride)){let s=a;if(!s){let l=Xo.view(),f=l[12],u=l[13],h=l[14],p=[-(l[0]*f+l[1]*u+l[2]*h),-(l[4]*f+l[5]*u+l[6]*h),-(l[8]*f+l[9]*u+l[10]*h)];s={eye:p,target:[p[0]-l[2],p[1]-l[6],p[2]-l[10]],fov:2*Math.atan(1/Xo.proj()[5])*180/Math.PI,roll:0}}let c=Kr.update(e,s,i);c&&(ev=c.moving!==!1,a=c,i=c.look)}if(a)zT(zi,a.eye,a.target,a.roll||0),av.perspective(pf,a.fov*Math.PI/180,t,.1,700),Sa[0]=a.eye[0],Sa[1]=a.eye[1],Sa[2]=a.eye[2];else{let s=Xo.view(),c=Xo.proj();for(let h=0;h<16;h++)zi[h]=s[h],pf[h]=c[h];let l=s[12],f=s[13],u=s[14];Sa[0]=-(s[0]*l+s[1]*f+s[2]*u),Sa[1]=-(s[4]*l+s[5]*f+s[6]*u),Sa[2]=-(s[8]*l+s[9]*f+s[10]*u)}for(let s in p0)o[s]=i[s]!==void 0?i[s]:p0[s];n&&Qp.pull(o,e)}var fa={wake:[[0,-50,0,0],[0,-50,0,0],[0,-50,0,0],[0,-50,0,0]],wakeDir:[0,0,1],gust:[0,0],focus:6,aperture:0},jp=[9,9,9,9],iw=[0,0,0,0],sf=0,Up=0,Oc=null,sw=0,cw=0,cf=0;function NT(e){let t=Math.min(.1,Math.max(0,e-sw));sw=e,fa.focus=m0.shot.focus,fa.aperture=ja.post>=2?m0.shot.aperture:0;for(let i=0;i<4;i++)jp[i]+=t,fa.wake[i][3]=iw[i]*Math.exp(-jp[i]/1.1);let o=v0&&v0.visible?v0.model:null;if(o&&t>0){let i=[o[12],o[13],o[14]];if(Oc){let s=[i[0]-Oc[0],i[1]-Oc[1],i[2]-Oc[2]],c=Math.hypot(s[0],s[1],s[2]),l=c/t;if(c<1.5&&l>.12){let f=Math.min(1,t*8);for(let h=0;h<3;h++)fa.wakeDir[h]+=(s[h]/c-fa.wakeDir[h])*f;let u=Math.hypot(fa.wakeDir[0],fa.wakeDir[1],fa.wakeDir[2])||1;for(let h=0;h<3;h++)fa.wakeDir[h]/=u;if(Up+=t,Up>.14){Up=0;let h=fa.wake[sf];h[0]=i[0],h[1]=i[1],h[2]=i[2],iw[sf]=Math.min(1,(l-.12)/1.6)*.5,jp[sf]=0,sf=(sf+1)%4}}}Oc=i}else o||(Oc=null);let n=vs.openNow?vs.openNow():0,r=t>0?(n-cw)/t:0;cw=n;let a=Math.max(-1,Math.min(1,r*1.2));cf+=(a-cf)*Math.min(1,t*(Math.abs(a)>Math.abs(cf)?6:.7)),fa.gust[0]+=cf*5.5*t,fa.gust[1]=Math.abs(cf)}var Wp=0,ku=!1,Vp=0,Mu=0,ev=!0,RT=/[?&]nocap\b/.test(location.search);Do.frame(function({time:e}){if(document.body.classList.contains("visiting")){Wp=0;return}if(Vp++,_n.zone==="studio"&&!RT&&Mu>0&&e>Mu){let r=ev||!Su.settled?.03333333333333333:.041666666666666664;if(e-Mu<r-.006)return}Mu=e;let t=Math.max(1,Vp);Vp=0,uf.begin(),Su.tick(e);let o=Ea.active&&Qp.resting&&Su.settled&&(ja.isPhone||ja.scale<1||ja.level>0);if(o){if(ku=!ku,ku){uf.end();return}}else ku=!1;let n=e-Wp;if(Wp=e,ja.frame(o?n/2:n/t),hf=ja.reflection,Kr.alwaysMirror&&(hf=!0),Xo.tick({time:e}),LT(e),si.update(Xo.pos,Xo.fmouse[1],nv()),AT(),CT(e),_n.update(zi,pf,Sa),uw.listen(Sa),_u=!df&&_n.room("stair")&&(!_n.room("court")||Sa[0]<.5||Sa[2]>30),ms.setPiano(_u),NT(e),Eu.prepare(),Rc.prepare&&Rc.prepare(),Au.isOpen()&&_T++%30===5&&dw(()=>{Rc({reflected:!0}),Rc(),wu({reflected:!0,view:zi}),wu({view:zi})}),Zp.length){let r=Zp.shift();try{wT(()=>ow(r))}catch(a){}}m0.capture(arguments[0],{view:zi,proj:pf,eye:Sa},()=>{ow(()=>{hf&&_n.floor&&(_n.zone==="studio"&&Pc.reflect?Pc.reflect(()=>nw(()=>Pc({reflected:!0})),ev?2:4):nw(()=>{_n.room("studio",!0)&&Pc({reflected:!0}),_n.zone!=="studio"&&(Eu(),X5({reflected:!0}),tw(),_n.room("stair",!0)&&(Rc({reflected:!0}),wu({reflected:!0,view:zi})),_n.room("court",!0)&&J5(),(_u||_n.room("court",!0)||df)&&ms(),Xp(si.batch()),_n.room("street",!0)&&Y5(),_n.room("garden",!0)&&Q5(),_n.room("florence",!0)&&Z5(),ew(v0),vs(),K5(),vs.glass())})),_n.room("studio")&&Pc(),_n.zone!=="studio"&&(Eu(),X5(),tw(),_n.room("stair")&&(Rc(),wu({view:zi})),_n.room("court")&&J5(),(_u||_n.room("court")||df)&&ms(),Xp(si.batch()),_n.room("street")&&Y5(),_n.room("garden")&&(Q5(),yT()),_n.room("florence")&&Z5(),ew(v0),vs(),xT(fa),K5(),vs.glass())})}),m0.present(),uf.end()});})();
