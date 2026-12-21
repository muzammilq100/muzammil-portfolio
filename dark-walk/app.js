"use strict";(()=>{var ye=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var C2=ye((EL,z2)=>{"use strict";var Zi=document.getElementById("loader"),tc=Zi&&Zi.querySelector(".loader-name"),El=0,vh=0,gh=!1,f6=performance.now(),oc=.06,ec=0,Jd=0,S2=!1,h6=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function u6(e){if(!tc)return;let t=tc.offsetWidth||1,n=(t*(1.14-1.28*e)-t).toFixed(1)+"px 0";tc.style.webkitMaskPosition=n,tc.style.maskPosition=n}function A2(e){let t=Math.min(.05,Jd?(e-Jd)/1e3:.016);Jd=e;let o=gh?.75:.22+(oc-ec)*1.2;if(ec=Math.min(oc,ec+Math.max(0,o)*t),h6&&(ec=oc),u6(ec),gh&&ec>=.999){S2||(S2=!0,setTimeout(L2,650));return}requestAnimationFrame(A2)}tc&&requestAnimationFrame(A2);function E2(){let e=El?vh/Math.max(El,24):0;oc=Math.max(oc,Math.min(.9,.06+e*.84))}function L2(){Zi&&(Zi.classList.add("done"),setTimeout(()=>Zi.remove(),1400))}function e1(){gh||(gh=!0,window.__galleryReady=!0,Zi&&(oc=1,tc||L2()))}var T2=null;function d6(){clearTimeout(T2),vh>=El&&performance.now()-f6>600&&(T2=setTimeout(()=>{vh>=El&&e1()},450))}setTimeout(e1,2e4);var p6=e=>/(^|\/)(res|images)\//.test(e),mh=window.fetch.bind(window);async function m6(e,t){let o=await mh(e+".gz",t);if(!o.ok)throw new Error("no .gz");let n=new Uint8Array(await o.arrayBuffer());if(!(n[0]===31&&n[1]===139))return new Response(n);let r=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),a=await new Response(r).arrayBuffer();return new Response(a,{status:200,headers:{"Content-Type":"application/octet-stream"}})}window.fetch=function(e,t){let o=typeof e=="string"?e:e&&e.url||"";if(!p6(o))return mh(e,t);El++,E2();let n=a=>(vh++,E2(),d6(),a),r;return/\.bin$/.test(o)&&typeof DecompressionStream!="undefined"?r=m6(o,t).catch(()=>mh(e,t)):r=mh(e,t),r.then(n,a=>{throw n(),a})};z2.exports={finish:e1,isOpen:()=>!!(Zi&&!Zi.classList.contains("done"))}});var Or=ye((TL,P2)=>{"use strict";var R2=typeof navigator!="undefined"&&navigator.userAgent||"",v6=typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(any-pointer: fine)").matches,ii=/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|webOS|BlackBerry|Opera Mini|IEMobile/i.test(R2)||/Macintosh/.test(R2)&&typeof navigator!="undefined"&&navigator.maxTouchPoints>1||v6,xh=typeof window!="undefined"&&window.devicePixelRatio||1,g6=typeof location!="undefined"&&/[?&](studio|redroom)\b/.test(location.search),wo={isPhone:ii,noBake:(()=>{try{return/[?&]nobake\b/.test(location.search)}catch(e){return!1}})(),pixelRatio:g6?ii?Math.min(xh,1.25):Math.min(xh,1.5):ii?Math.min(xh,1.5):Math.min(xh,2),reflection:!ii,gardenDetail:ii?0:1,leafShare:ii?.65:1,motion:!ii,post:ii?1:2,level:ii?1:0};wo.scale=1;var x6=ii?.55:.6,Tl=0,yh=0,Al=0,Ll=0,nc=1,zl=0,bh=48,rc=null,t1=0;function y6(e){rc={fps:e,scale:wo.scale},wo.scale>.86?wo.scale=.85:wo.reflection?wo.stepDown():wo.scale>.71?wo.scale=.7:wo.stepDown()||(wo.scale=Math.max(x6,wo.scale-.1))}var N2=!0;try{/[?&]noadapt\b/.test(location.search)&&(N2=!1)}catch(e){}wo.frame=e=>{if(!N2)return;if(!(e>0)||e>1){Tl=0,yh=0;return}if(Tl+=e,yh++,Tl<.75)return;let t=yh/Tl;if(Tl=0,yh=0,zl>0&&(zl-=.75,zl<=0&&(nc=1)),rc){if(t<rc.fps*1.08&&rc.scale>wo.scale){if(++t1>=2){wo.scale=1,nc=1,zl=0,bh=Math.min(bh,t*.85),t1=0,Al=0,rc=null;return}}else t1=0;rc=null}if(t<bh){if(Ll=0,++Al>=2){if(Al=0,wo.scale>.61&&wo.climbed){nc=wo.scale-.05,zl=40,wo.scale=nc,wo.climbed=!1;return}y6(t)}}else t>Math.max(bh*1.15,55)?(Al=0,++Ll>=6&&wo.scale<nc-.001?(wo.scale=Math.min(nc,wo.scale+.05),wo.climbed=!0,Ll=0):Ll>=6&&(wo.climbed=!1)):(Al=0,Ll=0)};wo.stepDown=()=>{if(wo.reflection)wo.reflection=!1;else if(wo.gardenDetail>0||wo.motion)wo.gardenDetail=0,wo.motion=!1,wo.leafShare=Math.min(wo.leafShare,.65);else if(wo.post>0)wo.post--;else return!1;return wo.level++,!0};P2.exports=wo});var o1=ye((AL,O2)=>{"use strict";O2.exports=[{file:"IMG_20250717_102753.jpg",slug:"love-me-like-i-am-already-dead",title:"Love me like I am Already Dead",medium:"Oil on canvas",size:[61,91],description:`We live in a world soaked in hypocrisy. We\u2019re told not to \u201Cspeak ill of the dead,\u201D yet we spend lifetimes speaking ill of the living. We judge, ignore, neglect\u2014and then pretend to mourn with grace when it\u2019s too late. People say beautiful things at funerals, but only after burying a lifetime of cruelty or silence.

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
but the loneliness of having no one willing to admit it happened.`}]});var wh=ye((LL,D2)=>{"use strict";var Ir={instagram:"muzammil_qureshi",email:"muzammilqureshi100@gmail.com"},I2='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',F2='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';Ir.instagramUrl="https://instagram.com/"+Ir.instagram;Ir.mailUrl="mailto:"+Ir.email+"?subject="+encodeURIComponent("Your paintings");Ir.icons=e=>`
	<a class="${e}" href="${Ir.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram: @${Ir.instagram}" title="Instagram">${I2}</a>
	<a class="${e}" href="${Ir.mailUrl}" aria-label="Email ${Ir.email}" title="Email">${F2}</a>`;Ir.line=e=>`
	<span class="${e}">
		<a href="${Ir.instagramUrl}" target="_blank" rel="noopener">${I2}<span>@${Ir.instagram}</span></a>
		<a href="${Ir.mailUrl}">${F2}<span>${Ir.email}</span></a>
	</span>`;D2.exports=Ir});var Cl=ye((zL,G2)=>{"use strict";G2.exports=e=>{if(!e)return"";let t=[];return e.medium&&t.push(e.medium),e.size&&e.size.length===2&&t.push(e.size[0]+" \xD7 "+e.size[1]+" cm"),t.join("  \xB7  ")}});var n1=ye((CL,H2)=>{"use strict";var b6=o1(),w6=wh(),q2=Cl(),_6=Or(),Ji=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),k6=`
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
`,Fr=null;function M6(e){if(Fr){Fr.hidden=!1,requestAnimationFrame(()=>Fr.classList.add("on"));return}let t=document.createElement("style");t.textContent=k6,document.head.appendChild(t);let o=!_6.isPhone;Fr=document.createElement("div"),Fr.className="plist",Fr.setAttribute("role","region"),Fr.setAttribute("aria-label","All paintings"),Fr.innerHTML=`
		${e?"":'<button type="button" class="plist-close">Back to the gallery</button>'}
		<header class="plist-head">
			<h1>Muzammil</h1>
			<p class="plist-motto">I don\u2019t paint what happened.<br>I paint what remained<br>after it happened</p>
			${w6.line("plist-contact")}
		</header>
		${e?'<p class="plist-note">This device could not open the 3D gallery, so here are the paintings on their own.</p>':""}
		<main class="plist-grid">
			${b6.map(r=>`
			<article class="plist-item" id="${Ji(r.slug)}">
				<img loading="lazy" decoding="async" alt="${Ji(r.title)}, ${Ji(q2(r))}"
					src="images/web/${Ji(r.slug)}${o?"":"-1024"}.webp"
					onerror="this.onerror=null;this.src='images/${Ji(r.file)}'">
				<p class="plist-meta">${Ji(q2(r))}</p>
				<h2>${Ji(r.title)}</h2>
				<details><summary>Read its story</summary>
					${String(r.description).split(/\n\s*\n/).map(a=>`<p>${Ji(a.trim())}</p>`).join("")}
				</details>
			</article>`).join("")}
		</main>`,["mousedown","pointerdown","click","wheel","touchstart","touchmove","keydown"].forEach(r=>Fr.addEventListener(r,a=>a.stopPropagation(),{passive:!0}));let n=Fr.querySelector(".plist-close");n&&n.addEventListener("click",$2),document.body.appendChild(Fr),requestAnimationFrame(()=>Fr.classList.add("on"))}function $2(){Fr&&(Fr.classList.remove("on"),setTimeout(()=>{Fr.hidden=!0},500),location.hash==="#list"&&history.replaceState(null,"",location.pathname+location.search))}H2.exports={show:M6,hide:$2}});var B2=ye((r1,a1)=>{(function(e,t){typeof r1=="object"&&typeof a1!="undefined"?a1.exports=t():typeof define=="function"&&define.amd?define(t):e.Stats=t()})(r1,function(){var e=function(){function t(u){return r.appendChild(u.dom),u}function o(u){for(var h=0;h<r.children.length;h++)r.children[h].style.display=h===u?"block":"none";n=u}var n=0,r=document.createElement("div");r.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",r.addEventListener("click",function(u){u.preventDefault(),o(++n%r.children.length)},!1);var a=(performance||Date).now(),i=a,s=0,c=t(new e.Panel("FPS","#0ff","#002")),l=t(new e.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var f=t(new e.Panel("MB","#f08","#201"));return o(0),{REVISION:16,dom:r,addPanel:t,showPanel:o,begin:function(){a=(performance||Date).now()},end:function(){s++;var u=(performance||Date).now();if(l.update(u-a,200),u>i+1e3&&(c.update(1e3*s/(u-i),100),i=u,s=0,f)){var h=performance.memory;f.update(h.usedJSHeapSize/1048576,h.jsHeapSizeLimit/1048576)}return u},update:function(){a=this.end()},domElement:r,setMode:o}};return e.Panel=function(t,o,n){var r=1/0,a=0,i=Math.round,s=i(window.devicePixelRatio||1),c=80*s,l=48*s,f=3*s,u=2*s,h=3*s,p=15*s,m=74*s,d=30*s,v=document.createElement("canvas");v.width=c,v.height=l,v.style.cssText="width:80px;height:48px";var g=v.getContext("2d");return g.font="bold "+9*s+"px Helvetica,Arial,sans-serif",g.textBaseline="top",g.fillStyle=n,g.fillRect(0,0,c,l),g.fillStyle=o,g.fillText(t,f,u),g.fillRect(h,p,m,d),g.fillStyle=n,g.globalAlpha=.9,g.fillRect(h,p,m,d),{dom:v,update:function(y,b){r=Math.min(r,y),a=Math.max(a,y),g.fillStyle=n,g.globalAlpha=1,g.fillRect(0,0,c,p),g.fillStyle=o,g.fillText(i(y)+" "+t+" ("+i(r)+"-"+i(a)+")",f,u),g.drawImage(v,h+s,p,m-s,d,h,p,m-s,d),g.fillRect(h+m-s,p,s,d),g.fillStyle=n,g.globalAlpha=.9,g.fillRect(h+m-s,p,s,i((1-y/b)*d))}}},e})});var j2=ye((i1,s1)=>{(function(e,t){typeof i1=="object"&&typeof s1!="undefined"?s1.exports=t():typeof define=="function"&&define.amd?define(t):e.createREGL=t()})(i1,function(){"use strict";var e=function(x){return x instanceof Uint8Array||x instanceof Uint16Array||x instanceof Uint32Array||x instanceof Int8Array||x instanceof Int16Array||x instanceof Int32Array||x instanceof Float32Array||x instanceof Float64Array||x instanceof Uint8ClampedArray},t=function(x,T){for(var P=Object.keys(T),ne=0;ne<P.length;++ne)x[P[ne]]=T[P[ne]];return x},o=`
`;function n(x){return typeof atob!="undefined"?atob(x):"base64:"+x}function r(x){var T=new Error("(regl) "+x);throw console.error(T),T}function a(x,T){x||r(T)}function i(x){return x?": "+x:""}function s(x,T,P){x in T||r("unknown parameter ("+x+")"+i(P)+". possible values: "+Object.keys(T).join())}function c(x,T){e(x)||r("invalid parameter type"+i(T)+". must be a typed array")}function l(x,T){switch(T){case"number":return typeof x=="number";case"object":return typeof x=="object";case"string":return typeof x=="string";case"boolean":return typeof x=="boolean";case"function":return typeof x=="function";case"undefined":return typeof x=="undefined";case"symbol":return typeof x=="symbol"}}function f(x,T,P){l(x,T)||r("invalid parameter type"+i(P)+". expected "+T+", got "+typeof x)}function u(x,T){x>=0&&(x|0)===x||r("invalid parameter type, ("+x+")"+i(T)+". must be a nonnegative integer")}function h(x,T,P){T.indexOf(x)<0&&r("invalid value"+i(P)+". must be one of: "+T)}var p=["gl","canvas","container","attributes","pixelRatio","extensions","optionalExtensions","profile","onDone"];function m(x){Object.keys(x).forEach(function(T){p.indexOf(T)<0&&r('invalid regl constructor argument "'+T+'". must be one of '+p)})}function d(x,T){for(x=x+"";x.length<T;)x=" "+x;return x}function v(){this.name="unknown",this.lines=[],this.index={},this.hasErrors=!1}function g(x,T){this.number=x,this.line=T,this.errors=[]}function y(x,T,P){this.file=x,this.line=T,this.message=P}function b(){var x=new Error,T=(x.stack||x).toString(),P=/compileProcedure.*\n\s*at.*\((.*)\)/.exec(T);if(P)return P[1];var ne=/compileProcedure.*\n\s*at\s+(.*)(\n|$)/.exec(T);return ne?ne[1]:"unknown"}function k(){var x=new Error,T=(x.stack||x).toString(),P=/at REGLCommand.*\n\s+at.*\((.*)\)/.exec(T);if(P)return P[1];var ne=/at REGLCommand.*\n\s+at\s+(.*)\n/.exec(T);return ne?ne[1]:"unknown"}function w(x,T){var P=x.split(`
`),ne=1,pe=0,te={unknown:new v,0:new v};te.unknown.name=te[0].name=T||b(),te.unknown.lines.push(new g(0,""));for(var ce=0;ce<P.length;++ce){var Te=P[ce],ze=/^\s*#\s*(\w+)\s+(.+)\s*$/.exec(Te);if(ze)switch(ze[1]){case"line":var Pe=/(\d+)(\s+\d+)?/.exec(ze[2]);Pe&&(ne=Pe[1]|0,Pe[2]&&(pe=Pe[2]|0,pe in te||(te[pe]=new v)));break;case"define":var Ce=/SHADER_NAME(_B64)?\s+(.*)$/.exec(ze[2]);Ce&&(te[pe].name=Ce[1]?n(Ce[2]):Ce[2]);break}te[pe].lines.push(new g(ne++,Te))}return Object.keys(te).forEach(function(Ie){var Ue=te[Ie];Ue.lines.forEach(function(Ae){Ue.index[Ae.number]=Ae})}),te}function _(x){var T=[];return x.split(`
`).forEach(function(P){if(!(P.length<5)){var ne=/^ERROR:\s+(\d+):(\d+):\s*(.*)$/.exec(P);ne?T.push(new y(ne[1]|0,ne[2]|0,ne[3].trim())):P.length>0&&T.push(new y("unknown",0,P))}}),T}function E(x,T){T.forEach(function(P){var ne=x[P.file];if(ne){var pe=ne.index[P.line];if(pe){pe.errors.push(P),ne.hasErrors=!0;return}}x.unknown.hasErrors=!0,x.unknown.lines[0].errors.push(P)})}function F(x,T,P,ne,pe){if(!x.getShaderParameter(T,x.COMPILE_STATUS)){var te=x.getShaderInfoLog(T),ce=ne===x.FRAGMENT_SHADER?"fragment":"vertex";se(P,"string",ce+" shader source must be a string",pe);var Te=w(P,pe),ze=_(te);E(Te,ze),Object.keys(Te).forEach(function(Pe){var Ce=Te[Pe];if(!Ce.hasErrors)return;var Ie=[""],Ue=[""];function Ae(De,Y){Ie.push(De),Ue.push(Y||"")}Ae("file number "+Pe+": "+Ce.name+`
`,"color:red;text-decoration:underline;font-weight:bold"),Ce.lines.forEach(function(De){if(De.errors.length>0){Ae(d(De.number,4)+"|  ","background-color:yellow; font-weight:bold"),Ae(De.line+o,"color:red; background-color:yellow; font-weight:bold");var Y=0;De.errors.forEach(function(le){var Ne=le.message,Xe=/^\s*'(.*)'\s*:\s*(.*)$/.exec(Ne);if(Xe){var _e=Xe[1];switch(Ne=Xe[2],_e){case"assign":_e="=";break}Y=Math.max(De.line.indexOf(_e,Y),0)}else Y=0;Ae(d("| ",6)),Ae(d("^^^",Y+3)+o,"font-weight:bold"),Ae(d("| ",6)),Ae(Ne+o,"font-weight:bold")}),Ae(d("| ",6)+o)}else Ae(d(De.number,4)+"|  "),Ae(De.line+o,"color:red")}),typeof document!="undefined"&&!window.chrome?(Ue[0]=Ie.join("%c"),console.log.apply(console,Ue)):console.log(Ie.join(""))}),a.raise("Error compiling "+ce+" shader, "+Te[0].name)}}function N(x,T,P,ne,pe){if(!x.getProgramParameter(T,x.LINK_STATUS)){var te=x.getProgramInfoLog(T),ce=w(P,pe),Te=w(ne,pe),ze='Error linking program with vertex shader, "'+Te[0].name+'", and fragment shader "'+ce[0].name+'"';typeof document!="undefined"?console.log("%c"+ze+o+"%c"+te,"color:red;text-decoration:underline;font-weight:bold","color:red"):console.log(ze+o+te),a.raise(ze)}}function H(x){x._commandRef=b()}function A(x,T,P,ne){H(x);function pe(ze){return ze?ne.id(ze):0}x._fragId=pe(x.static.frag),x._vertId=pe(x.static.vert);function te(ze,Pe){Object.keys(Pe).forEach(function(Ce){ze[ne.id(Ce)]=!0})}var ce=x._uniformSet={};te(ce,T.static),te(ce,T.dynamic);var Te=x._attributeSet={};te(Te,P.static),te(Te,P.dynamic),x._hasCount="count"in x.static||"count"in x.dynamic||"elements"in x.static||"elements"in x.dynamic}function q(x,T){var P=k();r(x+" in command "+(T||b())+(P==="unknown"?"":" called from "+P))}function O(x,T,P){x||q(T,P||b())}function B(x,T,P,ne){x in T||q("unknown parameter ("+x+")"+i(P)+". possible values: "+Object.keys(T).join(),ne||b())}function se(x,T,P,ne){l(x,T)||q("invalid parameter type"+i(P)+". expected "+T+", got "+typeof x,ne||b())}function J(x){x()}function ue(x,T,P){x.texture?h(x.texture._texture.internalformat,T,"unsupported texture format for attachment"):h(x.renderbuffer._renderbuffer.format,P,"unsupported renderbuffer format for attachment")}var ie=33071,ve=9728,K=9984,he=9985,re=9986,Se=9987,Ee=5120,lt=5121,ut=5122,Ut=5123,qe=5124,rt=5125,ft=5126,Ot=32819,ho=32820,Rt=33635,wt=34042,we=36193,et={};et[Ee]=et[lt]=1,et[ut]=et[Ut]=et[we]=et[Rt]=et[Ot]=et[ho]=2,et[qe]=et[rt]=et[ft]=et[wt]=4;function It(x,T){return x===ho||x===Ot||x===Rt?2:x===wt?4:et[x]*T}function xt(x){return!(x&x-1)&&!!x}function tt(x,T,P){var ne,pe=T.width,te=T.height,ce=T.channels;a(pe>0&&pe<=P.maxTextureSize&&te>0&&te<=P.maxTextureSize,"invalid texture shape"),(x.wrapS!==ie||x.wrapT!==ie)&&a(xt(pe)&&xt(te),"incompatible wrap mode for texture, both width and height must be power of 2"),T.mipmask===1?pe!==1&&te!==1&&a(x.minFilter!==K&&x.minFilter!==re&&x.minFilter!==he&&x.minFilter!==Se,"min filter requires mipmap"):(a(xt(pe)&&xt(te),"texture must be a square power of 2 to support mipmapping"),a(T.mipmask===(pe<<1)-1,"missing or incomplete mipmap data")),T.type===ft&&(P.extensions.indexOf("oes_texture_float_linear")<0&&a(x.minFilter===ve&&x.magFilter===ve,"filter not supported, must enable oes_texture_float_linear"),a(!x.genMipmaps,"mipmap generation not supported with float textures"));var Te=T.images;for(ne=0;ne<16;++ne)if(Te[ne]){var ze=pe>>ne,Pe=te>>ne;a(T.mipmask&1<<ne,"missing mipmap data");var Ce=Te[ne];if(a(Ce.width===ze&&Ce.height===Pe,"invalid shape for mip images"),a(Ce.format===T.format&&Ce.internalformat===T.internalformat&&Ce.type===T.type,"incompatible type for mip image"),!Ce.compressed)if(Ce.data){var Ie=Math.ceil(It(Ce.type,ce)*ze/Ce.unpackAlignment)*Ce.unpackAlignment;a(Ce.data.byteLength===Ie*Pe,"invalid data for image, buffer size is inconsistent with image format")}else Ce.element||Ce.copy}else x.genMipmaps||a((T.mipmask&1<<ne)===0,"extra mipmap data");T.compressed&&a(!x.genMipmaps,"mipmap generation for compressed images not supported")}function ko(x,T,P,ne){var pe=x.width,te=x.height,ce=x.channels;a(pe>0&&pe<=ne.maxTextureSize&&te>0&&te<=ne.maxTextureSize,"invalid texture shape"),a(pe===te,"cube map must be square"),a(T.wrapS===ie&&T.wrapT===ie,"wrap mode not supported by cube map");for(var Te=0;Te<P.length;++Te){var ze=P[Te];a(ze.width===pe&&ze.height===te,"inconsistent cube map face shape"),T.genMipmaps&&(a(!ze.compressed,"can not generate mipmap for compressed textures"),a(ze.mipmask===1,"can not specify mipmaps and generate mipmaps"));for(var Pe=ze.images,Ce=0;Ce<16;++Ce){var Ie=Pe[Ce];if(Ie){var Ue=pe>>Ce,Ae=te>>Ce;a(ze.mipmask&1<<Ce,"missing mipmap data"),a(Ie.width===Ue&&Ie.height===Ae,"invalid shape for mip images"),a(Ie.format===x.format&&Ie.internalformat===x.internalformat&&Ie.type===x.type,"incompatible type for mip image"),Ie.compressed||(Ie.data?a(Ie.data.byteLength===Ue*Ae*Math.max(It(Ie.type,ce),Ie.unpackAlignment),"invalid data for image, buffer size is inconsistent with image format"):Ie.element||Ie.copy)}}}}var S=t(a,{optional:J,raise:r,commandRaise:q,command:O,parameter:s,commandParameter:B,constructor:m,type:f,commandType:se,isTypedArray:c,nni:u,oneOf:h,shaderError:F,linkError:N,callSite:k,saveCommandRef:H,saveDrawInfo:A,framebufferFormat:ue,guessCommand:b,texture2D:tt,textureCube:ko}),co=0,Jt=0,Mo=5,Ro=6;function xn(x,T){this.id=co++,this.type=x,this.data=T}function Lr(x){return x.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function Kn(x){if(x.length===0)return[];var T=x.charAt(0),P=x.charAt(x.length-1);if(x.length>1&&T===P&&(T==='"'||T==="'"))return['"'+Lr(x.substr(1,x.length-2))+'"'];var ne=/\[(false|true|null|\d+|'[^']*'|"[^"]*")\]/.exec(x);if(ne)return Kn(x.substr(0,ne.index)).concat(Kn(ne[1])).concat(Kn(x.substr(ne.index+ne[0].length)));var pe=x.split(".");if(pe.length===1)return['"'+Lr(x)+'"'];for(var te=[],ce=0;ce<pe.length;++ce)te=te.concat(Kn(pe[ce]));return te}function ti(x){return"["+Kn(x).join("][")+"]"}function Ui(x,T){return new xn(x,ti(T+""))}function I0(x){return typeof x=="function"&&!x._reglType||x instanceof xn}function ee(x,T){if(typeof x=="function")return new xn(Jt,x);if(typeof x=="number"||typeof x=="boolean")return new xn(Mo,x);if(Array.isArray(x))return new xn(Ro,x.map((P,ne)=>ee(P,T+"["+ne+"]")));if(x instanceof xn)return x;S(!1,"invalid option type in uniform "+T)}var Ge={DynamicVariable:xn,define:Ui,isDynamic:I0,unbox:ee,accessor:ti},je={next:typeof requestAnimationFrame=="function"?function(x){return requestAnimationFrame(x)}:function(x){return setTimeout(x,16)},cancel:typeof cancelAnimationFrame=="function"?function(x){return cancelAnimationFrame(x)}:clearTimeout},Fe=typeof performance!="undefined"&&performance.now?function(){return performance.now()}:function(){return+new Date};function mt(){var x={"":0},T=[""];return{id:function(P){var ne=x[P];return ne||(ne=x[P]=T.length,T.push(P),ne)},str:function(P){return T[P]}}}function Lt(x,T,P){var ne=document.createElement("canvas");t(ne.style,{border:0,margin:0,padding:0,top:0,left:0}),x.appendChild(ne),x===document.body&&(ne.style.position="absolute",t(x.style,{margin:0,padding:0}));function pe(){var Te=window.innerWidth,ze=window.innerHeight;if(x!==document.body){var Pe=x.getBoundingClientRect();Te=Pe.right-Pe.left,ze=Pe.bottom-Pe.top}ne.width=P*Te,ne.height=P*ze,t(ne.style,{width:Te+"px",height:ze+"px"})}var te;x!==document.body&&typeof ResizeObserver=="function"?(te=new ResizeObserver(function(){setTimeout(pe)}),te.observe(x)):window.addEventListener("resize",pe,!1);function ce(){te?te.disconnect():window.removeEventListener("resize",pe),x.removeChild(ne)}return pe(),{canvas:ne,onDestroy:ce}}function Et(x,T){function P(ne){try{return x.getContext(ne,T)}catch(pe){return null}}return P("webgl")||P("experimental-webgl")||P("webgl-experimental")}function yt(x){return typeof x.nodeName=="string"&&typeof x.appendChild=="function"&&typeof x.getBoundingClientRect=="function"}function Gt(x){return typeof x.drawArrays=="function"||typeof x.drawElements=="function"}function kt(x){return typeof x=="string"?x.split():(S(Array.isArray(x),"invalid extension array"),x)}function Xt(x){return typeof x=="string"?(S(typeof document!="undefined","not supported outside of DOM"),document.querySelector(x)):x}function At(x){var T=x||{},P,ne,pe,te,ce={},Te=[],ze=[],Pe=typeof window=="undefined"?1:window.devicePixelRatio,Ce=!1,Ie=function(De){De&&S.raise(De)},Ue=function(){};if(typeof T=="string"?(S(typeof document!="undefined","selector queries only supported in DOM enviroments"),P=document.querySelector(T),S(P,"invalid query string for element")):typeof T=="object"?yt(T)?P=T:Gt(T)?(te=T,pe=te.canvas):(S.constructor(T),"gl"in T?te=T.gl:"canvas"in T?pe=Xt(T.canvas):"container"in T&&(ne=Xt(T.container)),"attributes"in T&&(ce=T.attributes,S.type(ce,"object","invalid context attributes")),"extensions"in T&&(Te=kt(T.extensions)),"optionalExtensions"in T&&(ze=kt(T.optionalExtensions)),"onDone"in T&&(S.type(T.onDone,"function","invalid or missing onDone callback"),Ie=T.onDone),"profile"in T&&(Ce=!!T.profile),"pixelRatio"in T&&(Pe=+T.pixelRatio,S(Pe>0,"invalid pixel ratio"))):S.raise("invalid arguments to regl"),P&&(P.nodeName.toLowerCase()==="canvas"?pe=P:ne=P),!te){if(!pe){S(typeof document!="undefined","must manually specify webgl context outside of DOM environments");var Ae=Lt(ne||document.body,Ie,Pe);if(!Ae)return null;pe=Ae.canvas,Ue=Ae.onDestroy}ce.premultipliedAlpha===void 0&&(ce.premultipliedAlpha=!0),te=Et(pe,ce)}return te?{gl:te,canvas:pe,container:ne,extensions:Te,optionalExtensions:ze,pixelRatio:Pe,profile:Ce,onDone:Ie,onDestroy:Ue}:(Ue(),Ie("webgl not supported, try upgrading your browser or graphics drivers http://get.webgl.org"),null)}function zt(x,T){var P={};function ne(ce){S.type(ce,"string","extension name must be string");var Te=ce.toLowerCase(),ze;try{ze=P[Te]=x.getExtension(Te)}catch(Pe){}return!!ze}for(var pe=0;pe<T.extensions.length;++pe){var te=T.extensions[pe];if(!ne(te))return T.onDestroy(),T.onDone('"'+te+'" extension is not supported by the current WebGL context, try upgrading your system or a different browser'),null}return T.optionalExtensions.forEach(ne),{extensions:P,restore:function(){Object.keys(P).forEach(function(ce){if(P[ce]&&!ne(ce))throw new Error("(regl): error restoring extension "+ce)})}}}function Qt(x,T){for(var P=Array(x),ne=0;ne<x;++ne)P[ne]=T(ne);return P}var bt=5120,lo=5121,Lo=5122,Mt=5123,qo=5124,xa=5125,gi=5126;function ro(x){for(var T=16;T<=1<<28;T*=16)if(x<=T)return T;return 0}function vo(x){var T,P;return T=(x>65535)<<4,x>>>=T,P=(x>255)<<3,x>>>=P,T|=P,P=(x>15)<<2,x>>>=P,T|=P,P=(x>3)<<1,x>>>=P,T|=P,T|x>>1}function Dn(){var x=Qt(8,function(){return[]});function T(te){var ce=ro(te),Te=x[vo(ce)>>2];return Te.length>0?Te.pop():new ArrayBuffer(ce)}function P(te){x[vo(te.byteLength)>>2].push(te)}function ne(te,ce){var Te=null;switch(te){case bt:Te=new Int8Array(T(ce),0,ce);break;case lo:Te=new Uint8Array(T(ce),0,ce);break;case Lo:Te=new Int16Array(T(2*ce),0,ce);break;case Mt:Te=new Uint16Array(T(2*ce),0,ce);break;case qo:Te=new Int32Array(T(4*ce),0,ce);break;case xa:Te=new Uint32Array(T(4*ce),0,ce);break;case gi:Te=new Float32Array(T(4*ce),0,ce);break;default:return null}return Te.length!==ce?Te.subarray(0,ce):Te}function pe(te){P(te.buffer)}return{alloc:T,free:P,allocType:ne,freeType:pe}}var V=Dn();V.zero=Dn();var ge=3408,Ke=3410,ht=3411,dt=3412,rn=3413,yn=3414,zr=3415,Zo=33901,Cr=33902,bn=3379,Fo=3386,Rr=34921,So=36347,un=36348,Yr=35661,ar=35660,Jo=34930,Ia=36349,Gn=34076,Fa=34024,eo=7936,jo=7937,ya=7938,Ps=35724,oi=34047,Os=36063,qf=34852,Wi=3553,F0=34067,sl=34069,ad=33984,xi=6408,cl=5126,_r=5121,ll=36160,Is=36053,Ww=36064,Vw=16384,Yw=function(x,T){var P=1;T.ext_texture_filter_anisotropic&&(P=x.getParameter(oi));var ne=1,pe=1;T.webgl_draw_buffers&&(ne=x.getParameter(qf),pe=x.getParameter(Os));var te=!!T.oes_texture_float;if(te){var ce=x.createTexture();x.bindTexture(Wi,ce),x.texImage2D(Wi,0,xi,1,1,0,xi,cl,null);var Te=x.createFramebuffer();if(x.bindFramebuffer(ll,Te),x.framebufferTexture2D(ll,Ww,Wi,ce,0),x.bindTexture(Wi,null),x.checkFramebufferStatus(ll)!==Is)te=!1;else{x.viewport(0,0,1,1),x.clearColor(1,0,0,1),x.clear(Vw);var ze=V.allocType(cl,4);x.readPixels(0,0,1,1,xi,cl,ze),x.getError()?te=!1:(x.deleteFramebuffer(Te),x.deleteTexture(ce),te=ze[0]===1),V.freeType(ze)}}var Pe=typeof navigator!="undefined"&&(/MSIE/.test(navigator.userAgent)||/Trident\//.test(navigator.appVersion)||/Edge/.test(navigator.userAgent)),Ce=!0;if(!Pe){var Ie=x.createTexture(),Ue=V.allocType(_r,36);x.activeTexture(ad),x.bindTexture(F0,Ie),x.texImage2D(sl,0,xi,3,3,0,xi,_r,Ue),V.freeType(Ue),x.bindTexture(F0,null),x.deleteTexture(Ie),Ce=!x.getError()}return{colorBits:[x.getParameter(Ke),x.getParameter(ht),x.getParameter(dt),x.getParameter(rn)],depthBits:x.getParameter(yn),stencilBits:x.getParameter(zr),subpixelBits:x.getParameter(ge),extensions:Object.keys(T).filter(function(Ae){return!!T[Ae]}),maxAnisotropic:P,maxDrawbuffers:ne,maxColorAttachments:pe,pointSizeDims:x.getParameter(Zo),lineWidthDims:x.getParameter(Cr),maxViewportDims:x.getParameter(Fo),maxCombinedTextureUnits:x.getParameter(Yr),maxCubeMapSize:x.getParameter(Gn),maxRenderbufferSize:x.getParameter(Fa),maxTextureUnits:x.getParameter(Jo),maxTextureSize:x.getParameter(bn),maxAttributes:x.getParameter(Rr),maxVertexUniforms:x.getParameter(So),maxVertexTextureUnits:x.getParameter(ar),maxVaryingVectors:x.getParameter(un),maxFragmentUniforms:x.getParameter(Ia),glsl:x.getParameter(Ps),renderer:x.getParameter(jo),vendor:x.getParameter(eo),version:x.getParameter(ya),readFloat:te,npotTextureCube:Ce}};function Da(x){return!!x&&typeof x=="object"&&Array.isArray(x.shape)&&Array.isArray(x.stride)&&typeof x.offset=="number"&&x.shape.length===x.stride.length&&(Array.isArray(x.data)||e(x.data))}var ra=function(x){return Object.keys(x).map(function(T){return x[T]})},$f={shape:Zw,flatten:Qw};function Xw(x,T,P){for(var ne=0;ne<T;++ne)P[ne]=x[ne]}function Kw(x,T,P,ne){for(var pe=0,te=0;te<T;++te)for(var ce=x[te],Te=0;Te<P;++Te)ne[pe++]=ce[Te]}function Fm(x,T,P,ne,pe,te){for(var ce=te,Te=0;Te<T;++Te)for(var ze=x[Te],Pe=0;Pe<P;++Pe)for(var Ce=ze[Pe],Ie=0;Ie<ne;++Ie)pe[ce++]=Ce[Ie]}function Dm(x,T,P,ne,pe){for(var te=1,ce=P+1;ce<T.length;++ce)te*=T[ce];var Te=T[P];if(T.length-P===4){var ze=T[P+1],Pe=T[P+2],Ce=T[P+3];for(ce=0;ce<Te;++ce)Fm(x[ce],ze,Pe,Ce,ne,pe),pe+=te}else for(ce=0;ce<Te;++ce)Dm(x[ce],T,P+1,ne,pe),pe+=te}function Qw(x,T,P,ne){var pe=1;if(T.length)for(var te=0;te<T.length;++te)pe*=T[te];else pe=0;var ce=ne||V.allocType(P,pe);switch(T.length){case 0:break;case 1:Xw(x,T[0],ce);break;case 2:Kw(x,T[0],T[1],ce);break;case 3:Fm(x,T[0],T[1],T[2],ce,0);break;default:Dm(x,T,0,ce,0)}return ce}function Zw(x){for(var T=[],P=x;P.length;P=P[0])T.push(P.length);return T}var id={"[object Int8Array]":5120,"[object Int16Array]":5122,"[object Int32Array]":5124,"[object Uint8Array]":5121,"[object Uint8ClampedArray]":5121,"[object Uint16Array]":5123,"[object Uint32Array]":5125,"[object Float32Array]":5126,"[object Float64Array]":5121,"[object ArrayBuffer]":5121},Jw=5120,e4=5122,t4=5124,o4=5121,n4=5123,r4=5125,a4=5126,i4=5126,Fs={int8:Jw,int16:e4,int32:t4,uint8:o4,uint16:n4,uint32:r4,float:a4,float32:i4},s4=35048,c4=35040,Hf={dynamic:s4,stream:c4,static:35044},sd=$f.flatten,Gm=$f.shape,qm=35044,l4=35040,cd=5121,ld=5126,Vi=[];Vi[5120]=1,Vi[5122]=2,Vi[5124]=4,Vi[5121]=1,Vi[5123]=2,Vi[5125]=4,Vi[5126]=4;function Bf(x){return id[Object.prototype.toString.call(x)]|0}function $m(x,T){for(var P=0;P<T.length;++P)x[P]=T[P]}function Hm(x,T,P,ne,pe,te,ce){for(var Te=0,ze=0;ze<P;++ze)for(var Pe=0;Pe<ne;++Pe)x[Te++]=T[pe*ze+te*Pe+ce]}function f4(x,T,P,ne){var pe=0,te={};function ce(Y){this.id=pe++,this.buffer=x.createBuffer(),this.type=Y,this.usage=qm,this.byteLength=0,this.dimension=1,this.dtype=cd,this.persistentData=null,P.profile&&(this.stats={size:0})}ce.prototype.bind=function(){x.bindBuffer(this.type,this.buffer)},ce.prototype.destroy=function(){Ue(this)};var Te=[];function ze(Y,le){var Ne=Te.pop();return Ne||(Ne=new ce(Y)),Ne.bind(),Ie(Ne,le,l4,0,1,!1),Ne}function Pe(Y){Te.push(Y)}function Ce(Y,le,Ne){Y.byteLength=le.byteLength,x.bufferData(Y.type,le,Ne)}function Ie(Y,le,Ne,Xe,_e,Ze){var Me;if(Y.usage=Ne,Array.isArray(le)){if(Y.dtype=Xe||ld,le.length>0){var $e;if(Array.isArray(le[0])){Me=Gm(le);for(var ke=1,He=1;He<Me.length;++He)ke*=Me[He];Y.dimension=ke,$e=sd(le,Me,Y.dtype),Ce(Y,$e,Ne),Ze?Y.persistentData=$e:V.freeType($e)}else if(typeof le[0]=="number"){Y.dimension=_e;var _t=V.allocType(Y.dtype,le.length);$m(_t,le),Ce(Y,_t,Ne),Ze?Y.persistentData=_t:V.freeType(_t)}else e(le[0])?(Y.dimension=le[0].length,Y.dtype=Xe||Bf(le[0])||ld,$e=sd(le,[le.length,le[0].length],Y.dtype),Ce(Y,$e,Ne),Ze?Y.persistentData=$e:V.freeType($e)):S.raise("invalid buffer data")}}else if(e(le))Y.dtype=Xe||Bf(le),Y.dimension=_e,Ce(Y,le,Ne),Ze&&(Y.persistentData=new Uint8Array(new Uint8Array(le.buffer)));else if(Da(le)){Me=le.shape;var Dt=le.stride,We=le.offset,Oe=0,xe=0,Nt=0,Wt=0;Me.length===1?(Oe=Me[0],xe=1,Nt=Dt[0],Wt=0):Me.length===2?(Oe=Me[0],xe=Me[1],Nt=Dt[0],Wt=Dt[1]):S.raise("invalid shape"),Y.dtype=Xe||Bf(le.data)||ld,Y.dimension=xe;var at=V.allocType(Y.dtype,Oe*xe);Hm(at,le.data,Oe,xe,Nt,Wt,We),Ce(Y,at,Ne),Ze?Y.persistentData=at:V.freeType(at)}else le instanceof ArrayBuffer?(Y.dtype=cd,Y.dimension=_e,Ce(Y,le,Ne),Ze&&(Y.persistentData=new Uint8Array(new Uint8Array(le)))):S.raise("invalid buffer data")}function Ue(Y){T.bufferCount--,ne(Y);var le=Y.buffer;S(le,"buffer must not be deleted already"),x.deleteBuffer(le),Y.buffer=null,delete te[Y.id]}function Ae(Y,le,Ne,Xe){T.bufferCount++;var _e=new ce(le);te[_e.id]=_e;function Ze(ke){var He=qm,_t=null,Dt=0,We=0,Oe=1;return Array.isArray(ke)||e(ke)||Da(ke)||ke instanceof ArrayBuffer?_t=ke:typeof ke=="number"?Dt=ke|0:ke&&(S.type(ke,"object","buffer arguments must be an object, a number or an array"),"data"in ke&&(S(_t===null||Array.isArray(_t)||e(_t)||Da(_t),"invalid data for buffer"),_t=ke.data),"usage"in ke&&(S.parameter(ke.usage,Hf,"invalid buffer usage"),He=Hf[ke.usage]),"type"in ke&&(S.parameter(ke.type,Fs,"invalid buffer type"),We=Fs[ke.type]),"dimension"in ke&&(S.type(ke.dimension,"number","invalid dimension"),Oe=ke.dimension|0),"length"in ke&&(S.nni(Dt,"buffer length must be a nonnegative integer"),Dt=ke.length|0)),_e.bind(),_t?Ie(_e,_t,He,We,Oe,Xe):(Dt&&x.bufferData(_e.type,Dt,He),_e.dtype=We||cd,_e.usage=He,_e.dimension=Oe,_e.byteLength=Dt),P.profile&&(_e.stats.size=_e.byteLength*Vi[_e.dtype]),Ze}function Me(ke,He){S(He+ke.byteLength<=_e.byteLength,"invalid buffer subdata call, buffer is too small.  Can't write data of size "+ke.byteLength+" starting from offset "+He+" to a buffer of size "+_e.byteLength),x.bufferSubData(_e.type,He,ke)}function $e(ke,He){var _t=(He||0)|0,Dt;if(_e.bind(),e(ke)||ke instanceof ArrayBuffer)Me(ke,_t);else if(Array.isArray(ke)){if(ke.length>0)if(typeof ke[0]=="number"){var We=V.allocType(_e.dtype,ke.length);$m(We,ke),Me(We,_t),V.freeType(We)}else if(Array.isArray(ke[0])||e(ke[0])){Dt=Gm(ke);var Oe=sd(ke,Dt,_e.dtype);Me(Oe,_t),V.freeType(Oe)}else S.raise("invalid buffer data")}else if(Da(ke)){Dt=ke.shape;var xe=ke.stride,Nt=0,Wt=0,at=0,to=0;Dt.length===1?(Nt=Dt[0],Wt=1,at=xe[0],to=0):Dt.length===2?(Nt=Dt[0],Wt=Dt[1],at=xe[0],to=xe[1]):S.raise("invalid shape");var qt=Array.isArray(ke.data)?_e.dtype:Bf(ke.data),Kt=V.allocType(qt,Nt*Wt);Hm(Kt,ke.data,Nt,Wt,at,to,ke.offset),Me(Kt,_t),V.freeType(Kt)}else S.raise("invalid data for buffer subdata");return Ze}return Ne||Ze(Y),Ze._reglType="buffer",Ze._buffer=_e,Ze.subdata=$e,P.profile&&(Ze.stats=_e.stats),Ze.destroy=function(){Ue(_e)},Ze}function De(){ra(te).forEach(function(Y){Y.buffer=x.createBuffer(),x.bindBuffer(Y.type,Y.buffer),x.bufferData(Y.type,Y.persistentData||Y.byteLength,Y.usage)})}return P.profile&&(T.getTotalBufferSize=function(){var Y=0;return Object.keys(te).forEach(function(le){Y+=te[le].stats.size}),Y}),{create:Ae,createStream:ze,destroyStream:Pe,clear:function(){ra(te).forEach(Ue),Te.forEach(Ue)},getBuffer:function(Y){return Y&&Y._buffer instanceof ce?Y._buffer:null},restore:De,_initBuffer:Ie}}var h4=0,u4=0,d4=1,p4=1,m4=4,v4=4,D0={points:h4,point:u4,lines:d4,line:p4,triangles:m4,triangle:v4,"line loop":2,"line strip":3,"triangle strip":5,"triangle fan":6},g4=0,x4=1,fl=4,y4=5120,G0=5121,Bm=5122,q0=5123,jm=5124,Ds=5125,fd=34963,b4=35040,w4=35044;function _4(x,T,P,ne){var pe={},te=0,ce={uint8:G0,uint16:q0};T.oes_element_index_uint&&(ce.uint32=Ds);function Te(De){this.id=te++,pe[this.id]=this,this.buffer=De,this.primType=fl,this.vertCount=0,this.type=0}Te.prototype.bind=function(){this.buffer.bind()};var ze=[];function Pe(De){var Y=ze.pop();return Y||(Y=new Te(P.create(null,fd,!0,!1)._buffer)),Ie(Y,De,b4,-1,-1,0,0),Y}function Ce(De){ze.push(De)}function Ie(De,Y,le,Ne,Xe,_e,Ze){De.buffer.bind();var Me;if(Y){var $e=Ze;!Ze&&(!e(Y)||Da(Y)&&!e(Y.data))&&($e=T.oes_element_index_uint?Ds:q0),P._initBuffer(De.buffer,Y,le,$e,3)}else x.bufferData(fd,_e,le),De.buffer.dtype=Me||G0,De.buffer.usage=le,De.buffer.dimension=3,De.buffer.byteLength=_e;if(Me=Ze,!Ze){switch(De.buffer.dtype){case G0:case y4:Me=G0;break;case q0:case Bm:Me=q0;break;case Ds:case jm:Me=Ds;break;default:S.raise("unsupported type for element array")}De.buffer.dtype=Me}De.type=Me,S(Me!==Ds||!!T.oes_element_index_uint,"32 bit element buffers not supported, enable oes_element_index_uint first");var ke=Xe;ke<0&&(ke=De.buffer.byteLength,Me===q0?ke>>=1:Me===Ds&&(ke>>=2)),De.vertCount=ke;var He=Ne;if(Ne<0){He=fl;var _t=De.buffer.dimension;_t===1&&(He=g4),_t===2&&(He=x4),_t===3&&(He=fl)}De.primType=He}function Ue(De){ne.elementsCount--,S(De.buffer!==null,"must not double destroy elements"),delete pe[De.id],De.buffer.destroy(),De.buffer=null}function Ae(De,Y){var le=P.create(null,fd,!0),Ne=new Te(le._buffer);ne.elementsCount++;function Xe(_e){if(!_e)le(),Ne.primType=fl,Ne.vertCount=0,Ne.type=G0;else if(typeof _e=="number")le(_e),Ne.primType=fl,Ne.vertCount=_e|0,Ne.type=G0;else{var Ze=null,Me=w4,$e=-1,ke=-1,He=0,_t=0;Array.isArray(_e)||e(_e)||Da(_e)?Ze=_e:(S.type(_e,"object","invalid arguments for elements"),"data"in _e&&(Ze=_e.data,S(Array.isArray(Ze)||e(Ze)||Da(Ze),"invalid data for element buffer")),"usage"in _e&&(S.parameter(_e.usage,Hf,"invalid element buffer usage"),Me=Hf[_e.usage]),"primitive"in _e&&(S.parameter(_e.primitive,D0,"invalid element buffer primitive"),$e=D0[_e.primitive]),"count"in _e&&(S(typeof _e.count=="number"&&_e.count>=0,"invalid vertex count for elements"),ke=_e.count|0),"type"in _e&&(S.parameter(_e.type,ce,"invalid buffer type"),_t=ce[_e.type]),"length"in _e?He=_e.length|0:(He=ke,_t===q0||_t===Bm?He*=2:(_t===Ds||_t===jm)&&(He*=4))),Ie(Ne,Ze,Me,$e,ke,He,_t)}return Xe}return Xe(De),Xe._reglType="elements",Xe._elements=Ne,Xe.subdata=function(_e,Ze){return le.subdata(_e,Ze),Xe},Xe.destroy=function(){Ue(Ne)},Xe}return{create:Ae,createStream:Pe,destroyStream:Ce,getElements:function(De){return typeof De=="function"&&De._elements instanceof Te?De._elements:null},clear:function(){ra(pe).forEach(Ue)}}}var Um=new Float32Array(1),k4=new Uint32Array(Um.buffer),M4=5123;function Wm(x){for(var T=V.allocType(M4,x.length),P=0;P<x.length;++P)if(isNaN(x[P]))T[P]=65535;else if(x[P]===1/0)T[P]=31744;else if(x[P]===-1/0)T[P]=64512;else{Um[0]=x[P];var ne=k4[0],pe=ne>>>31<<15,te=(ne<<1>>>24)-127,ce=ne>>13&1023;if(te<-24)T[P]=pe;else if(te<-14){var Te=-14-te;T[P]=pe+(ce+1024>>Te)}else te>15?T[P]=pe+31744:T[P]=pe+(te+15<<10)+ce}return T}function dn(x){return Array.isArray(x)||e(x)}var Vm=function(x){return!(x&x-1)&&!!x},S4=34467,ni=3553,hd=34067,jf=34069,Gs=6408,ud=6406,Uf=6407,hl=6409,Wf=6410,Ym=32854,dd=32855,Xm=36194,E4=32819,T4=32820,A4=33635,L4=34042,pd=6402,Vf=34041,md=35904,vd=35906,$0=36193,gd=33776,xd=33777,yd=33778,bd=33779,Km=35986,Qm=35987,Zm=34798,Jm=35840,ev=35841,tv=35842,ov=35843,nv=36196,H0=5121,wd=5123,_d=5125,ul=5126,z4=10242,C4=10243,R4=10497,kd=33071,N4=33648,P4=10240,O4=10241,Md=9728,I4=9729,Sd=9984,rv=9985,av=9986,Ed=9987,F4=33170,Yf=4352,D4=4353,G4=4354,q4=34046,$4=3317,H4=37440,B4=37441,j4=37443,iv=37444,dl=33984,U4=[Sd,av,rv,Ed],Xf=[0,hl,Wf,Uf,Gs],ba={};ba[hl]=ba[ud]=ba[pd]=1,ba[Vf]=ba[Wf]=2,ba[Uf]=ba[md]=3,ba[Gs]=ba[vd]=4;function B0(x){return"[object "+x+"]"}var sv=B0("HTMLCanvasElement"),cv=B0("OffscreenCanvas"),lv=B0("CanvasRenderingContext2D"),fv=B0("ImageBitmap"),hv=B0("HTMLImageElement"),uv=B0("HTMLVideoElement"),W4=Object.keys(id).concat([sv,cv,lv,fv,hv,uv]),j0=[];j0[H0]=1,j0[ul]=4,j0[$0]=2,j0[wd]=2,j0[_d]=4;var ir=[];ir[Ym]=2,ir[dd]=2,ir[Xm]=2,ir[Vf]=4,ir[gd]=.5,ir[xd]=.5,ir[yd]=1,ir[bd]=1,ir[Km]=.5,ir[Qm]=1,ir[Zm]=1,ir[Jm]=.5,ir[ev]=.25,ir[tv]=.5,ir[ov]=.25,ir[nv]=.5;function dv(x){return Array.isArray(x)&&(x.length===0||typeof x[0]=="number")}function pv(x){if(!Array.isArray(x))return!1;var T=x.length;return!(T===0||!dn(x[0]))}function qs(x){return Object.prototype.toString.call(x)}function mv(x){return qs(x)===sv}function vv(x){return qs(x)===cv}function V4(x){return qs(x)===lv}function Y4(x){return qs(x)===fv}function X4(x){return qs(x)===hv}function K4(x){return qs(x)===uv}function Td(x){if(!x)return!1;var T=qs(x);return W4.indexOf(T)>=0?!0:dv(x)||pv(x)||Da(x)}function gv(x){return id[Object.prototype.toString.call(x)]|0}function Q4(x,T){var P=T.length;switch(x.type){case H0:case wd:case _d:case ul:var ne=V.allocType(x.type,P);ne.set(T),x.data=ne;break;case $0:x.data=Wm(T);break;default:S.raise("unsupported texture type, must specify a typed array")}}function xv(x,T){return V.allocType(x.type===$0?ul:x.type,T)}function yv(x,T){x.type===$0?(x.data=Wm(T),V.freeType(T)):x.data=T}function Z4(x,T,P,ne,pe,te){for(var ce=x.width,Te=x.height,ze=x.channels,Pe=ce*Te*ze,Ce=xv(x,Pe),Ie=0,Ue=0;Ue<Te;++Ue)for(var Ae=0;Ae<ce;++Ae)for(var De=0;De<ze;++De)Ce[Ie++]=T[P*Ae+ne*Ue+pe*De+te];yv(x,Ce)}function Kf(x,T,P,ne,pe,te){var ce;if(typeof ir[x]!="undefined"?ce=ir[x]:ce=ba[x]*j0[T],te&&(ce*=6),pe){for(var Te=0,ze=P;ze>=1;)Te+=ce*ze*ze,ze/=2;return Te}else return ce*P*ne}function J4(x,T,P,ne,pe,te,ce){var Te={"don't care":Yf,"dont care":Yf,nice:G4,fast:D4},ze={repeat:R4,clamp:kd,mirror:N4},Pe={nearest:Md,linear:I4},Ce=t({mipmap:Ed,"nearest mipmap nearest":Sd,"linear mipmap nearest":rv,"nearest mipmap linear":av,"linear mipmap linear":Ed},Pe),Ie={none:0,browser:iv},Ue={uint8:H0,rgba4:E4,rgb565:A4,"rgb5 a1":T4},Ae={alpha:ud,luminance:hl,"luminance alpha":Wf,rgb:Uf,rgba:Gs,rgba4:Ym,"rgb5 a1":dd,rgb565:Xm},De={};T.ext_srgb&&(Ae.srgb=md,Ae.srgba=vd),T.oes_texture_float&&(Ue.float32=Ue.float=ul),T.oes_texture_half_float&&(Ue.float16=Ue["half float"]=$0),T.webgl_depth_texture&&(t(Ae,{depth:pd,"depth stencil":Vf}),t(Ue,{uint16:wd,uint32:_d,"depth stencil":L4})),T.webgl_compressed_texture_s3tc&&t(De,{"rgb s3tc dxt1":gd,"rgba s3tc dxt1":xd,"rgba s3tc dxt3":yd,"rgba s3tc dxt5":bd}),T.webgl_compressed_texture_atc&&t(De,{"rgb atc":Km,"rgba atc explicit alpha":Qm,"rgba atc interpolated alpha":Zm}),T.webgl_compressed_texture_pvrtc&&t(De,{"rgb pvrtc 4bppv1":Jm,"rgb pvrtc 2bppv1":ev,"rgba pvrtc 4bppv1":tv,"rgba pvrtc 2bppv1":ov}),T.webgl_compressed_texture_etc1&&(De["rgb etc1"]=nv);var Y=Array.prototype.slice.call(x.getParameter(S4));Object.keys(De).forEach(function(R){var ae=De[R];Y.indexOf(ae)>=0&&(Ae[R]=ae)});var le=Object.keys(Ae);P.textureFormats=le;var Ne=[];Object.keys(Ae).forEach(function(R){var ae=Ae[R];Ne[ae]=R});var Xe=[];Object.keys(Ue).forEach(function(R){var ae=Ue[R];Xe[ae]=R});var _e=[];Object.keys(Pe).forEach(function(R){var ae=Pe[R];_e[ae]=R});var Ze=[];Object.keys(Ce).forEach(function(R){var ae=Ce[R];Ze[ae]=R});var Me=[];Object.keys(ze).forEach(function(R){var ae=ze[R];Me[ae]=R});var $e=le.reduce(function(R,ae){var Z=Ae[ae];return Z===hl||Z===ud||Z===hl||Z===Wf||Z===pd||Z===Vf||T.ext_srgb&&(Z===md||Z===vd)?R[Z]=Z:Z===dd||ae.indexOf("rgba")>=0?R[Z]=Gs:R[Z]=Uf,R},{});function ke(){this.internalformat=Gs,this.format=Gs,this.type=H0,this.compressed=!1,this.premultiplyAlpha=!1,this.flipY=!1,this.unpackAlignment=1,this.colorSpace=iv,this.width=0,this.height=0,this.channels=0}function He(R,ae){R.internalformat=ae.internalformat,R.format=ae.format,R.type=ae.type,R.compressed=ae.compressed,R.premultiplyAlpha=ae.premultiplyAlpha,R.flipY=ae.flipY,R.unpackAlignment=ae.unpackAlignment,R.colorSpace=ae.colorSpace,R.width=ae.width,R.height=ae.height,R.channels=ae.channels}function _t(R,ae){if(!(typeof ae!="object"||!ae)){if("premultiplyAlpha"in ae&&(S.type(ae.premultiplyAlpha,"boolean","invalid premultiplyAlpha"),R.premultiplyAlpha=ae.premultiplyAlpha),"flipY"in ae&&(S.type(ae.flipY,"boolean","invalid texture flip"),R.flipY=ae.flipY),"alignment"in ae&&(S.oneOf(ae.alignment,[1,2,4,8],"invalid texture unpack alignment"),R.unpackAlignment=ae.alignment),"colorSpace"in ae&&(S.parameter(ae.colorSpace,Ie,"invalid colorSpace"),R.colorSpace=Ie[ae.colorSpace]),"type"in ae){var Z=ae.type;S(T.oes_texture_float||!(Z==="float"||Z==="float32"),"you must enable the OES_texture_float extension in order to use floating point textures."),S(T.oes_texture_half_float||!(Z==="half float"||Z==="float16"),"you must enable the OES_texture_half_float extension in order to use 16-bit floating point textures."),S(T.webgl_depth_texture||!(Z==="uint16"||Z==="uint32"||Z==="depth stencil"),"you must enable the WEBGL_depth_texture extension in order to use depth/stencil textures."),S.parameter(Z,Ue,"invalid texture type"),R.type=Ue[Z]}var ot=R.width,oo=R.height,z=R.channels,M=!1;"shape"in ae?(S(Array.isArray(ae.shape)&&ae.shape.length>=2,"shape must be an array"),ot=ae.shape[0],oo=ae.shape[1],ae.shape.length===3&&(z=ae.shape[2],S(z>0&&z<=4,"invalid number of channels"),M=!0),S(ot>=0&&ot<=P.maxTextureSize,"invalid width"),S(oo>=0&&oo<=P.maxTextureSize,"invalid height")):("radius"in ae&&(ot=oo=ae.radius,S(ot>=0&&ot<=P.maxTextureSize,"invalid radius")),"width"in ae&&(ot=ae.width,S(ot>=0&&ot<=P.maxTextureSize,"invalid width")),"height"in ae&&(oo=ae.height,S(oo>=0&&oo<=P.maxTextureSize,"invalid height")),"channels"in ae&&(z=ae.channels,S(z>0&&z<=4,"invalid number of channels"),M=!0)),R.width=ot|0,R.height=oo|0,R.channels=z|0;var D=!1;if("format"in ae){var W=ae.format;S(T.webgl_depth_texture||!(W==="depth"||W==="depth stencil"),"you must enable the WEBGL_depth_texture extension in order to use depth/stencil textures."),S.parameter(W,Ae,"invalid texture format");var X=R.internalformat=Ae[W];R.format=$e[X],W in Ue&&("type"in ae||(R.type=Ue[W])),W in De&&(R.compressed=!0),D=!0}!M&&D?R.channels=ba[R.format]:M&&!D?R.channels!==Xf[R.format]&&(R.format=R.internalformat=Xf[R.channels]):D&&M&&S(R.channels===ba[R.format],"number of channels inconsistent with specified format")}}function Dt(R){x.pixelStorei(H4,R.flipY),x.pixelStorei(B4,R.premultiplyAlpha),x.pixelStorei(j4,R.colorSpace),x.pixelStorei($4,R.unpackAlignment)}function We(){ke.call(this),this.xOffset=0,this.yOffset=0,this.data=null,this.needsFree=!1,this.element=null,this.needsCopy=!1}function Oe(R,ae){var Z=null;if(Td(ae)?Z=ae:ae&&(S.type(ae,"object","invalid pixel data type"),_t(R,ae),"x"in ae&&(R.xOffset=ae.x|0),"y"in ae&&(R.yOffset=ae.y|0),Td(ae.data)&&(Z=ae.data)),S(!R.compressed||Z instanceof Uint8Array,"compressed texture data must be stored in a uint8array"),ae.copy){S(!Z,"can not specify copy and data field for the same texture");var ot=pe.viewportWidth,oo=pe.viewportHeight;R.width=R.width||ot-R.xOffset,R.height=R.height||oo-R.yOffset,R.needsCopy=!0,S(R.xOffset>=0&&R.xOffset<ot&&R.yOffset>=0&&R.yOffset<oo&&R.width>0&&R.width<=ot&&R.height>0&&R.height<=oo,"copy texture read out of bounds")}else if(!Z)R.width=R.width||1,R.height=R.height||1,R.channels=R.channels||4;else if(e(Z))R.channels=R.channels||4,R.data=Z,!("type"in ae)&&R.type===H0&&(R.type=gv(Z));else if(dv(Z))R.channels=R.channels||4,Q4(R,Z),R.alignment=1,R.needsFree=!0;else if(Da(Z)){var z=Z.data;!Array.isArray(z)&&R.type===H0&&(R.type=gv(z));var M=Z.shape,D=Z.stride,W,X,$,G,j,C;M.length===3?($=M[2],C=D[2]):(S(M.length===2,"invalid ndarray pixel data, must be 2 or 3D"),$=1,C=1),W=M[0],X=M[1],G=D[0],j=D[1],R.alignment=1,R.width=W,R.height=X,R.channels=$,R.format=R.internalformat=Xf[$],R.needsFree=!0,Z4(R,z,G,j,C,Z.offset)}else if(mv(Z)||vv(Z)||V4(Z))mv(Z)||vv(Z)?R.element=Z:R.element=Z.canvas,R.width=R.element.width,R.height=R.element.height,R.channels=4;else if(Y4(Z))R.element=Z,R.width=Z.width,R.height=Z.height,R.channels=4;else if(X4(Z))R.element=Z,R.width=Z.naturalWidth,R.height=Z.naturalHeight,R.channels=4;else if(K4(Z))R.element=Z,R.width=Z.videoWidth,R.height=Z.videoHeight,R.channels=4;else if(pv(Z)){var I=R.width||Z[0].length,L=R.height||Z.length,U=R.channels;dn(Z[0][0])?U=U||Z[0][0].length:U=U||1;for(var Q=$f.shape(Z),de=1,me=0;me<Q.length;++me)de*=Q[me];var fe=xv(R,de);$f.flatten(Z,Q,"",fe),yv(R,fe),R.alignment=1,R.width=I,R.height=L,R.channels=U,R.format=R.internalformat=Xf[U],R.needsFree=!0}R.type===ul?S(P.extensions.indexOf("oes_texture_float")>=0,"oes_texture_float extension not enabled"):R.type===$0&&S(P.extensions.indexOf("oes_texture_half_float")>=0,"oes_texture_half_float extension not enabled")}function xe(R,ae,Z){var ot=R.element,oo=R.data,z=R.internalformat,M=R.format,D=R.type,W=R.width,X=R.height;Dt(R),ot?x.texImage2D(ae,Z,M,M,D,ot):R.compressed?x.compressedTexImage2D(ae,Z,z,W,X,0,oo):R.needsCopy?(ne(),x.copyTexImage2D(ae,Z,M,R.xOffset,R.yOffset,W,X,0)):x.texImage2D(ae,Z,M,W,X,0,M,D,oo||null)}function Nt(R,ae,Z,ot,oo){var z=R.element,M=R.data,D=R.internalformat,W=R.format,X=R.type,$=R.width,G=R.height;Dt(R),z?x.texSubImage2D(ae,oo,Z,ot,W,X,z):R.compressed?x.compressedTexSubImage2D(ae,oo,Z,ot,D,$,G,M):R.needsCopy?(ne(),x.copyTexSubImage2D(ae,oo,Z,ot,R.xOffset,R.yOffset,$,G)):x.texSubImage2D(ae,oo,Z,ot,$,G,W,X,M)}var Wt=[];function at(){return Wt.pop()||new We}function to(R){R.needsFree&&V.freeType(R.data),We.call(R),Wt.push(R)}function qt(){ke.call(this),this.genMipmaps=!1,this.mipmapHint=Yf,this.mipmask=0,this.images=Array(16)}function Kt(R,ae,Z){var ot=R.images[0]=at();R.mipmask=1,ot.width=R.width=ae,ot.height=R.height=Z,ot.channels=R.channels=4}function yo(R,ae){var Z=null;if(Td(ae))Z=R.images[0]=at(),He(Z,R),Oe(Z,ae),R.mipmask=1;else if(_t(R,ae),Array.isArray(ae.mipmap))for(var ot=ae.mipmap,oo=0;oo<ot.length;++oo)Z=R.images[oo]=at(),He(Z,R),Z.width>>=oo,Z.height>>=oo,Oe(Z,ot[oo]),R.mipmask|=1<<oo;else Z=R.images[0]=at(),He(Z,R),Oe(Z,ae),R.mipmask=1;He(R,R.images[0]),R.compressed&&(R.internalformat===gd||R.internalformat===xd||R.internalformat===yd||R.internalformat===bd)&&S(R.width%4===0&&R.height%4===0,"for compressed texture formats, mipmap level 0 must have width and height that are a multiple of 4")}function _n(R,ae){for(var Z=R.images,ot=0;ot<Z.length;++ot){if(!Z[ot])return;xe(Z[ot],ae,ot)}}var qn=[];function io(){var R=qn.pop()||new qt;ke.call(R),R.mipmask=0;for(var ae=0;ae<16;++ae)R.images[ae]=null;return R}function Cn(R){for(var ae=R.images,Z=0;Z<ae.length;++Z)ae[Z]&&to(ae[Z]),ae[Z]=null;qn.push(R)}function Uo(){this.minFilter=Md,this.magFilter=Md,this.wrapS=kd,this.wrapT=kd,this.anisotropic=1,this.genMipmaps=!1,this.mipmapHint=Yf}function kn(R,ae){if("min"in ae){var Z=ae.min;S.parameter(Z,Ce),R.minFilter=Ce[Z],U4.indexOf(R.minFilter)>=0&&!("faces"in ae)&&(R.genMipmaps=!0)}if("mag"in ae){var ot=ae.mag;S.parameter(ot,Pe),R.magFilter=Pe[ot]}var oo=R.wrapS,z=R.wrapT;if("wrap"in ae){var M=ae.wrap;typeof M=="string"?(S.parameter(M,ze),oo=z=ze[M]):Array.isArray(M)&&(S.parameter(M[0],ze),S.parameter(M[1],ze),oo=ze[M[0]],z=ze[M[1]])}else{if("wrapS"in ae){var D=ae.wrapS;S.parameter(D,ze),oo=ze[D]}if("wrapT"in ae){var W=ae.wrapT;S.parameter(W,ze),z=ze[W]}}if(R.wrapS=oo,R.wrapT=z,"anisotropic"in ae){var X=ae.anisotropic;S(typeof X=="number"&&X>=1&&X<=P.maxAnisotropic,"aniso samples must be between 1 and "),R.anisotropic=ae.anisotropic}if("mipmap"in ae){var $=!1;switch(typeof ae.mipmap){case"string":S.parameter(ae.mipmap,Te,"invalid mipmap hint"),R.mipmapHint=Te[ae.mipmap],R.genMipmaps=!0,$=!0;break;case"boolean":$=R.genMipmaps=ae.mipmap;break;case"object":S(Array.isArray(ae.mipmap),"invalid mipmap type"),R.genMipmaps=!1,$=!0;break;default:S.raise("invalid mipmap type")}$&&!("min"in ae)&&(R.minFilter=Sd)}}function Rn(R,ae){x.texParameteri(ae,O4,R.minFilter),x.texParameteri(ae,P4,R.magFilter),x.texParameteri(ae,z4,R.wrapS),x.texParameteri(ae,C4,R.wrapT),T.ext_texture_filter_anisotropic&&x.texParameteri(ae,q4,R.anisotropic),R.genMipmaps&&(x.hint(F4,R.mipmapHint),x.generateMipmap(ae))}var Nn=0,Qn={},sr=P.maxTextureUnits,pn=Array(sr).map(function(){return null});function Vt(R){ke.call(this),this.mipmask=0,this.internalformat=Gs,this.id=Nn++,this.refCount=1,this.target=R,this.texture=x.createTexture(),this.unit=-1,this.bindCount=0,this.texInfo=new Uo,ce.profile&&(this.stats={size:0})}function cr(R){x.activeTexture(dl),x.bindTexture(R.target,R.texture)}function Eo(){var R=pn[0];R?x.bindTexture(R.target,R.texture):x.bindTexture(ni,null)}function St(R){var ae=R.texture;S(ae,"must not double destroy texture");var Z=R.unit,ot=R.target;Z>=0&&(x.activeTexture(dl+Z),x.bindTexture(ot,null),pn[Z]=null),x.deleteTexture(ae),R.texture=null,R.params=null,R.pixels=null,R.refCount=0,delete Qn[R.id],te.textureCount--}t(Vt.prototype,{bind:function(){var R=this;R.bindCount+=1;var ae=R.unit;if(ae<0){for(var Z=0;Z<sr;++Z){var ot=pn[Z];if(ot){if(ot.bindCount>0)continue;ot.unit=-1}pn[Z]=R,ae=Z;break}ae>=sr&&S.raise("insufficient number of texture units"),ce.profile&&te.maxTextureUnits<ae+1&&(te.maxTextureUnits=ae+1),R.unit=ae,x.activeTexture(dl+ae),x.bindTexture(R.target,R.texture)}return ae},unbind:function(){this.bindCount-=1},decRef:function(){--this.refCount<=0&&St(this)}});function ao(R,ae){var Z=new Vt(ni);Qn[Z.id]=Z,te.textureCount++;function ot(M,D){var W=Z.texInfo;Uo.call(W);var X=io();return typeof M=="number"?typeof D=="number"?Kt(X,M|0,D|0):Kt(X,M|0,M|0):M?(S.type(M,"object","invalid arguments to regl.texture"),kn(W,M),yo(X,M)):Kt(X,1,1),W.genMipmaps&&(X.mipmask=(X.width<<1)-1),Z.mipmask=X.mipmask,He(Z,X),S.texture2D(W,X,P),Z.internalformat=X.internalformat,ot.width=X.width,ot.height=X.height,cr(Z),_n(X,ni),Rn(W,ni),Eo(),Cn(X),ce.profile&&(Z.stats.size=Kf(Z.internalformat,Z.type,X.width,X.height,W.genMipmaps,!1)),ot.format=Ne[Z.internalformat],ot.type=Xe[Z.type],ot.mag=_e[W.magFilter],ot.min=Ze[W.minFilter],ot.wrapS=Me[W.wrapS],ot.wrapT=Me[W.wrapT],ot}function oo(M,D,W,X){S(!!M,"must specify image data");var $=D|0,G=W|0,j=X|0,C=at();return He(C,Z),C.width=0,C.height=0,Oe(C,M),C.width=C.width||(Z.width>>j)-$,C.height=C.height||(Z.height>>j)-G,S(Z.type===C.type&&Z.format===C.format&&Z.internalformat===C.internalformat,"incompatible format for texture.subimage"),S($>=0&&G>=0&&$+C.width<=Z.width&&G+C.height<=Z.height,"texture.subimage write out of bounds"),S(Z.mipmask&1<<j,"missing mipmap data"),S(C.data||C.element||C.needsCopy,"missing image data"),cr(Z),Nt(C,ni,$,G,j),Eo(),to(C),ot}function z(M,D){var W=M|0,X=D|0||W;if(W===Z.width&&X===Z.height)return ot;ot.width=Z.width=W,ot.height=Z.height=X,cr(Z);for(var $=0;Z.mipmask>>$;++$){var G=W>>$,j=X>>$;if(!G||!j)break;x.texImage2D(ni,$,Z.format,G,j,0,Z.format,Z.type,null)}return Eo(),ce.profile&&(Z.stats.size=Kf(Z.internalformat,Z.type,W,X,!1,!1)),ot}return ot(R,ae),ot.subimage=oo,ot.resize=z,ot._reglType="texture2d",ot._texture=Z,ce.profile&&(ot.stats=Z.stats),ot.destroy=function(){Z.decRef()},ot}function mo(R,ae,Z,ot,oo,z){var M=new Vt(hd);Qn[M.id]=M,te.cubeCount++;var D=new Array(6);function W(G,j,C,I,L,U){var Q,de=M.texInfo;for(Uo.call(de),Q=0;Q<6;++Q)D[Q]=io();if(typeof G=="number"||!G){var me=G|0||1;for(Q=0;Q<6;++Q)Kt(D[Q],me,me)}else if(typeof G=="object")if(j)yo(D[0],G),yo(D[1],j),yo(D[2],C),yo(D[3],I),yo(D[4],L),yo(D[5],U);else if(kn(de,G),_t(M,G),"faces"in G){var fe=G.faces;for(S(Array.isArray(fe)&&fe.length===6,"cube faces must be a length 6 array"),Q=0;Q<6;++Q)S(typeof fe[Q]=="object"&&!!fe[Q],"invalid input for cube map face"),He(D[Q],M),yo(D[Q],fe[Q])}else for(Q=0;Q<6;++Q)yo(D[Q],G);else S.raise("invalid arguments to cube map");for(He(M,D[0]),P.npotTextureCube||S(Vm(M.width)&&Vm(M.height),"your browser does not support non power or two texture dimensions"),de.genMipmaps?M.mipmask=(D[0].width<<1)-1:M.mipmask=D[0].mipmask,S.textureCube(M,de,D,P),M.internalformat=D[0].internalformat,W.width=D[0].width,W.height=D[0].height,cr(M),Q=0;Q<6;++Q)_n(D[Q],jf+Q);for(Rn(de,hd),Eo(),ce.profile&&(M.stats.size=Kf(M.internalformat,M.type,W.width,W.height,de.genMipmaps,!0)),W.format=Ne[M.internalformat],W.type=Xe[M.type],W.mag=_e[de.magFilter],W.min=Ze[de.minFilter],W.wrapS=Me[de.wrapS],W.wrapT=Me[de.wrapT],Q=0;Q<6;++Q)Cn(D[Q]);return W}function X(G,j,C,I,L){S(!!j,"must specify image data"),S(typeof G=="number"&&G===(G|0)&&G>=0&&G<6,"invalid face");var U=C|0,Q=I|0,de=L|0,me=at();return He(me,M),me.width=0,me.height=0,Oe(me,j),me.width=me.width||(M.width>>de)-U,me.height=me.height||(M.height>>de)-Q,S(M.type===me.type&&M.format===me.format&&M.internalformat===me.internalformat,"incompatible format for texture.subimage"),S(U>=0&&Q>=0&&U+me.width<=M.width&&Q+me.height<=M.height,"texture.subimage write out of bounds"),S(M.mipmask&1<<de,"missing mipmap data"),S(me.data||me.element||me.needsCopy,"missing image data"),cr(M),Nt(me,jf+G,U,Q,de),Eo(),to(me),W}function $(G){var j=G|0;if(j!==M.width){W.width=M.width=j,W.height=M.height=j,cr(M);for(var C=0;C<6;++C)for(var I=0;M.mipmask>>I;++I)x.texImage2D(jf+C,I,M.format,j>>I,j>>I,0,M.format,M.type,null);return Eo(),ce.profile&&(M.stats.size=Kf(M.internalformat,M.type,W.width,W.height,!1,!0)),W}}return W(R,ae,Z,ot,oo,z),W.subimage=X,W.resize=$,W._reglType="textureCube",W._texture=M,ce.profile&&(W.stats=M.stats),W.destroy=function(){M.decRef()},W}function mn(){for(var R=0;R<sr;++R)x.activeTexture(dl+R),x.bindTexture(ni,null),pn[R]=null;ra(Qn).forEach(St),te.cubeCount=0,te.textureCount=0}ce.profile&&(te.getTotalTextureSize=function(){var R=0;return Object.keys(Qn).forEach(function(ae){R+=Qn[ae].stats.size}),R});function ai(){for(var R=0;R<sr;++R){var ae=pn[R];ae&&(ae.bindCount=0,ae.unit=-1,pn[R]=null)}ra(Qn).forEach(function(Z){Z.texture=x.createTexture(),x.bindTexture(Z.target,Z.texture);for(var ot=0;ot<32;++ot)if(Z.mipmask&1<<ot)if(Z.target===ni)x.texImage2D(ni,ot,Z.internalformat,Z.width>>ot,Z.height>>ot,0,Z.internalformat,Z.type,null);else for(var oo=0;oo<6;++oo)x.texImage2D(jf+oo,ot,Z.internalformat,Z.width>>ot,Z.height>>ot,0,Z.internalformat,Z.type,null);Rn(Z.texInfo,Z.target)})}function Vs(){for(var R=0;R<sr;++R){var ae=pn[R];ae&&(ae.bindCount=0,ae.unit=-1,pn[R]=null),x.activeTexture(dl+R),x.bindTexture(ni,null),x.bindTexture(hd,null)}}return{create2D:ao,createCube:mo,clear:mn,getTexture:function(R){return null},restore:ai,refresh:Vs}}var Yi=36161,Qf=32854,bv=32855,wv=36194,_v=33189,kv=36168,Mv=34041,Sv=35907,Ev=34836,Tv=34842,Av=34843,Ga=[];Ga[Qf]=2,Ga[bv]=2,Ga[wv]=2,Ga[_v]=2,Ga[kv]=1,Ga[Mv]=4,Ga[Sv]=4,Ga[Ev]=16,Ga[Tv]=8,Ga[Av]=6;function Lv(x,T,P){return Ga[x]*T*P}var e_=function(x,T,P,ne,pe){var te={rgba4:Qf,rgb565:wv,"rgb5 a1":bv,depth:_v,stencil:kv,"depth stencil":Mv};T.ext_srgb&&(te.srgba=Sv),T.ext_color_buffer_half_float&&(te.rgba16f=Tv,te.rgb16f=Av),T.webgl_color_buffer_float&&(te.rgba32f=Ev);var ce=[];Object.keys(te).forEach(function(Ae){var De=te[Ae];ce[De]=Ae});var Te=0,ze={};function Pe(Ae){this.id=Te++,this.refCount=1,this.renderbuffer=Ae,this.format=Qf,this.width=0,this.height=0,pe.profile&&(this.stats={size:0})}Pe.prototype.decRef=function(){--this.refCount<=0&&Ce(this)};function Ce(Ae){var De=Ae.renderbuffer;S(De,"must not double destroy renderbuffer"),x.bindRenderbuffer(Yi,null),x.deleteRenderbuffer(De),Ae.renderbuffer=null,Ae.refCount=0,delete ze[Ae.id],ne.renderbufferCount--}function Ie(Ae,De){var Y=new Pe(x.createRenderbuffer());ze[Y.id]=Y,ne.renderbufferCount++;function le(Xe,_e){var Ze=0,Me=0,$e=Qf;if(typeof Xe=="object"&&Xe){var ke=Xe;if("shape"in ke){var He=ke.shape;S(Array.isArray(He)&&He.length>=2,"invalid renderbuffer shape"),Ze=He[0]|0,Me=He[1]|0}else"radius"in ke&&(Ze=Me=ke.radius|0),"width"in ke&&(Ze=ke.width|0),"height"in ke&&(Me=ke.height|0);"format"in ke&&(S.parameter(ke.format,te,"invalid renderbuffer format"),$e=te[ke.format])}else typeof Xe=="number"?(Ze=Xe|0,typeof _e=="number"?Me=_e|0:Me=Ze):Xe?S.raise("invalid arguments to renderbuffer constructor"):Ze=Me=1;if(S(Ze>0&&Me>0&&Ze<=P.maxRenderbufferSize&&Me<=P.maxRenderbufferSize,"invalid renderbuffer size"),!(Ze===Y.width&&Me===Y.height&&$e===Y.format))return le.width=Y.width=Ze,le.height=Y.height=Me,Y.format=$e,x.bindRenderbuffer(Yi,Y.renderbuffer),x.renderbufferStorage(Yi,$e,Ze,Me),S(x.getError()===0,"invalid render buffer format"),pe.profile&&(Y.stats.size=Lv(Y.format,Y.width,Y.height)),le.format=ce[Y.format],le}function Ne(Xe,_e){var Ze=Xe|0,Me=_e|0||Ze;return Ze===Y.width&&Me===Y.height||(S(Ze>0&&Me>0&&Ze<=P.maxRenderbufferSize&&Me<=P.maxRenderbufferSize,"invalid renderbuffer size"),le.width=Y.width=Ze,le.height=Y.height=Me,x.bindRenderbuffer(Yi,Y.renderbuffer),x.renderbufferStorage(Yi,Y.format,Ze,Me),S(x.getError()===0,"invalid render buffer format"),pe.profile&&(Y.stats.size=Lv(Y.format,Y.width,Y.height))),le}return le(Ae,De),le.resize=Ne,le._reglType="renderbuffer",le._renderbuffer=Y,pe.profile&&(le.stats=Y.stats),le.destroy=function(){Y.decRef()},le}pe.profile&&(ne.getTotalRenderbufferSize=function(){var Ae=0;return Object.keys(ze).forEach(function(De){Ae+=ze[De].stats.size}),Ae});function Ue(){ra(ze).forEach(function(Ae){Ae.renderbuffer=x.createRenderbuffer(),x.bindRenderbuffer(Yi,Ae.renderbuffer),x.renderbufferStorage(Yi,Ae.format,Ae.width,Ae.height)}),x.bindRenderbuffer(Yi,null)}return{create:Ie,clear:function(){ra(ze).forEach(Ce)},restore:Ue}},yi=36160,Ad=36161,$s=3553,Zf=34069,zv=36064,Cv=36096,Rv=36128,Nv=33306,Pv=36053,t_=36054,o_=36055,n_=36057,r_=36061,a_=36193,i_=5121,s_=5126,Ov=6407,Iv=6408,c_=6402,l_=[Ov,Iv],Ld=[];Ld[Iv]=4,Ld[Ov]=3;var Jf=[];Jf[i_]=1,Jf[s_]=4,Jf[a_]=2;var f_=32854,h_=32855,u_=36194,d_=33189,p_=36168,Fv=34041,m_=35907,v_=34836,g_=34842,x_=34843,y_=[f_,h_,u_,m_,g_,x_,v_],U0={};U0[Pv]="complete",U0[t_]="incomplete attachment",U0[n_]="incomplete dimensions",U0[o_]="incomplete, missing attachment",U0[r_]="unsupported";function b_(x,T,P,ne,pe,te){var ce={cur:null,next:null,dirty:!1,setFBO:null},Te=["rgba"],ze=["rgba4","rgb565","rgb5 a1"];T.ext_srgb&&ze.push("srgba"),T.ext_color_buffer_half_float&&ze.push("rgba16f","rgb16f"),T.webgl_color_buffer_float&&ze.push("rgba32f");var Pe=["uint8"];T.oes_texture_half_float&&Pe.push("half float","float16"),T.oes_texture_float&&Pe.push("float","float32");function Ce(We,Oe,xe){this.target=We,this.texture=Oe,this.renderbuffer=xe;var Nt=0,Wt=0;Oe?(Nt=Oe.width,Wt=Oe.height):xe&&(Nt=xe.width,Wt=xe.height),this.width=Nt,this.height=Wt}function Ie(We){We&&(We.texture&&We.texture._texture.decRef(),We.renderbuffer&&We.renderbuffer._renderbuffer.decRef())}function Ue(We,Oe,xe){if(We)if(We.texture){var Nt=We.texture._texture,Wt=Math.max(1,Nt.width),at=Math.max(1,Nt.height);S(Wt===Oe&&at===xe,"inconsistent width/height for supplied texture"),Nt.refCount+=1}else{var to=We.renderbuffer._renderbuffer;S(to.width===Oe&&to.height===xe,"inconsistent width/height for renderbuffer"),to.refCount+=1}}function Ae(We,Oe){Oe&&(Oe.texture?x.framebufferTexture2D(yi,We,Oe.target,Oe.texture._texture.texture,0):x.framebufferRenderbuffer(yi,We,Ad,Oe.renderbuffer._renderbuffer.renderbuffer))}function De(We){var Oe=$s,xe=null,Nt=null,Wt=We;typeof We=="object"&&(Wt=We.data,"target"in We&&(Oe=We.target|0)),S.type(Wt,"function","invalid attachment data");var at=Wt._reglType;return at==="texture2d"?(xe=Wt,S(Oe===$s)):at==="textureCube"?(xe=Wt,S(Oe>=Zf&&Oe<Zf+6,"invalid cube map target")):at==="renderbuffer"?(Nt=Wt,Oe=Ad):S.raise("invalid regl object for attachment"),new Ce(Oe,xe,Nt)}function Y(We,Oe,xe,Nt,Wt){if(xe){var at=ne.create2D({width:We,height:Oe,format:Nt,type:Wt});return at._texture.refCount=0,new Ce($s,at,null)}else{var to=pe.create({width:We,height:Oe,format:Nt});return to._renderbuffer.refCount=0,new Ce(Ad,null,to)}}function le(We){return We&&(We.texture||We.renderbuffer)}function Ne(We,Oe,xe){We&&(We.texture?We.texture.resize(Oe,xe):We.renderbuffer&&We.renderbuffer.resize(Oe,xe),We.width=Oe,We.height=xe)}var Xe=0,_e={};function Ze(){this.id=Xe++,_e[this.id]=this,this.framebuffer=x.createFramebuffer(),this.width=0,this.height=0,this.colorAttachments=[],this.depthAttachment=null,this.stencilAttachment=null,this.depthStencilAttachment=null}function Me(We){We.colorAttachments.forEach(Ie),Ie(We.depthAttachment),Ie(We.stencilAttachment),Ie(We.depthStencilAttachment)}function $e(We){var Oe=We.framebuffer;S(Oe,"must not double destroy framebuffer"),x.deleteFramebuffer(Oe),We.framebuffer=null,te.framebufferCount--,delete _e[We.id]}function ke(We){var Oe;x.bindFramebuffer(yi,We.framebuffer);var xe=We.colorAttachments;for(Oe=0;Oe<xe.length;++Oe)Ae(zv+Oe,xe[Oe]);for(Oe=xe.length;Oe<P.maxColorAttachments;++Oe)x.framebufferTexture2D(yi,zv+Oe,$s,null,0);x.framebufferTexture2D(yi,Nv,$s,null,0),x.framebufferTexture2D(yi,Cv,$s,null,0),x.framebufferTexture2D(yi,Rv,$s,null,0),Ae(Cv,We.depthAttachment),Ae(Rv,We.stencilAttachment),Ae(Nv,We.depthStencilAttachment);var Nt=x.checkFramebufferStatus(yi);!x.isContextLost()&&Nt!==Pv&&S.raise("framebuffer configuration not supported, status = "+U0[Nt]),x.bindFramebuffer(yi,ce.next?ce.next.framebuffer:null),ce.cur=ce.next,x.getError()}function He(We,Oe){var xe=new Ze;te.framebufferCount++;function Nt(at,to){var qt;S(ce.next!==xe,"can not update framebuffer which is currently in use");var Kt=0,yo=0,_n=!0,qn=!0,io=null,Cn=!0,Uo="rgba",kn="uint8",Rn=1,Nn=null,Qn=null,sr=null,pn=!1;if(typeof at=="number")Kt=at|0,yo=to|0||Kt;else if(!at)Kt=yo=1;else{S.type(at,"object","invalid arguments for framebuffer");var Vt=at;if("shape"in Vt){var cr=Vt.shape;S(Array.isArray(cr)&&cr.length>=2,"invalid shape for framebuffer"),Kt=cr[0],yo=cr[1]}else"radius"in Vt&&(Kt=yo=Vt.radius),"width"in Vt&&(Kt=Vt.width),"height"in Vt&&(yo=Vt.height);("color"in Vt||"colors"in Vt)&&(io=Vt.color||Vt.colors,Array.isArray(io)&&S(io.length===1||T.webgl_draw_buffers,"multiple render targets not supported")),io||("colorCount"in Vt&&(Rn=Vt.colorCount|0,S(Rn>0,"invalid color buffer count")),"colorTexture"in Vt&&(Cn=!!Vt.colorTexture,Uo="rgba4"),"colorType"in Vt&&(kn=Vt.colorType,Cn?(S(T.oes_texture_float||!(kn==="float"||kn==="float32"),"you must enable OES_texture_float in order to use floating point framebuffer objects"),S(T.oes_texture_half_float||!(kn==="half float"||kn==="float16"),"you must enable OES_texture_half_float in order to use 16-bit floating point framebuffer objects")):kn==="half float"||kn==="float16"?(S(T.ext_color_buffer_half_float,"you must enable EXT_color_buffer_half_float to use 16-bit render buffers"),Uo="rgba16f"):(kn==="float"||kn==="float32")&&(S(T.webgl_color_buffer_float,"you must enable WEBGL_color_buffer_float in order to use 32-bit floating point renderbuffers"),Uo="rgba32f"),S.oneOf(kn,Pe,"invalid color type")),"colorFormat"in Vt&&(Uo=Vt.colorFormat,Te.indexOf(Uo)>=0?Cn=!0:ze.indexOf(Uo)>=0?Cn=!1:Cn?S.oneOf(Vt.colorFormat,Te,"invalid color format for texture"):S.oneOf(Vt.colorFormat,ze,"invalid color format for renderbuffer"))),("depthTexture"in Vt||"depthStencilTexture"in Vt)&&(pn=!!(Vt.depthTexture||Vt.depthStencilTexture),S(!pn||T.webgl_depth_texture,"webgl_depth_texture extension not supported")),"depth"in Vt&&(typeof Vt.depth=="boolean"?_n=Vt.depth:(Nn=Vt.depth,qn=!1)),"stencil"in Vt&&(typeof Vt.stencil=="boolean"?qn=Vt.stencil:(Qn=Vt.stencil,_n=!1)),"depthStencil"in Vt&&(typeof Vt.depthStencil=="boolean"?_n=qn=Vt.depthStencil:(sr=Vt.depthStencil,_n=!1,qn=!1))}var Eo=null,St=null,ao=null,mo=null;if(Array.isArray(io))Eo=io.map(De);else if(io)Eo=[De(io)];else for(Eo=new Array(Rn),qt=0;qt<Rn;++qt)Eo[qt]=Y(Kt,yo,Cn,Uo,kn);S(T.webgl_draw_buffers||Eo.length<=1,"you must enable the WEBGL_draw_buffers extension in order to use multiple color buffers."),S(Eo.length<=P.maxColorAttachments,"too many color attachments, not supported"),Kt=Kt||Eo[0].width,yo=yo||Eo[0].height,Nn?St=De(Nn):_n&&!qn&&(St=Y(Kt,yo,pn,"depth","uint32")),Qn?ao=De(Qn):qn&&!_n&&(ao=Y(Kt,yo,!1,"stencil","uint8")),sr?mo=De(sr):!Nn&&!Qn&&qn&&_n&&(mo=Y(Kt,yo,pn,"depth stencil","depth stencil")),S(!!Nn+!!Qn+!!sr<=1,"invalid framebuffer configuration, can specify exactly one depth/stencil attachment");var mn=null;for(qt=0;qt<Eo.length;++qt)if(Ue(Eo[qt],Kt,yo),S(!Eo[qt]||Eo[qt].texture&&l_.indexOf(Eo[qt].texture._texture.format)>=0||Eo[qt].renderbuffer&&y_.indexOf(Eo[qt].renderbuffer._renderbuffer.format)>=0,"framebuffer color attachment "+qt+" is invalid"),Eo[qt]&&Eo[qt].texture){var ai=Ld[Eo[qt].texture._texture.format]*Jf[Eo[qt].texture._texture.type];mn===null?mn=ai:S(mn===ai,"all color attachments much have the same number of bits per pixel.")}return Ue(St,Kt,yo),S(!St||St.texture&&St.texture._texture.format===c_||St.renderbuffer&&St.renderbuffer._renderbuffer.format===d_,"invalid depth attachment for framebuffer object"),Ue(ao,Kt,yo),S(!ao||ao.renderbuffer&&ao.renderbuffer._renderbuffer.format===p_,"invalid stencil attachment for framebuffer object"),Ue(mo,Kt,yo),S(!mo||mo.texture&&mo.texture._texture.format===Fv||mo.renderbuffer&&mo.renderbuffer._renderbuffer.format===Fv,"invalid depth-stencil attachment for framebuffer object"),Me(xe),xe.width=Kt,xe.height=yo,xe.colorAttachments=Eo,xe.depthAttachment=St,xe.stencilAttachment=ao,xe.depthStencilAttachment=mo,Nt.color=Eo.map(le),Nt.depth=le(St),Nt.stencil=le(ao),Nt.depthStencil=le(mo),Nt.width=xe.width,Nt.height=xe.height,ke(xe),Nt}function Wt(at,to){S(ce.next!==xe,"can not resize a framebuffer which is currently in use");var qt=Math.max(at|0,1),Kt=Math.max(to|0||qt,1);if(qt===xe.width&&Kt===xe.height)return Nt;for(var yo=xe.colorAttachments,_n=0;_n<yo.length;++_n)Ne(yo[_n],qt,Kt);return Ne(xe.depthAttachment,qt,Kt),Ne(xe.stencilAttachment,qt,Kt),Ne(xe.depthStencilAttachment,qt,Kt),xe.width=Nt.width=qt,xe.height=Nt.height=Kt,ke(xe),Nt}return Nt(We,Oe),t(Nt,{resize:Wt,_reglType:"framebuffer",_framebuffer:xe,destroy:function(){$e(xe),Me(xe)},use:function(at){ce.setFBO({framebuffer:Nt},at)}})}function _t(We){var Oe=Array(6);function xe(Wt){var at;S(Oe.indexOf(ce.next)<0,"can not update framebuffer which is currently in use");var to={color:null},qt=0,Kt=null,yo="rgba",_n="uint8",qn=1;if(typeof Wt=="number")qt=Wt|0;else if(!Wt)qt=1;else{S.type(Wt,"object","invalid arguments for framebuffer");var io=Wt;if("shape"in io){var Cn=io.shape;S(Array.isArray(Cn)&&Cn.length>=2,"invalid shape for framebuffer"),S(Cn[0]===Cn[1],"cube framebuffer must be square"),qt=Cn[0]}else"radius"in io&&(qt=io.radius|0),"width"in io?(qt=io.width|0,"height"in io&&S(io.height===qt,"must be square")):"height"in io&&(qt=io.height|0);("color"in io||"colors"in io)&&(Kt=io.color||io.colors,Array.isArray(Kt)&&S(Kt.length===1||T.webgl_draw_buffers,"multiple render targets not supported")),Kt||("colorCount"in io&&(qn=io.colorCount|0,S(qn>0,"invalid color buffer count")),"colorType"in io&&(S.oneOf(io.colorType,Pe,"invalid color type"),_n=io.colorType),"colorFormat"in io&&(yo=io.colorFormat,S.oneOf(io.colorFormat,Te,"invalid color format for texture"))),"depth"in io&&(to.depth=io.depth),"stencil"in io&&(to.stencil=io.stencil),"depthStencil"in io&&(to.depthStencil=io.depthStencil)}var Uo;if(Kt)if(Array.isArray(Kt))for(Uo=[],at=0;at<Kt.length;++at)Uo[at]=Kt[at];else Uo=[Kt];else{Uo=Array(qn);var kn={radius:qt,format:yo,type:_n};for(at=0;at<qn;++at)Uo[at]=ne.createCube(kn)}for(to.color=Array(Uo.length),at=0;at<Uo.length;++at){var Rn=Uo[at];S(typeof Rn=="function"&&Rn._reglType==="textureCube","invalid cube map"),qt=qt||Rn.width,S(Rn.width===qt&&Rn.height===qt,"invalid cube map shape"),to.color[at]={target:Zf,data:Uo[at]}}for(at=0;at<6;++at){for(var Nn=0;Nn<Uo.length;++Nn)to.color[Nn].target=Zf+at;at>0&&(to.depth=Oe[0].depth,to.stencil=Oe[0].stencil,to.depthStencil=Oe[0].depthStencil),Oe[at]?Oe[at](to):Oe[at]=He(to)}return t(xe,{width:qt,height:qt,color:Uo})}function Nt(Wt){var at,to=Wt|0;if(S(to>0&&to<=P.maxCubeMapSize,"invalid radius for cube fbo"),to===xe.width)return xe;var qt=xe.color;for(at=0;at<qt.length;++at)qt[at].resize(to);for(at=0;at<6;++at)Oe[at].resize(to);return xe.width=xe.height=to,xe}return xe(We),t(xe,{faces:Oe,resize:Nt,_reglType:"framebufferCube",destroy:function(){Oe.forEach(function(Wt){Wt.destroy()})}})}function Dt(){ce.cur=null,ce.next=null,ce.dirty=!0,ra(_e).forEach(function(We){We.framebuffer=x.createFramebuffer(),ke(We)})}return t(ce,{getFramebuffer:function(We){if(typeof We=="function"&&We._reglType==="framebuffer"){var Oe=We._framebuffer;if(Oe instanceof Ze)return Oe}return null},create:He,createCube:_t,clear:function(){ra(_e).forEach($e)},restore:Dt})}var w_=5126,Dv=34962;function zd(){this.state=0,this.x=0,this.y=0,this.z=0,this.w=0,this.buffer=null,this.size=0,this.normalized=!1,this.type=w_,this.offset=0,this.stride=0,this.divisor=0}function __(x,T,P,ne,pe){for(var te=P.maxAttributes,ce=new Array(te),Te=0;Te<te;++Te)ce[Te]=new zd;var ze=0,Pe={},Ce={Record:zd,scope:{},state:ce,currentVAO:null,targetVAO:null,restore:Ue()?_e:function(){},createVAO:Ze,getVAO:De,destroyBuffer:Ie,setVAO:Ue()?Y:le,clear:Ue()?Ne:function(){}};function Ie(Me){for(var $e=0;$e<ce.length;++$e){var ke=ce[$e];ke.buffer===Me&&(x.disableVertexAttribArray($e),ke.buffer=null)}}function Ue(){return T.oes_vertex_array_object}function Ae(){return T.angle_instanced_arrays}function De(Me){return typeof Me=="function"&&Me._vao?Me._vao:null}function Y(Me){if(Me!==Ce.currentVAO){var $e=Ue();Me?$e.bindVertexArrayOES(Me.vao):$e.bindVertexArrayOES(null),Ce.currentVAO=Me}}function le(Me){if(Me!==Ce.currentVAO){if(Me)Me.bindAttrs();else for(var $e=Ae(),ke=0;ke<ce.length;++ke){var He=ce[ke];He.buffer?(x.enableVertexAttribArray(ke),x.vertexAttribPointer(ke,He.size,He.type,He.normalized,He.stride,He.offfset),$e&&He.divisor&&$e.vertexAttribDivisorANGLE(ke,He.divisor)):(x.disableVertexAttribArray(ke),x.vertexAttrib4f(ke,He.x,He.y,He.z,He.w))}Ce.currentVAO=Me}}function Ne(){ra(Pe).forEach(function(Me){Me.destroy()})}function Xe(){this.id=++ze,this.attributes=[];var Me=Ue();Me?this.vao=Me.createVertexArrayOES():this.vao=null,Pe[this.id]=this,this.buffers=[]}Xe.prototype.bindAttrs=function(){for(var Me=Ae(),$e=this.attributes,ke=0;ke<$e.length;++ke){var He=$e[ke];He.buffer?(x.enableVertexAttribArray(ke),x.bindBuffer(Dv,He.buffer.buffer),x.vertexAttribPointer(ke,He.size,He.type,He.normalized,He.stride,He.offset),Me&&He.divisor&&Me.vertexAttribDivisorANGLE(ke,He.divisor)):(x.disableVertexAttribArray(ke),x.vertexAttrib4f(ke,He.x,He.y,He.z,He.w))}for(var _t=$e.length;_t<te;++_t)x.disableVertexAttribArray(_t)},Xe.prototype.refresh=function(){var Me=Ue();Me&&(Me.bindVertexArrayOES(this.vao),this.bindAttrs(),Ce.currentVAO=this)},Xe.prototype.destroy=function(){if(this.vao){var Me=Ue();this===Ce.currentVAO&&(Ce.currentVAO=null,Me.bindVertexArrayOES(null)),Me.deleteVertexArrayOES(this.vao),this.vao=null}Pe[this.id]&&(delete Pe[this.id],ne.vaoCount-=1)};function _e(){var Me=Ue();Me&&ra(Pe).forEach(function($e){$e.refresh()})}function Ze(Me){var $e=new Xe;ne.vaoCount+=1;function ke(He){S(Array.isArray(He),"arguments to vertex array constructor must be an array"),S(He.length<te,"too many attributes"),S(He.length>0,"must specify at least one attribute");var _t={},Dt=$e.attributes;Dt.length=He.length;for(var We=0;We<He.length;++We){var Oe=He[We],xe=Dt[We]=new zd,Nt=Oe.data||Oe;if(Array.isArray(Nt)||e(Nt)||Da(Nt)){var Wt;$e.buffers[We]&&(Wt=$e.buffers[We],e(Nt)&&Wt._buffer.byteLength>=Nt.byteLength?Wt.subdata(Nt):(Wt.destroy(),$e.buffers[We]=null)),$e.buffers[We]||(Wt=$e.buffers[We]=pe.create(Oe,Dv,!1,!0)),xe.buffer=pe.getBuffer(Wt),xe.size=xe.buffer.dimension|0,xe.normalized=!1,xe.type=xe.buffer.dtype,xe.offset=0,xe.stride=0,xe.divisor=0,xe.state=1,_t[We]=1}else pe.getBuffer(Oe)?(xe.buffer=pe.getBuffer(Oe),xe.size=xe.buffer.dimension|0,xe.normalized=!1,xe.type=xe.buffer.dtype,xe.offset=0,xe.stride=0,xe.divisor=0,xe.state=1):pe.getBuffer(Oe.buffer)?(xe.buffer=pe.getBuffer(Oe.buffer),xe.size=(+Oe.size||xe.buffer.dimension)|0,xe.normalized=!!Oe.normalized||!1,"type"in Oe?(S.parameter(Oe.type,Fs,"invalid buffer type"),xe.type=Fs[Oe.type]):xe.type=xe.buffer.dtype,xe.offset=(Oe.offset||0)|0,xe.stride=(Oe.stride||0)|0,xe.divisor=(Oe.divisor||0)|0,xe.state=1,S(xe.size>=1&&xe.size<=4,"size must be between 1 and 4"),S(xe.offset>=0,"invalid offset"),S(xe.stride>=0&&xe.stride<=255,"stride must be between 0 and 255"),S(xe.divisor>=0,"divisor must be positive"),S(!xe.divisor||!!T.angle_instanced_arrays,"ANGLE_instanced_arrays must be enabled to use divisor")):"x"in Oe?(S(We>0,"first attribute must not be a constant"),xe.x=+Oe.x||0,xe.y=+Oe.y||0,xe.z=+Oe.z||0,xe.w=+Oe.w||0,xe.state=2):S(!1,"invalid attribute spec for location "+We)}for(var at=0;at<$e.buffers.length;++at)!_t[at]&&$e.buffers[at]&&($e.buffers[at].destroy(),$e.buffers[at]=null);return $e.refresh(),ke}return ke.destroy=function(){for(var He=0;He<$e.buffers.length;++He)$e.buffers[He]&&$e.buffers[He].destroy();$e.buffers.length=0,$e.destroy()},ke._vao=$e,ke._reglType="vao",ke(Me)}return Ce}var Gv=35632,k_=35633,M_=35718,S_=35721;function E_(x,T,P,ne){var pe={},te={};function ce(Y,le,Ne,Xe){this.name=Y,this.id=le,this.location=Ne,this.info=Xe}function Te(Y,le){for(var Ne=0;Ne<Y.length;++Ne)if(Y[Ne].id===le.id){Y[Ne].location=le.location;return}Y.push(le)}function ze(Y,le,Ne){var Xe=Y===Gv?pe:te,_e=Xe[le];if(!_e){var Ze=T.str(le);_e=x.createShader(Y),x.shaderSource(_e,Ze),x.compileShader(_e),S.shaderError(x,_e,Ze,Y,Ne),Xe[le]=_e}return _e}var Pe={},Ce=[],Ie=0;function Ue(Y,le){this.id=Ie++,this.fragId=Y,this.vertId=le,this.program=null,this.uniforms=[],this.attributes=[],this.refCount=1,ne.profile&&(this.stats={uniformsCount:0,attributesCount:0})}function Ae(Y,le,Ne){var Xe,_e,Ze=ze(Gv,Y.fragId),Me=ze(k_,Y.vertId),$e=Y.program=x.createProgram();if(x.attachShader($e,Ze),x.attachShader($e,Me),Ne)for(Xe=0;Xe<Ne.length;++Xe){var ke=Ne[Xe];x.bindAttribLocation($e,ke[0],ke[1])}x.linkProgram($e),S.linkError(x,$e,T.str(Y.fragId),T.str(Y.vertId),le);var He=x.getProgramParameter($e,M_);ne.profile&&(Y.stats.uniformsCount=He);var _t=Y.uniforms;for(Xe=0;Xe<He;++Xe)if(_e=x.getActiveUniform($e,Xe),_e)if(_e.size>1)for(var Dt=0;Dt<_e.size;++Dt){var We=_e.name.replace("[0]","["+Dt+"]");Te(_t,new ce(We,T.id(We),x.getUniformLocation($e,We),_e))}else Te(_t,new ce(_e.name,T.id(_e.name),x.getUniformLocation($e,_e.name),_e));var Oe=x.getProgramParameter($e,S_);ne.profile&&(Y.stats.attributesCount=Oe);var xe=Y.attributes;for(Xe=0;Xe<Oe;++Xe)_e=x.getActiveAttrib($e,Xe),_e&&Te(xe,new ce(_e.name,T.id(_e.name),x.getAttribLocation($e,_e.name),_e))}ne.profile&&(P.getMaxUniformsCount=function(){var Y=0;return Ce.forEach(function(le){le.stats.uniformsCount>Y&&(Y=le.stats.uniformsCount)}),Y},P.getMaxAttributesCount=function(){var Y=0;return Ce.forEach(function(le){le.stats.attributesCount>Y&&(Y=le.stats.attributesCount)}),Y});function De(){pe={},te={};for(var Y=0;Y<Ce.length;++Y)Ae(Ce[Y],null,Ce[Y].attributes.map(function(le){return[le.location,le.name]}))}return{clear:function(){var Y=x.deleteShader.bind(x);ra(pe).forEach(Y),pe={},ra(te).forEach(Y),te={},Ce.forEach(function(le){x.deleteProgram(le.program)}),Ce.length=0,Pe={},P.shaderCount=0},program:function(Y,le,Ne,Xe){S.command(Y>=0,"missing vertex shader",Ne),S.command(le>=0,"missing fragment shader",Ne);var _e=Pe[le];_e||(_e=Pe[le]={});var Ze=_e[Y];if(Ze&&(Ze.refCount++,!Xe))return Ze;var Me=new Ue(le,Y);return P.shaderCount++,Ae(Me,Ne,Xe),Ze||(_e[Y]=Me),Ce.push(Me),t(Me,{destroy:function(){if(Me.refCount--,Me.refCount<=0){x.deleteProgram(Me.program);var $e=Ce.indexOf(Me);Ce.splice($e,1),P.shaderCount--}_e[Me.vertId].refCount<=0&&(x.deleteShader(te[Me.vertId]),delete te[Me.vertId],delete Pe[Me.fragId][Me.vertId]),Object.keys(Pe[Me.fragId]).length||(x.deleteShader(pe[Me.fragId]),delete pe[Me.fragId],delete Pe[Me.fragId])}})},restore:De,shader:ze,frag:-1,vert:-1}}var T_=6408,pl=5121,A_=3333,eh=5126;function L_(x,T,P,ne,pe,te,ce){function Te(Ce){var Ie;T.next===null?(S(pe.preserveDrawingBuffer,'you must create a webgl context with "preserveDrawingBuffer":true in order to read pixels from the drawing buffer'),Ie=pl):(S(T.next.colorAttachments[0].texture!==null,"You cannot read from a renderbuffer"),Ie=T.next.colorAttachments[0].texture._texture.type,te.oes_texture_float?(S(Ie===pl||Ie===eh,"Reading from a framebuffer is only allowed for the types 'uint8' and 'float'"),Ie===eh&&S(ce.readFloat,"Reading 'float' values is not permitted in your browser. For a fallback, please see: https://www.npmjs.com/package/glsl-read-float")):S(Ie===pl,"Reading from a framebuffer is only allowed for the type 'uint8'"));var Ue=0,Ae=0,De=ne.framebufferWidth,Y=ne.framebufferHeight,le=null;e(Ce)?le=Ce:Ce&&(S.type(Ce,"object","invalid arguments to regl.read()"),Ue=Ce.x|0,Ae=Ce.y|0,S(Ue>=0&&Ue<ne.framebufferWidth,"invalid x offset for regl.read"),S(Ae>=0&&Ae<ne.framebufferHeight,"invalid y offset for regl.read"),De=(Ce.width||ne.framebufferWidth-Ue)|0,Y=(Ce.height||ne.framebufferHeight-Ae)|0,le=Ce.data||null),le&&(Ie===pl?S(le instanceof Uint8Array,"buffer must be 'Uint8Array' when reading from a framebuffer of type 'uint8'"):Ie===eh&&S(le instanceof Float32Array,"buffer must be 'Float32Array' when reading from a framebuffer of type 'float'")),S(De>0&&De+Ue<=ne.framebufferWidth,"invalid width for read pixels"),S(Y>0&&Y+Ae<=ne.framebufferHeight,"invalid height for read pixels"),P();var Ne=De*Y*4;return le||(Ie===pl?le=new Uint8Array(Ne):Ie===eh&&(le=le||new Float32Array(Ne))),S.isTypedArray(le,"data buffer for regl.read() must be a typedarray"),S(le.byteLength>=Ne,"data buffer for regl.read() too small"),x.pixelStorei(A_,4),x.readPixels(Ue,Ae,De,Y,T_,Ie,le),le}function ze(Ce){var Ie;return T.setFBO({framebuffer:Ce.framebuffer},function(){Ie=Te(Ce)}),Ie}function Pe(Ce){return!Ce||!("framebuffer"in Ce)?Te(Ce):ze(Ce)}return Pe}function W0(x){return Array.prototype.slice.call(x)}function V0(x){return W0(x).join("")}function z_(){var x=0,T=[],P=[];function ne(Ie){for(var Ue=0;Ue<P.length;++Ue)if(P[Ue]===Ie)return T[Ue];var Ae="g"+x++;return T.push(Ae),P.push(Ie),Ae}function pe(){var Ie=[];function Ue(){Ie.push.apply(Ie,W0(arguments))}var Ae=[];function De(){var Y="v"+x++;return Ae.push(Y),arguments.length>0&&(Ie.push(Y,"="),Ie.push.apply(Ie,W0(arguments)),Ie.push(";")),Y}return t(Ue,{def:De,toString:function(){return V0([Ae.length>0?"var "+Ae.join(",")+";":"",V0(Ie)])}})}function te(){var Ie=pe(),Ue=pe(),Ae=Ie.toString,De=Ue.toString;function Y(le,Ne){Ue(le,Ne,"=",Ie.def(le,Ne),";")}return t(function(){Ie.apply(Ie,W0(arguments))},{def:Ie.def,entry:Ie,exit:Ue,save:Y,set:function(le,Ne,Xe){Y(le,Ne),Ie(le,Ne,"=",Xe,";")},toString:function(){return Ae()+De()}})}function ce(){var Ie=V0(arguments),Ue=te(),Ae=te(),De=Ue.toString,Y=Ae.toString;return t(Ue,{then:function(){return Ue.apply(Ue,W0(arguments)),this},else:function(){return Ae.apply(Ae,W0(arguments)),this},toString:function(){var le=Y();return le&&(le="else{"+le+"}"),V0(["if(",Ie,"){",De(),"}",le])}})}var Te=pe(),ze={};function Pe(Ie,Ue){var Ae=[];function De(){var _e="a"+Ae.length;return Ae.push(_e),_e}Ue=Ue||0;for(var Y=0;Y<Ue;++Y)De();var le=te(),Ne=le.toString,Xe=ze[Ie]=t(le,{arg:De,toString:function(){return V0(["function(",Ae.join(),"){",Ne(),"}"])}});return Xe}function Ce(){var Ie=['"use strict";',Te,"return {"];Object.keys(ze).forEach(function(De){Ie.push('"',De,'":',ze[De].toString(),",")}),Ie.push("}");var Ue=V0(Ie).replace(/;/g,`;
`).replace(/}/g,`}
`).replace(/{/g,`{
`),Ae=Function.apply(null,T.concat(Ue));return Ae.apply(null,P)}return{global:Te,link:ne,block:pe,proc:Pe,scope:te,cond:ce,compile:Ce}}var Y0="xyzw".split(""),qv=5121,X0=1,Cd=2,Rd=0,Nd=1,Pd=2,Od=3,th=4,$v=5,Hv=6,Bv="dither",jv="blend.enable",Uv="blend.color",Id="blend.equation",Fd="blend.func",Wv="depth.enable",Vv="depth.func",Yv="depth.range",Xv="depth.mask",Dd="colorMask",Kv="cull.enable",Qv="cull.face",Gd="frontFace",qd="lineWidth",Zv="polygonOffset.enable",$d="polygonOffset.offset",Jv="sample.alpha",e2="sample.enable",Hd="sample.coverage",t2="stencil.enable",o2="stencil.mask",Bd="stencil.func",jd="stencil.opFront",ml="stencil.opBack",n2="scissor.enable",oh="scissor.box",bi="viewport",vl="profile",Hs="framebuffer",gl="vert",xl="frag",Bs="elements",js="primitive",Us="count",nh="offset",rh="instances",yl="vao",Ud="Width",Wd="Height",K0=Hs+Ud,Q0=Hs+Wd,C_=bi+Ud,R_=bi+Wd,r2="drawingBuffer",a2=r2+Ud,i2=r2+Wd,N_=[Fd,Id,Bd,jd,ml,Hd,bi,oh,$d],Z0=34962,P_=34963,O_=35632,I_=35633,s2=3553,F_=34067,D_=2884,G_=3042,q_=3024,$_=2960,H_=2929,B_=3089,j_=32823,U_=32926,W_=32928,Vd=5126,ah=35664,ih=35665,sh=35666,Yd=5124,ch=35667,lh=35668,fh=35669,Xd=35670,hh=35671,uh=35672,dh=35673,bl=35674,wl=35675,_l=35676,kl=35678,Ml=35680,c2=4,Sl=1028,Ws=1029,l2=2304,Kd=2305,V_=32775,Y_=32776,X_=519,Xi=7680,f2=0,h2=1,u2=32774,K_=513,d2=36160,Q_=36064,ri={0:0,1:1,zero:0,one:1,"src color":768,"one minus src color":769,"src alpha":770,"one minus src alpha":771,"dst color":774,"one minus dst color":775,"dst alpha":772,"one minus dst alpha":773,"constant color":32769,"one minus constant color":32770,"constant alpha":32771,"one minus constant alpha":32772,"src alpha saturate":776},p2=["constant color, constant alpha","one minus constant color, constant alpha","constant color, one minus constant alpha","one minus constant color, one minus constant alpha","constant alpha, constant color","constant alpha, one minus constant color","one minus constant alpha, constant color","one minus constant alpha, one minus constant color"],J0={never:512,less:513,"<":513,equal:514,"=":514,"==":514,"===":514,lequal:515,"<=":515,greater:516,">":516,notequal:517,"!=":517,"!==":517,gequal:518,">=":518,always:519},Ki={0:0,zero:0,keep:7680,replace:7681,increment:7682,decrement:7683,"increment wrap":34055,"decrement wrap":34056,invert:5386},m2={frag:O_,vert:I_},Qd={cw:l2,ccw:Kd};function ph(x){return Array.isArray(x)||e(x)||Da(x)}function v2(x){return x.sort(function(T,P){return T===bi?-1:P===bi?1:T<P?-1:1})}function Nr(x,T,P,ne){this.thisDep=x,this.contextDep=T,this.propDep=P,this.append=ne}function Qi(x){return x&&!(x.thisDep||x.contextDep||x.propDep)}function wn(x){return new Nr(!1,!1,!1,x)}function Xr(x,T){var P=x.type;if(P===Rd){var ne=x.data.length;return new Nr(!0,ne>=1,ne>=2,T)}else if(P===th){var pe=x.data;return new Nr(pe.thisDep,pe.contextDep,pe.propDep,T)}else{if(P===$v)return new Nr(!1,!1,!1,T);if(P===Hv){for(var te=!1,ce=!1,Te=!1,ze=0;ze<x.data.length;++ze){var Pe=x.data[ze];if(Pe.type===Nd)Te=!0;else if(Pe.type===Pd)ce=!0;else if(Pe.type===Od)te=!0;else if(Pe.type===Rd){te=!0;var Ce=Pe.data;Ce>=1&&(ce=!0),Ce>=2&&(Te=!0)}else Pe.type===th&&(te=te||Pe.data.thisDep,ce=ce||Pe.data.contextDep,Te=Te||Pe.data.propDep)}return new Nr(te,ce,Te,T)}else return new Nr(P===Od,P===Pd,P===Nd,T)}}var g2=new Nr(!1,!1,!1,function(){});function Z_(x,T,P,ne,pe,te,ce,Te,ze,Pe,Ce,Ie,Ue,Ae,De){var Y=Pe.Record,le={add:32774,subtract:32778,"reverse subtract":32779};P.ext_blend_minmax&&(le.min=V_,le.max=Y_);var Ne=P.angle_instanced_arrays,Xe=P.webgl_draw_buffers,_e={dirty:!0,profile:De.profile},Ze={},Me=[],$e={},ke={};function He(z){return z.replace(".","_")}function _t(z,M,D){var W=He(z);Me.push(z),Ze[W]=_e[W]=!!D,$e[W]=M}function Dt(z,M,D){var W=He(z);Me.push(z),Array.isArray(D)?(_e[W]=D.slice(),Ze[W]=D.slice()):_e[W]=Ze[W]=D,ke[W]=M}_t(Bv,q_),_t(jv,G_),Dt(Uv,"blendColor",[0,0,0,0]),Dt(Id,"blendEquationSeparate",[u2,u2]),Dt(Fd,"blendFuncSeparate",[h2,f2,h2,f2]),_t(Wv,H_,!0),Dt(Vv,"depthFunc",K_),Dt(Yv,"depthRange",[0,1]),Dt(Xv,"depthMask",!0),Dt(Dd,Dd,[!0,!0,!0,!0]),_t(Kv,D_),Dt(Qv,"cullFace",Ws),Dt(Gd,Gd,Kd),Dt(qd,qd,1),_t(Zv,j_),Dt($d,"polygonOffset",[0,0]),_t(Jv,U_),_t(e2,W_),Dt(Hd,"sampleCoverage",[1,!1]),_t(t2,$_),Dt(o2,"stencilMask",-1),Dt(Bd,"stencilFunc",[X_,0,-1]),Dt(jd,"stencilOpSeparate",[Sl,Xi,Xi,Xi]),Dt(ml,"stencilOpSeparate",[Ws,Xi,Xi,Xi]),_t(n2,B_),Dt(oh,"scissor",[0,0,x.drawingBufferWidth,x.drawingBufferHeight]),Dt(bi,bi,[0,0,x.drawingBufferWidth,x.drawingBufferHeight]);var We={gl:x,context:Ue,strings:T,next:Ze,current:_e,draw:Ie,elements:te,buffer:pe,shader:Ce,attributes:Pe.state,vao:Pe,uniforms:ze,framebuffer:Te,extensions:P,timer:Ae,isBufferArgs:ph},Oe={primTypes:D0,compareFuncs:J0,blendFuncs:ri,blendEquations:le,stencilOps:Ki,glTypes:Fs,orientationType:Qd};S.optional(function(){We.isArrayLike=dn}),Xe&&(Oe.backBuffer=[Ws],Oe.drawBuffer=Qt(ne.maxDrawbuffers,function(z){return z===0?[0]:Qt(z,function(M){return Q_+M})}));var xe=0;function Nt(){var z=z_(),M=z.link,D=z.global;z.id=xe++,z.batchId="0";var W=M(We),X=z.shared={props:"a0"};Object.keys(We).forEach(function(I){X[I]=D.def(W,".",I)}),S.optional(function(){z.CHECK=M(S),z.commandStr=S.guessCommand(),z.command=M(z.commandStr),z.assert=function(I,L,U){I("if(!(",L,"))",this.CHECK,".commandRaise(",M(U),",",this.command,");")},Oe.invalidBlendCombinations=p2});var $=z.next={},G=z.current={};Object.keys(ke).forEach(function(I){Array.isArray(_e[I])&&($[I]=D.def(X.next,".",I),G[I]=D.def(X.current,".",I))});var j=z.constants={};Object.keys(Oe).forEach(function(I){j[I]=D.def(JSON.stringify(Oe[I]))}),z.invoke=function(I,L){switch(L.type){case Rd:var U=["this",X.context,X.props,z.batchId];return I.def(M(L.data),".call(",U.slice(0,Math.max(L.data.length+1,4)),")");case Nd:return I.def(X.props,L.data);case Pd:return I.def(X.context,L.data);case Od:return I.def("this",L.data);case th:return L.data.append(z,I),L.data.ref;case $v:return L.data.toString();case Hv:return L.data.map(function(Q){return z.invoke(I,Q)})}},z.attribCache={};var C={};return z.scopeAttrib=function(I){var L=T.id(I);if(L in C)return C[L];var U=Pe.scope[L];U||(U=Pe.scope[L]=new Y);var Q=C[L]=M(U);return Q},z}function Wt(z){var M=z.static,D=z.dynamic,W;if(vl in M){var X=!!M[vl];W=wn(function(G,j){return X}),W.enable=X}else if(vl in D){var $=D[vl];W=Xr($,function(G,j){return G.invoke(j,$)})}return W}function at(z,M){var D=z.static,W=z.dynamic;if(Hs in D){var X=D[Hs];return X?(X=Te.getFramebuffer(X),S.command(X,"invalid framebuffer object"),wn(function(G,j){var C=G.link(X),I=G.shared;j.set(I.framebuffer,".next",C);var L=I.context;return j.set(L,"."+K0,C+".width"),j.set(L,"."+Q0,C+".height"),C})):wn(function(G,j){var C=G.shared;j.set(C.framebuffer,".next","null");var I=C.context;return j.set(I,"."+K0,I+"."+a2),j.set(I,"."+Q0,I+"."+i2),"null"})}else if(Hs in W){var $=W[Hs];return Xr($,function(G,j){var C=G.invoke(j,$),I=G.shared,L=I.framebuffer,U=j.def(L,".getFramebuffer(",C,")");S.optional(function(){G.assert(j,"!"+C+"||"+U,"invalid framebuffer object")}),j.set(L,".next",U);var Q=I.context;return j.set(Q,"."+K0,U+"?"+U+".width:"+Q+"."+a2),j.set(Q,"."+Q0,U+"?"+U+".height:"+Q+"."+i2),U})}else return null}function to(z,M,D){var W=z.static,X=z.dynamic;function $(C){if(C in W){var I=W[C];S.commandType(I,"object","invalid "+C,D.commandStr);var L=!0,U=I.x|0,Q=I.y|0,de,me;return"width"in I?(de=I.width|0,S.command(de>=0,"invalid "+C,D.commandStr)):L=!1,"height"in I?(me=I.height|0,S.command(me>=0,"invalid "+C,D.commandStr)):L=!1,new Nr(!L&&M&&M.thisDep,!L&&M&&M.contextDep,!L&&M&&M.propDep,function(vt,Yt){var it=vt.shared.context,Tt=de;"width"in I||(Tt=Yt.def(it,".",K0,"-",U));var $t=me;return"height"in I||($t=Yt.def(it,".",Q0,"-",Q)),[U,Q,Tt,$t]})}else if(C in X){var fe=X[C],Re=Xr(fe,function(vt,Yt){var it=vt.invoke(Yt,fe);S.optional(function(){vt.assert(Yt,it+"&&typeof "+it+'==="object"',"invalid "+C)});var Tt=vt.shared.context,$t=Yt.def(it,".x|0"),bo=Yt.def(it,".y|0"),cn=Yt.def('"width" in ',it,"?",it,".width|0:","(",Tt,".",K0,"-",$t,")"),Pr=Yt.def('"height" in ',it,"?",it,".height|0:","(",Tt,".",Q0,"-",bo,")");return S.optional(function(){vt.assert(Yt,cn+">=0&&"+Pr+">=0","invalid "+C)}),[$t,bo,cn,Pr]});return M&&(Re.thisDep=Re.thisDep||M.thisDep,Re.contextDep=Re.contextDep||M.contextDep,Re.propDep=Re.propDep||M.propDep),Re}else return M?new Nr(M.thisDep,M.contextDep,M.propDep,function(vt,Yt){var it=vt.shared.context;return[0,0,Yt.def(it,".",K0),Yt.def(it,".",Q0)]}):null}var G=$(bi);if(G){var j=G;G=new Nr(G.thisDep,G.contextDep,G.propDep,function(C,I){var L=j.append(C,I),U=C.shared.context;return I.set(U,"."+C_,L[2]),I.set(U,"."+R_,L[3]),L})}return{viewport:G,scissor_box:$(oh)}}function qt(z,M){var D=z.static,W=typeof D[xl]=="string"&&typeof D[gl]=="string";if(W){if(Object.keys(M.dynamic).length>0)return null;var X=M.static,$=Object.keys(X);if($.length>0&&typeof X[$[0]]=="number"){for(var G=[],j=0;j<$.length;++j)S(typeof X[$[j]]=="number","must specify all vertex attribute locations when using vaos"),G.push([X[$[j]]|0,$[j]]);return G}}return null}function Kt(z,M,D){var W=z.static,X=z.dynamic;function $(L){if(L in W){var U=T.id(W[L]);S.optional(function(){Ce.shader(m2[L],U,S.guessCommand())});var Q=wn(function(){return U});return Q.id=U,Q}else if(L in X){var de=X[L];return Xr(de,function(me,fe){var Re=me.invoke(fe,de),vt=fe.def(me.shared.strings,".id(",Re,")");return S.optional(function(){fe(me.shared.shader,".shader(",m2[L],",",vt,",",me.command,");")}),vt})}return null}var G=$(xl),j=$(gl),C=null,I;return Qi(G)&&Qi(j)?(C=Ce.program(j.id,G.id,null,D),I=wn(function(L,U){return L.link(C)})):I=new Nr(G&&G.thisDep||j&&j.thisDep,G&&G.contextDep||j&&j.contextDep,G&&G.propDep||j&&j.propDep,function(L,U){var Q=L.shared.shader,de;G?de=G.append(L,U):de=U.def(Q,".",xl);var me;j?me=j.append(L,U):me=U.def(Q,".",gl);var fe=Q+".program("+me+","+de;return S.optional(function(){fe+=","+L.command}),U.def(fe+")")}),{frag:G,vert:j,progVar:I,program:C}}function yo(z,M){var D=z.static,W=z.dynamic;function X(){if(Bs in D){var L=D[Bs];ph(L)?L=te.getElements(te.create(L,!0)):L&&(L=te.getElements(L),S.command(L,"invalid elements",M.commandStr));var U=wn(function(de,me){if(L){var fe=de.link(L);return de.ELEMENTS=fe,fe}return de.ELEMENTS=null,null});return U.value=L,U}else if(Bs in W){var Q=W[Bs];return Xr(Q,function(de,me){var fe=de.shared,Re=fe.isBufferArgs,vt=fe.elements,Yt=de.invoke(me,Q),it=me.def("null"),Tt=me.def(Re,"(",Yt,")"),$t=de.cond(Tt).then(it,"=",vt,".createStream(",Yt,");").else(it,"=",vt,".getElements(",Yt,");");return S.optional(function(){de.assert($t.else,"!"+Yt+"||"+it,"invalid elements")}),me.entry($t),me.exit(de.cond(Tt).then(vt,".destroyStream(",it,");")),de.ELEMENTS=it,it})}return null}var $=X();function G(){if(js in D){var L=D[js];return S.commandParameter(L,D0,"invalid primitve",M.commandStr),wn(function(Q,de){return D0[L]})}else if(js in W){var U=W[js];return Xr(U,function(Q,de){var me=Q.constants.primTypes,fe=Q.invoke(de,U);return S.optional(function(){Q.assert(de,fe+" in "+me,"invalid primitive, must be one of "+Object.keys(D0))}),de.def(me,"[",fe,"]")})}else if($)return Qi($)?$.value?wn(function(Q,de){return de.def(Q.ELEMENTS,".primType")}):wn(function(){return c2}):new Nr($.thisDep,$.contextDep,$.propDep,function(Q,de){var me=Q.ELEMENTS;return de.def(me,"?",me,".primType:",c2)});return null}function j(L,U){if(L in D){var Q=D[L]|0;return S.command(!U||Q>=0,"invalid "+L,M.commandStr),wn(function(me,fe){return U&&(me.OFFSET=Q),Q})}else if(L in W){var de=W[L];return Xr(de,function(me,fe){var Re=me.invoke(fe,de);return U&&(me.OFFSET=Re,S.optional(function(){me.assert(fe,Re+">=0","invalid "+L)})),Re})}else if(U&&$)return wn(function(me,fe){return me.OFFSET="0",0});return null}var C=j(nh,!0);function I(){if(Us in D){var L=D[Us]|0;return S.command(typeof L=="number"&&L>=0,"invalid vertex count",M.commandStr),wn(function(){return L})}else if(Us in W){var U=W[Us];return Xr(U,function(me,fe){var Re=me.invoke(fe,U);return S.optional(function(){me.assert(fe,"typeof "+Re+'==="number"&&'+Re+">=0&&"+Re+"===("+Re+"|0)","invalid vertex count")}),Re})}else if($)if(Qi($)){if($)return C?new Nr(C.thisDep,C.contextDep,C.propDep,function(me,fe){var Re=fe.def(me.ELEMENTS,".vertCount-",me.OFFSET);return S.optional(function(){me.assert(fe,Re+">=0","invalid vertex offset/element buffer too small")}),Re}):wn(function(me,fe){return fe.def(me.ELEMENTS,".vertCount")});var Q=wn(function(){return-1});return S.optional(function(){Q.MISSING=!0}),Q}else{var de=new Nr($.thisDep||C.thisDep,$.contextDep||C.contextDep,$.propDep||C.propDep,function(me,fe){var Re=me.ELEMENTS;return me.OFFSET?fe.def(Re,"?",Re,".vertCount-",me.OFFSET,":-1"):fe.def(Re,"?",Re,".vertCount:-1")});return S.optional(function(){de.DYNAMIC=!0}),de}return null}return{elements:$,primitive:G(),count:I(),instances:j(rh,!1),offset:C}}function _n(z,M){var D=z.static,W=z.dynamic,X={};return Me.forEach(function($){var G=He($);function j(C,I){if($ in D){var L=C(D[$]);X[G]=wn(function(){return L})}else if($ in W){var U=W[$];X[G]=Xr(U,function(Q,de){return I(Q,de,Q.invoke(de,U))})}}switch($){case Kv:case jv:case Bv:case t2:case Wv:case n2:case Zv:case Jv:case e2:case Xv:return j(function(C){return S.commandType(C,"boolean",$,M.commandStr),C},function(C,I,L){return S.optional(function(){C.assert(I,"typeof "+L+'==="boolean"',"invalid flag "+$,C.commandStr)}),L});case Vv:return j(function(C){return S.commandParameter(C,J0,"invalid "+$,M.commandStr),J0[C]},function(C,I,L){var U=C.constants.compareFuncs;return S.optional(function(){C.assert(I,L+" in "+U,"invalid "+$+", must be one of "+Object.keys(J0))}),I.def(U,"[",L,"]")});case Yv:return j(function(C){return S.command(dn(C)&&C.length===2&&typeof C[0]=="number"&&typeof C[1]=="number"&&C[0]<=C[1],"depth range is 2d array",M.commandStr),C},function(C,I,L){S.optional(function(){C.assert(I,C.shared.isArrayLike+"("+L+")&&"+L+".length===2&&typeof "+L+'[0]==="number"&&typeof '+L+'[1]==="number"&&'+L+"[0]<="+L+"[1]","depth range must be a 2d array")});var U=I.def("+",L,"[0]"),Q=I.def("+",L,"[1]");return[U,Q]});case Fd:return j(function(C){S.commandType(C,"object","blend.func",M.commandStr);var I="srcRGB"in C?C.srcRGB:C.src,L="srcAlpha"in C?C.srcAlpha:C.src,U="dstRGB"in C?C.dstRGB:C.dst,Q="dstAlpha"in C?C.dstAlpha:C.dst;return S.commandParameter(I,ri,G+".srcRGB",M.commandStr),S.commandParameter(L,ri,G+".srcAlpha",M.commandStr),S.commandParameter(U,ri,G+".dstRGB",M.commandStr),S.commandParameter(Q,ri,G+".dstAlpha",M.commandStr),S.command(p2.indexOf(I+", "+U)===-1,"unallowed blending combination (srcRGB, dstRGB) = ("+I+", "+U+")",M.commandStr),[ri[I],ri[U],ri[L],ri[Q]]},function(C,I,L){var U=C.constants.blendFuncs;S.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid blend func, must be an object")});function Q(it,Tt){var $t=I.def('"',it,Tt,'" in ',L,"?",L,".",it,Tt,":",L,".",it);return S.optional(function(){C.assert(I,$t+" in "+U,"invalid "+$+"."+it+Tt+", must be one of "+Object.keys(ri))}),$t}var de=Q("src","RGB"),me=Q("dst","RGB");S.optional(function(){var it=C.constants.invalidBlendCombinations;C.assert(I,it+".indexOf("+de+'+", "+'+me+") === -1 ","unallowed blending combination for (srcRGB, dstRGB)")});var fe=I.def(U,"[",de,"]"),Re=I.def(U,"[",Q("src","Alpha"),"]"),vt=I.def(U,"[",me,"]"),Yt=I.def(U,"[",Q("dst","Alpha"),"]");return[fe,vt,Re,Yt]});case Id:return j(function(C){if(typeof C=="string")return S.commandParameter(C,le,"invalid "+$,M.commandStr),[le[C],le[C]];if(typeof C=="object")return S.commandParameter(C.rgb,le,$+".rgb",M.commandStr),S.commandParameter(C.alpha,le,$+".alpha",M.commandStr),[le[C.rgb],le[C.alpha]];S.commandRaise("invalid blend.equation",M.commandStr)},function(C,I,L){var U=C.constants.blendEquations,Q=I.def(),de=I.def(),me=C.cond("typeof ",L,'==="string"');return S.optional(function(){function fe(Re,vt,Yt){C.assert(Re,Yt+" in "+U,"invalid "+vt+", must be one of "+Object.keys(le))}fe(me.then,$,L),C.assert(me.else,L+"&&typeof "+L+'==="object"',"invalid "+$),fe(me.else,$+".rgb",L+".rgb"),fe(me.else,$+".alpha",L+".alpha")}),me.then(Q,"=",de,"=",U,"[",L,"];"),me.else(Q,"=",U,"[",L,".rgb];",de,"=",U,"[",L,".alpha];"),I(me),[Q,de]});case Uv:return j(function(C){return S.command(dn(C)&&C.length===4,"blend.color must be a 4d array",M.commandStr),Qt(4,function(I){return+C[I]})},function(C,I,L){return S.optional(function(){C.assert(I,C.shared.isArrayLike+"("+L+")&&"+L+".length===4","blend.color must be a 4d array")}),Qt(4,function(U){return I.def("+",L,"[",U,"]")})});case o2:return j(function(C){return S.commandType(C,"number",G,M.commandStr),C|0},function(C,I,L){return S.optional(function(){C.assert(I,"typeof "+L+'==="number"',"invalid stencil.mask")}),I.def(L,"|0")});case Bd:return j(function(C){S.commandType(C,"object",G,M.commandStr);var I=C.cmp||"keep",L=C.ref||0,U="mask"in C?C.mask:-1;return S.commandParameter(I,J0,$+".cmp",M.commandStr),S.commandType(L,"number",$+".ref",M.commandStr),S.commandType(U,"number",$+".mask",M.commandStr),[J0[I],L,U]},function(C,I,L){var U=C.constants.compareFuncs;S.optional(function(){function fe(){C.assert(I,Array.prototype.join.call(arguments,""),"invalid stencil.func")}fe(L+"&&typeof ",L,'==="object"'),fe('!("cmp" in ',L,")||(",L,".cmp in ",U,")")});var Q=I.def('"cmp" in ',L,"?",U,"[",L,".cmp]",":",Xi),de=I.def(L,".ref|0"),me=I.def('"mask" in ',L,"?",L,".mask|0:-1");return[Q,de,me]});case jd:case ml:return j(function(C){S.commandType(C,"object",G,M.commandStr);var I=C.fail||"keep",L=C.zfail||"keep",U=C.zpass||"keep";return S.commandParameter(I,Ki,$+".fail",M.commandStr),S.commandParameter(L,Ki,$+".zfail",M.commandStr),S.commandParameter(U,Ki,$+".zpass",M.commandStr),[$===ml?Ws:Sl,Ki[I],Ki[L],Ki[U]]},function(C,I,L){var U=C.constants.stencilOps;S.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid "+$)});function Q(de){return S.optional(function(){C.assert(I,'!("'+de+'" in '+L+")||("+L+"."+de+" in "+U+")","invalid "+$+"."+de+", must be one of "+Object.keys(Ki))}),I.def('"',de,'" in ',L,"?",U,"[",L,".",de,"]:",Xi)}return[$===ml?Ws:Sl,Q("fail"),Q("zfail"),Q("zpass")]});case $d:return j(function(C){S.commandType(C,"object",G,M.commandStr);var I=C.factor|0,L=C.units|0;return S.commandType(I,"number",G+".factor",M.commandStr),S.commandType(L,"number",G+".units",M.commandStr),[I,L]},function(C,I,L){S.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid "+$)});var U=I.def(L,".factor|0"),Q=I.def(L,".units|0");return[U,Q]});case Qv:return j(function(C){var I=0;return C==="front"?I=Sl:C==="back"&&(I=Ws),S.command(!!I,G,M.commandStr),I},function(C,I,L){return S.optional(function(){C.assert(I,L+'==="front"||'+L+'==="back"',"invalid cull.face")}),I.def(L,'==="front"?',Sl,":",Ws)});case qd:return j(function(C){return S.command(typeof C=="number"&&C>=ne.lineWidthDims[0]&&C<=ne.lineWidthDims[1],"invalid line width, must be a positive number between "+ne.lineWidthDims[0]+" and "+ne.lineWidthDims[1],M.commandStr),C},function(C,I,L){return S.optional(function(){C.assert(I,"typeof "+L+'==="number"&&'+L+">="+ne.lineWidthDims[0]+"&&"+L+"<="+ne.lineWidthDims[1],"invalid line width")}),L});case Gd:return j(function(C){return S.commandParameter(C,Qd,G,M.commandStr),Qd[C]},function(C,I,L){return S.optional(function(){C.assert(I,L+'==="cw"||'+L+'==="ccw"',"invalid frontFace, must be one of cw,ccw")}),I.def(L+'==="cw"?'+l2+":"+Kd)});case Dd:return j(function(C){return S.command(dn(C)&&C.length===4,"color.mask must be length 4 array",M.commandStr),C.map(function(I){return!!I})},function(C,I,L){return S.optional(function(){C.assert(I,C.shared.isArrayLike+"("+L+")&&"+L+".length===4","invalid color.mask")}),Qt(4,function(U){return"!!"+L+"["+U+"]"})});case Hd:return j(function(C){S.command(typeof C=="object"&&C,G,M.commandStr);var I="value"in C?C.value:1,L=!!C.invert;return S.command(typeof I=="number"&&I>=0&&I<=1,"sample.coverage.value must be a number between 0 and 1",M.commandStr),[I,L]},function(C,I,L){S.optional(function(){C.assert(I,L+"&&typeof "+L+'==="object"',"invalid sample.coverage")});var U=I.def('"value" in ',L,"?+",L,".value:1"),Q=I.def("!!",L,".invert");return[U,Q]})}}),X}function qn(z,M){var D=z.static,W=z.dynamic,X={};return Object.keys(D).forEach(function($){var G=D[$],j;if(typeof G=="number"||typeof G=="boolean")j=wn(function(){return G});else if(typeof G=="function"){var C=G._reglType;C==="texture2d"||C==="textureCube"?j=wn(function(I){return I.link(G)}):C==="framebuffer"||C==="framebufferCube"?(S.command(G.color.length>0,'missing color attachment for framebuffer sent to uniform "'+$+'"',M.commandStr),j=wn(function(I){return I.link(G.color[0])})):S.commandRaise('invalid data for uniform "'+$+'"',M.commandStr)}else dn(G)?j=wn(function(I){var L=I.global.def("[",Qt(G.length,function(U){return S.command(typeof G[U]=="number"||typeof G[U]=="boolean","invalid uniform "+$,I.commandStr),G[U]}),"]");return L}):S.commandRaise('invalid or missing data for uniform "'+$+'"',M.commandStr);j.value=G,X[$]=j}),Object.keys(W).forEach(function($){var G=W[$];X[$]=Xr(G,function(j,C){return j.invoke(C,G)})}),X}function io(z,M){var D=z.static,W=z.dynamic,X={};return Object.keys(D).forEach(function($){var G=D[$],j=T.id($),C=new Y;if(ph(G))C.state=X0,C.buffer=pe.getBuffer(pe.create(G,Z0,!1,!0)),C.type=0;else{var I=pe.getBuffer(G);if(I)C.state=X0,C.buffer=I,C.type=0;else if(S.command(typeof G=="object"&&G,"invalid data for attribute "+$,M.commandStr),"constant"in G){var L=G.constant;C.buffer="null",C.state=Cd,typeof L=="number"?C.x=L:(S.command(dn(L)&&L.length>0&&L.length<=4,"invalid constant for attribute "+$,M.commandStr),Y0.forEach(function(vt,Yt){Yt<L.length&&(C[vt]=L[Yt])}))}else{ph(G.buffer)?I=pe.getBuffer(pe.create(G.buffer,Z0,!1,!0)):I=pe.getBuffer(G.buffer),S.command(!!I,'missing buffer for attribute "'+$+'"',M.commandStr);var U=G.offset|0;S.command(U>=0,'invalid offset for attribute "'+$+'"',M.commandStr);var Q=G.stride|0;S.command(Q>=0&&Q<256,'invalid stride for attribute "'+$+'", must be integer betweeen [0, 255]',M.commandStr);var de=G.size|0;S.command(!("size"in G)||de>0&&de<=4,'invalid size for attribute "'+$+'", must be 1,2,3,4',M.commandStr);var me=!!G.normalized,fe=0;"type"in G&&(S.commandParameter(G.type,Fs,"invalid type for attribute "+$,M.commandStr),fe=Fs[G.type]);var Re=G.divisor|0;"divisor"in G&&(S.command(Re===0||Ne,'cannot specify divisor for attribute "'+$+'", instancing not supported',M.commandStr),S.command(Re>=0,'invalid divisor for attribute "'+$+'"',M.commandStr)),S.optional(function(){var vt=M.commandStr,Yt=["buffer","offset","divisor","normalized","type","size","stride"];Object.keys(G).forEach(function(it){S.command(Yt.indexOf(it)>=0,'unknown parameter "'+it+'" for attribute pointer "'+$+'" (valid parameters are '+Yt+")",vt)})}),C.buffer=I,C.state=X0,C.size=de,C.normalized=me,C.type=fe||I.dtype,C.offset=U,C.stride=Q,C.divisor=Re}}X[$]=wn(function(vt,Yt){var it=vt.attribCache;if(j in it)return it[j];var Tt={isStream:!1};return Object.keys(C).forEach(function($t){Tt[$t]=C[$t]}),C.buffer&&(Tt.buffer=vt.link(C.buffer),Tt.type=Tt.type||Tt.buffer+".dtype"),it[j]=Tt,Tt})}),Object.keys(W).forEach(function($){var G=W[$];function j(C,I){var L=C.invoke(I,G),U=C.shared,Q=C.constants,de=U.isBufferArgs,me=U.buffer;S.optional(function(){C.assert(I,L+"&&(typeof "+L+'==="object"||typeof '+L+'==="function")&&('+de+"("+L+")||"+me+".getBuffer("+L+")||"+me+".getBuffer("+L+".buffer)||"+de+"("+L+'.buffer)||("constant" in '+L+"&&(typeof "+L+'.constant==="number"||'+U.isArrayLike+"("+L+".constant))))",'invalid dynamic attribute "'+$+'"')});var fe={isStream:I.def(!1)},Re=new Y;Re.state=X0,Object.keys(Re).forEach(function(Tt){fe[Tt]=I.def(""+Re[Tt])});var vt=fe.buffer,Yt=fe.type;I("if(",de,"(",L,")){",fe.isStream,"=true;",vt,"=",me,".createStream(",Z0,",",L,");",Yt,"=",vt,".dtype;","}else{",vt,"=",me,".getBuffer(",L,");","if(",vt,"){",Yt,"=",vt,".dtype;",'}else if("constant" in ',L,"){",fe.state,"=",Cd,";","if(typeof "+L+'.constant === "number"){',fe[Y0[0]],"=",L,".constant;",Y0.slice(1).map(function(Tt){return fe[Tt]}).join("="),"=0;","}else{",Y0.map(function(Tt,$t){return fe[Tt]+"="+L+".constant.length>"+$t+"?"+L+".constant["+$t+"]:0;"}).join(""),"}}else{","if(",de,"(",L,".buffer)){",vt,"=",me,".createStream(",Z0,",",L,".buffer);","}else{",vt,"=",me,".getBuffer(",L,".buffer);","}",Yt,'="type" in ',L,"?",Q.glTypes,"[",L,".type]:",vt,".dtype;",fe.normalized,"=!!",L,".normalized;");function it(Tt){I(fe[Tt],"=",L,".",Tt,"|0;")}return it("size"),it("offset"),it("stride"),it("divisor"),I("}}"),I.exit("if(",fe.isStream,"){",me,".destroyStream(",vt,");","}"),fe}X[$]=Xr(G,j)}),X}function Cn(z,M){var D=z.static,W=z.dynamic;if(yl in D){var X=D[yl];return X!==null&&Pe.getVAO(X)===null&&(X=Pe.createVAO(X)),wn(function(G){return G.link(Pe.getVAO(X))})}else if(yl in W){var $=W[yl];return Xr($,function(G,j){var C=G.invoke(j,$);return j.def(G.shared.vao+".getVAO("+C+")")})}return null}function Uo(z){var M=z.static,D=z.dynamic,W={};return Object.keys(M).forEach(function(X){var $=M[X];W[X]=wn(function(G,j){return typeof $=="number"||typeof $=="boolean"?""+$:G.link($)})}),Object.keys(D).forEach(function(X){var $=D[X];W[X]=Xr($,function(G,j){return G.invoke(j,$)})}),W}function kn(z,M,D,W,X){var $=z.static,G=z.dynamic;S.optional(function(){var it=[Hs,gl,xl,Bs,js,nh,Us,rh,vl,yl].concat(Me);function Tt($t){Object.keys($t).forEach(function(bo){S.command(it.indexOf(bo)>=0,'unknown parameter "'+bo+'"',X.commandStr)})}Tt($),Tt(G)});var j=qt(z,M),C=at(z,X),I=to(z,C,X),L=yo(z,X),U=_n(z,X),Q=Kt(z,X,j);function de(it){var Tt=I[it];Tt&&(U[it]=Tt)}de(bi),de(He(oh));var me=Object.keys(U).length>0,fe={framebuffer:C,draw:L,shader:Q,state:U,dirty:me,scopeVAO:null,drawVAO:null,useVAO:!1,attributes:{}};if(fe.profile=Wt(z,X),fe.uniforms=qn(D,X),fe.drawVAO=fe.scopeVAO=Cn(z,X),!fe.drawVAO&&Q.program&&!j&&P.angle_instanced_arrays){var Re=!0,vt=Q.program.attributes.map(function(it){var Tt=M.static[it];return Re=Re&&!!Tt,Tt});if(Re&&vt.length>0){var Yt=Pe.getVAO(Pe.createVAO(vt));fe.drawVAO=new Nr(null,null,null,function(it,Tt){return it.link(Yt)}),fe.useVAO=!0}}return j?fe.useVAO=!0:fe.attributes=io(M,X),fe.context=Uo(W,X),fe}function Rn(z,M,D){var W=z.shared,X=W.context,$=z.scope();Object.keys(D).forEach(function(G){M.save(X,"."+G);var j=D[G],C=j.append(z,M);Array.isArray(C)?$(X,".",G,"=[",C.join(),"];"):$(X,".",G,"=",C,";")}),M($)}function Nn(z,M,D,W){var X=z.shared,$=X.gl,G=X.framebuffer,j;Xe&&(j=M.def(X.extensions,".webgl_draw_buffers"));var C=z.constants,I=C.drawBuffer,L=C.backBuffer,U;D?U=D.append(z,M):U=M.def(G,".next"),W||M("if(",U,"!==",G,".cur){"),M("if(",U,"){",$,".bindFramebuffer(",d2,",",U,".framebuffer);"),Xe&&M(j,".drawBuffersWEBGL(",I,"[",U,".colorAttachments.length]);"),M("}else{",$,".bindFramebuffer(",d2,",null);"),Xe&&M(j,".drawBuffersWEBGL(",L,");"),M("}",G,".cur=",U,";"),W||M("}")}function Qn(z,M,D){var W=z.shared,X=W.gl,$=z.current,G=z.next,j=W.current,C=W.next,I=z.cond(j,".dirty");Me.forEach(function(L){var U=He(L);if(!(U in D.state)){var Q,de;if(U in G){Q=G[U],de=$[U];var me=Qt(_e[U].length,function(Re){return I.def(Q,"[",Re,"]")});I(z.cond(me.map(function(Re,vt){return Re+"!=="+de+"["+vt+"]"}).join("||")).then(X,".",ke[U],"(",me,");",me.map(function(Re,vt){return de+"["+vt+"]="+Re}).join(";"),";"))}else{Q=I.def(C,".",U);var fe=z.cond(Q,"!==",j,".",U);I(fe),U in $e?fe(z.cond(Q).then(X,".enable(",$e[U],");").else(X,".disable(",$e[U],");"),j,".",U,"=",Q,";"):fe(X,".",ke[U],"(",Q,");",j,".",U,"=",Q,";")}}}),Object.keys(D.state).length===0&&I(j,".dirty=false;"),M(I)}function sr(z,M,D,W){var X=z.shared,$=z.current,G=X.current,j=X.gl;v2(Object.keys(D)).forEach(function(C){var I=D[C];if(!(W&&!W(I))){var L=I.append(z,M);if($e[C]){var U=$e[C];Qi(I)?L?M(j,".enable(",U,");"):M(j,".disable(",U,");"):M(z.cond(L).then(j,".enable(",U,");").else(j,".disable(",U,");")),M(G,".",C,"=",L,";")}else if(dn(L)){var Q=$[C];M(j,".",ke[C],"(",L,");",L.map(function(de,me){return Q+"["+me+"]="+de}).join(";"),";")}else M(j,".",ke[C],"(",L,");",G,".",C,"=",L,";")}})}function pn(z,M){Ne&&(z.instancing=M.def(z.shared.extensions,".angle_instanced_arrays"))}function Vt(z,M,D,W,X){var $=z.shared,G=z.stats,j=$.current,C=$.timer,I=D.profile;function L(){return typeof performance=="undefined"?"Date.now()":"performance.now()"}var U,Q;function de(it){U=M.def(),it(U,"=",L(),";"),typeof X=="string"?it(G,".count+=",X,";"):it(G,".count++;"),Ae&&(W?(Q=M.def(),it(Q,"=",C,".getNumPendingQueries();")):it(C,".beginQuery(",G,");"))}function me(it){it(G,".cpuTime+=",L(),"-",U,";"),Ae&&(W?it(C,".pushScopeStats(",Q,",",C,".getNumPendingQueries(),",G,");"):it(C,".endQuery();"))}function fe(it){var Tt=M.def(j,".profile");M(j,".profile=",it,";"),M.exit(j,".profile=",Tt,";")}var Re;if(I){if(Qi(I)){I.enable?(de(M),me(M.exit),fe("true")):fe("false");return}Re=I.append(z,M),fe(Re)}else Re=M.def(j,".profile");var vt=z.block();de(vt),M("if(",Re,"){",vt,"}");var Yt=z.block();me(Yt),M.exit("if(",Re,"){",Yt,"}")}function cr(z,M,D,W,X){var $=z.shared;function G(C){switch(C){case ah:case ch:case hh:return 2;case ih:case lh:case uh:return 3;case sh:case fh:case dh:return 4;default:return 1}}function j(C,I,L){var U=$.gl,Q=M.def(C,".location"),de=M.def($.attributes,"[",Q,"]"),me=L.state,fe=L.buffer,Re=[L.x,L.y,L.z,L.w],vt=["buffer","normalized","offset","stride"];function Yt(){M("if(!",de,".buffer){",U,".enableVertexAttribArray(",Q,");}");var Tt=L.type,$t;if(L.size?$t=M.def(L.size,"||",I):$t=I,M("if(",de,".type!==",Tt,"||",de,".size!==",$t,"||",vt.map(function(cn){return de+"."+cn+"!=="+L[cn]}).join("||"),"){",U,".bindBuffer(",Z0,",",fe,".buffer);",U,".vertexAttribPointer(",[Q,$t,Tt,L.normalized,L.stride,L.offset],");",de,".type=",Tt,";",de,".size=",$t,";",vt.map(function(cn){return de+"."+cn+"="+L[cn]+";"}).join(""),"}"),Ne){var bo=L.divisor;M("if(",de,".divisor!==",bo,"){",z.instancing,".vertexAttribDivisorANGLE(",[Q,bo],");",de,".divisor=",bo,";}")}}function it(){M("if(",de,".buffer){",U,".disableVertexAttribArray(",Q,");",de,".buffer=null;","}if(",Y0.map(function(Tt,$t){return de+"."+Tt+"!=="+Re[$t]}).join("||"),"){",U,".vertexAttrib4f(",Q,",",Re,");",Y0.map(function(Tt,$t){return de+"."+Tt+"="+Re[$t]+";"}).join(""),"}")}me===X0?Yt():me===Cd?it():(M("if(",me,"===",X0,"){"),Yt(),M("}else{"),it(),M("}"))}W.forEach(function(C){var I=C.name,L=D.attributes[I],U;if(L){if(!X(L))return;U=L.append(z,M)}else{if(!X(g2))return;var Q=z.scopeAttrib(I);S.optional(function(){z.assert(M,Q+".state","missing attribute "+I)}),U={},Object.keys(new Y).forEach(function(de){U[de]=M.def(Q,".",de)})}j(z.link(C),G(C.info.type),U)})}function Eo(z,M,D,W,X){for(var $=z.shared,G=$.gl,j,C=0;C<W.length;++C){var I=W[C],L=I.name,U=I.info.type,Q=D.uniforms[L],de=z.link(I),me=de+".location",fe;if(Q){if(!X(Q))continue;if(Qi(Q)){var Re=Q.value;if(S.command(Re!==null&&typeof Re!="undefined",'missing uniform "'+L+'"',z.commandStr),U===kl||U===Ml){S.command(typeof Re=="function"&&(U===kl&&(Re._reglType==="texture2d"||Re._reglType==="framebuffer")||U===Ml&&(Re._reglType==="textureCube"||Re._reglType==="framebufferCube")),"invalid texture for uniform "+L,z.commandStr);var vt=z.link(Re._texture||Re.color[0]._texture);M(G,".uniform1i(",me,",",vt+".bind());"),M.exit(vt,".unbind();")}else if(U===bl||U===wl||U===_l){S.optional(function(){S.command(dn(Re),"invalid matrix for uniform "+L,z.commandStr),S.command(U===bl&&Re.length===4||U===wl&&Re.length===9||U===_l&&Re.length===16,"invalid length for matrix uniform "+L,z.commandStr)});var Yt=z.global.def("new Float32Array(["+Array.prototype.slice.call(Re)+"])"),it=2;U===wl?it=3:U===_l&&(it=4),M(G,".uniformMatrix",it,"fv(",me,",false,",Yt,");")}else{switch(U){case Vd:S.commandType(Re,"number","uniform "+L,z.commandStr),j="1f";break;case ah:S.command(dn(Re)&&Re.length===2,"uniform "+L,z.commandStr),j="2f";break;case ih:S.command(dn(Re)&&Re.length===3,"uniform "+L,z.commandStr),j="3f";break;case sh:S.command(dn(Re)&&Re.length===4,"uniform "+L,z.commandStr),j="4f";break;case Xd:S.commandType(Re,"boolean","uniform "+L,z.commandStr),j="1i";break;case Yd:S.commandType(Re,"number","uniform "+L,z.commandStr),j="1i";break;case hh:S.command(dn(Re)&&Re.length===2,"uniform "+L,z.commandStr),j="2i";break;case ch:S.command(dn(Re)&&Re.length===2,"uniform "+L,z.commandStr),j="2i";break;case uh:S.command(dn(Re)&&Re.length===3,"uniform "+L,z.commandStr),j="3i";break;case lh:S.command(dn(Re)&&Re.length===3,"uniform "+L,z.commandStr),j="3i";break;case dh:S.command(dn(Re)&&Re.length===4,"uniform "+L,z.commandStr),j="4i";break;case fh:S.command(dn(Re)&&Re.length===4,"uniform "+L,z.commandStr),j="4i";break}M(G,".uniform",j,"(",me,",",dn(Re)?Array.prototype.slice.call(Re):Re,");")}continue}else fe=Q.append(z,M)}else{if(!X(g2))continue;fe=M.def($.uniforms,"[",T.id(L),"]")}U===kl?(S(!Array.isArray(fe),"must specify a scalar prop for textures"),M("if(",fe,"&&",fe,'._reglType==="framebuffer"){',fe,"=",fe,".color[0];","}")):U===Ml&&(S(!Array.isArray(fe),"must specify a scalar prop for cube maps"),M("if(",fe,"&&",fe,'._reglType==="framebufferCube"){',fe,"=",fe,".color[0];","}")),S.optional(function(){function Pr(qa,M2){z.assert(M,qa,'bad data or missing for uniform "'+L+'".  '+M2)}function Zd(qa){S(!Array.isArray(fe),"must not specify an array type for uniform"),Pr("typeof "+fe+'==="'+qa+'"',"invalid type, expected "+qa)}function wa(qa,M2){Array.isArray(fe)?S(fe.length===qa,"must have length "+qa):Pr($.isArrayLike+"("+fe+")&&"+fe+".length==="+qa,"invalid vector, should have length "+qa,z.commandStr)}function k2(qa){S(!Array.isArray(fe),"must not specify a value type"),Pr("typeof "+fe+'==="function"&&'+fe+'._reglType==="texture'+(qa===s2?"2d":"Cube")+'"',"invalid texture type",z.commandStr)}switch(U){case Yd:Zd("number");break;case ch:wa(2,"number");break;case lh:wa(3,"number");break;case fh:wa(4,"number");break;case Vd:Zd("number");break;case ah:wa(2,"number");break;case ih:wa(3,"number");break;case sh:wa(4,"number");break;case Xd:Zd("boolean");break;case hh:wa(2,"boolean");break;case uh:wa(3,"boolean");break;case dh:wa(4,"boolean");break;case bl:wa(4,"number");break;case wl:wa(9,"number");break;case _l:wa(16,"number");break;case kl:k2(s2);break;case Ml:k2(F_);break}});var Tt=1;switch(U){case kl:case Ml:var $t=M.def(fe,"._texture");M(G,".uniform1i(",me,",",$t,".bind());"),M.exit($t,".unbind();");continue;case Yd:case Xd:j="1i";break;case ch:case hh:j="2i",Tt=2;break;case lh:case uh:j="3i",Tt=3;break;case fh:case dh:j="4i",Tt=4;break;case Vd:j="1f";break;case ah:j="2f",Tt=2;break;case ih:j="3f",Tt=3;break;case sh:j="4f",Tt=4;break;case bl:j="Matrix2fv";break;case wl:j="Matrix3fv";break;case _l:j="Matrix4fv";break}if(M(G,".uniform",j,"(",me,","),j.charAt(0)==="M"){var bo=Math.pow(U-bl+2,2),cn=z.global.def("new Float32Array(",bo,")");Array.isArray(fe)?M("false,(",Qt(bo,function(Pr){return cn+"["+Pr+"]="+fe[Pr]}),",",cn,")"):M("false,(Array.isArray(",fe,")||",fe," instanceof Float32Array)?",fe,":(",Qt(bo,function(Pr){return cn+"["+Pr+"]="+fe+"["+Pr+"]"}),",",cn,")")}else Tt>1?M(Qt(Tt,function(Pr){return Array.isArray(fe)?fe[Pr]:fe+"["+Pr+"]"})):(S(!Array.isArray(fe),"uniform value must not be an array"),M(fe));M(");")}}function St(z,M,D,W){var X=z.shared,$=X.gl,G=X.draw,j=W.draw;function C(){var $t=j.elements,bo,cn=M;return $t?(($t.contextDep&&W.contextDynamic||$t.propDep)&&(cn=D),bo=$t.append(z,cn)):bo=cn.def(G,".",Bs),bo&&cn("if("+bo+")"+$+".bindBuffer("+P_+","+bo+".buffer.buffer);"),bo}function I(){var $t=j.count,bo,cn=M;return $t?(($t.contextDep&&W.contextDynamic||$t.propDep)&&(cn=D),bo=$t.append(z,cn),S.optional(function(){$t.MISSING&&z.assert(M,"false","missing vertex count"),$t.DYNAMIC&&z.assert(cn,bo+">=0","missing vertex count")})):(bo=cn.def(G,".",Us),S.optional(function(){z.assert(cn,bo+">=0","missing vertex count")})),bo}var L=C();function U($t){var bo=j[$t];return bo?bo.contextDep&&W.contextDynamic||bo.propDep?bo.append(z,D):bo.append(z,M):M.def(G,".",$t)}var Q=U(js),de=U(nh),me=I();if(typeof me=="number"){if(me===0)return}else D("if(",me,"){"),D.exit("}");var fe,Re;Ne&&(fe=U(rh),Re=z.instancing);var vt=L+".type",Yt=j.elements&&Qi(j.elements);function it(){function $t(){D(Re,".drawElementsInstancedANGLE(",[Q,me,vt,de+"<<(("+vt+"-"+qv+")>>1)",fe],");")}function bo(){D(Re,".drawArraysInstancedANGLE(",[Q,de,me,fe],");")}L?Yt?$t():(D("if(",L,"){"),$t(),D("}else{"),bo(),D("}")):bo()}function Tt(){function $t(){D($+".drawElements("+[Q,me,vt,de+"<<(("+vt+"-"+qv+")>>1)"]+");")}function bo(){D($+".drawArrays("+[Q,de,me]+");")}L?Yt?$t():(D("if(",L,"){"),$t(),D("}else{"),bo(),D("}")):bo()}Ne&&(typeof fe!="number"||fe>=0)?typeof fe=="string"?(D("if(",fe,">0){"),it(),D("}else if(",fe,"<0){"),Tt(),D("}")):it():Tt()}function ao(z,M,D,W,X){var $=Nt(),G=$.proc("body",X);return S.optional(function(){$.commandStr=M.commandStr,$.command=$.link(M.commandStr)}),Ne&&($.instancing=G.def($.shared.extensions,".angle_instanced_arrays")),z($,G,D,W),$.compile().body}function mo(z,M,D,W){pn(z,M),D.useVAO?D.drawVAO?M(z.shared.vao,".setVAO(",D.drawVAO.append(z,M),");"):M(z.shared.vao,".setVAO(",z.shared.vao,".targetVAO);"):(M(z.shared.vao,".setVAO(null);"),cr(z,M,D,W.attributes,function(){return!0})),Eo(z,M,D,W.uniforms,function(){return!0}),St(z,M,M,D)}function mn(z,M){var D=z.proc("draw",1);pn(z,D),Rn(z,D,M.context),Nn(z,D,M.framebuffer),Qn(z,D,M),sr(z,D,M.state),Vt(z,D,M,!1,!0);var W=M.shader.progVar.append(z,D);if(D(z.shared.gl,".useProgram(",W,".program);"),M.shader.program)mo(z,D,M,M.shader.program);else{D(z.shared.vao,".setVAO(null);");var X=z.global.def("{}"),$=D.def(W,".id"),G=D.def(X,"[",$,"]");D(z.cond(G).then(G,".call(this,a0);").else(G,"=",X,"[",$,"]=",z.link(function(j){return ao(mo,z,M,j,1)}),"(",W,");",G,".call(this,a0);"))}Object.keys(M.state).length>0&&D(z.shared.current,".dirty=true;")}function ai(z,M,D,W){z.batchId="a1",pn(z,M);function X(){return!0}cr(z,M,D,W.attributes,X),Eo(z,M,D,W.uniforms,X),St(z,M,M,D)}function Vs(z,M,D,W){pn(z,M);var X=D.contextDep,$=M.def(),G="a0",j="a1",C=M.def();z.shared.props=C,z.batchId=$;var I=z.scope(),L=z.scope();M(I.entry,"for(",$,"=0;",$,"<",j,";++",$,"){",C,"=",G,"[",$,"];",L,"}",I.exit);function U(vt){return vt.contextDep&&X||vt.propDep}function Q(vt){return!U(vt)}if(D.needsContext&&Rn(z,L,D.context),D.needsFramebuffer&&Nn(z,L,D.framebuffer),sr(z,L,D.state,U),D.profile&&U(D.profile)&&Vt(z,L,D,!1,!0),W)D.useVAO?D.drawVAO?U(D.drawVAO)?L(z.shared.vao,".setVAO(",D.drawVAO.append(z,L),");"):I(z.shared.vao,".setVAO(",D.drawVAO.append(z,I),");"):I(z.shared.vao,".setVAO(",z.shared.vao,".targetVAO);"):(I(z.shared.vao,".setVAO(null);"),cr(z,I,D,W.attributes,Q),cr(z,L,D,W.attributes,U)),Eo(z,I,D,W.uniforms,Q),Eo(z,L,D,W.uniforms,U),St(z,I,L,D);else{var de=z.global.def("{}"),me=D.shader.progVar.append(z,L),fe=L.def(me,".id"),Re=L.def(de,"[",fe,"]");L(z.shared.gl,".useProgram(",me,".program);","if(!",Re,"){",Re,"=",de,"[",fe,"]=",z.link(function(vt){return ao(ai,z,D,vt,2)}),"(",me,");}",Re,".call(this,a0[",$,"],",$,");")}}function R(z,M){var D=z.proc("batch",2);z.batchId="0",pn(z,D);var W=!1,X=!0;Object.keys(M.context).forEach(function(de){W=W||M.context[de].propDep}),W||(Rn(z,D,M.context),X=!1);var $=M.framebuffer,G=!1;$?($.propDep?W=G=!0:$.contextDep&&W&&(G=!0),G||Nn(z,D,$)):Nn(z,D,null),M.state.viewport&&M.state.viewport.propDep&&(W=!0);function j(de){return de.contextDep&&W||de.propDep}Qn(z,D,M),sr(z,D,M.state,function(de){return!j(de)}),(!M.profile||!j(M.profile))&&Vt(z,D,M,!1,"a1"),M.contextDep=W,M.needsContext=X,M.needsFramebuffer=G;var C=M.shader.progVar;if(C.contextDep&&W||C.propDep)Vs(z,D,M,null);else{var I=C.append(z,D);if(D(z.shared.gl,".useProgram(",I,".program);"),M.shader.program)Vs(z,D,M,M.shader.program);else{D(z.shared.vao,".setVAO(null);");var L=z.global.def("{}"),U=D.def(I,".id"),Q=D.def(L,"[",U,"]");D(z.cond(Q).then(Q,".call(this,a0,a1);").else(Q,"=",L,"[",U,"]=",z.link(function(de){return ao(Vs,z,M,de,2)}),"(",I,");",Q,".call(this,a0,a1);"))}}Object.keys(M.state).length>0&&D(z.shared.current,".dirty=true;")}function ae(z,M){var D=z.proc("scope",3);z.batchId="a2";var W=z.shared,X=W.current;Rn(z,D,M.context),M.framebuffer&&M.framebuffer.append(z,D),v2(Object.keys(M.state)).forEach(function(G){var j=M.state[G],C=j.append(z,D);dn(C)?C.forEach(function(I,L){D.set(z.next[G],"["+L+"]",I)}):D.set(W.next,"."+G,C)}),Vt(z,D,M,!0,!0),[Bs,nh,Us,rh,js].forEach(function(G){var j=M.draw[G];j&&D.set(W.draw,"."+G,""+j.append(z,D))}),Object.keys(M.uniforms).forEach(function(G){var j=M.uniforms[G].append(z,D);Array.isArray(j)&&(j="["+j.join()+"]"),D.set(W.uniforms,"["+T.id(G)+"]",j)}),Object.keys(M.attributes).forEach(function(G){var j=M.attributes[G].append(z,D),C=z.scopeAttrib(G);Object.keys(new Y).forEach(function(I){D.set(C,"."+I,j[I])})}),M.scopeVAO&&D.set(W.vao,".targetVAO",M.scopeVAO.append(z,D));function $(G){var j=M.shader[G];j&&D.set(W.shader,"."+G,j.append(z,D))}$(gl),$(xl),Object.keys(M.state).length>0&&(D(X,".dirty=true;"),D.exit(X,".dirty=true;")),D("a1(",z.shared.context,",a0,",z.batchId,");")}function Z(z){if(!(typeof z!="object"||dn(z))){for(var M=Object.keys(z),D=0;D<M.length;++D)if(Ge.isDynamic(z[M[D]]))return!0;return!1}}function ot(z,M,D){var W=M.static[D];if(!W||!Z(W))return;var X=z.global,$=Object.keys(W),G=!1,j=!1,C=!1,I=z.global.def("{}");$.forEach(function(U){var Q=W[U];if(Ge.isDynamic(Q)){typeof Q=="function"&&(Q=W[U]=Ge.unbox(Q));var de=Xr(Q,null);G=G||de.thisDep,C=C||de.propDep,j=j||de.contextDep}else{switch(X(I,".",U,"="),typeof Q){case"number":X(Q);break;case"string":X('"',Q,'"');break;case"object":Array.isArray(Q)&&X("[",Q.join(),"]");break;default:X(z.link(Q));break}X(";")}});function L(U,Q){$.forEach(function(de){var me=W[de];if(Ge.isDynamic(me)){var fe=U.invoke(Q,me);Q(I,".",de,"=",fe,";")}})}M.dynamic[D]=new Ge.DynamicVariable(th,{thisDep:G,contextDep:j,propDep:C,ref:I,append:L}),delete M.static[D]}function oo(z,M,D,W,X){var $=Nt();$.stats=$.link(X),Object.keys(M.static).forEach(function(j){ot($,M,j)}),N_.forEach(function(j){ot($,z,j)});var G=kn(z,M,D,W,$);return mn($,G),ae($,G),R($,G),t($.compile(),{destroy:function(){G.shader.program.destroy()}})}return{next:Ze,current:_e,procs:function(){var z=Nt(),M=z.proc("poll"),D=z.proc("refresh"),W=z.block();M(W),D(W);var X=z.shared,$=X.gl,G=X.next,j=X.current;W(j,".dirty=false;"),Nn(z,M),Nn(z,D,null,!0);var C;Ne&&(C=z.link(Ne)),P.oes_vertex_array_object&&D(z.link(P.oes_vertex_array_object),".bindVertexArrayOES(null);");for(var I=0;I<ne.maxAttributes;++I){var L=D.def(X.attributes,"[",I,"]"),U=z.cond(L,".buffer");U.then($,".enableVertexAttribArray(",I,");",$,".bindBuffer(",Z0,",",L,".buffer.buffer);",$,".vertexAttribPointer(",I,",",L,".size,",L,".type,",L,".normalized,",L,".stride,",L,".offset);").else($,".disableVertexAttribArray(",I,");",$,".vertexAttrib4f(",I,",",L,".x,",L,".y,",L,".z,",L,".w);",L,".buffer=null;"),D(U),Ne&&D(C,".vertexAttribDivisorANGLE(",I,",",L,".divisor);")}return D(z.shared.vao,".currentVAO=null;",z.shared.vao,".setVAO(",z.shared.vao,".targetVAO);"),Object.keys($e).forEach(function(Q){var de=$e[Q],me=W.def(G,".",Q),fe=z.block();fe("if(",me,"){",$,".enable(",de,")}else{",$,".disable(",de,")}",j,".",Q,"=",me,";"),D(fe),M("if(",me,"!==",j,".",Q,"){",fe,"}")}),Object.keys(ke).forEach(function(Q){var de=ke[Q],me=_e[Q],fe,Re,vt=z.block();if(vt($,".",de,"("),dn(me)){var Yt=me.length;fe=z.global.def(G,".",Q),Re=z.global.def(j,".",Q),vt(Qt(Yt,function(it){return fe+"["+it+"]"}),");",Qt(Yt,function(it){return Re+"["+it+"]="+fe+"["+it+"];"}).join("")),M("if(",Qt(Yt,function(it){return fe+"["+it+"]!=="+Re+"["+it+"]"}).join("||"),"){",vt,"}")}else fe=W.def(G,".",Q),Re=W.def(j,".",Q),vt(fe,");",j,".",Q,"=",fe,";"),M("if(",fe,"!==",Re,"){",vt,"}");D(vt)}),z.compile()}(),compile:oo}}function J_(){return{vaoCount:0,bufferCount:0,elementsCount:0,framebufferCount:0,shaderCount:0,textureCount:0,cubeCount:0,renderbufferCount:0,maxTextureUnits:0}}var e6=34918,t6=34919,x2=35007,o6=function(x,T){if(!T.ext_disjoint_timer_query)return null;var P=[];function ne(){return P.pop()||T.ext_disjoint_timer_query.createQueryEXT()}function pe(Ne){P.push(Ne)}var te=[];function ce(Ne){var Xe=ne();T.ext_disjoint_timer_query.beginQueryEXT(x2,Xe),te.push(Xe),Ae(te.length-1,te.length,Ne)}function Te(){T.ext_disjoint_timer_query.endQueryEXT(x2)}function ze(){this.startQueryIndex=-1,this.endQueryIndex=-1,this.sum=0,this.stats=null}var Pe=[];function Ce(){return Pe.pop()||new ze}function Ie(Ne){Pe.push(Ne)}var Ue=[];function Ae(Ne,Xe,_e){var Ze=Ce();Ze.startQueryIndex=Ne,Ze.endQueryIndex=Xe,Ze.sum=0,Ze.stats=_e,Ue.push(Ze)}var De=[],Y=[];function le(){var Ne,Xe,_e=te.length;if(_e!==0){Y.length=Math.max(Y.length,_e+1),De.length=Math.max(De.length,_e+1),De[0]=0,Y[0]=0;var Ze=0;for(Ne=0,Xe=0;Xe<te.length;++Xe){var Me=te[Xe];T.ext_disjoint_timer_query.getQueryObjectEXT(Me,t6)?(Ze+=T.ext_disjoint_timer_query.getQueryObjectEXT(Me,e6),pe(Me)):te[Ne++]=Me,De[Xe+1]=Ze,Y[Xe+1]=Ne}for(te.length=Ne,Ne=0,Xe=0;Xe<Ue.length;++Xe){var $e=Ue[Xe],ke=$e.startQueryIndex,He=$e.endQueryIndex;$e.sum+=De[He]-De[ke];var _t=Y[ke],Dt=Y[He];Dt===_t?($e.stats.gpuTime+=$e.sum/1e6,Ie($e)):($e.startQueryIndex=_t,$e.endQueryIndex=Dt,Ue[Ne++]=$e)}Ue.length=Ne}}return{beginQuery:ce,endQuery:Te,pushScopeStats:Ae,update:le,getNumPendingQueries:function(){return te.length},clear:function(){P.push.apply(P,te);for(var Ne=0;Ne<P.length;Ne++)T.ext_disjoint_timer_query.deleteQueryEXT(P[Ne]);te.length=0,P.length=0},restore:function(){te.length=0,P.length=0}}},n6=16384,r6=256,a6=1024,i6=34962,y2="webglcontextlost",b2="webglcontextrestored",w2=1,s6=2,c6=3;function _2(x,T){for(var P=0;P<x.length;++P)if(x[P]===T)return P;return-1}function l6(x){var T=At(x);if(!T)return null;var P=T.gl,ne=P.getContextAttributes(),pe=P.isContextLost(),te=zt(P,T);if(!te)return null;var ce=mt(),Te=J_(),ze=te.extensions,Pe=o6(P,ze),Ce=Fe(),Ie=P.drawingBufferWidth,Ue=P.drawingBufferHeight,Ae={tick:0,time:0,viewportWidth:Ie,viewportHeight:Ue,framebufferWidth:Ie,framebufferHeight:Ue,drawingBufferWidth:Ie,drawingBufferHeight:Ue,pixelRatio:T.pixelRatio},De={},Y={elements:null,primitive:4,count:-1,offset:0,instances:-1},le=Yw(P,ze),Ne=f4(P,Te,T,_e),Xe=__(P,ze,le,Te,Ne);function _e(St){return Xe.destroyBuffer(St)}var Ze=_4(P,ze,Ne,Te),Me=E_(P,ce,Te,T),$e=J4(P,ze,le,function(){_t.procs.poll()},Ae,Te,T),ke=e_(P,ze,le,Te,T),He=b_(P,ze,le,$e,ke,Te),_t=Z_(P,ce,ze,le,Ne,Ze,$e,He,De,Xe,Me,Y,Ae,Pe,T),Dt=L_(P,He,_t.procs.poll,Ae,ne,ze,le),We=_t.next,Oe=P.canvas,xe=[],Nt=[],Wt=[],at=[T.onDestroy],to=null;function qt(){if(xe.length===0){Pe&&Pe.update(),to=null;return}to=je.next(qt),sr();for(var St=xe.length-1;St>=0;--St){var ao=xe[St];ao&&ao(Ae,null,0)}P.flush(),Pe&&Pe.update()}function Kt(){!to&&xe.length>0&&(to=je.next(qt))}function yo(){to&&(je.cancel(qt),to=null)}function _n(St){St.preventDefault(),pe=!0,yo(),Nt.forEach(function(ao){ao()})}function qn(St){P.getError(),pe=!1,te.restore(),Me.restore(),Ne.restore(),$e.restore(),ke.restore(),He.restore(),Xe.restore(),Pe&&Pe.restore(),_t.procs.refresh(),Kt(),Wt.forEach(function(ao){ao()})}Oe&&(Oe.addEventListener(y2,_n,!1),Oe.addEventListener(b2,qn,!1));function io(){xe.length=0,yo(),Oe&&(Oe.removeEventListener(y2,_n),Oe.removeEventListener(b2,qn)),Me.clear(),He.clear(),ke.clear(),$e.clear(),Ze.clear(),Ne.clear(),Xe.clear(),Pe&&Pe.clear(),at.forEach(function(St){St()})}function Cn(St){S(!!St,"invalid args to regl({...})"),S.type(St,"object","invalid args to regl({...})");function ao(X){var $=t({},X);delete $.uniforms,delete $.attributes,delete $.context,delete $.vao,"stencil"in $&&$.stencil.op&&($.stencil.opBack=$.stencil.opFront=$.stencil.op,delete $.stencil.op);function G(j){if(j in $){var C=$[j];delete $[j],Object.keys(C).forEach(function(I){$[j+"."+I]=C[I]})}}return G("blend"),G("depth"),G("cull"),G("stencil"),G("polygonOffset"),G("scissor"),G("sample"),"vao"in X&&($.vao=X.vao),$}function mo(X,$){var G={},j={};return Object.keys(X).forEach(function(C){var I=X[C];if(Ge.isDynamic(I)){j[C]=Ge.unbox(I,C);return}else if($&&Array.isArray(I)){for(var L=0;L<I.length;++L)if(Ge.isDynamic(I[L])){j[C]=Ge.unbox(I,C);return}}G[C]=I}),{dynamic:j,static:G}}var mn=mo(St.context||{},!0),ai=mo(St.uniforms||{},!0),Vs=mo(St.attributes||{},!1),R=mo(ao(St),!1),ae={gpuTime:0,cpuTime:0,count:0},Z=_t.compile(R,Vs,ai,mn,ae),ot=Z.draw,oo=Z.batch,z=Z.scope,M=[];function D(X){for(;M.length<X;)M.push(null);return M}function W(X,$){var G;if(pe&&S.raise("context lost"),typeof X=="function")return z.call(this,null,X,0);if(typeof $=="function")if(typeof X=="number")for(G=0;G<X;++G)z.call(this,null,$,G);else if(Array.isArray(X))for(G=0;G<X.length;++G)z.call(this,X[G],$,G);else return z.call(this,X,$,0);else if(typeof X=="number"){if(X>0)return oo.call(this,D(X|0),X|0)}else if(Array.isArray(X)){if(X.length)return oo.call(this,X,X.length)}else return ot.call(this,X)}return t(W,{stats:ae,destroy:function(){Z.destroy()}})}var Uo=He.setFBO=Cn({framebuffer:Ge.define.call(null,w2,"framebuffer")});function kn(St,ao){var mo=0;_t.procs.poll();var mn=ao.color;mn&&(P.clearColor(+mn[0]||0,+mn[1]||0,+mn[2]||0,+mn[3]||0),mo|=n6),"depth"in ao&&(P.clearDepth(+ao.depth),mo|=r6),"stencil"in ao&&(P.clearStencil(ao.stencil|0),mo|=a6),S(!!mo,"called regl.clear with no buffer specified"),P.clear(mo)}function Rn(St){if(S(typeof St=="object"&&St,"regl.clear() takes an object as input"),"framebuffer"in St)if(St.framebuffer&&St.framebuffer_reglType==="framebufferCube")for(var ao=0;ao<6;++ao)Uo(t({framebuffer:St.framebuffer.faces[ao]},St),kn);else Uo(St,kn);else kn(null,St)}function Nn(St){S.type(St,"function","regl.frame() callback must be a function"),xe.push(St);function ao(){var mo=_2(xe,St);S(mo>=0,"cannot cancel a frame twice");function mn(){var ai=_2(xe,mn);xe[ai]=xe[xe.length-1],xe.length-=1,xe.length<=0&&yo()}xe[mo]=mn}return Kt(),{cancel:ao}}function Qn(){var St=We.viewport,ao=We.scissor_box;St[0]=St[1]=ao[0]=ao[1]=0,Ae.viewportWidth=Ae.framebufferWidth=Ae.drawingBufferWidth=St[2]=ao[2]=P.drawingBufferWidth,Ae.viewportHeight=Ae.framebufferHeight=Ae.drawingBufferHeight=St[3]=ao[3]=P.drawingBufferHeight}function sr(){Ae.tick+=1,Ae.time=Vt(),Qn(),_t.procs.poll()}function pn(){$e.refresh(),Qn(),_t.procs.refresh(),Pe&&Pe.update()}function Vt(){return(Fe()-Ce)/1e3}pn();function cr(St,ao){S.type(ao,"function","listener callback must be a function");var mo;switch(St){case"frame":return Nn(ao);case"lost":mo=Nt;break;case"restore":mo=Wt;break;case"destroy":mo=at;break;default:S.raise("invalid event, must be one of frame,lost,restore,destroy")}return mo.push(ao),{cancel:function(){for(var mn=0;mn<mo.length;++mn)if(mo[mn]===ao){mo[mn]=mo[mo.length-1],mo.pop();return}}}}var Eo=t(Cn,{clear:Rn,prop:Ge.define.bind(null,w2),context:Ge.define.bind(null,s6),this:Ge.define.bind(null,c6),draw:Cn({}),buffer:function(St){return Ne.create(St,i6,!1,!1)},elements:function(St){return Ze.create(St,!1)},texture:$e.create2D,cube:$e.createCube,renderbuffer:ke.create,framebuffer:He.create,framebufferCube:He.createCube,vao:Xe.createVAO,attributes:ne,frame:Nn,on:cr,limits:le,hasExtension:function(St){return le.extensions.indexOf(St.toLowerCase())>=0},read:Dt,destroy:io,_gl:P,_refresh:pn,poll:function(){sr(),Pe&&Pe.update()},now:Vt,stats:Te});return T.onDone(null,Eo),Eo}return l6})});var Ys=ye((RL,U2)=>{"use strict";var wi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],_i=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],si=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_h=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Rl=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],c1=e=>Math.hypot(e[0],e[1],e[2]),_a=e=>{let t=c1(e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function ac(e,t){let o=e.length-1,n=Math.min(Math.max(t,0),1)*o,r=Math.min(o-1,Math.floor(n)),a=n-r,i=e[Math.max(0,r-1)],s=e[r],c=e[r+1],l=e[Math.min(o,r+2)],f=[0,0,0];for(let u=0;u<3;u++)f[u]=.5*(2*s[u]+(-i[u]+c[u])*a+(2*i[u]-5*s[u]+4*c[u]-l[u])*a*a+(-i[u]+3*s[u]-3*c[u]+l[u])*a*a*a);return f}function S6(e,t){return ac(e.map(o=>[o,0,0]),t)[0]}function E6(e,t,o,n){let r={curMat:[0,0,0]},i={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0],s:1},s=[];r.save=()=>{s.push({r:i.r.slice(),t:i.t.slice(),s:i.s})},r.restore=()=>{i=s.pop()};let c=(h,p)=>{let m=new Array(9);for(let d=0;d<3;d++)for(let v=0;v<3;v++)m[d*3+v]=h[d*3]*p[v]+h[d*3+1]*p[3+v]+h[d*3+2]*p[6+v];return m},l=h=>[i.r[0]*h[0]+i.r[1]*h[1]+i.r[2]*h[2],i.r[3]*h[0]+i.r[4]*h[1]+i.r[5]*h[2],i.r[6]*h[0]+i.r[7]*h[1]+i.r[8]*h[2]];r.translate=(h,p,m)=>{let d=l([h,p,m]);i.t=[i.t[0]+d[0]*i.s,i.t[1]+d[1]*i.s,i.t[2]+d[2]*i.s]},r.scale=h=>{i.s*=h},r.rotateY=h=>{let p=Math.cos(h),m=Math.sin(h);i.r=c(i.r,[p,0,m,0,1,0,-m,0,p])},r.vert=(h,p,m)=>{let d=m||r.curMat,v=l(h),g=_a(l(p));return e.push(v[0]*i.s+i.t[0],v[1]*i.s+i.t[1],v[2]*i.s+i.t[2]),t.push(g[0],g[1],g[2]),n.push(d[0],d[1],d[2]),e.length/3-1};let f=h=>[e[h*3],e[h*3+1],e[h*3+2]],u=h=>[t[h*3],t[h*3+1],t[h*3+2]];return r.tri=(h,p,m)=>{let d=f(h),v=Rl(wi(f(p),d),wi(f(m),d)),g=_i(_i(u(h),u(p)),u(m));_h(v,g)<0?o.push(h,m,p):o.push(h,p,m)},r.box=(h,p,m,d,v,g,y)=>{let b=[[[h,p,m],[d,p,m],[h,v,m],[d,v,m],[0,0,-1]],[[d,p,g],[h,p,g],[d,v,g],[h,v,g],[0,0,1]],[[h,p,g],[h,p,m],[h,v,g],[h,v,m],[-1,0,0]],[[d,p,m],[d,p,g],[d,v,m],[d,v,g],[1,0,0]],[[h,v,m],[d,v,m],[h,v,g],[d,v,g],[0,1,0]],[[h,p,g],[d,p,g],[h,p,m],[d,p,m],[0,-1,0]]];for(let k of b){let w=r.vert(k[0],k[4],y),_=r.vert(k[1],k[4],y),E=r.vert(k[2],k[4],y),F=r.vert(k[3],k[4],y);r.tri(w,_,E),r.tri(_,F,E)}},r.surface=(h,p,m,d)=>{d=d||{};let v=.001,g=w=>Math.min(1,Math.max(0,w)),y=[],b=[];for(let w=0;w<=p;w++){let _=[],E=[];for(let F=0;F<=m;F++){let N=w/p,H=F/m,A=h(N,H),q=Math.min(1-v,Math.max(v,N)),O=d.wrapV?H:Math.min(1-v,Math.max(v,H)),B=wi(h(g(q+v),O),h(g(q-v),O)),se=d.wrapV?O+v:g(O+v),J=d.wrapV?O-v:g(O-v),ue=wi(h(q,se),h(q,J)),ie=Rl(B,ue);c1(ie)<1e-14&&(ie=d.inside?wi(A,d.inside(N,H)):[0,1,0]),ie=_a(ie),d.inside&&_h(ie,wi(A,d.inside(N,H)))<0&&(ie=si(ie,-1));let ve=d.mat?d.mat(N,H,A):null;_.push(r.vert(A,ie,ve)),d.double&&E.push(r.vert(A,si(ie,-1),ve))}y.push(_),b.push(E)}let k=w=>{for(let _=0;_<p;_++)for(let E=0;E<m;E++){let F=w[_][E],N=w[_+1][E],H=w[_][E+1],A=w[_+1][E+1];r.tri(F,N,H),r.tri(N,A,H)}};k(y),d.double&&k(b)},r.ellipsoid=(h,p,m,d,v)=>{v=v||{};let g=v.warp||null;r.surface((y,b)=>{let k=y*Math.PI,w=b*Math.PI*2,_=g?g(y,b):1;return[h[0]+p[0]*_*Math.sin(k)*Math.cos(w),h[1]+p[1]*_*Math.cos(k),h[2]+p[2]*_*Math.sin(k)*Math.sin(w)]},m||10,d||14,{wrapV:!0,inside:()=>h,mat:v.mat})},r.tube=(h,p,m,d,v)=>{v=v||{};let g=40,y=[],b=null;for(let _=0;_<=g;_++){let E=_/g,F=ac(h,Math.max(0,E-.01)),N=ac(h,Math.min(1,E+.01)),H=_a(wi(N,F)),A;if(b)A=_a(wi(b,si(H,_h(b,H))));else{let q=Math.abs(H[1])<.9?[0,1,0]:[1,0,0];A=_a(Rl(H,q))}y.push({N:A,B:_a(Rl(H,A))}),b=A}let k=_=>{let E=Math.min(Math.max(_,0),1)*g,F=Math.min(g-1,Math.floor(E)),N=E-F,H=y[F],A=y[F+1];return{N:_a(_i(si(H.N,1-N),si(A.N,N))),B:_a(_i(si(H.B,1-N),si(A.B,N)))}},w=v.squash||[1,1];r.surface((_,E)=>{let F=ac(h,_),N=k(_),H=p(_),A=E*Math.PI*2;return _i(F,_i(si(N.N,Math.cos(A)*H*w[0]),si(N.B,Math.sin(A)*H*w[1])))},m||12,d||8,{wrapV:!0,inside:_=>ac(h,_),mat:v.mat})},r.lathe=(h,p,m,d,v)=>{v=v||{};let g=[];for(let y=0;y<h.length-1;y++){let b=h[y+1][0]-h[y][0],k=h[y+1][1]-h[y][1];g.push(_a([k,-b,0]))}for(let y=0;y<h.length-1;y++){let b=h[y],k=h[y+1],w=y===0||b[2]===1,_=y===h.length-2||k[2]===1,E=w?g[y]:_a(_i(g[y-1],g[y])),F=_?g[y]:_a(_i(g[y],g[y+1])),N=[],H=[];for(let A=0;A<=d;A++){let q=A/d*Math.PI*2,O=Math.cos(q),B=Math.sin(q),se=v.mat?v.mat(q,b[1]):null,J=v.mat?v.mat(q,k[1]):null;N.push(r.vert([p+b[0]*O,b[1],m+b[0]*B],[E[0]*O,E[1],E[0]*B],se)),H.push(r.vert([p+k[0]*O,k[1],m+k[0]*B],[F[0]*O,F[1],F[0]*B],J))}for(let A=0;A<d;A++)r.tri(N[A],N[A+1],H[A]),r.tri(N[A+1],H[A+1],H[A])}},r}U2.exports={createBuilder:E6,catmull:ac,curve1:S6,sub:wi,add:_i,mul:si,dot:_h,cross:Rl,norm:_a,len:c1}});var X2=ye((NL,Y2)=>{"use strict";var{norm:kh,add:Mh,mul:es,sub:T6,cross:W2}=Ys(),V2=Math.PI*2,A6=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function L6(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function z6(e,t,o,n,r,a){let i=(h,p)=>[7,h*a,p];e.curMat=[0,0,0],e.box(t-a*1.36,n,o-a*1.36,t+a*1.36,n+.22,o+a*1.36),e.lathe([[a*1.24,n+.22,1],[a*1.3,n+.27],[a*1.31,n+.32],[a*1.26,n+.37,1],[a*1.1,n+.4],[a*1.14,n+.44,1],[a*1.18,n+.47],[a*1.1,n+.52,1],[a*.96,n+.55]],t,o,56,{mat:i});let s=n+.55,c=r-s,l=20,f=6,u=a*.075;return e.surface((h,p)=>{let m=s+h*c,d=a*(.96-.12*h),v=p*V2,g=p*l%1,y=d-u*4*g*(1-g);return[t+y*Math.cos(v),m,o+y*Math.sin(v)]},10,l*f,{wrapV:!0,inside:h=>[t,s+h*c,o],mat:(h,p)=>[7,p*V2*a,s+h*c]}),e.lathe([[a*.8,r-.02,1],[a*.9,r+.02],[a*.9,r+.07,1],[a*.82,r+.09,1],[a*.86,r+.13],[a*1.06,r+.2],[a*1.22,r+.28],[a*1.28,r+.33,1]],t,o,56,{mat:i}),e.curMat=[0,0,0],e.box(t-a*1.42,r+.33,o-a*1.42,t+a*1.42,r+.53,o+a*1.42),r+.53}function C6(e,t,o){e.curMat=[1,0,0],e.lathe([[t*1.1,0,1],[t*1.1,o*.14,1],[t*1.04,o*.14,1],[t*1.04,o*.2],[t*.97,o*.26,1],[t*.95,o*.26,1],[t*.95,o*.8,1],[t*.98,o*.8,1],[t*1.03,o*.86],[t*1.05,o*.92,1],[t*1.05,o,1],[t*.5,o,1],[0,o]],0,0,72)}function R6(e,t,o,n,r){e.save(),e.translate(t,0,o),C6(e,n,r),e.restore()}function N6(e,t,o,n,r,a){let i=L6(n),s=a?kh([a[0],0,a[1]]):null;e.save(),e.translate(t,0,o),e.scale(r||1),e.curMat=[3,0,0],e.lathe([[.17,0,1],[.2,.02],[.28,.13],[.36,.3],[.395,.47],[.38,.62],[.32,.74],[.29,.8],[.292,.82,1],[.325,.84],[.335,.88,1],[.3,.905,1],[.275,.895,1],[.272,.85]],0,0,48),e.curMat=[5,0,0],e.lathe([[.272,.85,1],[.1,.868],[0,.872]],0,0,24);let c=11,l=.86;for(let f=0;f<c;f++){let u=f>=c-2,h=f*2.399963+i()*.5,p=[Math.cos(h),0,Math.sin(h)],m=[-Math.sin(h),0,Math.cos(h)],d=f*.618%1,v=u?.06+i()*.06:.12+.62*d,g=1;if(s){let ie=p[0]*s[0]+p[2]*s[2];g=.25+.75*A6(-.7,.5,ie),v*=g}let y=u?1.1+i()*.25:.85+.55*(1-d*.55)+i()*.15,b=u?1+i()*.2:.95+i()*.28,k=u?.055:.215+i()*.05,w=.04+i()*.05,_=[p[0]*w,l,p[2]*w],E=[_[0]+p[0]*Math.sin(v)*y*.92,_[1]+Math.cos(v)*y,_[2]+p[2]*Math.sin(v)*y*.92],F=[_[0]+p[0]*Math.sin(v*.5)*y*.45,_[1]+y*.5,_[2]+p[2]*Math.sin(v*.5)*y*.45];e.curMat=[4,0,0],e.tube([_,F,E],ie=>.02-.008*ie,8,7);let N=24,H=v*.9+.05,A=v+(u?.12:(.95+.45*d)*(.35+.65*g)),q=[E],O=[],B=E;for(let ie=0;ie<N;ie++){let ve=ie/N,K=H+(A-H)*ve*ve,he=[p[0]*Math.sin(K),Math.cos(K),p[2]*Math.sin(K)];O.push(he),B=Mh(B,es(he,b/N)),q.push(B)}O.push(O[O.length-1]);let se=ie=>{let ve=ie*N,K=Math.min(N-1,Math.floor(ve)),he=ve-K;return Mh(es(q[K],1-he),es(q[K+1],he))},J=ie=>{let ve=ie*N,K=Math.min(N,Math.floor(ve)),he=Math.min(N,K+1),re=ve-K;return kh(Mh(es(O[K],1-re),es(O[he],re)))},ue=(i()-.5)*.5;e.curMat=[2,0,0],e.surface((ie,ve)=>{let K=ve*2-1,he=se(ie),re=J(ie),Se=ue*ie,Ee=Mh(es(m,Math.cos(Se)),es(W2(re,m),Math.sin(Se)));Ee=kh(T6(Ee,es(re,Ee[0]*re[0]+Ee[1]*re[1]+Ee[2]*re[2])));let lt=kh(W2(Ee,re)),ut=k*Math.pow(Math.sin(Math.PI*Math.pow(ie,.72)),.85),Ut=.3*ut*Math.abs(K)+.012*Math.sin(ie*40+K*2)*Math.abs(K)*(u?0:1),qe=-.1*ut*K*K*K*K,rt=Ut+qe;return[he[0]+Ee[0]*K*ut+lt[0]*rt,he[1]+Ee[1]*K*ut+lt[1]*rt,he[2]+Ee[2]*K*ut+lt[2]*rt]},14,8,{double:!0,mat:(ie,ve)=>[2,ve*2-1,ie]})}e.restore()}Y2.exports={addFlutedColumn:z6,addStatue:R6,addPlant:N6}});var ts=ye((PL,J2)=>{"use strict";var Le={xc:7,r:2.5,spring:4.7};Le.x0=Le.xc-Le.r;Le.x1=Le.xc+Le.r;Le.top=Le.spring+Le.r;var Dr=.06,en=.1,K2=.08,Sh=Le.r,Eh=[Le.x0+Sh/3,Le.x0+2*Sh/3,Le.xc+Sh/3,Le.xc+2*Sh/3],ic=.28,l1=[.95,1.65,2.35,3.05,3.75],Q2=[1.05,1.8],Nl=[8,0,0],aa=[0,0,0];function ka(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),s)}function sc(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Th(e,t,o,n,r,a,i=48,s=0,c=Math.PI){let l=(f,u,h)=>[Le.xc+u*Math.cos(f),Le.spring+u*Math.sin(f),h];for(let f=0;f<i;f++){let u=s+(c-s)*f/i,h=s+(c-s)*(f+1)/i,p=(u+h)/2;sc(e,l(u,t,r),l(h,t,r),l(h,o,r),l(u,o,r),[0,0,1],a),sc(e,l(u,o,n),l(h,o,n),l(h,t,n),l(u,t,n),[0,0,-1],a),sc(e,l(u,t,n),l(h,t,n),l(h,t,r),l(u,t,r),[-Math.cos(p),-Math.sin(p),0],a),sc(e,l(h,o,n),l(u,o,n),l(u,o,r),l(h,o,r),[Math.cos(p),Math.sin(p),0],a)}}function P6(e){let n=a=>[Le.xc+Le.r*Math.cos(a),Le.spring+Le.r*Math.sin(a)],r=a=>{let i=Math.cos(a),s=Math.sin(a),c=Math.abs(i)>1e-6?Le.r/Math.abs(i):1/0,l=s>1e-6?(8-Le.spring)/s:1/0,f=Math.min(c,l);return[Math.min(Le.x1,Math.max(Le.x0,Le.xc+i*f)),Math.min(8,Le.spring+s*f)]};for(let a=0;a<48;a++){let i=Math.PI*a/48,s=Math.PI*(a+1)/48,c=n(i),l=n(s),f=r(i),u=r(s);for(let[p,m]of[[.35,1],[-.35,-1]])sc(e,[c[0],c[1],p],[l[0],l[1],p],[u[0],u[1],p],[f[0],f[1],p],[0,0,m],aa);let h=(i+s)/2;sc(e,[c[0],c[1],-.35],[l[0],l[1],-.35],[l[0],l[1],.35],[c[0],c[1],.35],[-Math.cos(h),-Math.sin(h),0],aa)}}function O6(e){ka(e,-.35,0,-.35,Le.x0,8,.35,aa),ka(e,Le.x1,0,-.35,14+.35,8,.35,aa),P6(e),Z2(e)}function Z2(e){ka(e,Le.x0-.32,.3,.35,Le.x0,Le.spring,.35+.07,aa),ka(e,Le.x1,.3,.35,Le.x1+.32,Le.spring,.35+.07,aa),ka(e,Le.x0-.32-.05,0,.35,Le.x0,.3,.35+.07+.04,aa),ka(e,Le.x1,0,.35,Le.x1+.32+.05,.3,.35+.07+.04,aa),ka(e,Le.x0-.32-.06,Le.spring-.12,.35,Le.x0,Le.spring,.35+.07+.05,aa),ka(e,Le.x1,Le.spring-.12,.35,Le.x1+.32+.06,Le.spring,.35+.07+.05,aa),Th(e,Le.r,Le.r+.32,.35,.35+.07,aa),Th(e,Le.r+.32,Le.r+.32+.06,.35,.35+.07+.03,aa),ka(e,Le.xc-.22,Le.top-.08,.35,Le.xc+.22,Le.top+.32+.12,.35+.07+.06,aa)}function I6(e,t){t=t||"all";let o=t==="all",n=o||t==="fixed",r=-K2/2,a=K2/2,i=(h,p,m,d,v=0)=>ka(e,h-v,p,r,m+v,d,a,Nl),s=h=>Le.spring+Math.sqrt(Math.max(0,Le.r*Le.r-(h-Le.xc)*(h-Le.xc))),c=t==="right"?Le.xc:Le.x0,l=t==="left"?Le.xc:Le.x1,f=h=>o||t==="left"&&h<Le.xc||t==="right"&&h>Le.xc,u=o?null:Le.spring-.06;if(n){i(Le.x0,0,Le.x0+en,Le.spring),i(Le.x1-en,0,Le.x1,Le.spring),Th(e,Le.r-en,Le.r,r,a,Nl,64),i(Le.x0,0,Le.x1,.05),i(Le.x0,Le.spring-.06,Le.x1,Le.spring+.06);for(let h of Q2)Th(e,h-Dr/2,h+Dr/2,r,a,Nl,48)}if(o){i(Le.x0,0,Le.x1,ic),i(Le.xc-en/2,0,Le.xc+en/2,Le.top-en*.5);for(let h of Eh)i(h-Dr/2,ic,h+Dr/2,s(h)-en*.5);for(let h of l1)i(Le.x0,h-Dr/2,Le.x1,h+Dr/2)}else if(t==="fixed"){i(Le.xc-en/2,Le.spring+.06,Le.xc+en/2,Le.top-en*.5);for(let h of Eh)i(h-Dr/2,Le.spring+.06,h+Dr/2,s(h)-en*.5)}else{let h=t==="left"?Le.x0+en:Le.x1-en;i(Math.min(h,h+(t==="left"?en*.8:-en*.8)),.05,Math.max(h,h+(t==="left"?en*.8:-en*.8)),u),i(c,.05,l,ic),i(c,u-.07,l,u);let p=t==="left"?Le.xc-en/2:Le.xc;i(p,.05,p+en/2,u);for(let m of Eh)f(m)&&i(m-Dr/2,ic,m+Dr/2,u-.07);for(let m of l1)i(c,m-Dr/2,l,m+Dr/2)}for(let h of[-1,1]){let p=Le.xc+h*.16;f(p)&&(ka(e,p-.02,1.05,a,p+.02,1.13,a+.06,Nl),ka(e,p-(h>0?0:.14),1.07,a+.05,p+(h>0?.14:0),1.11,a+.08,Nl))}}function F6(e){e=e||"all";let t=[],o=0,{x0:n,x1:r,xc:a,r:i,spring:s}=Le;if(e!=="fixed"){let l=e==="right"?a:n,f=e==="left"?a:r;if(t.push([l,0,o],[f,0,o],[f,s,o],[l,0,o],[f,s,o],[l,s,o]),e!=="all")return t}let c=48;for(let l=0;l<c;l++){let f=Math.PI*l/c,u=Math.PI*(l+1)/c;t.push([a,s,o],[a+i*Math.cos(f),s+i*Math.sin(f),o],[a+i*Math.cos(u),s+i*Math.sin(u),o])}return t}var No=e=>e.toFixed(4);function D6(){let e=Eh.map(n=>`vb = max(vb, barCover(abs(q.x - ${No(n)}), ${No(Dr/2)}, soft));`).join(`
		`),t=l1.map(n=>`hb = max(hb, barCover(abs(q.y - ${No(n)}), ${No(Dr/2)}, soft));`).join(`
		`),o=Q2.map(n=>`ab = max(ab, barCover(abs(rr - ${No(n)}), ${No(Dr/2)}, soft));`).join(`
		`);return`
	float barCover(float d, float hw, float soft) {
		return 1.0 - smoothstep(hw - soft, hw + soft, d);
	}

	// how open the doorway is at a point (x, y) on a plane, 0..1
	float doorOpen(vec2 q, float soft) {
		float side = smoothstep(${No(Le.x0)} - soft, ${No(Le.x0)} + soft, q.x)
		           * (1.0 - smoothstep(${No(Le.x1)} - soft, ${No(Le.x1)} + soft, q.x));
		float above = smoothstep(-soft, soft, q.y);
		float rr = length(q - vec2(${No(Le.xc)}, ${No(Le.spring)}));
		float arch = q.y < ${No(Le.spring)} ? 1.0 : 1.0 - smoothstep(${No(Le.r)} - soft, ${No(Le.r)} + soft, rr);
		return side * above * arch;
	}

	// light that reaches floor point p through the door, 0..1
	float doorLight(vec3 p, vec3 toLight) {
		if (p.z < 0.3 || toLight.z > -0.01) return 0.0;
		// through the inner face of the wall
		float tIn = (${No(.35)} - p.z) / toLight.z;
		float tMid = (0.0 - p.z) / toLight.z;
		float tOut = (${No(-.35)} - p.z) / toLight.z;
		vec2 qIn = (p + toLight * tIn).xy;
		vec2 q = (p + toLight * tMid).xy;
		vec2 qOut = (p + toLight * tOut).xy;
		float dist = length(toLight * tMid);
		float soft = 0.006 + 0.016 * dist;
		float open = doorOpen(qIn, soft) * doorOpen(qOut, soft);
		if (open <= 0.0) return 0.0;

		// the frame: outer jambs, arched head, transom, rails, stiles, bars
		float rr = length(q - vec2(${No(Le.xc)}, ${No(Le.spring)}));
		float vb = barCover(abs(q.x - ${No(Le.xc)}), ${No(en/2)}, soft);
		${e}
		float hb = barCover(abs(q.y - ${No(Le.spring)}), 0.06, soft);
		hb = max(hb, 1.0 - smoothstep(${No(ic)} - soft, ${No(ic)} + soft, q.y));
		float hRows = 0.0;
		{
			float hb2 = 0.0;
			${t.replace(/hb = max\(hb,/g,"hb2 = max(hb2,")}
			hRows = q.y < ${No(Le.spring)} ? hb2 : 0.0;
		}
		float ab = 0.0;
		${o}
		ab = q.y > ${No(Le.spring)} ? ab : 0.0;
		float frame = max(
			barCover(abs(q.x - ${No(Le.x0+en/2)}), ${No(en/2)}, soft),
			barCover(abs(q.x - ${No(Le.x1-en/2)}), ${No(en/2)}, soft));
		frame = q.y < ${No(Le.spring)} ? frame : barCover(abs(rr - ${No(Le.r-en/2)}), ${No(en/2)}, soft);
		float cover = max(max(max(vb, hb), max(hRows, ab)), frame);
		return open * (1.0 - cover * 0.92);
	}`}J2.exports={addEntranceWall:O6,addSurround:Z2,addFrames:I6,glassPanes:F6,doorLightGLSL:D6,DOOR:Le,WALL:.35}});var lc=ye((OL,ag)=>{"use strict";var Ks=1.1583333333333334,Qs=(13.05-8*.16)/9,h1=Ks+.16,u1=Qs+.16,Mi=14/2-7.75/2,ia=15,Pl=Mi+7.75,ki=ia+13.05,sa=.3,Si={y:8+.18,inset:.15},Xs={y:8+.36,inset:sa},d1=8+.2,Ol=8+.62,p1=8+.9,m1=.016,ng=.28,rg=.66,G6=(()=>{let e=[-.15,1,.3],t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>o/t)})(),q6=(()=>{let e=[.42,1,-.32],t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>o/t)})(),$6=[9,0,0],lr=[10,0,0];function cc(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Gr(e,t,o,n,r,a,i){cc(e,[t,a,o],[n,a,o],[n,a,r],[t,a,r],[0,-1,0],i)}function f1(e,t,o,n,r,a,i,s){cc(e,[t,a,o],[n,a,o],[n,i,o],[t,i,o],[0,0,1],s),cc(e,[n,a,r],[t,a,r],[t,i,r],[n,i,r],[0,0,-1],s),cc(e,[t,a,r],[t,a,o],[t,i,o],[t,i,r],[1,0,0],s),cc(e,[n,a,o],[n,a,r],[n,i,r],[n,i,o],[-1,0,0],s)}function eg(e,t,o,n,r){Gr(e,t[0],t[1],t[2],o[1],n,r),Gr(e,t[0],o[3],t[2],t[3],n,r),Gr(e,t[0],o[1],o[0],o[3],n,r),Gr(e,o[2],o[1],t[2],o[3],n,r)}var tg=e=>Mi+e*h1,og=e=>ia+e*u1;function H6(e,t,o=48){let n=[Mi-sa,ia-sa,Pl+sa,ki+sa],r=(l,f)=>[l[0]+f,l[1]+f,l[2]-f,l[3]-f],a=r(n,Si.inset),i=r(n,Xs.inset);Gr(e,0,0,14,n[1],8,t),Gr(e,0,n[3],14,o,8,t),Gr(e,0,n[1],n[0],n[3],8,t),Gr(e,n[2],n[1],14,n[3],8,t);let s=.06,c=.06;e.box(n[0]-s,8-c,n[1]-s,n[2]+s,8,n[1],lr),e.box(n[0]-s,8-c,n[3],n[2]+s,8,n[3]+s,lr),e.box(n[0]-s,8-c,n[1],n[0],8,n[3],lr),e.box(n[2],8-c,n[1],n[2]+s,8,n[3],lr),f1(e,...n.slice(0,2),...n.slice(2),8,Si.y,lr),eg(e,n,a,Si.y,lr),f1(e,...a.slice(0,2),...a.slice(2),Si.y,Xs.y,lr),eg(e,a,i,Xs.y,lr);for(let l=1;l<6;l++){let f=tg(l)-.16;e.box(f,d1,ia,f+.16,Xs.y,ki,lr)}for(let l=1;l<9;l++){let f=og(l)-.16;e.box(Mi,d1,f,Pl,Xs.y,f+.16,lr)}for(let l=0;l<9;l++)for(let f=0;f<6;f++){let u=tg(f),h=og(l);f1(e,u,h,u+Ks,h+Qs,Xs.y,p1,lr),Gr(e,u,h,u+Ks,h+Qs,p1,$6),B6(e,u+Ks/2,h+Qs/2,Ks/2,Qs/2)}}function B6(e,t,o,n,r){let a=Ol,i=m1;Gr(e,t-n,o-i,t+n,o+i,a,lr),Gr(e,t-i,o-r,t+i,o+r,a,lr);for(let s of[1,-1]){let c=Math.hypot(n,r),l=n/c,f=s*r/c,u=-f*i,h=l*i;cc(e,[t-l*c+u,a,o-f*c+h],[t+l*c+u,a,o+f*c+h],[t+l*c-u,a,o+f*c-h],[t-l*c-u,a,o-f*c-h],[0,-1,0],lr)}for(let s of[ng,rg]){let c=s*n,l=s*r;Gr(e,t-c-i,o-l-i,t+c+i,o-l+i,a,lr),Gr(e,t-c-i,o+l-i,t+c+i,o+l+i,a,lr),Gr(e,t-c-i,o-l+i,t-c+i,o+l-i,a,lr),Gr(e,t+c-i,o-l+i,t+c+i,o+l-i,a,lr)}}var Ht=e=>e.toFixed(4);function j6(){return`
	// by day the sun, high and a little towards the entrance; by night
	// the moon, lower and from the other side, so its squares of light
	// reach across the floor to the foot of the wall. (When the light is
	// switched, the squares slide from one to the other.)
	const vec3 SKY_SUN_DAY = vec3(${G6.map(Ht).join(", ")});
	const vec3 SKY_MOON = vec3(${q6.map(Ht).join(", ")});
	vec3 skySun() { return normalize(mix(SKY_SUN_DAY, SKY_MOON, night)); }
	#define SKY_SUN skySun()

	float rectOpen(vec2 q, vec4 r, float soft) {
		vec2 lo = smoothstep(r.xy - soft, r.xy + soft, q);
		vec2 hi = 1.0 - smoothstep(r.zw - soft, r.zw + soft, q);
		return lo.x * lo.y * hi.x * hi.y;
	}

	// inside a pane (not on a beam)? 0..1
	float paneOpen(vec2 q, float soft) {
		vec2 rel = q - vec2(${Ht(Mi)}, ${Ht(ia)});
		vec2 pitch = vec2(${Ht(h1)}, ${Ht(u1)});
		vec2 cell = floor(rel / pitch);
		if (cell.x < 0.0 || cell.y < 0.0 || cell.x > ${Ht(5)} || cell.y > ${Ht(8)}) return 0.0;
		vec2 loc = rel - cell * pitch;
		return rectOpen(loc, vec4(0.0, 0.0, ${Ht(Ks)}, ${Ht(Qs)}), soft);
	}

	float barCov(float d, float soft) {
		return 1.0 - smoothstep(${Ht(m1)} - soft, ${Ht(m1)} + soft, d);
	}

	// sunlight reaching point p through the skylight, 0..1
	float skylightAt(vec3 p) {
		if (p.y > ${Ht(8-.1)}) return 0.0;
		vec3 L = SKY_SUN;
		vec2 q0 = (p + L * ((${Ht(8)} - p.y) / L.y)).xz;
		vec2 q1 = (p + L * ((${Ht(Si.y)} - p.y) / L.y)).xz;
		vec2 qb = (p + L * ((${Ht(d1)} - p.y) / L.y)).xz;
		vec2 q2 = (p + L * ((${Ht(Xs.y)} - p.y) / L.y)).xz;
		float tG = (${Ht(Ol)} - p.y) / L.y;
		vec2 qg = (p + L * tG).xz;
		vec2 qt = (p + L * ((${Ht(p1)} - p.y) / L.y)).xz;
		float soft = 0.004 + 0.007 * tG;
		float open = rectOpen(q0, vec4(${Ht(Mi-sa)}, ${Ht(ia-sa)}, ${Ht(Pl+sa)}, ${Ht(ki+sa)}), soft)
		           * rectOpen(q1, vec4(${Ht(Mi-sa+Si.inset)}, ${Ht(ia-sa+Si.inset)}, ${Ht(Pl+sa-Si.inset)}, ${Ht(ki+sa-Si.inset)}), soft)
		           * paneOpen(qb, soft) * paneOpen(q2, soft) * paneOpen(qt, soft);
		if (open <= 0.0) return 0.0;
		// the glazing, measured from the centre of this pane
		vec2 rel = qg - vec2(${Ht(Mi)}, ${Ht(ia)});
		vec2 pitch = vec2(${Ht(h1)}, ${Ht(u1)});
		vec2 paneHalf = vec2(${Ht(Ks/2)}, ${Ht(Qs/2)});
		vec2 c = rel - floor(rel / pitch) * pitch - paneHalf;
		vec2 ac = abs(c);
		vec2 an = ac / paneHalf;                       // 0 at the centre, 1 at the pane's edge
		float hm = min(paneHalf.x, paneHalf.y);
		float ring = max(an.x, an.y);
		float cover = max(barCov(ac.x, soft), barCov(ac.y, soft));
		cover = max(cover, barCov(abs(an.x - an.y) * hm * 0.7071, soft));
		cover = max(cover, barCov(abs(ring - ${Ht(ng)}) * hm, soft));
		cover = max(cover, barCov(abs(ring - ${Ht(rg)}) * hm, soft));
		return open * (1.0 - cover * 0.9);
	}

	// the same light for the beams in the air: the whole opening glows a
	// little, and the panes and bars show in it, softly
	float skylightVol(vec3 p) {
		if (p.y > ${Ht(8-.1)}) return 0.0;
		vec3 L = SKY_SUN;
		vec2 q = (p + L * ((${Ht(Ol)} - p.y) / L.y)).xz;
		float open = rectOpen(q, vec4(${Ht(Mi)}, ${Ht(ia)}, ${Ht(Pl)}, ${Ht(ki)}), 0.25);
		if (open <= 0.0) return 0.0;
		return open * (0.13 + 0.87 * skylightAt(p));
	}

	// light thrown back up by the bright squares on the floor: strongest
	// on what stands beside them and faces them (the lower walls, the
	// pillars, the statues, the ceiling above), fading with distance
	float skylightBounce(vec3 p, vec3 n) {
		if (p.x > 14.2 || p.x < -0.4) return 0.0;
		vec3 L = SKY_SUN;
		vec2 c = vec2(${Ht(14/2)}, ${Ht((ia+ki)/2)}) - L.xz * (${Ht(Ol)} / L.y);
		vec2 d = max(abs(p.xz - c) - vec2(${Ht(7.75/2)}, ${Ht(13.05/2)}), 0.0);
		float fall = 1.0 / (1.0 + 0.09 * (dot(d, d) + p.y * p.y * 0.6));
		vec3 to = normalize(vec3(c.x, -0.4, c.y) - p);
		return fall * (0.3 + 0.7 * max(dot(n, to), 0.0));
	}

	// a soft daylight glow under the lantern
	float skylightGlow(vec3 p) {
		float z = smoothstep(${Ht(ia-3)}, ${Ht(ia+2)}, p.z)
		        * (1.0 - smoothstep(${Ht(ki-2)}, ${Ht(ki+3)}, p.z));
		float x = 1.0 - 0.35 * smoothstep(${Ht(7.75/2)}, ${Ht(14/2)}, abs(p.x - ${Ht(14/2)}));
		return z * x;
	}`}ag.exports={addSkylight:H6,skylightGLSL:j6,Z_START:ia,Z_END:ki,GLASS_Y:Ol,HEIGHT:8}});var fr=ye((IL,fg)=>{"use strict";var hc=ts(),y1=8,tn=.35,Ye={x0:13.65,x1:38.12,z0:41,z1:47.2,zc:44.1,hallEnd:50.65,spring:5.6,crown:y1},ig=(Ye.z1-Ye.z0)/2,v1=Ye.crown-Ye.spring,x1=(v1*v1+ig*ig)/(2*v1),b1=Ye.crown-x1;function fc(e){let t=e-Ye.zc;return b1+Math.sqrt(Math.max(0,x1*x1-t*t))}var Ct={first:17.43,pitch:4.4,count:5,halfW:1.2,sill:.75,spring:4.3},$a=Array.from({length:Ct.count},(e,t)=>Ct.first+t*Ct.pitch),cg=$a.slice(1).map(e=>e-Ct.pitch/2),U6=[$a[0],$a[2],$a[4]],Lh=[$a[1],$a[3]],Kr={r:1.3,sill:.62,spring:3.3},Do=[0,0,0],Il=[11,0,0],os=[10,0,0],Fl=[8,0,0];function Zn(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Qr(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),s)}function Dl(e,t){let{u0:o,u1:n,w0:r,w1:a,top:i,holes:s,mat:c}=t,l=new Set([o,n]);for(let d of s){l.add(d.u0),l.add(d.u1);let v=Math.max(8,Math.ceil((d.u1-d.u0)/(d.step||.08)));for(let g=1;g<v;g++)l.add(d.u0+(d.u1-d.u0)*g/v)}for(let d of t.cuts||[])l.add(d);let f=t.topStep||.5;for(let d=o;d<n;d+=f)l.add(d);let u=[...l].filter(d=>d>=o-1e-9&&d<=n+1e-9).sort((d,v)=>d-v),h=(d,v)=>d.bot?d.bot(v):d.bottom,p=(d,v)=>{let g=i(d),y=v.map(w=>[Math.max(0,h(w,d)),Math.min(w.head(d),g)]).filter(w=>w[1]>w[0]).sort((w,_)=>w[0]-_[0]),b=[],k=0;for(let w of y)w[0]>k+1e-6&&b.push([k,w[0]]),k=Math.max(k,w[1]);return g>k+1e-6&&b.push([k,g]),b},m=(d,v,g)=>[d,v,g];for(let d=0;d<u.length-1;d++){let v=u[d],g=u[d+1],y=(v+g)/2,b=s.filter(N=>y>N.u0&&y<N.u1),k=b.length?Math.max(v,Math.max(...b.map(N=>N.u0))+1e-7):v,w=b.length?Math.min(g,Math.min(...b.map(N=>N.u1))-1e-7):g,_=p(k,b),E=p(w,b),F=Math.min(_.length,E.length);for(let N=0;N<F;N++){let[H,A]=_[N],[q,O]=E[N];A-H<1e-6&&O-q<1e-6||(Zn(e,m(v,H,a),m(g,q,a),m(g,O,a),m(v,A,a),[0,0,1],c),t.frontOnly||Zn(e,m(g,q,r),m(v,H,r),m(v,A,r),m(g,O,r),[0,0,-1],c))}}t.noEnds||(Zn(e,m(o,0,r),m(o,0,a),m(o,i(o),a),m(o,i(o),r),[-1,0,0],c),Zn(e,m(n,0,a),m(n,0,r),m(n,i(n),r),m(n,i(n),a),[1,0,0],c));for(let d of s){if(d.noReveal)continue;let v=d.mat||t.revealMat||c,g=Math.max(0,h(d,d.u0+1e-7)),y=Math.max(0,h(d,d.u1-1e-7)),b=Math.min(d.head(d.u0+1e-7),i(d.u0)),k=Math.min(d.head(d.u1-1e-7),i(d.u1));b>g+1e-6&&Zn(e,m(d.u0,g,a),m(d.u0,g,r),m(d.u0,b,r),m(d.u0,b,a),[1,0,0],v),k>y+1e-6&&Zn(e,m(d.u1,y,r),m(d.u1,y,a),m(d.u1,k,a),m(d.u1,k,r),[-1,0,0],v);let w=Math.max(8,Math.ceil((d.u1-d.u0)/(d.step||.06)));for(let _=0;_<w;_++){let E=d.u0+(d.u1-d.u0)*_/w,F=d.u0+(d.u1-d.u0)*(_+1)/w,N=Math.max(E,d.u0+1e-7),H=Math.min(F,d.u1-1e-7),A=Math.min(d.head(N),i(E)),q=Math.min(d.head(H),i(F));if(!(A>=i(E)-1e-6&&q>=i(F)-1e-6)){let se=F-E,J=q-A,ue=Math.hypot(se,J)||1;Zn(e,m(E,A,r),m(F,q,r),m(F,q,a),m(E,A,a),[J/ue,-se/ue,0],v)}let O=h(d,N),B=h(d,H);if(O>1e-6||B>1e-6){let se=F-E,J=B-O,ue=Math.hypot(se,J)||1;Zn(e,m(F,B,r),m(E,O,r),m(E,O,a),m(F,B,a),[-J/ue,se/ue,0],v)}}}}var g1=(e,t,o)=>n=>{let r=n-e;return o+Math.sqrt(Math.max(0,t*t-r*r))};function W6(e,t){let o=Kr.r,n=Kr.sill,r=Kr.spring,a=Ye.z0,i=24,s=(p,m,d)=>[t+Math.cos(p)*m,d,a-Math.sin(p)*m];for(let p=0;p<i;p++){let m=Math.PI*p/i,d=Math.PI*(p+1)/i,v=[-Math.cos(m),0,Math.sin(m)],g=[-Math.cos(d),0,Math.sin(d)],y=[e.vert(s(m,o,n),v,Do),e.vert(s(d,o,n),g,Do),e.vert(s(d,o,r),g,Do),e.vert(s(m,o,r),v,Do)];e.tri(y[0],y[1],y[2]),e.tri(y[0],y[2],y[3])}let c=12,l=(p,m)=>[t+Math.cos(p)*Math.cos(m)*o,r+Math.sin(m)*o,a-Math.sin(p)*Math.cos(m)*o],f=(p,m)=>[-Math.cos(p)*Math.cos(m),-Math.sin(m),Math.sin(p)*Math.cos(m)];for(let p=0;p<i;p++)for(let m=0;m<c;m++){let d=Math.PI*p/i,v=Math.PI*(p+1)/i,g=Math.PI/2*m/c,y=Math.PI/2*(m+1)/c,b=[e.vert(l(d,g),f(d,g),os),e.vert(l(v,g),f(v,g),os),e.vert(l(v,y),f(v,y),os),e.vert(l(d,y),f(d,y),os)];e.tri(b[0],b[1],b[2]),e.tri(b[0],b[2],b[3])}for(let p=1;p<8;p++){let m=Math.PI*p/8,d=[];for(let v=0;v<=10;v++){let g=Math.PI/2*v/10*.97;d.push(l(m,g).map((y,b)=>y-f(m,g)[b]*.02))}e.tube(d,v=>.035*(1-v*.6),12,6,{mat:()=>os})}let u=e.vert([t,n,a],[0,1,0],Do);for(let p=0;p<i;p++){let m=Math.PI*p/i,d=Math.PI*(p+1)/i;e.tri(u,e.vert(s(m,o,n),[0,1,0],Do),e.vert(s(d,o,n),[0,1,0],Do))}Qr(e,t-o-.12,n-.1,a,t+o+.12,n+.02,a+.12,Do),Qr(e,t-o-.16,n-.2,a,t+o+.16,n-.1,a+.07,Do);let h=.16;for(let p=0;p<i;p++){let m=Math.PI*p/i,d=Math.PI*(p+1)/i,v=(g,y,b)=>[t+Math.cos(g)*y,r+Math.sin(g)*y,b];Zn(e,v(m,o,a+.05),v(d,o,a+.05),v(d,o+h,a+.05),v(m,o+h,a+.05),[0,0,1],Do),Zn(e,v(m,o+h,a),v(d,o+h,a),v(d,o+h,a+.05),v(m,o+h,a+.05),[Math.cos((m+d)/2),Math.sin((m+d)/2),0],Do),Zn(e,v(m,o,a),v(d,o,a),v(d,o,a+.05),v(m,o,a+.05),[-Math.cos((m+d)/2),-Math.sin((m+d)/2),0],Do)}for(let p of[-1,1]){let m=t+p*o,d=t+p*(o+h);Qr(e,m,n,a,d,r,a+.05,Do),Qr(e,m-p*.02,r-.12,a,d+p*.06,r,a+.09,Do)}Qr(e,t-.11,r+o-.04,a,t+.11,r+o+h+.1,a+.09,Do),e.lathe([[.66,n,1],[.66,n+.06,1],[.62,n+.1],[.6,n+.3],[.64,n+.34,1],[.64,n+.4,1],[0,n+.4]],t,a-.62,40,{mat:()=>Do})}var V6=Kr.sill+.4,Y6=Ye.z0-.62;function X6(e){Zn(e,[14,0,Ye.z0-tn],[Ye.x1+tn,0,Ye.z0-tn],[Ye.x1+tn,0,Ye.z1+tn],[14,0,Ye.z1+tn],[0,1,0],Do),e.curMat=Il,Dl(e,{u0:14+tn,u1:Ye.x1+2*tn,w0:Ye.z0-2*tn,w1:Ye.z0,top:()=>Ye.spring,holes:Lh.map(l=>({u0:l-Kr.r,u1:l+Kr.r,bottom:Kr.sill,head:g1(l,Kr.r,Kr.spring),noReveal:!0})),mat:Il,cuts:[Ye.x1]});for(let l of Lh)W6(e,l);e.save(),e.translate(0,0,Ye.z1),e.rotateY(Math.PI),e.translate(-(Ye.x1+2*tn),0,-2*tn);let t=l=>Ye.x1+2*tn-l;Dl(e,{u0:t(Ye.x1+2*tn),u1:t(13.65),w0:0,w1:2*tn,top:()=>Ye.spring,holes:$a.map(l=>({u0:t(l+Ct.halfW),u1:t(l-Ct.halfW),bottom:Ct.sill,head:g1(t(l),Ct.halfW,Ct.spring)})),mat:Il,revealMat:Do}),e.restore(),e.save(),e.translate(Ye.x1,0,0),e.rotateY(-Math.PI/2);let o=hc.DOOR,n=Ye.zc,r=o.r;Dl(e,{u0:Ye.z0-2*tn,u1:Ye.z1+2*tn,w0:-2*tn,w1:0,top:l=>l<Ye.z0||l>Ye.z1?Ye.spring:fc(l),topStep:.15,holes:[{u0:n-r,u1:n+r,bottom:0,head:g1(n,r,o.spring)}],mat:Il,revealMat:Do}),e.restore(),e.save(),e.translate(14+tn,0,0),e.rotateY(-Math.PI/2),Dl(e,{u0:Ye.z0,u1:Ye.z1,w0:-0,w1:2*tn,top:()=>y1,topStep:.15,holes:[{u0:Ye.z0,u1:Ye.z1,bottom:0,head:l=>fc(l)}],mat:Il,revealMat:Do}),e.restore();let a=14+tn,i=Math.ceil((Ye.x1-a)/1),s=28,c=[];for(let l=0;l<=i;l++){let f=a+(Ye.x1-a)*l/i,u=[];for(let h=0;h<=s;h++){let p=Ye.z0+(Ye.z1-Ye.z0)*h/s,m=fc(p),d=[0,b1-m,Ye.zc-p],v=Math.hypot(d[1],d[2]);u.push(e.vert([f,m,p],[0,d[1]/v,d[2]/v],os))}c.push(u)}for(let l=0;l<i;l++)for(let f=0;f<s;f++)e.tri(c[l][f],c[l+1][f],c[l][f+1]),e.tri(c[l+1][f],c[l+1][f+1],c[l][f+1])}function sg(e,t,o,n){let a=[];for(let i=0;i<=32;i++){let s=Ye.z0+(Ye.z1-Ye.z0)*i/32,c=fc(s),l=b1-c,f=Ye.zc-s,u=Math.hypot(l,f),h=[c+l/u*n,s+f/u*n];a.push({y:c,z:s,iy:h[0],iz:h[1],n:[0,l/u,f/u]})}for(let i=0;i<32;i++){let s=a[i],c=a[i+1];Zn(e,[t-o,s.iy,s.iz],[t+o,s.iy,s.iz],[t+o,c.iy,c.iz],[t-o,c.iy,c.iz],s.n,Do),Zn(e,[t-o,s.y,s.z],[t-o,s.iy,s.iz],[t-o,c.iy,c.iz],[t-o,c.y,c.z],[-1,0,0],Do),Zn(e,[t+o,s.iy,s.iz],[t+o,s.y,s.z],[t+o,c.y,c.z],[t+o,c.iy,c.iz],[1,0,0],Do)}}function Ah(e,t,o,n){let i=o,s=o+n*.16;Qr(e,t-.28,0,i,t+.28,Ye.spring-.3,s,Do),Qr(e,t-.28-.06,0,i,t+.28+.06,.32,o+n*(.16+.05),Do),Qr(e,t-.28-.05,Ye.spring-.3,i,t+.28+.05,Ye.spring-.1,o+n*(.16+.05),Do),Qr(e,t-.28-.1,Ye.spring-.1,i,t+.28+.1,Ye.spring,o+n*(.16+.1),Do)}function K6(e,t){let o=fc(Ye.zc),n=[[0,o-.13,1],[.05,o-.125],[.12,o-.1],[.16,o-.06,1],[.22,o-.05],[.3,o-.075],[.4,o-.06],[.48,o-.03,1],[.55,o-.035],[.7,o-.025],[.82,o-.012,1],[.95,o+.03]];e.lathe(n,t,Ye.zc,48,{mat:()=>os});for(let r=0;r<8;r++){let a=r*Math.PI/4,i=t+Math.cos(a)*.32,s=Ye.zc+Math.sin(a)*.32;e.save(),e.translate(i,o-.07,s),e.rotateY(-a),e.curMat=os,e.ellipsoid([0,0,0],[.13,.03,.06],6,10),e.restore()}}function Q6(e){e.curMat=Do;for(let[t,o]of[[Ye.z0,1],[Ye.z1,-1]])Qr(e,14.35,Ye.spring-.12,t,Ye.x1,Ye.spring,t+o*.1,Do),Qr(e,14.35,Ye.spring-.04,t,Ye.x1,Ye.spring+.05,t+o*.18,Do);for(let[t,o]of[[Ye.z0,1],[Ye.z1,-1]])Qr(e,14.35,0,t,Ye.x1,.42,t+o*.12,Do),Qr(e,14.35,.42,t,Ye.x1,.5,t+o*.07,Do);for(let t of cg)sg(e,t,.24,.16),Ah(e,t,Ye.z0,1),Ah(e,t,Ye.z1,-1);for(let t of[14.35+.28,Ye.x1-.28])sg(e,t,.28,.22),Ah(e,t,Ye.z0,1),Ah(e,t,Ye.z1,-1);for(let t of $a)K6(e,t)}function Z6(e){let t=Ye.z1+tn,o=t-.04,n=t+.04,r=(s,c,l,f)=>Qr(e,s,c,o,l,f,n,Fl),a=Ct.halfW,i=(s,c,l,f,u,h)=>{let p=(m,d,v)=>[s+d*Math.cos(m),Ct.spring+d*Math.sin(m),v];for(let m=0;m<h;m++){let d=f+(u-f)*m/h,v=f+(u-f)*(m+1)/h;Zn(e,p(d,c,o),p(v,c,o),p(v,l,o),p(d,l,o),[0,0,-1],Fl),Zn(e,p(d,l,n),p(v,l,n),p(v,c,n),p(d,c,n),[0,0,1],Fl)}};for(let s of $a){let c=s-a,l=s+a;r(c,Ct.sill,c+.07,Ct.spring),r(l-.07,Ct.sill,l,Ct.spring),r(c,Ct.sill,l,Ct.sill+.07),r(c,Ct.spring-.04,l,Ct.spring+.04);for(let u of[-.5,0,.5])r(s+u*a-.022,Ct.sill,s+u*a+.022,Ct.spring);let f=6;for(let u=1;u<f;u++){let h=Ct.sill+(Ct.spring-Ct.sill)*u/f;r(c,h-.02,l,h+.02)}i(s,a-.07,a,0,Math.PI,32),i(s,.42,.46,0,Math.PI,20);for(let u=1;u<6;u++){let h=Math.PI*u/6,p=Math.cos(h),m=Math.sin(h),d=.02,v=(g,y)=>[s+p*g-m*d*y,Ct.spring+m*g+p*d*y];Zn(e,[...v(.44,-1),o],[...v(a-.05,-1),o],[...v(a-.05,1),o],[...v(.44,1),o],[0,0,-1],Fl),Zn(e,[...v(.44,1),n],[...v(a-.05,1),n],[...v(a-.05,-1),n],[...v(.44,-1),n],[0,0,1],Fl)}}}function J6(){let e=[],t=Ye.z1+tn;for(let o of $a){let n=o-Ct.halfW,r=o+Ct.halfW;e.push([n,Ct.sill,t],[r,Ct.sill,t],[r,Ct.spring,t],[n,Ct.sill,t],[r,Ct.spring,t],[n,Ct.spring,t]);for(let a=0;a<24;a++){let i=Math.PI*a/24,s=Math.PI*(a+1)/24;e.push([o,Ct.spring,t],[o+Ct.halfW*Math.cos(i),Ct.spring+Ct.halfW*Math.sin(i),t],[o+Ct.halfW*Math.cos(s),Ct.spring+Ct.halfW*Math.sin(s),t])}}return e}function lg(e,t){e.save(),e.translate(Ye.x1+tn,0,Ye.zc-7),e.rotateY(-Math.PI/2),t(),e.restore()}function ek(e){lg(e,()=>{hc.addSurround(e),hc.addFrames(e,"fixed")})}function tk(e){return hc.glassPanes(e||"fixed").map(([o,n,r])=>[Ye.x1+tn-r,n,Ye.zc-7+o])}function ok(e){X6(e),Q6(e),Z6(e),ek(e),e.curMat=[0,0,0]}var nk={x:Ye.x1+tn,zLo:Ye.zc-hc.DOOR.r,zHi:Ye.zc+hc.DOOR.r},go=e=>e.toFixed(4);function rk(){return`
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
		float k = floor((q.x - ${go(Ct.first)}) / ${go(Ct.pitch)} + 0.5);
		if (k < 0.0 || k > ${go(Ct.count-1)}) return 0.0;
		float dx = q.x - (${go(Ct.first)} + k * ${go(Ct.pitch)});
		float side = 1.0 - smoothstep(${go(Ct.halfW)} - soft, ${go(Ct.halfW)} + soft, abs(dx));
		float sill = smoothstep(${go(Ct.sill)} - soft, ${go(Ct.sill)} + soft, q.y);
		float r = length(vec2(dx, q.y - ${go(Ct.spring)}));
		float head = q.y < ${go(Ct.spring)} ? 1.0 : 1.0 - smoothstep(${go(Ct.halfW)} - soft, ${go(Ct.halfW)} + soft, r);
		float open = side * sill * head;
		// the black glazing bars, softly
		float cover = 0.0;
		cover = max(cover, winBar(abs(dx), 0.022, soft));
		cover = max(cover, winBar(abs(abs(dx) - ${go(Ct.halfW*.5)}), 0.022, soft));
		float rowH = ${go((Ct.spring-Ct.sill)/6)};
		float ry = (q.y - ${go(Ct.sill)}) / rowH;
		cover = max(cover, q.y < ${go(Ct.spring)} ? winBar(abs(fract(ry + 0.5) - 0.5) * rowH, 0.02, soft) : 0.0);
		cover = max(cover, q.y > ${go(Ct.spring)} ? winBar(abs(r - 0.44), 0.02, soft) : 0.0);
		return open * (1.0 - cover * 0.75);
	}

	// daylight reaching point p from the windows
	float windowLight(vec3 p, vec3 n) {
		if (p.x < ${go(Ye.x0)} || p.z < ${go(Ye.z0-.1)} || p.z > ${go(Ye.z1)}) return 0.0;
		float ndl = max(dot(n, WIN_SKY), 0.0);
		if (ndl <= 0.0) return 0.0;
		float tIn = (${go(Ye.z1)} - p.z) / WIN_SKY.z;
		float tOut = (${go(Ye.z1+2*tn)} - p.z) / WIN_SKY.z;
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
		${Lh.map(e=>`{ float d = abs(p.x - ${go(e)}); if (d < best) { best = d; lamp = vec3(${go(e)}, ${go(Kr.spring+.55)}, ${go(Ye.z0-.15)}); } }`).join(`
		`)}
		return lamp;
	}

	float nicheLight(vec3 p, vec3 n) {
		if (p.z > ${go(Ye.z0+1.6)} || p.z < ${go(Ye.z0-Kr.r-.1)} || p.x < ${go(Ye.x0)}) return 0.0;
		vec3 lamp = nicheLamp(p);
		vec3 d = lamp - p;
		float dist = length(d);
		vec3 L = d / dist;
		// a cone pointing down into the niche
		float cone = smoothstep(0.35, 0.75, dot(-L, normalize(vec3(0.0, -1.0, 0.35))));
		float inside = 1.0 - smoothstep(${go(Kr.r)}, ${go(Kr.r+.5)}, abs(p.x - lamp.x));
		return max(dot(n, L), 0.0) * cone * inside / (1.0 + 0.35 * dist * dist);
	}

	// soft general daylight in the corridor, strongest near the glass
	float corridorGlow(vec3 p) {
		if (p.x < ${go(Ye.x0-1)}) return 0.0;
		float inC = smoothstep(${go(Ye.z0-1.5)}, ${go(Ye.z0)}, p.z) * smoothstep(${go(Ye.x0-1)}, ${go(Ye.x0+1)}, p.x);
		float near = 0.55 + 0.45 * smoothstep(${go(Ye.z0)}, ${go(Ye.z1)}, p.z);
		return inC * near;
	}`}fg.exports={wallWithHoles:Dl,windowLightGLSL:rk,addWing:ok,windowGlass:J6,farDoorGlass:tk,atFarDoor:lg,FAR_DOOR:nk,vaultY:fc,C:Ye,NICHE_X:Lh,NICHE:Kr,NICHE_PLINTH_TOP:V6,NICHE_STATUE_Z:Y6,WIN:Ct,winCentres:$a,piers:cg,PAINTING_X:U6,HEIGHT:y1}});var ca=ye((FL,dg)=>{"use strict";var w1=fr(),Vo=8,pc=.35,Zs=14,dc=4,nt={x0:Zs+pc,x1:Zs+pc+2*dc,z0:5.9-dc,z1:5.9+dc,zc:5.9,cx:Zs+pc+dc,arch:{r:2.6,spring:4.4},dome:{r:3.3,base:Vo},oculus:3.3};nt.domeTop=nt.dome.base+nt.dome.r;var mc={spokes:16,ringE:[.42,.95],bar:.035},$n={sxz:1.32,sy:1.6,yaw:.6};$n.crownC=[nt.cx,.4+3.4*$n.sy,nt.zc];$n.crownR=[2.3*$n.sxz,1.9*$n.sy,2.3*$n.sxz];$n.trunkR=.26*$n.sxz;$n.trunkTop=.4+2.2*$n.sy;var hg={inner:1.05,outer:1.62,seat:.48,soil:.4},Rh=(()=>{let e=[.2,1,-.15],t=Math.hypot(...e);return e.map(o=>o/t)})(),Jn=[0,0,0],uc=[11,0,0],zh=[10,0,0],Ch=[9,0,0],ak=[5,0,0],_1=[3,0,0];function Ei(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function qr(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),s)}var ik=(e,t,o)=>n=>{let r=n-e;return o+Math.sqrt(Math.max(0,t*t-r*r))};function sk(e){e.save(),e.translate(Zs+pc,0,0),e.rotateY(-Math.PI/2),w1.wallWithHoles(e,{u0:0,u1:w1.C.z0,w0:0,w1:2*pc,top:()=>Vo,holes:[{u0:nt.zc-nt.arch.r,u1:nt.zc+nt.arch.r,bottom:0,head:ik(nt.zc,nt.arch.r,nt.arch.spring),step:.05}],mat:uc,revealMat:Jn,topStep:1}),e.restore();let t=Zs-pc;for(let[i,s]of[[0,nt.zc-nt.arch.r],[nt.zc+nt.arch.r,w1.C.z0]])qr(e,t-.12,0,i,t,.42,s,Jn),qr(e,t-.07,.42,i,t,.5,s,Jn);let o=t,n=.24,r=40,a=(i,s,c)=>[c,nt.arch.spring+Math.sin(i)*s,nt.zc+Math.cos(i)*s];for(let i=0;i<r;i++){let s=Math.PI*i/r,c=Math.PI*(i+1)/r;Ei(e,a(s,nt.arch.r,o-.07),a(c,nt.arch.r,o-.07),a(c,nt.arch.r+n,o-.07),a(s,nt.arch.r+n,o-.07),[-1,0,0],Jn),Ei(e,a(s,nt.arch.r+n,o),a(c,nt.arch.r+n,o),a(c,nt.arch.r+n,o-.07),a(s,nt.arch.r+n,o-.07),[0,Math.sin((s+c)/2),Math.cos((s+c)/2)],Jn),Ei(e,a(s,nt.arch.r,o),a(c,nt.arch.r,o),a(c,nt.arch.r,o-.07),a(s,nt.arch.r,o-.07),[0,-Math.sin((s+c)/2),-Math.cos((s+c)/2)],Jn)}qr(e,o-.12,nt.arch.spring+nt.arch.r-.06,nt.zc-.17,o,nt.arch.spring+nt.arch.r+n+.16,nt.zc+.17,Jn);for(let i of[-1,1]){let s=nt.zc+i*nt.arch.r,c=nt.zc+i*(nt.arch.r+n);qr(e,o-.07,0,s,o,nt.arch.spring,c,Jn),qr(e,o-.13,nt.arch.spring-.16,s-i*.03,o,nt.arch.spring,c+i*.08,Jn),qr(e,o-.12,0,s-i*.03,o,.5,c+i*.06,Jn)}}function ck(e){let{x0:t,x1:o,z0:n,z1:r}=nt;Ei(e,[Zs,0,n],[o,0,n],[o,0,r],[Zs,0,r],[0,1,0],Jn),e.curMat=uc,Ei(e,[o,0,n],[o,0,r],[o,Vo,r],[o,Vo,n],[-1,0,0],uc),Ei(e,[t,0,n],[o,0,n],[o,Vo,n],[t,Vo,n],[0,0,1],uc),Ei(e,[o,0,r],[t,0,r],[t,Vo,r],[o,Vo,r],[0,0,-1],uc),Ei(e,[t,0,r],[t,0,n],[t,Vo,n],[t,Vo,r],[1,0,0],uc),qr(e,o-.12,0,n,o,.42,r,Jn),qr(e,t,0,n,o,.42,n+.12,Jn),qr(e,t,0,r-.12,o,.42,r,Jn),qr(e,o-.2,Vo-.3,n,o,Vo,r,Jn),qr(e,t,Vo-.3,n,o,Vo,n+.2,Jn),qr(e,t,Vo-.3,r-.2,o,Vo,r,Jn),qr(e,t,Vo-.3,n,t+.2,Vo,r,Jn);let a=nt.dome.r,i=48,s=[];for(let g=0;g<=i;g++){let y=Math.PI*2*g/i;s.push([nt.cx+Math.cos(y)*a,nt.zc+Math.sin(y)*a])}let c=g=>{let y=Math.abs(Math.cos(g)),b=Math.abs(Math.sin(g));return Math.min(dc/Math.max(y,1e-6),dc/Math.max(b,1e-6))};for(let g=0;g<i;g++){let y=Math.PI*2*g/i,b=Math.PI*2*(g+1)/i,k=c(y),w=c(b),_=[nt.cx+Math.cos(y)*k,Vo,nt.zc+Math.sin(y)*k],E=[nt.cx+Math.cos(b)*w,Vo,nt.zc+Math.sin(b)*w];Ei(e,[s[g][0],Vo,s[g][1]],[s[g+1][0],Vo,s[g+1][1]],E,_,[0,-1,0],zh)}e.lathe([[a+.02,Vo-.18,1],[a-.12,Vo-.18,1],[a-.12,Vo-.06,1],[a-.05,Vo,1],[a,Vo+.02]],nt.cx,nt.zc,i,{mat:()=>Jn});let l=16,f=(g,y,b)=>[nt.cx+Math.cos(g)*Math.cos(y)*b,nt.dome.base+Math.sin(y)*b,nt.zc+Math.sin(g)*Math.cos(y)*b],u=Math.PI/2;for(let g=0;g<i;g++)for(let y=0;y<l;y++){let b=Math.PI*2*g/i,k=Math.PI*2*(g+1)/i,w=u*y/l,_=u*(y+1)/l,E=(N,H)=>[-Math.cos(N)*Math.cos(H),-Math.sin(H),-Math.sin(N)*Math.cos(H)],F=[e.vert(f(b,w,a),E(b,w),Ch),e.vert(f(k,w,a),E(k,w),Ch),e.vert(f(k,_,a),E(k,_),Ch),e.vert(f(b,_,a),E(b,_),Ch)];e.tri(F[0],F[1],F[2]),e.tri(F[0],F[2],F[3])}for(let g=0;g<mc.spokes;g++){let y=Math.PI*2*g/mc.spokes,b=[];for(let k=0;k<=14;k++)b.push(f(y,(u-.06)*k/14,a-.04));e.tube(b,()=>.04,20,6,{mat:()=>zh})}for(let g of mc.ringE){let y=Math.cos(g)*(a-.04),b=nt.dome.base+Math.sin(g)*(a-.04),k=[];for(let w=0;w<=72;w++){let _=Math.PI*2*w/72;k.push([nt.cx+Math.cos(_)*y,b,nt.zc+Math.sin(_)*y])}e.tube(k,()=>.035,72,6,{mat:()=>zh})}e.ellipsoid([nt.cx,nt.dome.base+a-.06,nt.zc],[.16,.08,.16],6,12,{mat:()=>zh});let h=.46,p=.55,m=.12,d=(g,y,b,k)=>{qr(e,g,h-.08,y,b,h,k,_1);let w=b-g>k-y?[g+.25,b-.25]:[g+.06,b-.06],_=b-g>k-y?[y+.06,k-.06]:[y+.25,k-.25];qr(e,w[0],0,_[0],w[1],h-.08,_[1],_1)};d(o-m-p,n+1.1,o-m,r-1.1),d(t+1,n+m,o-1.1,n+m+p),d(t+1,r-m-p,o-1.1,r-m);let v=hg;e.lathe([[v.outer,0,1],[v.outer,v.seat-.1,1],[v.outer+.07,v.seat-.07,1],[v.outer+.07,v.seat,1],[v.inner-.05,v.seat,1],[v.inner-.05,v.seat-.06,1],[v.inner,v.seat-.08,1],[v.inner,v.soil]],nt.cx,nt.zc,64,{mat:()=>_1}),e.lathe([[v.inner,v.soil,1],[0,v.soil+.03]],nt.cx,nt.zc,48,{mat:()=>ak})}function lk(e){sk(e),ck(e),e.curMat=[0,0,0]}var Go=e=>e.toFixed(4);function ug(){let e=nt.dome.r,t=mc.ringE.map(o=>Math.cos(o)*e);return`
	const vec3 SHAFT = vec3(${Go(Rh[0])}, ${Go(Rh[1])}, ${Go(Rh[2])});

	// how much sun the glass dome lets through towards p (0..1): the round
	// opening, less the soft shadows of its ribs and rings (worked out on
	// the dome's base, where the frame is seen almost straight on)
	float oculusOpen(vec3 p) {
		float t = (${Go(nt.dome.base+.6)} - p.y) / SHAFT.y;
		vec3 q = p + SHAFT * t;
		vec2 d2 = q.xz - vec2(${Go(nt.cx)}, ${Go(nt.zc)});
		float d = length(d2);
		float soft = 0.02 + 0.012 * t;
		float open = 1.0 - smoothstep(${Go(e-.15)} - soft, ${Go(e-.15)} + soft, d);
		float hw = ${Go(mc.bar)};
		float cover = 0.0;
		${t.map(o=>`cover = max(cover, 1.0 - smoothstep(hw - soft, hw + soft, abs(d - ${Go(o)})));`).join(`
		`)}
		float ang = atan(d2.y, d2.x);
		float stp = ${Go(Math.PI*2/mc.spokes)};
		float da = abs(mod(ang + stp * 0.5, stp) - stp * 0.5);
		cover = max(cover, 1.0 - smoothstep(hw - soft, hw + soft, d * sin(da)));
		cover = max(cover, 1.0 - smoothstep(0.16 - soft, 0.16 + soft, d));
		return open * (1.0 - cover * 0.85);
	}

	// the tree's own shade: its crown lets dappled light through, its
	// trunk blocks it
	float treeShade(vec3 p) {
		vec3 c = vec3(${Go($n.crownC[0])}, ${Go($n.crownC[1])}, ${Go($n.crownC[2])});
		vec3 r = vec3(${Go($n.crownR[0])}, ${Go($n.crownR[1])}, ${Go($n.crownR[2])});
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
		float tt = (${Go($n.trunkTop)} - p.y) / SHAFT.y;
		if (tt > 0.0) {
			vec2 o = p.xz - vec2(${Go(nt.cx)}, ${Go(nt.zc)});
			vec2 dir = SHAFT.xz;
			float k = clamp(-dot(o, dir) / dot(dir, dir), 0.0, tt);
			float dist = length(o + dir * k);
			tr *= smoothstep(${Go($n.trunkR*.7)}, ${Go($n.trunkR*1.3)}, dist);
		}
		return tr;
	}`}function fk(){return`
	${ug()}

	// sunlight through the oculus reaching p (0..1)
	float alcoveSun(vec3 p, vec3 n) {
		if (p.x < ${Go(nt.x0-.75)} || p.z < ${Go(nt.z0-.5)} || p.z > ${Go(nt.z1+.5)}) return 0.0;
		float ndl = max(dot(n, SHAFT), 0.0);
		if (ndl <= 0.0) return 0.0;
		return ndl * oculusOpen(p) * treeShade(p);
	}

	// soft daylight filling the court, brightest under the dome
	float alcoveGlow(vec3 p) {
		if (p.x < ${Go(nt.x0-1.5)} || p.z < ${Go(nt.z0-1.5)} || p.z > ${Go(nt.z1+1.5)}) return 0.0;
		float inside = smoothstep(${Go(nt.x0-1.2)}, ${Go(nt.x0+.6)}, p.x);
		float d = length(p.xz - vec2(${Go(nt.cx)}, ${Go(nt.zc)}));
		return inside * (0.55 + 0.45 * smoothstep(0.0, 8.0, p.y)) * (1.0 - 0.35 * smoothstep(1.0, 5.0, d));
	}`}dg.exports={addAlcove:lk,alcoveLightGLSL:fk,oculusGLSL:ug,A:nt,BENCH:hg,SHAFT:Rh,TREE:$n}});var hr=ye((DL,mg)=>{"use strict";var Ha=0;try{let e=location.search;/[?&]night\b/.test(e)&&(Ha=1)}catch(e){}var Ti=Ha,k1=0,pg=[],Nh={tick(e){let t=k1?Math.min(.1,e-k1):0;if(k1=e,Ti!==Ha){let o=t/2.4;Ti=Ha>Ti?Math.min(Ha,Ti+o):Math.max(Ha,Ti-o)}return Nh.night},get night(){return Ti*Ti*(3-2*Ti)},get isNight(){return Ha===1},get settled(){return Ti===Ha},set(e){Ha=e?1:0,pg.forEach(t=>t(Ha))},toggle(){Nh.set(!Ha)},onChange(e){pg.push(e)}};Nh.GLSL=`
uniform float night;
vec3 toNight(vec3 c, float keep) {
	float l = dot(c, vec3(0.299, 0.587, 0.114));
	vec3 n = mix(vec3(l), c, 0.35) * vec3(0.55, 0.70, 1.05) * keep;
	return mix(c, n, night);
}
`;mg.exports=Nh});var M1=ye((GL,vg)=>{"use strict";function hk(e,t){let o=Object.assign({width:1024,maxHeight:2048,scale:1,cos:.94,slab:.6},t||{}),n=e.pos,r=e.nrm,a=e.idx,i=a.length/3,s=new Array(i);for(let w=0;w<i;w++){let _=a[w*3],E=a[w*3+1],F=a[w*3+2],N=n[E*3]-n[_*3],H=n[E*3+1]-n[_*3+1],A=n[E*3+2]-n[_*3+2],q=n[F*3]-n[_*3],O=n[F*3+1]-n[_*3+1],B=n[F*3+2]-n[_*3+2],se=H*B-A*O,J=A*q-N*B,ue=N*O-H*q,ie=Math.hypot(se,J,ue),ve=ie>1e-10;ve&&(se/=ie,J/=ie,ue/=ie,r[_*3]*se+r[_*3+1]*J+r[_*3+2]*ue<0&&(se=-se,J=-J,ue=-ue),ve=!!o.bakeTri(w,_,E,F,[se,J,ue])),s[w]={t:w,a:_,b:E,c:F,n:[se,J,ue],ok:ve,chart:null}}let c=w=>Math.round(n[w*3]*2e3)+","+Math.round(n[w*3+1]*2e3)+","+Math.round(n[w*3+2]*2e3),l=new Map,f=new Array(n.length/3);for(let w=0;w<f.length;w++)f[w]=c(w);for(let w of s){if(!w.ok)continue;let _=[f[w.a],f[w.b],f[w.c]];for(let E=0;E<3;E++){let F=_[E],N=_[(E+1)%3],H=F<N?F+"|"+N:N+"|"+F;l.has(H)||l.set(H,[]),l.get(H).push(w)}}let u=w=>{let _=[f[w.a],f[w.b],f[w.c]],E=[];for(let F=0;F<3;F++){let N=_[F],H=_[(F+1)%3];for(let A of l.get(N<H?N+"|"+H:H+"|"+N)||[])A!==w&&E.push(A)}return E},h=[];for(let w of s){if(!w.ok||w.chart)continue;let _=w.n,E=Math.abs(_[1])<.9?[0,1,0]:[1,0,0],F=E[1]*_[2]-E[2]*_[1],N=E[2]*_[0]-E[0]*_[2],H=E[0]*_[1]-E[1]*_[0],A=Math.hypot(F,N,H);F/=A,N/=A,H/=A;let q=_[1]*H-_[2]*N,O=_[2]*F-_[0]*H,B=_[0]*N-_[1]*F,se=n[w.a*3]*_[0]+n[w.a*3+1]*_[1]+n[w.a*3+2]*_[2],J={tris:[],n:_,T:[F,N,H],B:[q,O,B],kind:o.kind?o.kind(_,[n[w.a*3],n[w.a*3+1],n[w.a*3+2]]):"wall"},ue=[w];for(w.chart=J;ue.length;){let ie=ue.pop();J.tris.push(ie);for(let ve of u(ie)){if(ve.chart||!ve.ok||ve.n[0]*_[0]+ve.n[1]*_[1]+ve.n[2]*_[2]<o.cos)continue;let K=!1;for(let he of[ve.a,ve.b,ve.c])Math.abs(n[he*3]*_[0]+n[he*3+1]*_[1]+n[he*3+2]*_[2]-se)>o.slab&&(K=!0);K||(ve.chart=J,ue.push(ve))}}h.push(J)}for(let w of h){let _=1/0,E=1/0,F=-1/0,N=-1/0;for(let H of w.tris)for(let A of[H.a,H.b,H.c]){let q=n[A*3]*w.T[0]+n[A*3+1]*w.T[1]+n[A*3+2]*w.T[2],O=n[A*3]*w.B[0]+n[A*3+1]*w.B[1]+n[A*3+2]*w.B[2];q<_&&(_=q),q>F&&(F=q),O<E&&(E=O),O>N&&(N=O)}w.u0=_,w.v0=E,w.du=F-_,w.dv=N-E}let p=o.width,m=o.scale,d=0;for(let w=0;;w++){for(let A of h){let q=o.density(A.kind)*m;if(A.dU=Math.max(q,3/Math.max(A.du,1e-4)),A.dV=Math.max(q,3/Math.max(A.dv,1e-4)),A.w=Math.ceil(A.du*A.dU)+2*2,A.h=Math.ceil(A.dv*A.dV)+2*2,A.rot=A.h>A.w,A.rot){let O=A.w;A.w=A.h,A.h=O}}let _=h.slice().sort((A,q)=>q.h-A.h||q.w-A.w),E=0,F=0,N=0,H=!0;for(let A of _){if(A.w>p){H=!1;break}E+A.w>p&&(F+=N,E=0,N=0),A.x=E,A.y=F,E+=A.w,N=Math.max(N,A.h)}if(d=F+N,H&&d<=o.maxHeight)break;if(m*=.92,w>40)throw new Error("bake: the room does not fit")}d=Math.max(4,Math.ceil(d/4)*4);let v=s.filter(w=>w.ok).concat(s.filter(w=>!w.ok)),g=i*3,y={position:new Float32Array(g*3),normal:new Float32Array(g*3),lm:new Float32Array(g*3)},b=e.extra||{};for(let w in b)y[w]=new Float32Array(g*b[w][1]);let k=0;for(let w of v){let _=w.chart;for(let E of[w.a,w.b,w.c]){for(let F=0;F<3;F++)y.position[k*3+F]=n[E*3+F],y.normal[k*3+F]=r[E*3+F];for(let F in b){let[N,H]=b[F];for(let A=0;A<H;A++)y[F][k*H+A]=N[E*H+A]}if(_&&w.ok){let F=n[E*3]*_.T[0]+n[E*3+1]*_.T[1]+n[E*3+2]*_.T[2],N=n[E*3]*_.B[0]+n[E*3+1]*_.B[1]+n[E*3+2]*_.B[2],H=(F-_.u0)*_.dU+2,A=(N-_.v0)*_.dV+2;if(_.rot){let q=H;H=A,A=q}y.lm[k*3]=(_.x+H)/p,y.lm[k*3+1]=(_.y+A)/d,y.lm[k*3+2]=1}k++}}y.elements=new Uint32Array(g);for(let w=0;w<g;w++)y.elements[w]=w;return y.width=p,y.height=d,y.scale=m,y.bakedCount=s.filter(w=>w.ok).length*3,y.charts=h.length,y}function uk(e,t,o,n){let r=t.width,a=t.height,i=d=>e.texture({width:r,height:a,min:d,mag:d,wrap:"clamp"}),s=d=>e.framebuffer({color:d,depth:!1}),c=n.map(()=>i("linear")),l=c.map(s),u=Object.keys(o).filter(d=>d!=="lm"&&d!=="a_lm").map(d=>{let v=o[d].length/t.elements.length;return"attribute "+(v===1?"float":"vec"+Math.round(v))+" "+d+";"}).join(`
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
		void main() { gl_Position = vec4(p, 0.0, 1.0); }`,attributes:{p:[-1,-1,3,-1,-1,3]},uniforms:{src:e.prop("src"),px:[1/r,1/a],copyOnly:e.prop("copy")},framebuffer:e.prop("fbo"),depth:{enable:!1},blend:{enable:!1},viewport:{x:0,y:0,width:r,height:a},count:3}),m={tex:c,ready:!1,bake(){let d=i("nearest"),v=i("nearest"),g=s(d),y=s(v);h.forEach((b,k)=>{e.clear({color:[0,0,0,0],framebuffer:g}),b({fbo:g});for(let w=0;w<2;w++)p({src:d,fbo:y,copy:0}),p({src:v,fbo:g,copy:0});p({src:d,fbo:l[k],copy:1})}),g.destroy(),y.destroy(),d.destroy(),v.destroy(),m.ready=!0}};return m}vg.exports={charts:hk,baker:uk}});var rs=ye((qL,$l)=>{"use strict";var S1=hr(),{C:E1}=fr(),{A:Ph,BENCH:Gl}=ca(),Hn=Math.PI,dk=[18,29,40],Oh=.575,ns=[],ql=(e,t,o,n,r,a,i)=>ns.push(Object.assign({x:e,y:t,z:o,o:n,back:r,hw:a,s:1,k:1,range:7,mount:"wall"},i||{}));dk.forEach(e=>{ql(1.25+Oh+.48,3.25,e,[1,0],.48,Oh,{s:1.2}),ql(12.75-Oh-.48,3.25,e,[-1,0],.48,Oh,{s:1.2})});[3,11].forEach(e=>ql(e,3.45,E1.hallEnd-.5,[0,-1],.5,99,{s:1.2}));var pk=[14.63,19.63,24.03,28.43,32.83,E1.x1-.28];pk.forEach(e=>ql(e,3.15,E1.z0+.16+.44,[0,1],.44,.28));[3,8.8].forEach(e=>ql(.35+.44,2.75,e,[1,0],.44,99));{let e=(Gl.inner+Gl.outer)/2,t=Math.atan2(-1.12,-.98);ns.push({x:Ph.cx+Math.cos(t)*e,y:Gl.seat+.155,z:Ph.zc+Math.sin(t)*e,o:[Math.cos(t),Math.sin(t)],back:0,hw:0,ring:[Ph.cx,Ph.zc,Gl.outer+.07,Gl.seat],s:.52,k:2.2,range:3.6,mount:"table"})}var T1=.13,Ih=.21,er=T1/Math.cos(Hn/6),Co=e=>e.toFixed(4);function gg(e){let o=(e||ns.map((n,r)=>r)).map(n=>{let r=ns[n],a=-r.o[1],i=r.o[0],s=r.mount==="table"?`
				// the bench it stands on hides the floor under and around it
				if (p.y < ${Co(r.ring[3]-.03)}) {
					float tt = ${Co(r.y-r.ring[3])} / max(-D.y, 1e-3);
					vec2 hit = vec2(${Co(r.x)}, ${Co(r.z)}) + D.xz * tt - vec2(${Co(r.ring[0])}, ${Co(r.ring[1])});
					T *= smoothstep(${Co(r.ring[2]-.02)}, ${Co(r.ring[2]+.12)}, length(hit));
				}`:"",c=r.mount==="wall"?`
				{
					// what it hangs on stands behind it and hides what lies beyond
					float behind = -dot(D.xz, vec2(${Co(r.o[0])}, ${Co(r.o[1])}));
					if (behind > ${Co(r.back+.06)}) {
						float side = abs(dot(D.xz, vec2(${Co(a)}, ${Co(i)}))) * ${Co(r.back)} / behind;
						T *= smoothstep(${Co(r.hw-.04)}, ${Co(r.hw+.04)}, side);
					}
				}`:"";return`
			{
				vec3 D = p - vec3(${Co(r.x)}, ${Co(r.y)}, ${Co(r.z)});
				float d2 = dot(D, D);
				if (d2 < ${Co(r.range*r.range)}) {
					float d = sqrt(d2);
					// the direction in the lantern's own frame
					float c = ${Co(Math.cos(Math.atan2(r.o[1],r.o[0])))}, s = ${Co(Math.sin(Math.atan2(r.o[1],r.o[0])))};
					vec3 q = vec3(D.x * c + D.z * s, D.y, -D.x * s + D.z * c);
					float T = lanternGlass(q, 0.10 + 0.05 * d);
					${c}${s}
					float fl = 0.90 + 0.06 * sin(time * 6.1 + ${Co(n*1.7)}) + 0.04 * sin(time * 15.3 + ${Co(n*2.9)}) * sin(time * 1.9 + ${Co(n*.6)});
					float lam = max(dot(N, -D / d), 0.0) * 0.85 + 0.15;
					float fall = 1.0 / (1.0 + d2 * ${Co(1/(r.s*r.s))}) * (1.0 - smoothstep(${Co(r.range*.6)}, ${Co(r.range)}, d));
					sum += ${Co(r.k)} * T * fl * lam * fall;
				}
			}`}).join("");return`
	// how much of a lantern's light gets out in direction q (lantern frame,
	// y up): through the leaded glass, past the iron posts, a little
	// through the vents in the roof and the open work under the base
	float lanternGlass(vec3 q, float blur) {
		float h = length(q.xz) + 1e-5;
		float az = atan(q.z, q.x);
		// which of the six panels, and where across it
		float t = mod(az + ${Co(Hn/6)}, ${Co(Hn/3)}) - ${Co(Hn/6)};
		float U = tan(t) / ${Co(Math.tan(Hn/6))};
		float V = (q.y / h) * (${Co(T1/Ih)} / cos(t));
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
	}`}var on=0,mk=1;function vk(){let e=[],t=[],o=[],n=[],r=[],a=(p,m,d,v)=>(e.push(p[0],p[1],p[2]),t.push(m[0],m[1],m[2]),o.push(d),n.push(v?v[0]:0,v?v[1]:0),e.length/3-1),i=(p,m)=>[p[0]-m[0],p[1]-m[1],p[2]-m[2]],s=(p,m)=>[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],c=p=>{let m=Math.hypot(p[0],p[1],p[2])||1;return[p[0]/m,p[1]/m,p[2]/m]};function l(p,m,d,v,g,y){let b=c(s(i(m,p),i(v,p))),k=a(p,b,g,[0,0]),w=a(m,b,g,[1,0]),_=a(d,b,g,[1,1]),E=a(v,b,g,[0,1]);r.push(k,w,_,k,_,E),y&&r.push(k,_,w,k,E,_)}function f(p,m,d){for(let y=0;y<p.length;y++){let b=p[Math.max(0,y-1)],k=p[Math.min(p.length-1,y+1)],w=c(i(k,b)),_=Math.abs(w[1])>.9?[1,0,0]:[0,1,0],E=c(s(w,_)),F=s(E,w),N=typeof m=="function"?m(y/(p.length-1)):m;for(let H=0;H<=6;H++){let A=H/6*Hn*2,q=Math.cos(A),O=Math.sin(A),B=[E[0]*q+F[0]*O,E[1]*q+F[1]*O,E[2]*q+F[2]*O];a([p[y][0]+B[0]*N,p[y][1]+B[1]*N,p[y][2]+B[2]*N],B,d)}}let g=e.length/3-p.length*7;for(let y=0;y<p.length-1;y++)for(let b=0;b<6;b++){let k=g+y*7+b,w=k+6+1;r.push(k,w,k+1,k+1,w,w+1)}}function u(p,m,d,v,g,y,b,k,w){let _=(E,F,N)=>{let H=y+Hn/6+N*Hn/3;return[p[0]+Math.cos(H)*E,F,p[2]+Math.sin(H)*E]};for(let E=0;E<6;E++)l(_(v,m,E+1),_(v,m,E),_(g,d,E),_(g,d,E+1),b);if(k&&g>0)for(let E=0;E<6;E++){let F=a([p[0],d,p[2]],[0,1,0],b),N=a(_(g,d,E),[0,1,0],b),H=a(_(g,d,E+1),[0,1,0],b);r.push(F,H,N)}if(w&&v>0)for(let E=0;E<6;E++){let F=a([p[0],m,p[2]],[0,-1,0],b),N=a(_(v,m,E),[0,-1,0],b),H=a(_(v,m,E+1),[0,-1,0],b);r.push(F,N,H)}}function h(p,m,d,v,g,y,b){let k=[];for(let _=0;_<=18;_++){let E=_/18,F=(b||0)+E*v*Hn*2,N=d*(1-.75*E);k.push([p[0]+m[0]*Math.cos(F)*N,p[1]+Math.sin(F)*N,p[2]+m[2]*Math.cos(F)*N])}f(k,g,y)}return ns.forEach(p=>{let m=p.s,d=Math.atan2(p.o[1],p.o[0]),v=[p.x,p.y,p.z],g=(k,w,_)=>[p.x+p.o[0]*k-p.o[1]*(_||0),p.y+w,p.z+p.o[1]*k+p.o[0]*(_||0)],y=p.y-Ih*m,b=p.y+Ih*m;for(let k=0;k<6;k++){let w=d+Hn/6+k*Hn/3,_=w+Hn/3,E=er*m*.97,F=[p.x+Math.cos(w)*E,y,p.z+Math.sin(w)*E],N=[p.x+Math.cos(_)*E,y,p.z+Math.sin(_)*E];l(N,F,[F[0],b,F[2]],[N[0],b,N[2]],mk,!0)}for(let k=0;k<6;k++){let w=d+Hn/6+k*Hn/3,_=er*m;f([[p.x+Math.cos(w)*_,y-.02*m,p.z+Math.sin(w)*_],[p.x+Math.cos(w)*_,b+.02*m,p.z+Math.sin(w)*_]],.011*m,on)}u(v,y-.035*m,y,er*m*1.12,er*m*1.12,d,on,!0,!0),u(v,y-.1*m,y-.035*m,er*m*.55,er*m*1,d,on,!1,!0),u(v,y-.17*m,y-.1*m,0,er*m*.55,d,on,!1,!1);for(let k=0;k<6;k++){let w=d+k*Hn/3,_=T1*m*1.06,E=[p.x+Math.cos(w)*_,y-.06*m,p.z+Math.sin(w)*_];h(E,[-Math.sin(w),0,Math.cos(w)],.03*m,.85,.004*m,on,.3)}u(v,b,b+.03*m,er*m*1.14,er*m*1.14,d,on,!1,!0),u(v,b+.03*m,b+.2*m,er*m*1.14,er*m*.32,d,on,!1,!1),u(v,b+.2*m,b+.27*m,er*m*.34,er*m*.34,d,on,!1,!1),u(v,b+.27*m,b+.37*m,er*m*.42,0,d,on,!1,!0),f([[p.x,b+.36*m,p.z],[p.x,b+.47*m,p.z]],k=>.01*m*(1-.7*k),on),u([p.x,0,p.z],b+.44*m,b+.47*m,.018*m,0,d,on,!1,!0);for(let k=0;k<6;k++){let w=d+Hn/6+k*Hn/3,_=er*m*1.14,E=[p.x+Math.cos(w)*_,b+.03*m,p.z+Math.sin(w)*_];f([E,[E[0],E[1]+.09*m,E[2]]],F=>.008*m*(1-.8*F),on),u([E[0],0,E[2]],E[1]+.035*m,E[1]+.06*m,.014*m,.014*m,w,on,!0,!0)}if(p.mount==="wall"){let k=p.back,w=y-.32,_=g(-k,0,0);((A,q,O)=>{let B=[p.o[0],0,p.o[1]],se=[-p.o[1],0,p.o[0]],J=(ve,K,he)=>[_[0]+se[0]*ve+B[0]*he,K,_[2]+se[2]*ve+B[2]*he],ue=.03,ie=.065;l(J(-O,A,ie),J(O,A,ie),J(O,q,ie),J(-O,q,ie),on,!0),l(J(O,A,ue),J(O,A,ie),J(O,q,ie),J(O,q,ue),on,!0),l(J(-O,A,ie),J(-O,A,ue),J(-O,q,ue),J(-O,q,ie),on,!0),l(J(-O,q,ie),J(O,q,ie),J(O,q,ue),J(-O,q,ue),on,!0),l(J(-O,A,ue),J(O,A,ue),J(O,A,ie),J(-O,A,ie),on,!0),u([_[0]+B[0]*ie,0,_[2]+B[2]*ie],q,q+.05,O*.6,0,d,on,!1,!0),u([_[0]+B[0]*ie,0,_[2]+B[2]*ie],A-.05,A,0,O*.6,d,on,!1,!1)})(w-.2,w+.2,.07);let F=[];for(let A=0;A<=14;A++){let q=A/14,O=-k+.05+q*(k-.05),B=w+.04+(y-.17*m-w-.04)*Math.pow(q,2.2);F.push(g(O,B-p.y,0))}f(F,A=>.022*(1-.3*A),on);let N=[];for(let A=0;A<=10;A++){let q=A/10;N.push(g(-k+.05+q*k*.6,w-.14+q*.16+.05*Math.sin(q*Hn)-p.y,0))}f(N,.009,on);let H=N[N.length-1];h([H[0]-p.o[0]*.03,H[1]+.02,H[2]-p.o[1]*.03],[p.o[0],0,p.o[1]],.045,1.1,.007,on,-.4),[.3,.55].forEach(A=>{let q=F[Math.round(A*14)],O=N[Math.round(A/.62*10)]||N[10];f([q,O],.006,on)}),[-1,1].forEach(A=>{let q=g(-.05,-Ih*m-.2*m,0);h([q[0]-p.o[1]*A*.05,q[1],q[2]+p.o[0]*A*.05],[-p.o[1]*A,0,p.o[0]*A],.05*m,.9,.006,on,Hn)})}else for(let k=0;k<3;k++){let w=d+k*Hn*2/3,_=[p.x+Math.cos(w)*er*m*.7,y-.035*m,p.z+Math.sin(w)*er*m*.7],E=[p.x+Math.cos(w)*er*m*1.25,y-.17*m,p.z+Math.sin(w)*er*m*1.25];f([_,E],.012*m,on)}}),{pos:e,nrm:t,kind:o,uv:n,elems:r}}$l.exports=e=>{let t=vk(),o=e({vert:`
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
		${gg()}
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
		}`,attributes:{position:t.pos,normal:t.nrm,kind:t.kind,uv:t.uv},elements:t.elems,uniforms:{time:e.context("time"),night:()=>S1.night}}),n=[],r=[];ns.forEach((i,s)=>{[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(c=>{n.push(c[0],c[1]),r.push(i.x,i.y,i.z,i.s+s*.001)})});let a=e({vert:`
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
		}`,attributes:{corner:n,at:r},count:n.length/2,uniforms:{time:e.context("time"),night:()=>S1.night},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});return function(){o(),S1.night>.01&&a()}};$l.exports.lanternGLSL=gg;$l.exports.LANTERNS=ns;$l.exports.TREE_LANTERN=[ns.length-1]});var Li=ye(($L,Hr)=>{"use strict";var xg=hr(),Po=Math.PI,Bn=e=>(+e).toFixed(4),A1=e=>`vec3(${Bn(e[0])}, ${Bn(e[1])}, ${Bn(e[2])})`,Pt={x:-7,z:44.5},Zt=5.2,ur=15,st={z0:42.6,z1:46.4,zc:44.5,spring:4,r:1.9},ci={z0:42.2,z1:46.8,top:6.3,x:.35},qh=[Pt.x-Math.sqrt(Zt*Zt-3.05*3.05),0,0],Mn={x0:-2.05+qh[0],x1:qh[0],z0:41.45,z1:47.55,top:4.3},z1=[[Mn.x1+.05,2.35,Mn.z0-.45],[Mn.x1+.05,2.35,Mn.z1+.45]].map(([e,t,o])=>{let n=Math.atan2(o-Pt.z,e-Pt.x);return[Pt.x+Math.cos(n)*(Zt-.16),t,Pt.z+Math.sin(n)*(Zt-.16)]}),To={ri:3.4,ro:Zt,a0:-35*Po/180,rise:.1836,step:3.6*Po/180,n:88,thick:.36};To.k=To.rise/To.step;var $r=e=>To.a0-e,is=e=>e*To.k,an={x:Pt.x+.1,z:Pt.z-.15,yaw:-Po/2,scale:1.3},Ai=an.scale/1.1,Hl={keyX0:an.x-.524*Ai,keyX1:an.x+.491*Ai,keyTop:.647*Ai,keyFront:an.z+.808*Ai,keyBack:an.z+.72*Ai,stoolX:an.x-.041*Ai,stoolZ:an.z+1.122*Ai,stoolFront:an.z+.96*Ai,stoolTop:.37*Ai,heading:Po},Gh=[[3.6,44.5],[.6,44.5],[-2.2,44.7],[-4.5,46.5],[-7,47.2],[-9.4,46.6],[-10.5,44.9],[-10.9,43.2]];function yg(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function gk(e,t){let o=1e9;for(let n=0;n<Gh.length-1;n++){let[r,a]=Gh[n],[i,s]=Gh[n+1],c=i-r,l=s-a,f=Math.max(0,Math.min(1,((e-r)*c+(t-a)*l)/(c*c+l*l)));o=Math.min(o,Math.hypot(e-r-c*f,t-a-l*f))}return o}var Fh=e=>st.spring+Math.sqrt(Math.max(0,st.r*st.r-(e-st.zc)*(e-st.zc))),as=e=>Pt.x+Math.sqrt(Math.max(0,Zt*Zt-(e-Pt.z)*(e-Pt.z)));function vc(e,t){return Math.hypot(e-Pt.x,t-Pt.z)<Zt||e<=0&&e>Pt.x&&t>st.z0&&t<st.z1||e>Mn.x0&&e<Mn.x1&&t>Mn.z0&&t<Mn.z1}function xk(e,t){if(Math.hypot(e-Pt.x,t-Pt.z)<To.ri-.05)return 99;let n=Math.atan2(t-Pt.z,e-Pt.x),r=To.a0-n;for(;r<0;)r+=2*Po;for(;r>=2*Po;)r-=2*Po;return r>To.n*To.step?99:is(r)-To.thick}function yk(){let e=[],t=yg(1729),o=(a,i,s)=>{for(let c=Math.max(0,e.length-400);c<e.length;c++){let l=e[c];if(!(l[1]>.01)&&Math.hypot(l[0]-a,l[2]-i)<s+l[3]+.012)return!0}return!1},n=(a,i)=>{let s=a-an.x,c=i-an.z,l=Math.cos(an.yaw),f=Math.sin(an.yaw),u=(l*s-f*c)/an.scale,h=(f*s+l*c)/an.scale;return u>-1.05&&u<1.3&&h>-.7&&h<.72},r=0;for(;e.length<980&&r<6e4;){r++;let i=t()<.55?1.25+t()*2.1:1.25+Math.sqrt(t())*(Zt-1.45),s=t()*2*Po,c=Pt.x+Math.cos(s)*i,l=Pt.z+Math.sin(s)*i;if(!vc(c,l)||i>Zt-.18||n(c,l)||gk(c,l)<.62||xk(c,l)<2.3||c<Mn.x1+.9)continue;let f=.022+t()*.02;if(o(c,l,f))continue;let u=t()<.15?.22+t()*.14:.05+t()*.15;e.push([c,0,l,f,u,t()*100])}for(let a=1;a<26;a++){let i=a<12?3:2;for(let s=0;s<i;s++){let c=(a+.25+t()*.5)*To.step,l=$r(c),f=To.ri+.55+t()*(To.ro-To.ri-.75),u=.022+t()*.016;e.push([Pt.x+Math.cos(l)*f,(a+1)*To.rise,Pt.z+Math.sin(l)*f,u,.05+t()*.14,t()*100])}}for(let a of z1)for(let[i,s,c]of[[0,0,.26],[.06,.05,.18],[-.05,-.04,.14]])e.push([a[0]+i,a[1],a[2]+s,.024,c,t()*100]);for(let a of[Mn.z0-.35,Mn.z1+.35])for(let i=0;i<9;i++){let s=Mn.x1+.35+t()*.5,c=a+(t()-.5)*.5;Math.hypot(s-Pt.x,c-Pt.z)>Zt-.15||e.push([s,0,c,.026+t()*.014,.18+t()*.3,t()*100])}return e}function bk(e){let o=yg(77),n=[];for(let r=0;r<14;r++){let a=e[Math.floor(o()*e.length)];n.push([a[0],a[1]+a[4],a[2]])}for(let r=0;r<12;r++){let a=n.map(()=>[0,0,0,0]);for(let i of e){let s=[i[0],i[1]+i[4],i[2]],c=0,l=1e9;n.forEach((f,u)=>{let h=(s[0]-f[0])**2+(s[1]-f[1])**2*4+(s[2]-f[2])**2;h<l&&(l=h,c=u)}),a[c][0]+=s[0],a[c][1]+=s[1],a[c][2]+=s[2],a[c][3]++}n=a.map((i,s)=>i[3]?[i[0]/i[3],i[1]/i[3],i[2]/i[3],i[3]]:n[s])}return n.filter(r=>r[3]>0).map(r=>[r[0],r[1]+.12,r[2],r[3]/e.length])}var C1=yk(),kr=bk(C1.filter(e=>e[1]<2||e[1]>2.5)).concat(z1.map(e=>[e[0],e[1]+.35,e[2],.035])),wk=64,gc=Math.ceil(kr.length/4);function bg(){let e=kr.map((n,r)=>`
	float candleD${r}(vec3 p, vec3 N, float floorK) {
		vec3 d = ${A1(n)} - p;
		float dd = dot(d, d);
		vec3 L = d * inversesqrt(dd);
		float lam = max(dot(N, L), 0.0) * 0.82 + 0.18;
		return ${Bn(n[3]*kr.length)} * (lam / (0.7 + dd * 0.42) + floorK * 0.9 / (0.02 + dd * 7.0));
	}`).join(""),t=kr.map((n,r)=>`
		{
			vec3 d = ${A1(n)} - p;
			float dd = dot(d, d);
			vec3 L = d * inversesqrt(dd);
			spec += ${Bn(n[3]*kr.length)} * shFl${r>>2}.${"xyzw"[r&3]} * pow(max(dot(N, normalize(L + V)), 0.0), ex) / (0.25 + dd * 0.9);
		}`).join(""),o=[];for(let n=0;n<gc;n++)o.push(`dot(candleDec(b${n}), shFl${n})`);return`${e}
	// the candles' glints on a polished face (seen from where you stand, so
	// never baked)
	vec3 candleSpec(vec3 p, vec3 N, vec3 V, float gloss) {
		vec3 spec = vec3(0.0);
		float ex = mix(10.0, 180.0, gloss);
		${t}
		return spec * gloss * 1.6 * vec3(1.0, 0.62, 0.30) * 0.62;
	}
	const float CANDLE_LOG = ${Bn(Math.log2(1+8*wk))};
	float candleEnc(float d) { return max(log2(1.0 + 8.0 * max(d, 0.0)) / CANDLE_LOG, 1.0 / 255.0); }
	vec4 candleDec(vec4 e) { return (exp2(e * CANDLE_LOG) - 1.0) / 8.0; }
	vec3 candlesBaked(${Array.from({length:gc},(n,r)=>"vec4 b"+r).join(", ")}) {
		return (${o.join(" + ")}) * vec3(1.0, 0.56, 0.24) * 0.62;
	}`}function _k(e){let t=[0,1,2,3].map(o=>e*4+o<kr.length?`candleEnc(candleD${e*4+o}(v_pos, N, floorK))`:"1.0 / 255.0");return`
	precision highp float;
	uniform float night;
	uniform vec4 shFl0, shFl1, shFl2, shFl3;
	varying vec3 v_pos, v_n;
	${bg()}
	void main() {
		vec3 N = normalize(v_n);
		float floorK = (v_pos.y < 0.02 && N.y > 0.9) ? 1.0 : 0.0;
		gl_FragColor = vec4(${t.join(", ")});
	}`}function L1(){let e=kr.map((t,o)=>`
		{
			vec3 d = ${A1(t)} - p;
			float dd = dot(d, d);
			vec3 L = d * inversesqrt(dd);
			float fl = shFl${o>>2}.${"xyzw"[o&3]};
			float w = ${Bn(t[3]*kr.length)} * fl;
			float lam = max(dot(N, L), 0.0) * 0.82 + 0.18;
			col += w * lam / (0.7 + dd * 0.42);
			// the floor glows in pools round the candles
			col += w * floorK * 0.9 / (0.02 + dd * 7.0);
			spec += w * pow(max(dot(N, normalize(L + V)), 0.0), mix(10.0, 180.0, gloss)) * gloss * 1.6 / (0.25 + dd * 0.9);
		}`).join("");return`
	// each candle's flicker, worked out once a frame (flickers below)
	uniform vec4 shFl0, shFl1, shFl2, shFl3;
	${bg()}
	vec3 roomRest(vec3 p, vec3 N);
	// the candles' and the room's soft light alone (no glints): for the
	// candles themselves, worked out at their corners (see candles below)
	vec3 roomDiffuse(vec3 p, vec3 N) {
		float floorK = (p.y < 0.02 && N.y > 0.9) ? 1.0 : 0.0;
		float s = 0.0;
		${kr.map((t,o)=>`s += candleD${o}(p, N, floorK) * shFl${o>>2}.${"xyzw"[o&3]};`).join(`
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
		float up = smoothstep(0.0, ${Bn(ur)}, p.y);
		vec3 sky = mix(vec3(0.10, 0.095, 0.085), vec3(0.030, 0.045, 0.085), night);
		col += sky * (0.35 + 0.65 * up) * (0.55 + 0.45 * max(N.y, 0.0)) * (0.6 + 0.4 * max(-dot(N, normalize(p - vec3(${Bn(Pt.x)}, ${Bn(ur)}, ${Bn(Pt.z)}))), 0.0));
		// and straight down from it a soft pool falls on the piano and
		// whoever is playing it: it catches his shoulders, his hair, the
		// edge of the lid, and lifts them out of the dark
		float pool = 1.0 - smoothstep(0.5, 2.9, length(p.xz - vec2(${Bn(Hl.stoolX)}, ${Bn(Hl.keyFront+.1)})));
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
	}`}var Bt={FLOOR:0,WALL:1,STEP:2,SOFFIT:3,STRING:4,CEIL:5,OCULUS:6,HALLSTONE:7,IRON:8,RAILING:9,CANDLE:10};function wg(){let e={pos:[],nrm:[],kind:[],uv:[],idx:[]};return e.v=(t,o,n,r)=>(e.pos.push(t[0],t[1],t[2]),e.nrm.push(o[0],o[1],o[2]),e.kind.push(n),e.uv.push(r?r[0]:0,r?r[1]:0),e.pos.length/3-1),e.quad=(t,o,n,r,a,i,s)=>{let c=e.v(t,a,i,s&&s[0]),l=e.v(o,a,i,s&&s[1]),f=e.v(n,a,i,s&&s[2]),u=e.v(r,a,i,s&&s[3]);e.idx.push(c,l,f,c,f,u)},e.tri=(t,o,n,r,a)=>{let i=e.v(t,r,a),s=e.v(o,r,a),c=e.v(n,r,a);e.idx.push(i,s,c)},e}function kk(){let e=wg(),t=(n,r,a)=>[Pt.x+Math.cos(n)*r,a,Pt.z+Math.sin(n)*r],o=n=>[Math.cos(n),0,Math.sin(n)];for(let r=0;r>Mn.x0-.01;r-=.25)for(let a=41.2;a<47.8;a+=.2){let i=r-.25,s=r,c=a,l=a+.2;if(!(vc(i,c)||vc(s,c)||vc(i,l)||vc(s,l)||vc((i+s)/2,(c+l)/2)))continue;let f=c,u=l;i>as(st.z0)-.3&&(f=Math.max(f,st.z0),u=Math.min(u,st.z1),u<=f)||e.quad([i,0,f],[i,0,u],[s,0,u],[s,0,f],[0,1,0],Bt.FLOOR)}{for(let r=0;r<360;r++){let a=r/360*2*Po,i=(r+1)/360*2*Po,s=(a+i)/2,c=t(s,Zt,0),l=0;c[0]>Pt.x&&c[2]>st.z0-.02&&c[2]<st.z1+.02&&(l=Math.max(Fh(Math.min(Math.max(t(a,Zt,0)[2],st.z0),st.z1)),Fh(Math.min(Math.max(t(i,Zt,0)[2],st.z0),st.z1)))),c[0]<Pt.x&&c[2]>Mn.z0-.02&&c[2]<Mn.z1+.02&&(l=Mn.top);let f=a*Zt,u=i*Zt,h=o(a).map(d=>-d),p=o(i).map(d=>-d),m=[l];for(let d=Math.ceil(l/2.5)*2.5;d<ur;d+=2.5)d>l+.01&&m.push(d);m.push(ur);for(let d=0;d<m.length-1;d++){let v=m[d],g=m[d+1],y=e.v(t(a,Zt,v),h,Bt.WALL,[f,v]),b=e.v(t(i,Zt,v),p,Bt.WALL,[u,v]),k=e.v(t(i,Zt,g),p,Bt.WALL,[u,g]),w=e.v(t(a,Zt,g),h,Bt.WALL,[f,g]);e.idx.push(y,b,k,y,k,w)}}for(let[r,a,i]of[[6.55,.22,.07],[0,.32,.05]])for(let s=0;s<360;s++){let c=s/360*2*Po,l=(s+1)/360*2*Po,f=(c+l)/2,u=t(f,Zt,0);if(r<1&&(u[0]>Pt.x&&u[2]>st.z0&&u[2]<st.z1||u[0]<Pt.x&&u[2]>Mn.z0&&u[2]<Mn.z1))continue;let h=Zt-i;e.quad(t(c,h,r),t(l,h,r),t(l,h,r+a),t(c,h,r+a),o(f).map(p=>-p),Bt.WALL,[[c*Zt,r+100],[l*Zt,r+100],[l*Zt,r+a+100],[c*Zt,r+a+100]]),e.quad(t(c,h,r+a),t(l,h,r+a),t(l,Zt,r+a),t(c,Zt,r+a),[0,1,0],Bt.WALL,[[0,200],[0,200],[0,200],[0,200]]),r>1&&e.quad(t(c,Zt,r),t(l,Zt,r),t(l,h,r),t(c,h,r),[0,-1,0],Bt.WALL,[[0,200],[0,200],[0,200],[0,200]])}}{let n=ci.x;for(let[a,i]of[[st.z0,1],[st.z1,-1]]){let s=as(a);e.quad([n,0,a],[s,0,a],[s,st.spring,a],[n,st.spring,a],[0,0,i],Bt.WALL,[[n,0],[s,0],[s,st.spring],[n,st.spring]])}let r=40;for(let a=0;a<r;a++){let i=a/r*Po,s=(a+1)/r*Po,c=st.zc-Math.cos(i)*st.r,l=st.zc-Math.cos(s)*st.r,f=st.spring+Math.sin(i)*st.r,u=st.spring+Math.sin(s)*st.r,h=[0,-Math.sin(i),Math.cos(i)],p=[0,-Math.sin(s),Math.cos(s)],m=e.v([n,f,c],h,Bt.WALL,[n,i*st.r]),d=e.v([as(c),f,c],h,Bt.WALL,[as(c),i*st.r]),v=e.v([as(l),u,l],p,Bt.WALL,[as(l),s*st.r]),g=e.v([n,u,l],p,Bt.WALL,[n,s*st.r]);e.idx.push(m,d,v,m,v,g)}}{let n=ci.x,r=.05;for(let l=ci.z0;l<ci.z1-1e-6;l+=r){let f=l,u=Math.min(ci.z1,l+r),p=(m=>m>st.z0&&m<st.z1)((f+u)/2)?Math.max(Fh(f),Fh(u)):0;e.quad([n,p,f],[n,p,u],[n,ci.top,u],[n,ci.top,f],[1,0,0],Bt.HALLSTONE,[[f,p],[u,p],[u,ci.top],[f,ci.top]])}let a=.32,i=.06,s=n+i,c=36;for(let l=0;l<c;l++){let f=l/c*Po,u=(l+1)/c*Po,h=(g,y)=>[s,st.spring+Math.sin(g)*y,st.zc-Math.cos(g)*y],p=st.r,m=st.r+a;e.quad(h(f,p),h(u,p),h(u,m),h(f,m),[1,0,0],Bt.HALLSTONE,[[0,300],[0,300],[1,300],[1,300]]);let d=(g,y,b)=>[b,st.spring+Math.sin(g)*y,st.zc-Math.cos(g)*y],v=[0,Math.sin((f+u)/2),-Math.cos((f+u)/2)];e.quad(d(f,m,n),d(u,m,n),d(u,m,s),d(f,m,s),v,Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad(d(f,p,n),d(u,p,n),d(u,p,s),d(f,p,s),v.map(g=>-g),Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]])}for(let[l,f,u]of[[st.z0-a,st.z0,-1],[st.z1,st.z1+a,1]]){e.quad([s,0,l],[s,0,f],[s,st.spring,f],[s,st.spring,l],[1,0,0],Bt.HALLSTONE,[[0,300],[1,300],[1,300],[0,300]]);let h=u<0?l:f,p=u<0?f:l;e.quad([n,0,h],[s,0,h],[s,st.spring,h],[n,st.spring,h],[0,0,u],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad([n,0,p],[s,0,p],[s,st.spring,p],[n,st.spring,p],[0,0,-u],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);let m=st.spring-.16,d=.16,v=.11,g=Math.min(l,f)-.05,y=Math.max(l,f)+.05;e.quad([n+v,m,g],[n+v,m,y],[n+v,m+d,y],[n+v,m+d,g],[1,0,0],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad([n,m+d,g],[n+v,m+d,g],[n+v,m+d,y],[n,m+d,y],[0,1,0],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]),e.quad([n,m,g],[n,m,y],[n+v,m,y],[n+v,m,g],[0,-1,0],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);for(let b of[g,y])e.quad([n,m,b],[n+v,m,b],[n+v,m+d,b],[n,m+d,b],[0,0,b===g?-1:1],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]])}{let l=st.spring+st.r-.05,f=st.spring+st.r+a+.12,u=.16,h=.22,p=s+.04;e.quad([p,l,st.zc-u],[p,l,st.zc+u],[p,f,st.zc+h],[p,f,st.zc-h],[1,0,0],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);for(let m of[-1,1])e.quad([n,l,st.zc+m*u],[p,l,st.zc+m*u],[p,f,st.zc+m*h],[n,f,st.zc+m*h],[0,0,m],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]]);e.quad([n,f,st.zc-h],[p,f,st.zc-h],[p,f,st.zc+h],[n,f,st.zc+h],[0,1,0],Bt.HALLSTONE,[[0,300],[0,300],[0,300],[0,300]])}}{let{x0:n,x1:r,z0:a,z1:i,top:s}=Mn;e.quad([n,0,a],[n,0,i],[n,s,i],[n,s,a],[1,0,0],Bt.WALL,[[a,0],[i,0],[i,s],[a,s]]);for(let[l,f]of[[a,1],[i,-1]]){let u=Pt.x-Math.sqrt(Zt*Zt-(l-Pt.z)*(l-Pt.z));e.quad([n,0,l],[u,0,l],[u,s,l],[n,s,l],[0,0,f],Bt.WALL,[[n,0],[u,0],[u,s],[n,s]])}let c=24;for(let l=0;l<c;l++){let f=a+(i-a)*l/c,u=a+(i-a)*(l+1)/c,h=Pt.x-Math.sqrt(Zt*Zt-(f-Pt.z)**2),p=Pt.x-Math.sqrt(Zt*Zt-(u-Pt.z)**2);e.quad([n,s,f],[h,s,f],[p,s,u],[n,s,u],[0,-1,0],Bt.WALL,[[0,200],[0,200],[0,200],[0,200]])}for(let l=0;l<c;l++){let f=a+(i-a)*l/c,u=a+(i-a)*(l+1)/c,h=Pt.x-Math.sqrt(Zt*Zt-(f-Pt.z)**2)+.05,p=Pt.x-Math.sqrt(Zt*Zt-(u-Pt.z)**2)+.05;e.quad([h,s-.3,f],[p,s-.3,u],[p,s,u],[h,s,f],[1,0,0],Bt.WALL,[[0,200],[0,200],[0,200],[0,200]])}}{let r=[1.15,1.6,2.3,3,3.35,4.2,Zt];for(let a=0;a<120;a++){let i=a/120*2*Po,s=(a+1)/120*2*Po,c=(i+s)/2;c>Po&&(c-=2*Po);for(let l=0;l<r.length-1;l++){let f=r[l],u=r[l+1],h=c*180/Po;f>=3.3&&h>8&&h<85||e.quad(t(i,f,ur),t(i,u,ur),t(s,u,ur),t(s,f,ur),[0,-1,0],Bt.CEIL,[[i*f,f],[i*u,u],[s*u,u],[s*f,f]])}e.quad(t(i,1.15,ur),t(s,1.15,ur),t(s,1.15,ur+.7),t(i,1.15,ur+.7),o(c).map(l=>-l),Bt.CEIL,[[0,400],[0,400],[0,400],[0,400]]),e.tri([Pt.x,ur+.7,Pt.z],t(s,1.15,ur+.7),t(i,1.15,ur+.7),[0,-1,0],Bt.OCULUS)}}{let n=To.ri,r=To.ro,a=To.n*To.step;for(let c=0;c<To.n;c++){let l=c*To.step,f=(c+1)*To.step,u=$r(l),h=$r(f),p=(c+1)*To.rise,m=c*To.rise,d=2;for(let y=0;y<d;y++){let b=u+(h-u)*y/d-(y===0?.004:0),k=u+(h-u)*(y+1)/d;e.quad(t(b,n,p),t(b,r,p),t(k,r,p),t(k,n,p),[0,1,0],Bt.STEP,[[n*b,c],[r*b,c],[r*k,c],[n*k,c]])}let v=[-Math.sin(u),0,Math.cos(u)],g=u-.004;e.quad(t(g,n,m),t(g,r,m),t(g,r,p),t(g,n,p),v,Bt.STEP,[[n*u,c+.5],[r*u,c+.5],[r*u,c+.5],[n*u,c+.5]]),e.quad(t(u,n,is(l)+.06),t(h,n,is(f)+.06),t(h,n,p),t(g,n,p),o((u+h)/2).map(y=>-y),Bt.STEP,[[0,500],[0,500],[0,500],[0,500]])}let i=Math.ceil(a/(1.2*Po/180)),s=[n,n+.6,n+1.2,r];for(let c=0;c<i;c++){let l=c/i*a,f=(c+1)/i*a,u=$r(l),h=$r(f),p=is(l),m=is(f),d=p-To.thick,v=m-To.thick,g=o(u).map(E=>-E),y=o(h).map(E=>-E),b=e.v(t(u,n,d),g,Bt.STRING,[l*n,0]),k=e.v(t(h,n,v),y,Bt.STRING,[f*n,0]),w=e.v(t(h,n,m+.06),y,Bt.STRING,[f*n,1]),_=e.v(t(u,n,p+.06),g,Bt.STRING,[l*n,1]);e.idx.push(b,k,w,b,w,_);for(let E=0;E<s.length-1;E++){let F=s[E],N=s[E+1],H=A=>{let q=o(A);return[-q[0]*.12,-.99,-q[2]*.12]};e.quad(t(u,F,d),t(u,N,d),t(h,N,v),t(h,F,v),H((u+h)/2),Bt.SOFFIT,[[l*F,F],[l*N,N],[f*N,N],[f*F,F]])}}}return e}function Mk(){let e=wg(),t=To.ri+.045,o=To.n*To.step,n=Math.ceil(o/(.8*Po/180)),r=.92,a=(c,l,f)=>[Pt.x+Math.cos(c)*l,f,Pt.z+Math.sin(c)*l],i=c=>[Math.cos(c),0,Math.sin(c)];for(let c=0;c<n;c++){let l=c/n*o,f=(c+1)/n*o,u=$r(l),h=$r(f),p=is(l)+.06,m=is(f)+.06,d=i(u).map(E=>-E),v=i(h).map(E=>-E),g=l*t,y=f*t,b=e.v(a(u,t,p),d,Bt.RAILING,[g,0]),k=e.v(a(h,t,m),v,Bt.RAILING,[y,0]),w=e.v(a(h,t,m+r),v,Bt.RAILING,[y,r]),_=e.v(a(u,t,p+r),d,Bt.RAILING,[g,r]);e.idx.push(b,k,w,b,w,_)}((c,l,f,u)=>{let p=d=>{let v=$r(d),g=is(d)+.06+l,y=a(v,t+c,g),b=i(v),k=[];for(let w=0;w<8;w++){let _=w/8*2*Po,E=[b[0]*Math.cos(_),Math.sin(_),b[2]*Math.cos(_)];k.push([[y[0]+E[0]*f,y[1]+E[1]*f,y[2]+E[2]*f],E])}return k},m=p(0);for(let d=1;d<=n;d++){let v=p(d/n*o);for(let g=0;g<8;g++){let y=(g+1)%8,b=e.v(m[g][0],m[g][1],u),k=e.v(v[g][0],v[g][1],u),w=e.v(v[y][0],v[y][1],u),_=e.v(m[y][0],m[y][1],u);e.idx.push(b,k,w,b,w,_)}m=v}})(0,r+.02,.028,Bt.IRON);for(let c of z1){let l=Math.atan2(c[2]-Pt.z,c[0]-Pt.x),f=[Math.cos(l),0,Math.sin(l)],u=12;for(let d=0;d<u;d++){let v=d/u*2*Po,g=(d+1)/u*2*Po,y=(b,k,w)=>[c[0]+Math.cos(b)*k,w,c[2]+Math.sin(b)*k];e.quad(y(v,.16,c[1]),y(g,.16,c[1]),y(g,.13,c[1]-.05),y(v,.13,c[1]-.05),[Math.cos(v)*.6,.8,Math.sin(v)*.6],Bt.IRON),e.quad(y(v,.16,c[1]),y(g,.16,c[1]),y(g,0,c[1]+.002),y(v,0,c[1]+.002),[0,1,0],Bt.IRON)}let h=[c[0]+f[0]*.16,c[1]-.35,c[2]+f[2]*.16],p=[-f[2],0,f[0]],m=.018;e.quad([h[0]-p[0]*m,h[1],h[2]-p[2]*m],[h[0]+p[0]*m,h[1],h[2]+p[2]*m],[c[0]+p[0]*m,c[1]-.05,c[2]+p[2]*m],[c[0]-p[0]*m,c[1]-.05,c[2]-p[2]*m],[-f[0],.5,-f[2]],Bt.IRON)}{let c=$r(0),l=a(c,t,0),f=10;for(let u=0;u<f;u++){let h=u/f*2*Po,p=(u+1)/f*2*Po,m=(d,v,g)=>[l[0]+Math.cos(d)*v,g,l[2]+Math.sin(d)*v];e.quad(m(h,.035,0),m(p,.035,0),m(p,.035,r+.1),m(h,.035,r+.1),[Math.cos((h+p)/2),0,Math.sin((h+p)/2)],Bt.IRON),e.quad(m(h,.06,r+.1),m(p,.06,r+.1),m(p,.03,r+.2),m(h,.03,r+.2),[Math.cos((h+p)/2)*.8,.6,Math.sin((h+p)/2)*.8],Bt.IRON)}}return e}function Sk(){let e=[],t=[],o=[],n=[],r=[],a=[];for(let s of C1){let[c,l,f,u,h,p]=s,m=e.length/3,d=0,v=1e9;kr.forEach((b,k)=>{let w=(b[0]-c)**2+(b[1]-l-h)**2+(b[2]-f)**2;w<v&&(v=w,d=k)});let g=()=>{r.push(kr[d][0],kr[d][1],kr[d][2],d),a.push(kr[d][3]*kr.length)};for(let b=0;b<=7;b++){let k=b/7*2*Po+p,w=Math.cos(k),_=Math.sin(k);e.push(c+w*u,l,f+_*u,c+w*u,l+h,f+_*u),t.push(w,0,_,w,0,_),o.push(0,h,p,1,h,p),g(),g()}for(let b=0;b<7;b++){let k=m+b*2;n.push(k,k+2,k+3,k,k+3,k+1)}let y=e.length/3;e.push(c,l+h-.006,f),t.push(0,1,0),o.push(2,h,p),g();for(let b=0;b<7;b++){let k=b/7*2*Po+p;e.push(c+Math.cos(k)*u,l+h,f+Math.sin(k)*u),t.push(0,1,0),o.push(1,h,p),g()}for(let b=0;b<7;b++)n.push(y,y+1+b,y+1+(b+1)%7)}return{pos:e,nrm:t,info:o,idx:n,near:r,nearW:a}}function Ek(){let e=[],t=[],o=[],n=[];for(let r of C1){let[a,i,s,,c,l]=r,f=e.length/3;for(let u of[[-1,0],[1,0],[1,1],[-1,1]])e.push(a,i+c+.004,s),t.push(u[0],u[1]),o.push(l);n.push(f,f+1,f+2,f,f+2,f+3)}return{ctr:e,corner:t,ph:o,idx:n}}function Tk(e){let t=new DataView(e),o=t.getUint32(4,!0),n=t.getUint32(8,!0),r=[],a=[];for(let g=0;g<3;g++)r.push(t.getFloat32(12+g*4,!0)),a.push(t.getFloat32(24+g*4,!0));let i=36,s=new Uint16Array(e,i,o*3);i+=o*6;let c=new Uint16Array(e,i,n);i+=n*2;let l=new Int8Array(e,i,o*3);i+=o*3;let f=new Uint8Array(e,i,o),u=new Float32Array(o*3),h=new Float32Array(o*3),p=new Float32Array(o),m=Math.cos(an.yaw),d=Math.sin(an.yaw),v=an.scale;for(let g=0;g<o;g++){let y=(r[0]+s[g*3]/65535*a[0])*v,b=(r[1]+s[g*3+1]/65535*a[1])*v,k=(r[2]+s[g*3+2]/65535*a[2])*v;u[g*3]=an.x+m*y+d*k,u[g*3+1]=b,u[g*3+2]=an.z-d*y+m*k;let w=l[g*3]/127,_=l[g*3+1]/127,E=l[g*3+2]/127;h[g*3]=m*w+d*E,h[g*3+1]=_,h[g*3+2]=-d*w+m*E,p[g]=f[g]}return{pos:u,nrm:h,mat:p,idx:new Uint32Array(c)}}function Ak(){let e=[],t=(u,h)=>[Pt.x+Math.cos(u)*h,Pt.z+Math.sin(u)*h];e.push([[0,st.z0],[as(st.z0),st.z0]]),e.push([[as(st.z1),st.z1],[0,st.z1]]);let o=Math.asin((st.z1-Pt.z)/Zt),n=72;for(let u=0;u<n;u++){let h=o+u/n*(2*Po-2*o),p=o+(u+1)/n*(2*Po-2*o);e.push([t(h,Zt-.25),t(p,Zt-.25)])}let r=qh[0]-.55+.35;e.push([[r,Mn.z0],[r,Mn.z1]]);let a=2.4/To.k,i=12;for(let u=0;u<i;u++){let h=$r(u/i*a),p=$r((u+1)/i*a);e.push([t(h,To.ri-.2),t(p,To.ri-.2)])}e.push([t($r(0),To.ri-.2),t($r(0),Zt)]),e.push([t($r(a),To.ri-.2),t($r(a),Zt)]);let s=Math.cos(an.yaw),c=Math.sin(an.yaw),l=an.scale,f=[[-1,-.62],[1.25,-.62],[1.25,.62],[-1,.62]].map(([u,h])=>[an.x+(s*u+c*h)*l,an.z+(-c*u+s*h)*l]);for(let u=0;u<4;u++)e.push([f[u],f[(u+1)%4]]);return e}Hr.exports=e=>{let t=kk(),o=null;if(!Or().noBake)try{o=M1().charts({pos:t.pos,nrm:t.nrm,idx:t.idx,extra:{kind:[t.kind,1],uv:[t.uv,2]}},{width:1024,maxHeight:2048,scale:Or().isPhone?.75:1,bakeTri:(E,F)=>t.kind[F]<=Bt.CEIL,kind:(E,F)=>E[1]>.9&&F[1]<.05?"floor":E[1]<-.5?"ceiling":"wall",density:E=>({floor:40,wall:20,ceiling:10})[E]})}catch(_){o=null}let n=o?{pos:o.position,nrm:o.normal,kind:o.kind,uv:o.uv,idx:o.elements}:t,r=Mk(),a=Sk(),i=Ek(),s=rs(),c=`
	precision highp float;
	${xg.GLSL}
	uniform float time;
	${L1()}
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
`:"",u=null;if(o)try{u=M1().baker(e,o,{position:o.position,normal:o.normal},Array.from({length:gc},(_,E)=>({frag:_k(E),vertDecl:"varying vec3 v_pos, v_n;",vertMain:"v_pos = position; v_n = normal;"})))}catch(_){u=null}let h=e.texture({width:1,height:1}),p={bakeOn:()=>u&&u.ready?1:0};for(let _=0;_<gc;_++)p["shB"+_]=()=>u&&u.ready?u.tex[_]:h;let m=e({vert:f+l,uniforms:o?p:{},frag:`${f}${c}
		#ifdef HAS_BAKE
		uniform float bakeOn;
		uniform sampler2D ${Array.from({length:gc},(_,E)=>"shB"+E).join(", ")};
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
				base *= 1.0 - 0.25 * smoothstep(3.0, ${Bn(ur)}, v_pos.y);
			} else if (k < 2.5) {
				// the steps: a greyer, harder stone, worn paler in the middle
				float r = length(v_pos.xz - vec2(${Bn(Pt.x)}, ${Bn(Pt.z)}));
				base = limestone(v_pos.xz * 1.4 + v_uv * 0.3) * vec3(0.90, 0.88, 0.86);
				base *= 1.0 + 0.10 * (1.0 - smoothstep(0.0, 0.6, abs(r - ${Bn((To.ri+To.ro)/2)})));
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
				vec2 q = v_pos.xz - vec2(${Bn(Pt.x)}, ${Bn(Pt.z)});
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
					light = candlesBaked(${Array.from({length:gc},(_,E)=>E===0?"b0":"texture2D(shB"+E+", v_lm.xy)").join(", ")}) + roomRest(v_pos, N);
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
		}`,attributes:{position:r.pos,normal:r.nrm,kind:r.kind,uv:r.uv},elements:new Uint32Array(r.idx),cull:{enable:!1}}),v=e({vert:`
		precision highp float;
		${xg.GLSL}
		uniform float time;
		${L1()}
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
			vec3 near1 = v_sw * pow(max(dot(N, normalize(sd * inversesqrt(sdd) + V)), 0.0), ${Bn(10+170*.35)}) / (0.25 + sdd * 0.9) * 0.35 * 1.6 * vec3(1.0, 0.62, 0.30) * 0.62;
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
		}`,attributes:{ctr:i.ctr,corner:i.corner,ph:i.ph},elements:new Uint32Array(i.idx),uniforms:{halo:e.prop("halo")},depth:{enable:!0,mask:!1},cull:{enable:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}}),y=null;fetch("res/piano.bin").then(_=>{if(!_.ok)throw new Error("Could not load piano.bin");return _.arrayBuffer()}).then(_=>{let E=Tk(_);y=e({vert:`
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
				}`,attributes:{position:E.pos,normal:E.nrm,mat:E.mat},elements:E.idx,cull:{enable:!1}})}).catch(_=>console.error(_));let b=(()=>{let _=[],E=[],F=[],N=[],A=[Pt.x,ur-.3,Pt.z],q=[Hl.stoolX,.02,Hl.keyFront+.1],O=1.25,B=2.35;for(let se=0;se<=40;se++){let J=se/40*2*Po,ue=Math.cos(J),ie=Math.sin(J);_.push(A[0]+ue*O,A[1],A[2]+ie*O,q[0]+ue*B,q[1],q[2]+ie*B),E.push(ue,.08,ie,ue,.08,ie),F.push(1,0)}for(let se=0;se<40;se++){let J=se*2;N.push(J,J+1,J+3,J,J+3,J+2)}return{pos:_,nrm:E,hh:F,idx:N}})(),k=e({vert:`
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
		}`,attributes:{position:b.pos,normal:b.nrm,hh:b.hh},elements:b.idx,depth:{enable:!0,mask:!1},cull:{enable:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});function w(_){let E=_&&_.reflected;m(),d(),v(),y&&y(),E||(k(),g({halo:1}),g({halo:0}))}return w.prepare=()=>{if(!(!u||u.ready))try{u.bake()}catch(_){u=null}},w};Hr.exports.C=Pt;Hr.exports.R=Zt;Hr.exports.PASS=st;Hr.exports.SURR=ci;Hr.exports.OFF=qh;Hr.exports.BAY=Mn;Hr.exports.PATH=Gh;Hr.exports.PIANO=an;Hr.exports.PLAY=Hl;Hr.exports.TOP=ur;Hr.exports.roomGLSL=L1;var Dh=e=>+(+e).toFixed(4);Hr.exports.flicker=(e,t)=>[0,1,2,3].map(o=>{let n=t*4+o;return n>=kr.length?0:.86+.08*Math.sin(e*Dh(5.3+n*.71)+Dh(n*1.9))+.06*Math.sin(e*Dh(11.7+n*1.3)+Dh(n*.7))});Hr.exports.segments=Ak});var Cg=ye((HL,zg)=>{"use strict";var Lk=Ys(),{addFlutedColumn:_g,addStatue:zk,addPlant:Ck}=X2(),kg=ts(),Rk=lc(),Ba=fr(),Nk=ca(),yc=Li(),xo=14,En=Ba.C.hallEnd+.35,Ho=8,zo=.35,R1=1.15,N1=1.15,P1=[18,29,40],Pk=[[[0,0],[0,yc.PASS.z0]],[[0,yc.PASS.z1],[0,En]],[[xo,En],[xo,0]],[[0,0],[xo,0]],[[xo,En],[0,En]]],Tg=[];for(let e of P1)for(let t of[1.25,xo-1.25]){let o=R1/2,n=N1/2;Tg.push([[t-o,e-n],[t+o,e-n]],[[t+o,e-n],[t+o,e+n]],[[t+o,e+n],[t-o,e+n]],[[t-o,e+n],[t-o,e-n]])}var Hh=12,Ag=2.95,Lg=.62,Uh=Ag+Lg,Bh=[{file:"venus.bin",x:1.85,z:En-1.6,yaw:2.67,height:5.2,pedestal:!0,mat:1},{file:"david.bin",x:xo-2.1,z:En-1.6,yaw:-2.67,height:5.2,pedestal:!0,mat:1},{file:"pieta.bin",x:1.75,z:5.9,yaw:Math.PI/2,height:3.6,base:1,mat:1},{file:"spinario.bin",x:Ba.NICHE_X[0],z:Ba.NICHE_STATUE_Z,yaw:-.35,height:1.85,base:Ba.NICHE_PLINTH_TOP,mat:3},{file:"charioteer.bin",x:Ba.NICHE_X[1],z:Ba.NICHE_STATUE_Z+.1,yaw:0,height:2.95,base:Ba.NICHE_PLINTH_TOP,mat:3}],Ok={x0:zo,x1:3.15,z0:3.6,z1:8.2,top:1},Mg=.8,Wh=1.17,Bl=[];[{z:10.4,dz:-.7},{z:19.2,dz:.7},{z:27.8,dz:-.7}].forEach((e,t)=>{Bl.push({x:1,z:e.z,seed:11+t*7,away:[1,e.dz]}),Bl.push({x:xo-1,z:e.z,seed:53+t*5,away:[-1,e.dz]})});function O1(e,t,o,n){return[[[e-o,t-n],[e+o,t-n]],[[e+o,t-n],[e+o,t+n]],[[e+o,t+n],[e-o,t+n]],[[e-o,t+n],[e-o,t-n]]]}var Vh=[];for(let e of[-1,1])Vh.push(...O1(xo/2+e*Uh,Hh,.85,.85));for(let e of Bh.filter(t=>t.pedestal))Vh.push(...O1(e.x,e.z,Wh*1.1,Wh*1.1));for(let e of Bl)Vh.push(...O1(e.x,e.z,.42,.42));var Ik=Pk.concat(Tg,Vh,yc.segments());function Fk(e){let o=new Map,n=(r,a,i)=>{let s=r+":"+a;o.has(s)||o.set(s,[]);let c=o.get(s);c.includes(i)||c.push(i)};for(let r of e){let a=Math.floor(Math.min(r[0][0],r[1][0])/4)-1,i=Math.floor(Math.max(r[0][0],r[1][0])/4)+1,s=Math.floor(Math.min(r[0][1],r[1][1])/4)-1,c=Math.floor(Math.max(r[0][1],r[1][1])/4)+1;for(let l=a;l<=i;l++)for(let f=s;f<=c;f++)n(l,f,r)}return{get(r,a){let i=Math.floor(r/4),s=Math.floor(a/4),c=[];for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++){let u=o.get(i+l+":"+(s+f));u&&c.push(...u)}return[...new Set(c)]}}}var jh=[],Sn={curMat:[0,0,0]};function I1(e,t,o,n,r,a,i){let s=e.length/3;e.push(...o,...n,...r,...a),t.push(...i,...i,...i,...i);let c=Sn.curMat;return jh.push(...c,...c,...c,...c),[s,s+2,s+1,s+1,s+2,s+3]}function Ao(e,t,o,n,r,a,i,s,c){let l=(f,u,h,p,m)=>{o.push(...I1(e,t,f,u,h,p,m))};l([n,r,a],[i,r,a],[n,s,a],[i,s,a],[0,0,-1]),l([i,r,c],[n,r,c],[i,s,c],[n,s,c],[0,0,1]),l([n,r,c],[n,r,a],[n,s,c],[n,s,a],[-1,0,0]),l([i,r,a],[i,r,c],[i,s,a],[i,s,c],[1,0,0]),l([n,s,a],[i,s,a],[n,s,c],[i,s,c],[0,1,0]),l([n,r,c],[i,r,c],[n,r,a],[i,r,a],[0,-1,0])}function xc(e,t,o,n,r){let a=Sn,i=a.vert(e,r),s=a.vert(t,r),c=a.vert(o,r),l=a.vert(n,r);a.tri(i,s,c),a.tri(s,l,c)}function Sg(e,t,o,n,r,a,i){for(let s=0;s<i;s++){let c=Math.PI*s/i,l=Math.PI*(s+1)/i,f=Math.cos(c),u=Math.sin(c),h=Math.cos(l),p=Math.sin(l),m=[e+o*f,t+o*u],d=[e+o*h,t+o*p],v=[e+n*f,t+n*u],g=[e+n*h,t+n*p];xc([m[0],m[1],r],[d[0],d[1],r],[v[0],v[1],r],[g[0],g[1],r],[0,0,-1]),xc([m[0],m[1],a],[d[0],d[1],a],[v[0],v[1],a],[g[0],g[1],a],[0,0,1]);let y=(c+l)/2;xc([m[0],m[1],r],[d[0],d[1],r],[m[0],m[1],a],[d[0],d[1],a],[-Math.cos(y),-Math.sin(y),0]),xc([v[0],v[1],r],[g[0],g[1],r],[v[0],v[1],a],[g[0],g[1],a],[Math.cos(y),Math.sin(y),0])}}function Dk(e,t,o,n,r,a,i){for(let s=0;s<i;s++){let c=Math.PI*s/i,l=Math.PI*(s+1)/i,f=e+o*Math.cos(c),u=t+o*Math.sin(c),h=e+o*Math.cos(l),p=t+o*Math.sin(l);xc([f,u,r],[h,p,r],[f,n,r],[h,n,r],[0,0,-1]),xc([f,u,a],[h,p,a],[f,n,a],[h,n,a],[0,0,1])}}function Gk(e,t,o,n){let r=xo/2,a=Ag,i=3,s=a+.42,c=s+.15,l=Lg,f=Uh,u=5.98,h=n-.45,p=n+.45,m=64,d=_g(Sn,r-f,n,0,u,l);_g(Sn,r+f,n,0,u,l),Sn.curMat=[0,0,0],Sg(r,i,a,s,h,p,m),Sg(r,i,s,c,h-.07,p+.07,m),Dk(r,i,c,d+.05,h,p,m);for(let g of[-1,1]){let y=r+g*(c-.02),b=r+g*f;Ao(e,t,o,Math.min(y,b),i,h,Math.max(y,b),d+.05,p)}for(let g of[-1,1]){let y=r+g*(a-.05),b=r+g*(a+.85);Ao(e,t,o,Math.min(y,b),i-.16,n-.6,Math.max(y,b),i,n+.6)}let v=f+l*1.42+.45;Ao(e,t,o,r-v,d,n-.7,r+v,d+.44,n+.7),Ao(e,t,o,r-v+.12,d+.44,n-.62,r+v-.12,d+.7,n+.62),Ao(e,t,o,r-v-.1,d+.7,n-.84,r+v+.1,d+.84,n+.84),Ao(e,t,o,r-v-.22,d+.84,n-.96,r+v+.22,d+1,n+.96),Ao(e,t,o,r-.3,i+a-.1,n-.56,r+.3,d,n+.56)}function Eg(e,t,o,n,r){Ao(e,t,o,n-.72,0,r-.72,n+.72,.2,r+.72),Ao(e,t,o,n-.58,.2,r-.58,n+.58,.4,r+.58),Ao(e,t,o,n-R1/2,.4,r-N1/2,n+R1/2,Ho-1.35,r+N1/2),Ao(e,t,o,n-.67,.42,r-.67,n+.67,.62,r+.67),Ao(e,t,o,n-.67,Ho-1.58,r-.67,n+.67,Ho-1.35,r+.67),Ao(e,t,o,n-.82,Ho-1.35,r-.82,n+.82,Ho-1.05,r+.82),Ao(e,t,o,n-.66,Ho-1.05,r-.66,n+.66,Ho-.78,r+.66),Ao(e,t,o,n-.92,Ho-.78,r-.92,n+.92,Ho-.55,r+.92),Ao(e,t,o,n-.78,Ho-.55,r-.78,n+.78,Ho-.3,r+.78),Ao(e,t,o,n-.92,Ho-.3,r-.92,n+.92,Ho-.1,r+.92)}function $h(e,t,o,n,r){r==="left"?(Ao(e,t,o,-.08,1,n-3.8/2,.14,5.7,n+3.8/2),Ao(e,t,o,-.08-.04,1+.18,n-3.8/2+.18,.18,5.7-.18,n+3.8/2-.18)):(Ao(e,t,o,xo-.14,1,n-3.8/2,xo+.08,5.7,n+3.8/2),Ao(e,t,o,xo-.18,1+.18,n-3.8/2+.18,xo+.08+.04,5.7-.18,n+3.8/2-.18))}function qk(e,t,o,n){Ao(e,t,o,.65,Ho-.16,n-1.65,.65+.22,Ho,n+1.65),Ao(e,t,o,xo-.65-.22,Ho-.16,n-1.65,xo-.65,Ho,n+1.65),Ao(e,t,o,.65,Ho-.16,n-1.65,xo-.65,Ho,n-1.43),Ao(e,t,o,.65,Ho-.16,n+1.43,xo-.65,Ho,n+1.65),o.push(...I1(e,t,[.65+.22,Ho-.16,n-1.43],[xo-.65-.22,Ho-.16,n-1.43],[.65+.22,Ho-.16,n+1.43],[xo-.65-.22,Ho-.16,n+1.43],[0,-1,0]))}zg.exports=function(){let e=[],t=[],o=[];jh=[],Sn=Lk.createBuilder(e,t,o,jh),o.push(...I1(e,t,[0,0,0],[xo,0,0],[0,0,En],[xo,0,En],[0,1,0])),Rk.addSkylight(Sn,[0,0,0],En),Sn.curMat=[0,0,0];{let c=yc.SURR;Ao(e,t,o,-zo,0,0,zo,Ho,c.z0),Ao(e,t,o,-zo,0,c.z1,zo,Ho,En),Ao(e,t,o,-zo,c.top,c.z0,zo,Ho,c.z1)}Ao(e,t,o,xo-zo,0,Ba.C.z1,xo+zo,Ho,En-zo),Ao(e,t,o,xo-zo-.12,0,Ba.C.z1+2*zo,xo-zo,.42,En-zo),Ao(e,t,o,xo-zo-.07,.42,Ba.C.z1+2*zo,xo-zo,.5,En-zo);for(let[c,l]of[[0,yc.SURR.z0],[yc.SURR.z1,En-zo]])Ao(e,t,o,zo,0,c,zo+.12,.42,l),Ao(e,t,o,zo,.42,c,zo+.07,.5,l);Ao(e,t,o,zo,0,En-zo-.12,xo-zo,.42,En-zo),Ao(e,t,o,zo,.42,En-zo-.07,xo-zo,.5,En-zo),kg.addEntranceWall(Sn),kg.addFrames(Sn),Sn.curMat=[0,0,0],Ao(e,t,o,-zo,0,En-zo,xo+zo,Ho,En+zo),Gk(e,t,o,Hh);for(let c of P1)Eg(e,t,o,1.25,c),Eg(e,t,o,xo-1.25,c);$h(e,t,o,22,"left"),$h(e,t,o,25,"right"),$h(e,t,o,33,"left"),$h(e,t,o,36,"right");let n=[4,9,34,39,44,49];for(let c of n)qk(e,t,o,c);Ba.addWing(Sn),Sn.curMat=[0,0,0];for(let c of Bh.filter(l=>l.pedestal))zk(Sn,c.x,c.z,Wh,Mg);{let c=Ok;Sn.curMat=[0,0,0],Sn.box(c.x0,0,c.z0-.08,c.x1+.08,.16,c.z1+.08,[0,0,0]),Sn.box(c.x0,.16,c.z0+.04,c.x1-.04,c.top-.14,c.z1-.04,[0,0,0]),Sn.box(c.x0,c.top-.14,c.z0-.02,c.x1+.03,c.top-.06,c.z1+.02,[0,0,0]),Sn.box(c.x0,c.top-.06,c.z0-.06,c.x1+.07,c.top,c.z1+.06,[0,0,0])}Nk.addAlcove(Sn);for(let c of Bl)Ck(Sn,c.x,c.z,c.seed,1,c.away);Sn.curMat=[0,0,0];let r=[[[xo,En-.35],[0,En-.35]],[[0,3],[0,10]],[[xo,15],[xo,22]],[[0,24],[0,31]],[[xo,33],[xo,40]],[[0,41],[0,46]]],a=Fk(Ik),i=(c,l)=>{let f=0,u=1/0;return r.forEach((h,p)=>{let m=(h[0][0]+h[1][0])/2,d=(h[0][1]+h[1][1])/2,v=Math.hypot(c-m,l-d);v<u&&(u=v,f=p)}),f},s=[];for(let c=0;c<10;c++)s.push({c:[0,0,0,0],d:[1,0,0,0]});return{placements:r,lights:s,statues:Bh,occluders:[...P1.flatMap(c=>[[1.25,c,.78],[xo-1.25,c,.78]]),[xo/2-Uh,Hh,.86],[xo/2+Uh,Hh,.86],...Bh.filter(c=>c.pedestal).map(c=>[c.x,c.z,Wh*1.12]),...Bl.map(c=>[c.x,c.z,.34])],pedestalTop:Mg,mat:jh,getAreaIndex:i,getGridSegments:(c,l)=>a.get(c,l),getGridParts:(c,l)=>a.get(c,l),position:e,normal:t,elements:o}}});var Pg=ye((BL,Ng)=>{"use strict";var Rg=[0,10,11],{C:jl}=fr(),{A:Yh}=ca(),Js=Li(),$k=[[.35,13.65,.35,jl.hallEnd],[jl.x0,jl.x1,jl.z0,jl.z1],[Yh.x0,Yh.x1,Yh.z0,Yh.z1],[Js.C.x-Js.R-.6,Js.SURR.x,Js.C.z-Js.R-.6,Js.C.z+Js.R+.6]],Hk=(e,t)=>$k.some(o=>e>o[0]-.01&&e<o[1]+.01&&t>o[2]-.01&&t<o[3]+.01),Bk={floor:34,wall:22,ceiling:12},Xh=2;function jk(e,t){let o=Object.assign({width:2048,maxHeight:2048,scale:1},t||{}),n=e.position,r=e.normal,a=e.mat,i=e.elements,s=i.length/3,c=[];for(let A=0;A<s;A++){let q=i[A*3],O=i[A*3+1],B=i[A*3+2],se=n[q*3],J=n[q*3+1],ue=n[q*3+2],ie=n[O*3]-se,ve=n[O*3+1]-J,K=n[O*3+2]-ue,he=n[B*3]-se,re=n[B*3+1]-J,Se=n[B*3+2]-ue,Ee=ve*Se-K*re,lt=K*he-ie*Se,ut=ie*re-ve*he,Ut=Math.hypot(Ee,lt,ut),qe=-1,rt=0;if(Ut>1e-12&&Rg.indexOf(Math.round(a[q*3]))>=0){Ee/=Ut,lt/=Ut,ut/=Ut;let ft=[Ee,lt,ut];for(let Ot=0;Ot<3;Ot++)Math.abs(ft[Ot])>.999&&(qe=Ot,rt=ft[Ot]>0?1:-1);if(qe>=0){let Ot=(n[q*3]+n[O*3]+n[B*3])/3+ft[0]*.03,ho=(n[q*3+2]+n[O*3+2]+n[B*3+2])/3+ft[2]*.03;Hk(Ot,ho)||(qe=-1)}if(qe>=0){for(let Ot of[q,O,B])if(Math.abs(r[Ot*3+qe]-rt)>.01){qe=-1;break}}}c.push({t:A,a:q,b:O,c:B,axis:qe,sign:rt})}let l=A=>n[A*3].toFixed(3)+","+n[A*3+1].toFixed(3)+","+n[A*3+2].toFixed(3),f=new Map;for(let A of c){if(A.axis<0)continue;let q=A.axis+(A.sign>0?"+":"-")+n[A.a*3+A.axis].toFixed(3);f.has(q)||f.set(q,[]),f.get(q).push(A)}let u=[];for(let[,A]of f){let q=A.map((J,ue)=>ue),O=J=>{for(;q[J]!==J;)q[J]=q[q[J]],J=q[J];return J},B=new Map;A.forEach((J,ue)=>{for(let ie of[J.a,J.b,J.c]){let ve=l(ie);if(B.has(ve)){let K=O(B.get(ve)),he=O(ue);K!==he&&(q[K]=he)}else B.set(ve,ue)}});let se=new Map;A.forEach((J,ue)=>{let ie=O(ue);se.has(ie)||se.set(ie,[]),se.get(ie).push(J)});for(let[,J]of se)u.push({tris:J,axis:J[0].axis,sign:J[0].sign})}let h=[[2,1],[0,2],[0,1]];for(let A of u){let[q,O]=h[A.axis],B=1/0,se=1/0,J=-1/0,ue=-1/0;for(let K of A.tris)for(let he of[K.a,K.b,K.c]){let re=n[he*3+q],Se=n[he*3+O];re<B&&(B=re),re>J&&(J=re),Se<se&&(se=Se),Se>ue&&(ue=Se)}A.i=q,A.j=O,A.u0=B,A.v0=se,A.du=J-B,A.dv=ue-se;let ie=A.axis===1&&A.sign>0,ve=A.axis===1&&A.sign<0;A.kind=ie&&Math.abs(n[A.tris[0].a*3+1])<.05?"floor":ve?"ceiling":"wall"}let p=o.width,m=o.scale,d=0,v=0;for(;;){for(let J of u){let ue=Bk[J.kind]*m;if(J.dU=Math.max(ue,3/Math.max(J.du,1e-4)),J.dV=Math.max(ue,3/Math.max(J.dv,1e-4)),J.w=Math.ceil(J.du*J.dU)+Xh*2,J.h=Math.ceil(J.dv*J.dV)+Xh*2,J.rot=J.h>J.w,J.rot){let ie=J.w;J.w=J.h,J.h=ie}}let A=u.slice().sort((J,ue)=>ue.h-J.h||ue.w-J.w),q=0,O=0,B=0,se=!0;for(let J of A){if(J.w>p){se=!1;break}q+J.w>p&&(O+=B,q=0,B=0),J.x=q,J.y=O,q+=J.w,B=Math.max(B,J.h)}if(d=O+B,se&&d<=o.maxHeight)break;if(m*=.92,++v>40)throw new Error("lightmap: the architecture does not fit")}d=Math.ceil(d/4)*4;let g=c.filter(A=>A.axis>=0),y=c.filter(A=>A.axis<0),b=new Map;for(let A of u)for(let q of A.tris)b.set(q,A);let k=s*3,w=new Float32Array(k*3),_=new Float32Array(k*3),E=new Float32Array(k*3),F=new Float32Array(k*3),N=0;for(let A of g.concat(y)){let q=b.get(A);for(let O of[A.a,A.b,A.c]){for(let B=0;B<3;B++)w[N*3+B]=n[O*3+B],_[N*3+B]=r[O*3+B],E[N*3+B]=a[O*3+B];if(q){let B=(n[O*3+q.i]-q.u0)*q.dU+Xh,se=(n[O*3+q.j]-q.v0)*q.dV+Xh;if(q.rot){let J=B;B=se,se=J}F[N*3]=(q.x+B)/p,F[N*3+1]=(q.y+se)/d,F[N*3+2]=1}N++}}let H=new Uint32Array(k);for(let A=0;A<k;A++)H[A]=A;return{width:p,height:d,scale:m,charts:u.length,bakedCount:g.length*3,position:w,normal:_,mat:E,lm:F,elements:H}}Ng.exports={build:jk,BAKED_MATS:Rg}});var F1=ye((jL,Dg)=>{"use strict";var{doorLightGLSL:Uk}=ts(),{skylightGLSL:Wk}=lc(),{windowLightGLSL:Vk,C:la}=fr(),{alcoveLightGLSL:Yk}=ca(),Ma=e=>e.toFixed(4),Xk=(()=>{let e=[-.22,.6,-.77],t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>(o/t).toFixed(4)).join(", ")})(),Fg=Or(),Kk=Pg(),Og=4,Ig=4,Qk=!Fg.noBake;Dg.exports=(e,t,o,n)=>{let r=null;if(Qk&&!n)try{let H=e.limits.maxTextureSize||2048;r=Kk.build(t,{width:Math.min(2048,H),maxHeight:Math.min(2048,H),scale:Fg.isPhone?.72:1})}catch(H){r=null}let i=(t.occluders||[]).slice(0,24).map(([H,A,q])=>`ao = min(ao, contact(v_pos.xz, vec2(${H.toFixed(3)}, ${A.toFixed(3)}), ${q.toFixed(3)}));`).join(`
      `),s={c:[0,0,0,0],d:[1,0,0,0]},c=-1,l=[],f=H=>{let A=H&&H.tick!==void 0?H.tick:0;if(A!==c||l.length===0){c=A;let q=t.viewer||[7,2,20];for(l=t.lights.filter(O=>O.c[3]>.5).map(O=>({l:O,d:Math.hypot(O.c[0]-q[0],O.c[2]-q[2])})).sort((O,B)=>O.d-B.d).slice(0,8).map(O=>O.l);l.length<8;)l.push(s)}return l},u={},h="",p="";for(let H=0;H<8;H++)u["lightC"+H]=A=>f(A)[H].c,u["lightD"+H]=A=>f(A)[H].d,h+="uniform vec4 lightC"+H+", lightD"+H+`;
`,p+="pic += pictureLight(lightC"+H+", lightD"+H+`, v_pos, N);
`;let m=(t.lights||[]).length,d={},v="",g="";for(let H=0;H<m;H++)d["lightC"+H]=()=>t.lights[H].c,d["lightD"+H]=()=>t.lights[H].d,v+="uniform vec4 lightC"+H+", lightD"+H+`;
`,g+="pic += pictureLight(lightC"+H+", lightD"+H+`, v_pos, N);
`;let y=(H,A,q)=>`
    precision highp float;
    ${H}
    #ifdef HAS_BAKE
    uniform float bakeOn;
    uniform sampler2D lmDay, lmNight;
    varying vec3 v_lm;
    #endif

    uniform float yScale;
    uniform float mirrorOn;
    uniform float night;   // 0 by day, 1 at night
    uniform float time;
    ${rs().lanternGLSL()}

    varying vec3 v_pos;
    varying vec3 v_relativepos;
    varying vec3 v_normal;
    varying vec3 v_eye;
    varying vec3 v_mat;

    ${A}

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

    ${Uk()}

    ${Wk()}

    ${Vk()}

    ${Yk()}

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
        step(abs(v_pos.z - ${Ma(la.hallEnd)}), 0.02) * step(0.5, -N.z) +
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
                 + exp(-pow((v_pos.z - ${Ma((la.z0+la.z1)/2)}) / 1.3, 2.0)) * step(14.0, v_pos.x);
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
          Eb = mix(d0.rgb * d0.rgb, d1.rgb * d1.rgb, night) * ${Og.toFixed(1)};
          float ba = mix(d0.a, d1.a, night);
          glossW = ba * ${Ig.toFixed(1)};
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
      ${q}

      // Corridor glow and the end wall light
      light += (1.0 - smoothstep(7.0, 35.0, abs(v_pos.z - 29.0))) * 0.04;
      light += (1.0 - smoothstep(2.0, 16.0, abs(v_pos.z - ${Ma(la.hallEnd-1.6)}))) * 0.09 * (1.0 - smoothstep(14.5, 18.0, v_pos.x));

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
          float through = doorLight(v_pos, vec3(${Xk}));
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
        if (v_pos.x < 14.0) wallD = min(wallD, ${Ma(la.hallEnd)} - v_pos.z);
        if (v_pos.x < 14.0 && (v_pos.z < ${Ma(la.z0)} || v_pos.z > ${Ma(la.z1)})) wallD = min(wallD, 13.65 - v_pos.x);
        if (v_pos.x > 13.65 && v_pos.z > ${Ma(la.z0-1)}) wallD = min(min(min(wallD, v_pos.z - ${Ma(la.z0)}), ${Ma(la.z1)} - v_pos.z), ${Ma(la.x1)} - v_pos.x);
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
      float bakeA = isFloor > 0.5 ? wash / 0.45 : glossW / ${Ig.toFixed(1)};
      gl_FragColor = vec4(sqrt(clamp(Eb / ${Og.toFixed(1)}, 0.0, 1.0)), max(clamp(bakeA, 0.0, 1.0), 2.0 / 255.0));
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
        if (v_pos.z < ${Ma(la.z0+.3)} && v_pos.x > ${Ma(la.x0)}) {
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
    }`,k=r||t,w=r?e.texture({width:1,height:1}):null,_={position:k.position,normal:k.normal,a_mat:k.mat};r&&(_.a_lm=r.lm);let E=null;if(r)try{E=Zk(e,r,_,y("#define BAKE_PASS",v,g),d,t)}catch(H){E=null}let F=e({frag:y(r?"#define HAS_BAKE":"",h,p),vert:(r?`#define HAS_BAKE
`:"")+b,attributes:_,uniforms:r?Object.assign({bakeOn:()=>E&&E.ready?1:0,lmDay:()=>E?E.day:w,lmNight:()=>E?E.night:w},u):u,blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"one",dstAlpha:"zero"}},elements:r?r.elements:new Uint32Array(t.elements),offset:n?e.prop("offset"):0,count:n?e.prop("count"):r?r.elements.length:t.elements.length}),N=H=>F(H);return N.prepare=()=>{if(E)try{E.update()}catch(H){E.ready=!1,E=null}},N.baked=()=>!!(E&&E.ready),N};function Zk(e,t,o,n,r,a){let i=t.width,s=t.height,c=b=>e.texture({width:i,height:s,min:b,mag:b,wrap:"clamp"}),l=b=>e.framebuffer({color:b,depth:!1}),f=c("linear"),u=c("linear"),h=l(f),p=l(u),m=e({frag:n,vert:`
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
    void main() { gl_Position = vec4(p, 0.0, 1.0); }`,attributes:{p:[-1,-1,3,-1,-1,3]},uniforms:{src:e.prop("src"),px:[1/i,1/s],copyOnly:e.prop("copy")},framebuffer:e.prop("fbo"),depth:{enable:!1},blend:{enable:!1},viewport:{x:0,y:0,width:i,height:s},count:3}),v=(b,k)=>{let w=c("nearest"),_=c("nearest"),E=l(w),F=l(_);e.clear({color:[0,0,0,0],framebuffer:E}),m({night:b,fbo:E});for(let N=0;N<2;N++)d({src:w,fbo:F,copy:0}),d({src:_,fbo:E,copy:0});d({src:w,fbo:k,copy:1}),E.destroy(),F.destroy(),w.destroy(),_.destroy()},g=()=>(a.lights||[]).map(b=>b.c.concat(b.d).map(k=>k.toFixed(3)).join(",")).join(";"),y={day:f,night:u,ready:!1,sig:null,seen:null,since:0,update(){let b=g(),k=performance.now();b!==y.seen&&(y.seen=b,y.since=k),!(b===y.sig||k-y.since<700)&&(y.sig=b,v(0,h),v(1,p),y.ready=!0)}};return y}});var qg=ye((UL,Gg)=>{"strict mode";var Jk="https://api.artic.edu/api/v1/artworks/search",eM=({image_id:e},t)=>`https://www.artic.edu/iiif/2/${e}/full/${t},/0/default.jpg`,tM="?query[bool][must][][term][classification_titles.keyword]=painting&query[bool][must][][term][is_public_domain]=true",oM="&fields=image_id,title,artist_title",nM={low:400,mid:843,high:1686};Gg.exports={fetchList:async function(e,t){let o=Jk+tM+oM+`&from=${e}&size=${t}`;return(await fetch(o).then(r=>r.json())).data.filter(r=>r.image_id)},fetchImage:async function(e,t){let o=eM(e,nM[t]),n=await fetch(o).then(r=>r.blob());return{title:e.title+" - "+e.artist_title,image:n}}}});var Bg=ye((WL,Hg)=>{"use strict";var rM=o1(),aM=Or(),iM=e=>"images/web/"+e.slug+(aM.isPhone?"-1024":"")+".webp";async function $g(e){let t=await fetch(e);if(!t.ok)throw new Error("Could not load "+e);return t.blob()}Hg.exports={fetchList:async function(e,t){return rM.slice(e,e+t).map((o,n)=>({...o,image_id:e+n}))},fetchImage:async function(e){let t;try{t=await $g(iM(e))}catch(o){t=await $g("images/"+e.file)}return{title:e.title,image:t}}}});var Ug=ye((VL,jg)=>{"strict mode";jg.exports={default:"local",artic:qg(),local:Bg()}});var G1=ye((YL,Vg)=>{"strict mode";var e0=document.createElement("canvas"),D1=e0.width=e0.height=1024,ss=e0.getContext("2d");ss.mozImageSmoothingEnabled=!1;ss.webkitImageSmoothingEnabled=!1;ss.font="32px Verdana";ss.textBaseline="bottom";ss.fillStyle="#aaa";function Wg(e,t,o,n){var r=t,a,i=0,s=0,c=t.split(" "),l,f;for(l=f=c.length;e.measureText(r).width>o&&l>1;){l--,r=a="";for(var u=0;u<f;u++)u<l?(r+=c[u],u+1<l&&(r+=" ")):(a+=c[u],u+1<f&&(a+=" "))}return n.push(r),s=e.measureText(r).width,a&&(i=Wg(e,a,o,n),i>s&&(s=i)),s}Vg.exports={init(e,t,o=D1){var n=[];Wg(ss,t,Math.min(o*D1,D1),n),ss.clearRect(0,0,e0.width,e0.height);for(var r=0;r<n.length;r++)ss.fillText(n[r],0,e0.height-(Math.max(n.length,3)-r)*32);return e({data:e0,min:"mipmap",mipmap:"nice",flipY:!0})},draw(e){return e({frag:`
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
            }`,attributes:{pos:[0,0,1,0,0,1,1,1,0,1,1,0]},uniforms:{model:e.prop("textmodel"),tex:e.prop("text")},count:6,blend:{enable:!0,func:{srcRGB:"src alpha",srcAlpha:"one minus src alpha",dstRGB:"one minus src alpha",dstAlpha:1},color:[0,0,0,0]}})}}});var Kg=ye((XL,Xg)=>{"strict mode";var q1=Ug(),sM=new URLSearchParams(window.location.search).get("api"),Yg=q1[sM]||q1[q1.default],cM=G1(),$1={},wc=[],lM=2;function fM(e){return(!navigator.connection||navigator.connection.downlink<lM)&&(e=e=="high"?"mid":"low"),e}var hM=Or(),bc=document.createElement("canvas");bc.width=bc.height=hM.isPhone?1024:2048;var j1=bc.getContext("2d");j1.imageSmoothingEnabled=!0;j1.imageSmoothingQuality="high";var H1=!1,uM=e=>[(wc.pop()||e.texture)([[[200,200,200]]]),t=>(wc.pop()||e.texture)([[[0,0,0,0]]]),1];async function B1(e,t,o){H1===!1&&(H1=e.hasExtension("EXT_texture_filter_anisotropic")?e._gl.getParameter(e._gl.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0);let n,r;try{let a=await Yg.fetchImage(t,fM(o));r=a.title,n=await createImageBitmap(a.image),j1.drawImage(n,0,0,bc.width,bc.height)}catch(a){return console.error(a),o=="high"?await B1(e,t,"low"):uM(e)}return[(wc.pop()||e.texture)({data:bc,min:"mipmap",mipmap:"nice",aniso:H1,flipY:!0}),a=>cM.init(wc.pop()||e.texture,r,a),n.width/n.height]}Xg.exports={fetch:(e,t=10,o="low",n,r)=>{let a=Object.keys($1).length;Yg.fetchList(a,t).then(i=>{t=i.length,i.map(s=>{if($1[s.image_id]){--t===0&&r();return}$1[s.image_id]=s,B1(e,s,o).then(([c,l,f])=>{n({...s,tex:c,textGen:l,aspect:f}),--t===0&&r()})})})},load:(e,t,o="low")=>{t.tex||t.loading||(t.loading=!0,B1(e,t,o).then(([n,r])=>{t.loading=!1,t.tex=n,t.text=r(t.width)}))},unload:e=>{e.tex&&(wc.push(e.tex),e.tex=void 0),e.text&&(wc.push(e.text),e.text=void 0)}}});var Zg=ye((KL,Qg)=>{Qg.exports=dM;function dM(){var e=new Float32Array(16);return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var ex=ye((QL,Jg)=>{Jg.exports=pM;function pM(e){var t=new Float32Array(16);return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}});var ox=ye((ZL,tx)=>{tx.exports=mM;function mM(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}});var U1=ye((JL,nx)=>{nx.exports=vM;function vM(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var ax=ye((ez,rx)=>{rx.exports=gM;function gM(e,t){if(e===t){var o=t[1],n=t[2],r=t[3],a=t[6],i=t[7],s=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=o,e[6]=t[9],e[7]=t[13],e[8]=n,e[9]=a,e[11]=t[14],e[12]=r,e[13]=i,e[14]=s}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}});var sx=ye((tz,ix)=>{ix.exports=xM;function xM(e,t){var o=t[0],n=t[1],r=t[2],a=t[3],i=t[4],s=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],m=t[12],d=t[13],v=t[14],g=t[15],y=o*s-n*i,b=o*c-r*i,k=o*l-a*i,w=n*c-r*s,_=n*l-a*s,E=r*l-a*c,F=f*d-u*m,N=f*v-h*m,H=f*g-p*m,A=u*v-h*d,q=u*g-p*d,O=h*g-p*v,B=y*O-b*q+k*A+w*H-_*N+E*F;return B?(B=1/B,e[0]=(s*O-c*q+l*A)*B,e[1]=(r*q-n*O-a*A)*B,e[2]=(d*E-v*_+g*w)*B,e[3]=(h*_-u*E-p*w)*B,e[4]=(c*H-i*O-l*N)*B,e[5]=(o*O-r*H+a*N)*B,e[6]=(v*k-m*E-g*b)*B,e[7]=(f*E-h*k+p*b)*B,e[8]=(i*q-s*H+l*F)*B,e[9]=(n*H-o*q-a*F)*B,e[10]=(m*_-d*k+g*y)*B,e[11]=(u*k-f*_-p*y)*B,e[12]=(s*N-i*A-c*F)*B,e[13]=(o*A-n*N+r*F)*B,e[14]=(d*b-m*w-v*y)*B,e[15]=(f*w-u*b+h*y)*B,e):null}});var lx=ye((oz,cx)=>{cx.exports=yM;function yM(e,t){var o=t[0],n=t[1],r=t[2],a=t[3],i=t[4],s=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],m=t[12],d=t[13],v=t[14],g=t[15];return e[0]=s*(h*g-p*v)-u*(c*g-l*v)+d*(c*p-l*h),e[1]=-(n*(h*g-p*v)-u*(r*g-a*v)+d*(r*p-a*h)),e[2]=n*(c*g-l*v)-s*(r*g-a*v)+d*(r*l-a*c),e[3]=-(n*(c*p-l*h)-s*(r*p-a*h)+u*(r*l-a*c)),e[4]=-(i*(h*g-p*v)-f*(c*g-l*v)+m*(c*p-l*h)),e[5]=o*(h*g-p*v)-f*(r*g-a*v)+m*(r*p-a*h),e[6]=-(o*(c*g-l*v)-i*(r*g-a*v)+m*(r*l-a*c)),e[7]=o*(c*p-l*h)-i*(r*p-a*h)+f*(r*l-a*c),e[8]=i*(u*g-p*d)-f*(s*g-l*d)+m*(s*p-l*u),e[9]=-(o*(u*g-p*d)-f*(n*g-a*d)+m*(n*p-a*u)),e[10]=o*(s*g-l*d)-i*(n*g-a*d)+m*(n*l-a*s),e[11]=-(o*(s*p-l*u)-i*(n*p-a*u)+f*(n*l-a*s)),e[12]=-(i*(u*v-h*d)-f*(s*v-c*d)+m*(s*h-c*u)),e[13]=o*(u*v-h*d)-f*(n*v-r*d)+m*(n*h-r*u),e[14]=-(o*(s*v-c*d)-i*(n*v-r*d)+m*(n*c-r*s)),e[15]=o*(s*h-c*u)-i*(n*h-r*u)+f*(n*c-r*s),e}});var hx=ye((nz,fx)=>{fx.exports=bM;function bM(e){var t=e[0],o=e[1],n=e[2],r=e[3],a=e[4],i=e[5],s=e[6],c=e[7],l=e[8],f=e[9],u=e[10],h=e[11],p=e[12],m=e[13],d=e[14],v=e[15],g=t*i-o*a,y=t*s-n*a,b=t*c-r*a,k=o*s-n*i,w=o*c-r*i,_=n*c-r*s,E=l*m-f*p,F=l*d-u*p,N=l*v-h*p,H=f*d-u*m,A=f*v-h*m,q=u*v-h*d;return g*q-y*A+b*H+k*N-w*F+_*E}});var dx=ye((rz,ux)=>{ux.exports=wM;function wM(e,t,o){var n=t[0],r=t[1],a=t[2],i=t[3],s=t[4],c=t[5],l=t[6],f=t[7],u=t[8],h=t[9],p=t[10],m=t[11],d=t[12],v=t[13],g=t[14],y=t[15],b=o[0],k=o[1],w=o[2],_=o[3];return e[0]=b*n+k*s+w*u+_*d,e[1]=b*r+k*c+w*h+_*v,e[2]=b*a+k*l+w*p+_*g,e[3]=b*i+k*f+w*m+_*y,b=o[4],k=o[5],w=o[6],_=o[7],e[4]=b*n+k*s+w*u+_*d,e[5]=b*r+k*c+w*h+_*v,e[6]=b*a+k*l+w*p+_*g,e[7]=b*i+k*f+w*m+_*y,b=o[8],k=o[9],w=o[10],_=o[11],e[8]=b*n+k*s+w*u+_*d,e[9]=b*r+k*c+w*h+_*v,e[10]=b*a+k*l+w*p+_*g,e[11]=b*i+k*f+w*m+_*y,b=o[12],k=o[13],w=o[14],_=o[15],e[12]=b*n+k*s+w*u+_*d,e[13]=b*r+k*c+w*h+_*v,e[14]=b*a+k*l+w*p+_*g,e[15]=b*i+k*f+w*m+_*y,e}});var mx=ye((az,px)=>{px.exports=_M;function _M(e,t,o){var n=o[0],r=o[1],a=o[2],i,s,c,l,f,u,h,p,m,d,v,g;return t===e?(e[12]=t[0]*n+t[4]*r+t[8]*a+t[12],e[13]=t[1]*n+t[5]*r+t[9]*a+t[13],e[14]=t[2]*n+t[6]*r+t[10]*a+t[14],e[15]=t[3]*n+t[7]*r+t[11]*a+t[15]):(i=t[0],s=t[1],c=t[2],l=t[3],f=t[4],u=t[5],h=t[6],p=t[7],m=t[8],d=t[9],v=t[10],g=t[11],e[0]=i,e[1]=s,e[2]=c,e[3]=l,e[4]=f,e[5]=u,e[6]=h,e[7]=p,e[8]=m,e[9]=d,e[10]=v,e[11]=g,e[12]=i*n+f*r+m*a+t[12],e[13]=s*n+u*r+d*a+t[13],e[14]=c*n+h*r+v*a+t[14],e[15]=l*n+p*r+g*a+t[15]),e}});var gx=ye((iz,vx)=>{vx.exports=kM;function kM(e,t,o){var n=o[0],r=o[1],a=o[2];return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e[3]=t[3]*n,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}});var yx=ye((sz,xx)=>{xx.exports=MM;function MM(e,t,o,n){var r=n[0],a=n[1],i=n[2],s=Math.sqrt(r*r+a*a+i*i),c,l,f,u,h,p,m,d,v,g,y,b,k,w,_,E,F,N,H,A,q,O,B,se;return Math.abs(s)<1e-6?null:(s=1/s,r*=s,a*=s,i*=s,c=Math.sin(o),l=Math.cos(o),f=1-l,u=t[0],h=t[1],p=t[2],m=t[3],d=t[4],v=t[5],g=t[6],y=t[7],b=t[8],k=t[9],w=t[10],_=t[11],E=r*r*f+l,F=a*r*f+i*c,N=i*r*f-a*c,H=r*a*f-i*c,A=a*a*f+l,q=i*a*f+r*c,O=r*i*f+a*c,B=a*i*f-r*c,se=i*i*f+l,e[0]=u*E+d*F+b*N,e[1]=h*E+v*F+k*N,e[2]=p*E+g*F+w*N,e[3]=m*E+y*F+_*N,e[4]=u*H+d*A+b*q,e[5]=h*H+v*A+k*q,e[6]=p*H+g*A+w*q,e[7]=m*H+y*A+_*q,e[8]=u*O+d*B+b*se,e[9]=h*O+v*B+k*se,e[10]=p*O+g*B+w*se,e[11]=m*O+y*B+_*se,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}});var wx=ye((cz,bx)=>{bx.exports=SM;function SM(e,t,o){var n=Math.sin(o),r=Math.cos(o),a=t[4],i=t[5],s=t[6],c=t[7],l=t[8],f=t[9],u=t[10],h=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*r+l*n,e[5]=i*r+f*n,e[6]=s*r+u*n,e[7]=c*r+h*n,e[8]=l*r-a*n,e[9]=f*r-i*n,e[10]=u*r-s*n,e[11]=h*r-c*n,e}});var kx=ye((lz,_x)=>{_x.exports=EM;function EM(e,t,o){var n=Math.sin(o),r=Math.cos(o),a=t[0],i=t[1],s=t[2],c=t[3],l=t[8],f=t[9],u=t[10],h=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*r-l*n,e[1]=i*r-f*n,e[2]=s*r-u*n,e[3]=c*r-h*n,e[8]=a*n+l*r,e[9]=i*n+f*r,e[10]=s*n+u*r,e[11]=c*n+h*r,e}});var Sx=ye((fz,Mx)=>{Mx.exports=TM;function TM(e,t,o){var n=Math.sin(o),r=Math.cos(o),a=t[0],i=t[1],s=t[2],c=t[3],l=t[4],f=t[5],u=t[6],h=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*r+l*n,e[1]=i*r+f*n,e[2]=s*r+u*n,e[3]=c*r+h*n,e[4]=l*r-a*n,e[5]=f*r-i*n,e[6]=u*r-s*n,e[7]=h*r-c*n,e}});var Tx=ye((hz,Ex)=>{Ex.exports=AM;function AM(e,t,o){var n,r,a,i=o[0],s=o[1],c=o[2],l=Math.sqrt(i*i+s*s+c*c);return Math.abs(l)<1e-6?null:(l=1/l,i*=l,s*=l,c*=l,n=Math.sin(t),r=Math.cos(t),a=1-r,e[0]=i*i*a+r,e[1]=s*i*a+c*n,e[2]=c*i*a-s*n,e[3]=0,e[4]=i*s*a-c*n,e[5]=s*s*a+r,e[6]=c*s*a+i*n,e[7]=0,e[8]=i*c*a+s*n,e[9]=s*c*a-i*n,e[10]=c*c*a+r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e)}});var Lx=ye((uz,Ax)=>{Ax.exports=LM;function LM(e,t,o){var n=t[0],r=t[1],a=t[2],i=t[3],s=n+n,c=r+r,l=a+a,f=n*s,u=n*c,h=n*l,p=r*c,m=r*l,d=a*l,v=i*s,g=i*c,y=i*l;return e[0]=1-(p+d),e[1]=u+y,e[2]=h-g,e[3]=0,e[4]=u-y,e[5]=1-(f+d),e[6]=m+v,e[7]=0,e[8]=h+g,e[9]=m-v,e[10]=1-(f+p),e[11]=0,e[12]=o[0],e[13]=o[1],e[14]=o[2],e[15]=1,e}});var Cx=ye((dz,zx)=>{zx.exports=zM;function zM(e,t){return e[0]=t[0],e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=t[1],e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=t[2],e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var Nx=ye((pz,Rx)=>{Rx.exports=CM;function CM(e,t){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=t[0],e[13]=t[1],e[14]=t[2],e[15]=1,e}});var Ox=ye((mz,Px)=>{Px.exports=RM;function RM(e,t){var o=Math.sin(t),n=Math.cos(t);return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=n,e[6]=o,e[7]=0,e[8]=0,e[9]=-o,e[10]=n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var Fx=ye((vz,Ix)=>{Ix.exports=NM;function NM(e,t){var o=Math.sin(t),n=Math.cos(t);return e[0]=n,e[1]=0,e[2]=-o,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=o,e[9]=0,e[10]=n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var Gx=ye((gz,Dx)=>{Dx.exports=PM;function PM(e,t){var o=Math.sin(t),n=Math.cos(t);return e[0]=n,e[1]=o,e[2]=0,e[3]=0,e[4]=-o,e[5]=n,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var $x=ye((xz,qx)=>{qx.exports=OM;function OM(e,t){var o=t[0],n=t[1],r=t[2],a=t[3],i=o+o,s=n+n,c=r+r,l=o*i,f=n*i,u=n*s,h=r*i,p=r*s,m=r*c,d=a*i,v=a*s,g=a*c;return e[0]=1-u-m,e[1]=f+g,e[2]=h-v,e[3]=0,e[4]=f-g,e[5]=1-l-m,e[6]=p+d,e[7]=0,e[8]=h+v,e[9]=p-d,e[10]=1-l-u,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}});var Bx=ye((yz,Hx)=>{Hx.exports=IM;function IM(e,t,o,n,r,a,i){var s=1/(o-t),c=1/(r-n),l=1/(a-i);return e[0]=a*2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a*2*c,e[6]=0,e[7]=0,e[8]=(o+t)*s,e[9]=(r+n)*c,e[10]=(i+a)*l,e[11]=-1,e[12]=0,e[13]=0,e[14]=i*a*2*l,e[15]=0,e}});var Ux=ye((bz,jx)=>{jx.exports=FM;function FM(e,t,o,n,r){var a=1/Math.tan(t/2),i=1/(n-r);return e[0]=a/o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(r+n)*i,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*r*n*i,e[15]=0,e}});var Vx=ye((wz,Wx)=>{Wx.exports=DM;function DM(e,t,o,n){var r=Math.tan(t.upDegrees*Math.PI/180),a=Math.tan(t.downDegrees*Math.PI/180),i=Math.tan(t.leftDegrees*Math.PI/180),s=Math.tan(t.rightDegrees*Math.PI/180),c=2/(i+s),l=2/(r+a);return e[0]=c,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=l,e[6]=0,e[7]=0,e[8]=-((i-s)*c*.5),e[9]=(r-a)*l*.5,e[10]=n/(o-n),e[11]=-1,e[12]=0,e[13]=0,e[14]=n*o/(o-n),e[15]=0,e}});var Xx=ye((_z,Yx)=>{Yx.exports=GM;function GM(e,t,o,n,r,a,i){var s=1/(t-o),c=1/(n-r),l=1/(a-i);return e[0]=-2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+o)*s,e[13]=(r+n)*c,e[14]=(i+a)*l,e[15]=1,e}});var Qx=ye((kz,Kx)=>{var qM=U1();Kx.exports=$M;function $M(e,t,o,n){var r,a,i,s,c,l,f,u,h,p,m=t[0],d=t[1],v=t[2],g=n[0],y=n[1],b=n[2],k=o[0],w=o[1],_=o[2];return Math.abs(m-k)<1e-6&&Math.abs(d-w)<1e-6&&Math.abs(v-_)<1e-6?qM(e):(f=m-k,u=d-w,h=v-_,p=1/Math.sqrt(f*f+u*u+h*h),f*=p,u*=p,h*=p,r=y*h-b*u,a=b*f-g*h,i=g*u-y*f,p=Math.sqrt(r*r+a*a+i*i),p?(p=1/p,r*=p,a*=p,i*=p):(r=0,a=0,i=0),s=u*i-h*a,c=h*r-f*i,l=f*a-u*r,p=Math.sqrt(s*s+c*c+l*l),p?(p=1/p,s*=p,c*=p,l*=p):(s=0,c=0,l=0),e[0]=r,e[1]=s,e[2]=f,e[3]=0,e[4]=a,e[5]=c,e[6]=u,e[7]=0,e[8]=i,e[9]=l,e[10]=h,e[11]=0,e[12]=-(r*m+a*d+i*v),e[13]=-(s*m+c*d+l*v),e[14]=-(f*m+u*d+h*v),e[15]=1,e)}});var Jx=ye((Mz,Zx)=>{Zx.exports=HM;function HM(e){return"mat4("+e[0]+", "+e[1]+", "+e[2]+", "+e[3]+", "+e[4]+", "+e[5]+", "+e[6]+", "+e[7]+", "+e[8]+", "+e[9]+", "+e[10]+", "+e[11]+", "+e[12]+", "+e[13]+", "+e[14]+", "+e[15]+")"}});var _c=ye((Sz,ey)=>{ey.exports={create:Zg(),clone:ex(),copy:ox(),identity:U1(),transpose:ax(),invert:sx(),adjoint:lx(),determinant:hx(),multiply:dx(),translate:mx(),scale:gx(),rotate:yx(),rotateX:wx(),rotateY:kx(),rotateZ:Sx(),fromRotation:Tx(),fromRotationTranslation:Lx(),fromScaling:Cx(),fromTranslation:Nx(),fromXRotation:Ox(),fromYRotation:Fx(),fromZRotation:Gx(),fromQuat:$x(),frustum:Bx(),perspective:Ux(),perspectiveFromFieldOfView:Vx(),ortho:Xx(),lookAt:Qx(),str:Jx()}});var ny=ye((Ez,oy)=>{"use strict";var ty=Kg(),vn=_c(),t0=fr(),BM=3e3,Kh="high",W1,Wl=.36,Vl=13.64,kc=t0.C.hallEnd-.01,Yl=t0.C.z0+.01,jM=.356,UM=13.644,WM=t0.C.hallEnd-.006,VM=t0.C.z0+.006,YM=.12,Zh=4,Mc=e=>gr[e]&&gr[e].cy||Zh,V1=.26,XM=5.6,KM=7,gr=[{side:"right",z:34.5},{side:"right",z:23.5},{side:"left",z:23.5},{side:"end",z:kc},{side:"left",z:34.5},{side:"right",z:14.6},{side:"left",z:14.6,maxW:3.7,maxH:3.7},{side:"corridor",x:t0.PAINTING_X[0],cy:3,maxW:3.3,maxH:3.73},{side:"corridor",x:t0.PAINTING_X[1],cy:3,maxW:3.3,maxH:3.73},{side:"corridor",x:t0.PAINTING_X[2],cy:3,maxW:3.3,maxH:3.73}];function QM(e,t){let o=t&&t.maxH||XM,n=t&&t.maxW||KM,r=Math.min(o,n/e);return{width:r*e,height:r}}function ZM(e,t,o){let n=gr[o],r=[],a=Mc(o)-t/2;return n.side==="left"?(vn.fromTranslation(r,[Wl,a,n.z+e/2]),vn.rotateY(r,r,Math.PI/2)):n.side==="right"?(vn.fromTranslation(r,[Vl,a,n.z-e/2]),vn.rotateY(r,r,-Math.PI/2)):n.side==="corridor"?vn.fromTranslation(r,[n.x-e/2,a,Yl]):(vn.fromTranslation(r,[7+e/2,a,kc]),vn.rotateY(r,r,Math.PI)),vn.scale(r,r,[e,t,YM]),r}function JM(e,t,o){let n=gr[o],r=[],a=Mc(o)-t/2;return n.side==="left"?(vn.fromTranslation(r,[Wl,a,n.z+e/2]),vn.rotateY(r,r,Math.PI/2)):n.side==="right"?(vn.fromTranslation(r,[Vl,a,n.z-e/2]),vn.rotateY(r,r,-Math.PI/2)):n.side==="corridor"?vn.fromTranslation(r,[n.x-e/2,a,Yl]):(vn.fromTranslation(r,[7+e/2,a,kc]),vn.rotateY(r,r,Math.PI)),r}function e8(e,t,o){let n=gr[o],r=[],a=Mc(o)-t/2-V1-.38;return n.side==="left"?(vn.fromTranslation(r,[jM,a,n.z+e/2]),vn.rotateY(r,r,Math.PI/2)):n.side==="right"?(vn.fromTranslation(r,[UM,a,n.z-e/2]),vn.rotateY(r,r,-Math.PI/2)):n.side==="corridor"?vn.fromTranslation(r,[n.x-e/2,a,VM]):(vn.fromTranslation(r,[7+e/2,a,WM]),vn.rotateY(r,r,Math.PI)),vn.scale(r,r,[2,2,2]),r}function t8(e,t,o){let n=gr[o],r=Mc(o)-t/2-V1-.38;return n.side==="left"?[Wl+.55,r,n.z]:n.side==="right"?[Vl-.55,r,n.z]:n.side==="corridor"?[n.x,r,Yl+.55]:[7,r,kc-.55]}var Ul=.42;function Qh(e,t,o,n,r,a){return[t[0]*n,t[1]*n,t[2]*n,0,0,r,0,0,o[0]*a,o[1]*a,o[2]*a,0,e[0],e[1],e[2],1]}function o8(e,t,o){let n=gr[o],r,a,i;n.side==="left"?(r=[Wl,n.z],a=[0,0,1],i=[1,0,0]):n.side==="right"?(r=[Vl,n.z],a=[0,0,1],i=[-1,0,0]):n.side==="corridor"?(r=[n.x,Yl],a=[1,0,0],i=[0,0,1]):(r=[7,kc],a=[1,0,0],i=[0,0,-1]);let s=Mc(o)+t/2+V1+.3,c=Math.min(2.4,Math.max(.9,e*.55)),l=(p,m)=>[r[0]+i[0]*p,m,r[1]+i[2]*p],f=[.075,.062,.05],u=[{fixmodel:Qh(l(.014,s),a,i,.1,.13,.028),fixcol:f,fixglow:0},{fixmodel:Qh(l(Ul/2,s),a,i,.02,.02,Ul),fixcol:f,fixglow:0},{fixmodel:Qh(l(Ul,s),a,i,c,.034,.05),fixcol:f,fixglow:0},{fixmodel:Qh(l(Ul-.012,s-.019),a,i,c*.94,.006,.028),fixcol:f,fixglow:1}],h=l(Ul,s-.02);return{fixtures:u,light:{c:[h[0],h[1],h[2],1],d:[a[0],a[1],a[2],c/2]}}}oy.exports=(e,t)=>{let o=[],n=[],r=a=>{let i=a.image_id;if(!gr[i])return;let{width:s,height:c}=QM(a.aspect,gr[i]),l=o8(s,c,i);t&&t.lights&&i<t.lights.length&&(t.lights[i]=l.light),o.push({...a,fixtures:l.fixtures,side:gr[i].side,model:ZM(s,c,i),framemodel:JM(s,c,i),framesize:[s,c],textmodel:e8(s,c,i),text:a.textGen(s),width:s,height:c,title:a.title,description:a.description,medium:a.medium,slug:a.slug,visit:a.visit,size:a.size,plaquePosition:t8(s,c,i),paintingPosition:gr[i].side==="left"?[Wl+.05,Zh,gr[i].z]:gr[i].side==="right"?[Vl-.05,Zh,gr[i].z]:gr[i].side==="corridor"?[gr[i].x,Mc(i),Yl+.05]:[7,Zh,kc-.05],textGen:null})};return ty.fetch(e,gr.length,Kh,r,()=>{}),{update:()=>{n=o,n.forEach(a=>{ty.load(e,a,Kh)}),Kh="low",W1&&clearTimeout(W1),W1=setTimeout(()=>{Kh="high"},BM)},batch:()=>n,interactables:()=>n.map((a,i)=>({side:a.side,width:a.width,index:i,title:a.title,description:a.description,medium:a.medium,slug:a.slug,visit:a.visit,size:a.size,plaquePosition:a.plaquePosition,paintingPosition:a.paintingPosition}))}}});var sy=ye((Tz,iy)=>{"use strict";var n8=G1(),ry=Or(),ay=[[-.02,.125],[-.02,.15],[.035,.15],[.07,.12],[.07,.17],[.185,.17],[.185,.19],[.215,.19],[.26,.03]];function r8(){let e=[[0,0],[1,0],[1,1],[0,1]],t=[];ay.forEach(([n,r])=>{e.forEach(([a,i])=>t.push([a,i,n,r]))});let o=[];for(let n=0;n<ay.length-1;n++)for(let r=0;r<4;r++){let a=(r+1)%4,i=n*4+r,s=n*4+a,c=(n+1)*4+r,l=(n+1)*4+a;o.push(i,s,l,i,l,c)}return{verts:t,elems:o}}var a8=`#extension GL_OES_standard_derivatives : enable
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
}`,i8=`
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
}`;iy.exports=e=>{let t=n8.draw(e),o=e({frag:`#extension GL_OES_standard_derivatives : enable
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
	${rs().lanternGLSL()}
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
	}`,attributes:{pos:[0,0,1,1,0,1,0,1,1,1,1,1,0,0,0,1,0,0,0,1,0,1,1,0,-.1,-.1,0,1.1,-.1,0,-.1,1.1,0,1.1,1.1,0]},elements:[0,1,2,3,2,1,1,0,5,4,5,0,3,1,7,5,7,1,0,2,4,6,4,2,8,9,4,5,4,9,9,11,5,7,5,11,11,10,7,6,7,10,10,8,6,4,6,8],uniforms:{model:e.prop("model"),tex:e.prop("tex"),psize:e.prop("framesize"),canvasCm:(i,s)=>s.size?[s.size[1],s.size[0]]:[61,91],texel:1/(ry.isPhone?1024:2048),detail:()=>ry.post===0?0:1},blend:{enable:!0,func:{srcRGB:"src alpha",srcAlpha:"one minus src alpha",dstRGB:"one minus src alpha",dstAlpha:1},color:[0,0,0,0]}}),n=r8(),r=e({frag:a8,vert:i8,attributes:{prof:n.verts},elements:n.elems,uniforms:{model:e.prop("framemodel"),fsize:e.prop("framesize")},cull:{enable:!1},blend:{enable:!1}}),a=e({frag:`#extension GL_OES_standard_derivatives : enable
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
}`,attributes:{pos:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},elements:[0,1,2,0,2,3,4,5,6,4,6,7,0,1,5,0,5,4,2,3,7,2,7,6,0,3,7,0,7,4,1,2,6,1,6,5],uniforms:{model:e.prop("fixmodel"),fixcol:e.prop("fixcol"),fixglow:e.prop("fixglow")},cull:{enable:!1},blend:{enable:!1}});return function(i){o(i),r(i);let s=[];i.forEach(c=>{c.fixtures&&s.push(...c.fixtures)}),s.length&&a(s),t(i)}}});var Jh=ye((Az,cy)=>{"use strict";var zi=[-90,0,0],Y1=16,X1=27.5,K1=11.6;cy.exports={O:zi,W:Y1,L:X1,RIDGE:K1,BOX:[zi[0]-.8,0,zi[2]-11.5,zi[0]+Y1+.8,K1+.5,zi[2]+X1+.8],AIR_BOX:[zi[0],0,zi[2],zi[0]+Y1,K1,zi[2]+X1]}});var tu=ye((Lz,py)=>{"use strict";var{A:dr}=ca(),{C:Pn}=fr(),{DOOR:Sc}=ts(),tr=Li(),Ec=Jh(),hy=Pn.hallEnd+.35,uy={arch:[13.6,0,dr.zc-dr.arch.r-.3,14.4,dr.arch.spring+dr.arch.r+.3,dr.zc+dr.arch.r+.3],mouth:[13.3,0,Pn.z0-.3,14.3,8.2,Pn.z1+.3],stair:[-.5,0,tr.SURR.z0-.2,.5,tr.SURR.top+.3,tr.SURR.z1+.2],door:[Sc.x0-.4,0,-.5,Sc.x1+.4,Sc.top+.4,.5],windows:[15.6,.4,Pn.z1-.2,36.9,6.4,Pn.z1+.9],farDoor:[Pn.x1-.2,0,Pn.zc-Sc.r-.4,Pn.x1+.9,Sc.top+.4,Pn.zc+Sc.r+.4]},Ci={court:[dr.x0-.4,0,dr.z0-.3,dr.x1+.3,dr.domeTop+.5,dr.z1+.3],stair:[tr.C.x-tr.R-2.6,0,tr.C.z-tr.R-1.5,.5,15.6,tr.C.z+tr.R+1.5],street:[-60,-1,-140,74,60,.6],garden:[10,-1,Pn.z1,46,60,Pn.z1+110],florence:[Pn.x1,-1,Pn.zc-30,Pn.x1+80,60,Pn.zc+30],studio:Ec.BOX},s8=[[0,0,0,14,0,hy],[13.6,0,Pn.z0,Pn.x1+.4,0,Pn.z1],[dr.x0-.4,0,dr.z0,dr.x1,0,dr.z1],[tr.C.x-tr.R-2.6,0,tr.C.z-tr.R,.4,0,tr.C.z+tr.R],[Ec.BOX[0],0,Ec.BOX[2],Ec.BOX[3],0,Ec.BOX[5]]],c8={hall:{court:["arch"],stair:["stair"],street:["door"],garden:["mouth","windows"],florence:["mouth","farDoor"]},wing:{court:["mouth","arch"],stair:["mouth","stair"],street:["mouth","door"],garden:["windows"],florence:["farDoor"]},court:{stair:["arch","stair"],street:["arch","door"],garden:["arch","mouth","windows"],florence:["arch","mouth","farDoor"]},stair:{court:["stair","arch"],street:["stair","door"],garden:["stair","mouth","windows"],florence:["stair","mouth","farDoor"]}},Ql=new Float64Array(24),ja=[7,2,2],dy=0,Ri="out",eu=!0;try{/[?&]nocull\b/.test(location.search)&&(eu=!1)}catch(e){}var Xl={court:!0,stair:!0,street:!0,garden:!0,florence:!0,studio:!1},Kl={court:!0,stair:!0,street:!0,garden:!0,florence:!0,studio:!1},ly=!0;function l8(e){let t=s=>[e[s],e[4+s],e[8+s],e[12+s]],o=t(0),n=t(1),r=t(2),a=t(3),i=(s,c,l,f)=>{for(let u=0;u<4;u++)Ql[s*4+u]=c[u]+l*f[u]};i(0,a,1,o),i(1,a,-1,o),i(2,a,1,n),i(3,a,-1,n),i(4,a,1,r),i(5,a,-1,r)}function cs(e,t){if(!eu)return!0;let o=t?-e[4]:e[1],n=t?-e[1]:e[4];for(let r=0;r<6;r++){let a=Ql[r*4],i=Ql[r*4+1],s=Ql[r*4+2],c=Ql[r*4+3],l=a>0?e[3]:e[0],f=i>0?n:o,u=s>0?e[5]:e[2];if(a*l+i*f+s*u+c<0)return!1}return!0}var Q1=(e,t)=>ja[0]>e[0]-t&&ja[0]<e[3]+t&&ja[2]>e[2]-t&&ja[2]<e[5]+t;function f8(e){if(Q1(e,.6))return null;let t=1/0,o=-1/0;for(let n=0;n<4;n++){let r=(n&1?e[3]:e[0])-ja[0],a=(n&2?e[5]:e[2])-ja[2],i=Math.atan2(r,a)-dy;i-=Math.round(i/(2*Math.PI))*2*Math.PI,t=Math.min(t,i),o=Math.max(o,i)}return o-t>Math.PI?null:[t,o]}function fy(e,t,o){let n=-Math.PI,r=Math.PI,a=i=>{let s=f8(i);return s?(n=Math.max(n,s[0]-.03),r=Math.min(r,s[1]+.03),n<=r):!0};for(let i of e){let s=uy[i];if(!Q1(s,.6)&&(!cs(s,o)||!a(s)))return!1}return cs(t,o)&&a(t)}function h8(){let e=ja[0],t=ja[2],o=Ec.BOX;return e>o[0]&&e<o[3]&&t>o[2]&&t<o[5]?"studio":e<0&&t>tr.C.z-tr.R-1.5&&e>tr.C.x-tr.R-2.6?"stair":e>14.1&&t>dr.z0-.3&&t<dr.z1+.3&&e<dr.x1+.3?"court":e>13.9&&t>Pn.z0-.4&&t<Pn.z1+.1&&e<Pn.x1+.3?"wing":e>=0&&e<=14.1&&t>.3&&t<hy?"hall":"out"}var u8={PORTAL:uy,ROOM:Ci,update(e,t,o){let n=new Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let i=0;for(let s=0;s<4;s++)i+=t[s*4+a]*e[r*4+s];n[r*4+a]=i}l8(n),ja[0]=o[0],ja[1]=o[1],ja[2]=o[2],dy=Math.atan2(-e[2],-e[10]),Ri=h8();for(let r in Ci){if(r==="studio"||Ri==="studio"){Xl[r]=Kl[r]=r==="studio"&&Ri==="studio";continue}if(!eu||Ri==="out"||Ri===r||Q1(Ci[r],.3))Xl[r]=cs(Ci[r],!1)||Ri===r,Kl[r]=cs(Ci[r],!0)||Ri===r;else{let a=c8[Ri][r];Xl[r]=a?fy(a,Ci[r],!1):cs(Ci[r],!1),Kl[r]=a?fy(a,Ci[r],!0):cs(Ci[r],!0)}}ly=!eu||s8.some(r=>cs(r,!1))},get zone(){return Ri},room(e,t){return t?Kl[e]:Xl[e]},box(e,t,o){return o&&!(t?Kl[o]:Xl[o])?!1:cs(e,t)},get floor(){return ly}};py.exports=u8});var vy=ye((zz,my)=>{"use strict";var d8=F1(),p8=tu();function m8(e){let t=new DataView(e);if(String.fromCharCode(t.getUint8(0),t.getUint8(1),t.getUint8(2),t.getUint8(3))!=="STAT")throw new Error("Not a statue file");let n=t.getUint32(4,!0),r=t.getUint32(8,!0),a=[],i=[];for(let u=0;u<3;u++)a.push(t.getFloat32(12+u*4,!0)),i.push(t.getFloat32(24+u*4,!0));let s=36,c=new Uint16Array(e,s,n*3);s+=n*6;let l=new Uint16Array(e,s,r);s+=r*2;let f=new Int8Array(e,s,n*3);return{nV:n,nI:r,mn:a,sz:i,pos:c,idx:l,nrm:f}}my.exports=(e,t)=>{let o=[],n=[],r=[],a=[],i=null,s=t.statues.length,c=[],l=(u,h)=>{let p=o.length/3,m=h.height*.75,d=h.base!==void 0?h.base:t.pedestalTop;c.push({offset:a.length,count:u.nI,box:[h.x-m,d-.1,h.z-m,h.x+m,d+h.height+.2,h.z+m]});let v=h.height,g=Math.cos(h.yaw),y=Math.sin(h.yaw),b=h.base!==void 0?h.base:t.pedestalTop;for(let k=0;k<u.nV;k++){let w=(u.mn[0]+u.pos[k*3]/65535*u.sz[0])*v,_=(u.mn[1]+u.pos[k*3+1]/65535*u.sz[1])*v,E=(u.mn[2]+u.pos[k*3+2]/65535*u.sz[2])*v;o.push(h.x+g*w+y*E,b+_,h.z-y*w+g*E);let F=u.nrm[k*3]/127,N=u.nrm[k*3+1]/127,H=u.nrm[k*3+2]/127;n.push(g*F+y*H,N,-y*F+g*H),r.push(h.mat||1,0,0)}for(let k=0;k<u.nI;k++)a.push(p+u.idx[k])},f=()=>{a.length!==0&&(i=d8(e,{position:o,normal:n,mat:r,elements:a,lights:t.lights,get viewer(){return t.viewer}},!1,!0))};return t.statues.forEach(u=>{fetch("res/"+u.file).then(h=>{if(!h.ok)throw new Error("Could not load "+u.file);return h.arrayBuffer()}).then(h=>l(m8(h),u)).catch(h=>console.error(h)).then(()=>{--s===0&&f()})}),function(u){if(!i)return;let h=!!(u&&u.reflected),p=c.filter(m=>p8.box(m.box,h));p.length&&i(p)}}});var Ty=ye((Cz,J1)=>{"use strict";var v8=Ys(),jn=1.29032,n0=[9.2968,2,5.9],g8=[[.767398,.00185,-.10827],[.010515,.769952,.087681],[-.107774,.08829,-.762374]],ou=2147.64,gy=725,xy=1288,yy=1450,by=2576,Zr=-5.197,a0=3.865,ls=10.135,i0=-14.679,Zl=-30.229,Jl=7.232,wy=-45.713,Tc=17.1*jn,r0=16.6*jn,ef=16.6*jn,_y=[6.9,17.1],nu=[2.95,16.6],x8=1.6,y8=0,b8=1,ky=2,Z1=3,My=4,Sy=5,w8=6;function _8(){let e=[],t=[],o=[],n=[],r=v8.createBuilder(e,t,o,n),a=(l,f,u,h,p,m,d=1,v=1)=>{let g=[];for(let y=0;y<=d;y++){let b=[];for(let k=0;k<=v;k++){let w=[l[0]+f[0]*y/d+u[0]*k/v,l[1]+f[1]*y/d+u[1]*k/v,l[2]+f[2]*y/d+u[2]*k/v],_=m(w);b.push(r.vert(w,h,[p,_[0],_[1]]))}g.push(b)}for(let y=0;y<d;y++)for(let b=0;b<v;b++)r.tri(g[y][b],g[y+1][b],g[y][b+1]),r.tri(g[y+1][b],g[y+1][b+1],g[y][b+1])},i=l=>f=>[(n0[2]-f[2])/jn-l,f[1]/jn];a([-60,0,-.36],[130,0,0],[0,0,-140],[0,1,0],y8,l=>[l[0]/jn,l[2]/jn],13,14),a([a0,0,Zr],[0,0,i0-Zr],[0,Tc,0],[1,0,0],b8,i(8.6),6,6),a([-40,0,Zr],[a0+40,0,0],[0,Tc,0],[0,0,1],ky,l=>[(a0-l[0])/jn,l[1]/jn],8,4),a([-40,0,-.36],[0,0,Zr+.36],[0,Tc,0],[1,0,0],ky,l=>[-l[2]/jn,l[1]/jn]),a([ls,0,-80],[0,0,Zr+80],[0,r0,0],[-1,0,0],My,i(8.6),12,6),a([ls,0,Zr],[60,0,0],[0,r0,0],[0,0,1],Sy,l=>[(l[0]-ls)/jn,l[1]/jn],8,4),a([70,0,Zr],[0,0,-.36-Zr],[0,r0,0],[-1,0,0],Sy,l=>[-l[2]/jn,l[1]/jn]);let s=l=>[(l[0]-n0[0])/jn+4.18,l[1]/jn];a([-20,0,Zl],[Jl+20,0,0],[0,ef,0],[0,0,1],Z1,s,8,6),a([Jl,0,Zl],[0,0,wy-Zl],[0,ef,0],[1,0,0],Z1,i(28),4,4),a([Jl,0,wy],[ls-Jl,0,0],[0,r0,0],[0,0,1],My,l=>[(l[0]-n0[0])/jn,l[1]/jn],2,4),a([-20,0,i0],[0,0,Zl-i0],[0,ef,0],[1,0,0],Z1,i(16),4,4);let c=(l,f,u,h)=>a(l,f,u,h,w8,()=>[0,0],4,4);return c([-300,-20,-300],[600,0,0],[0,320,0],[0,0,1]),c([-300,300,-300],[600,0,0],[0,0,300],[0,-1,0]),c([-300,-20,0],[0,0,-300],[0,320,0],[1,0,0]),c([300,-20,-300],[0,0,300],[0,320,0],[-1,0,0]),{position:e,normal:t,elements:o,attr:n}}function o0(e,t,o,n){let r=e.texture({data:[[n]],...o,min:"linear",mag:"linear"});return fetch(t).then(a=>{if(!a.ok)throw new Error("Could not load "+t);return a.blob()}).then(a=>createImageBitmap(a)).then(a=>{r({data:a,...o,min:"mipmap",mipmap:"nice",mag:"linear"})}).catch(a=>console.error(a)),r}var Ua=e=>"vec3("+e.map(t=>t.toFixed(4)).join(", ")+")",k8=[[[-.35,0,-.35],[14.35,9.2,50]],[[-40,0,i0],[a0,Tc,Zr]],[[ls,0,-80],[70,r0,Zr]],[[-20,0,-80],[Jl,ef,Zl]],[[-40,0,-80],[-20,ef,i0]]],M8=k8.map(e=>`if (hitBox(ro, rd, ${Ua(e[0])}, ${Ua(e[1])}, 1e4) ) return 0.0;`).join(`
		`),Ey="mat3("+[0,1,2].map(e=>[0,1,2].map(t=>g8[t][e].toFixed(6)).join(", ")).join(", ")+")",S8=`
precision highp float;

uniform sampler2D photo, photoNight, photoMask, pinkTex, yellowTex, creamTex, cobbleTex;
uniform float time;
uniform float night;   // 0 by day, 1 at night

varying vec3 v_pos;
varying vec3 v_normal;
varying vec3 v_attr;
varying vec3 v_eye;

const vec3 SUN = ${Ua([-.25,.4,.88].map(e=>e/Math.hypot(-.25,.4,.88)))};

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
	${M8}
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
	vec3 ro = ${Ua(n0)};
	vec3 rd = p - ro;
	if (hitBox(ro, rd, ${Ua([-40,0,i0])}, ${Ua([a0-.02,Tc,Zr])}, 0.995)) return false;
	if (hitBox(ro, rd, ${Ua([ls+.02,0,-80])}, ${Ua([70,r0,Zr])}, 0.995)) return false;
	return true;
}

// is this point sky in the photo? (only meaningful inside the photo)
bool photoSky(vec3 p) {
	vec3 pc = ${Ey} * (p - ${Ua(n0)});
	if (pc.z < 0.2) return false;
	vec2 uv = vec2(
		(${gy.toFixed(2)} + ${ou.toFixed(3)} * pc.x / pc.z) / ${yy.toFixed(1)},
		(${xy.toFixed(2)} - ${ou.toFixed(3)} * pc.y / pc.z) / ${by.toFixed(1)}
	);
	if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return false;
	return texture2D(photoMask, uv).r < 0.5;
}

// photo colour and how much to trust it (0..1)
vec4 photoAt(vec3 p, vec3 n, vec3 eye) {
	vec3 pc = ${Ey} * (p - ${Ua(n0)});
	if (pc.z < 0.2) return vec4(0.0);
	vec2 uv = vec2(
		(${gy.toFixed(2)} + ${ou.toFixed(3)} * pc.x / pc.z) / ${yy.toFixed(1)},
		(${xy.toFixed(2)} - ${ou.toFixed(3)} * pc.y / pc.z) / ${by.toFixed(1)}
	);
	vec2 e = min(uv, 1.0 - uv);
	float w = smoothstep(0.002, 0.02, min(e.x, e.y));
	if (w <= 0.0) return vec4(0.0);
	w *= smoothstep(0.35, 0.75, texture2D(photoMask, uv).r);
	if (w <= 0.0) return vec4(0.0);
	if (!photoSees(p)) return vec4(0.0);
	// if we see this surface much more square-on than the photo did,
	// the photo would look smeared: hand over to the painted facade
	float camCos = abs(dot(normalize(p - ${Ua(n0)}), n));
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
		base = texture2D(cobbleTex, fuv / ${x8.toFixed(2)}).rgb;
	} else if (kind < 2.5) {
		base = texture2D(pinkTex, vec2(fuv.x / ${_y[0].toFixed(2)}, 1.0 - fuv.y / ${_y[1].toFixed(2)})).rgb;
	} else if (kind < 3.5) {
		base = texture2D(yellowTex, vec2(fuv.x / ${nu[0].toFixed(2)}, 1.0 - fuv.y / ${nu[1].toFixed(2)})).rgb;
	} else {
		base = texture2D(creamTex, vec2(fuv.x / ${nu[0].toFixed(2)}, 1.0 - fuv.y / ${nu[1].toFixed(2)})).rgb;
	}

	// ---------- the photograph, where it can be trusted ----------
	bool projectable = kind < 0.5 || (kind > 0.5 && kind < 1.5) || (kind > 2.5 && kind < 4.5);
	if (kind < 0.5) {
		// the photo only shows ground inside the alley, or beyond its corners
		bool inAlley = v_pos.x > ${(a0-.05).toFixed(3)} && v_pos.x < ${(ls+.05).toFixed(3)};
		projectable = inAlley || v_pos.z < ${i0.toFixed(3)};
		projectable = projectable && v_pos.z < ${(Zr+4.5).toFixed(3)};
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
}`,E8=`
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
}`,T8=hr();J1.exports=e=>{let t=_8(),o={wrapS:"clamp",wrapT:"clamp",flipY:!1},n={wrapS:"mirror",wrapT:"clamp",flipY:!1},r={wrapS:"repeat",wrapT:"repeat",flipY:!1},a=o0(e,"res/street/photo.jpg",o,[190,160,120]),i=o0(e,"res/street/photo_night.jpg",o,[12,14,22]),s=o0(e,"res/street/photo_mask.png",o,[255,255,255]),c=o0(e,"res/street/facade_pink.jpg",n,[200,150,135]),l=o0(e,"res/street/facade_yellow.jpg",n,[225,180,95]),f=o0(e,"res/street/facade_cream.jpg",n,[215,200,175]),u=o0(e,"res/street/cobbles.jpg",r,[95,95,95]),h=Date.now(),p=e({frag:S8,vert:E8,attributes:{position:t.position,normal:t.normal,attr:t.attr},elements:new Uint32Array(t.elements),uniforms:{photo:a,photoMask:s,pinkTex:c,yellowTex:l,creamTex:f,cobbleTex:u,photoNight:i,night:()=>T8.night,time:()=>(Date.now()-h)/1e3}});return function(){p()}};J1.exports.layout={MOUTH_Z:Zr,PINK_X:a0,RIGHT_X:ls,PINK_H:Tc,CREAM_H:r0,S:jn}});var zy=ye((Rz,Ly)=>{"use strict";var A8=hr().GLSL,{glassPanes:L8}=ts(),Ay=fr();function z8(){let e=[],t=[],o=(n,r)=>{for(let a of n)e.push(a),t.push(r)};return o(L8(),[0,0,1]),o(Ay.windowGlass(),[0,0,1]),o(Ay.farDoorGlass(),[1,0,0]),{position:e,normal:t}}Ly.exports=e=>{let t=z8(),o=e({frag:`
		precision highp float;
		${A8}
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
		}`,attributes:{position:t.position,normal:t.normal},count:t.position.length,cull:{enable:!1},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"zero",dstAlpha:"one"}}});return function(){o()}}});var Vy=ye((Nz,rp)=>{"use strict";var Iy=hr().GLSL,C8=Ys(),ep=Or(),{wallWithHoles:R8,C:us}=fr(),pt=.28,oe={westBack:14.4,westCol:15-pt,eastCol:37.4+pt,eastBack:41.8,south:us.z1+.7,northCol:us.z1+.7+16,northBack:us.z1+.7+19,cx:(15+37.4)/2,cz:(us.z1+.7+us.z1+.7+16-pt)/2},Oo={x0:oe.westCol+pt,x1:oe.eastCol-pt,z0:oe.south,z1:oe.northCol-pt},Mr=3.3,nf=.92,ds=5.6,Cy=6,Sa=11.9,hs=9.6,fo={x0:oe.cx-2.9,x1:oe.cx+2.9,top:14.4},fu=7,Fy=4,op=(oe.eastCol-oe.westCol)/fu,N8=(oe.northCol-oe.south)/Fy,Dy=3,af=.26,f0=1.4,c0=1.1,au=3,li=(()=>{let e=[.3,.82,-.49],t=Math.hypot(...e);return e.map(o=>o/t)})(),Je={GROUND:0,BRICK:1,STONE:2,MARBLE:3,HEDGE:4,POT:5,ROOF:6,SHUTTER:7,PANE:8,PLASTER:9,BARK:10,IRON:11,SKY:12,LEAD:13,FARBRICK:14,DARK:15,SOIL:16},fi=[],Gy=(e,t,o)=>[oe.cx+e,t,oe.cz+o],iu=Gy(-5.9,0,3.4),ps=.85,fs={c:[iu[0],4.6*ps+.5,iu[2]],r:[5*ps,3.6*ps,4.5*ps]},qy=[{d:[0,4.4,0],r:[3.9,2.6,3.6],n:230},{d:[-2.7,4,-1.2],r:[2.6,2.1,2.4],n:105},{d:[2.7,4.5,-1.6],r:[2.5,2.2,2.3],n:105},{d:[.8,6.9,.8],r:[2.6,2,2.5],n:105},{d:[-1.6,6.1,2],r:[2.2,1.9,2],n:80},{d:[2.3,3.4,1.8],r:[2,1.5,1.9],n:60}].map(e=>({c:[iu[0]+e.d[0]*ps,e.d[1]*ps+.5,iu[2]+e.d[2]*ps],r:e.r.map(t=>t*ps),n:e.n}));for(let e of qy)fi.push({...e,cell:0,leaf:[.5,.7,.46],bloom:[1,1,1],size:[.95,1.35],magnolia:1,shadow:1});var P8=[3.6,6.3,9];for(let e of P8){let t=8.6+e%1.7*.6;fi.push({c:Gy(e,t/2+.5,5.2),r:[.9,t/2,.9],cell:1,leaf:[.5,.64,.5],bloom:[1,1,1],n:180,size:[.72,.98],spindle:1,shadow:1})}var O8=[{d:[-8.4,-4],bloom:[1,.62,.78]},{d:[-3.6,-4.6],bloom:[1,.98,.94]},{d:[3.8,-4.3],bloom:[1,.98,.94]},{d:[8.5,-4],bloom:[1,.58,.72]}].map(e=>({x:oe.cx+e.d[0],z:oe.cz+e.d[1],bloom:e.bloom}));for(let e of O8)fi.push({c:[e.x,.95,e.z],r:[1.25,.95,1.1],cell:3,leaf:[.7,.86,.58],bloom:e.bloom,n:80,size:[.55,.8],shadow:1});var np=[45,135,225,315].map(e=>{let t=e*Math.PI/180;return[oe.cx+Math.cos(t)*2.3,oe.cz+Math.sin(t)*2.3]});for(let[e,t]of np)fi.push({c:[e,1.85,t],r:[.62,.55,.62],cell:3,leaf:[.78,.95,.55],bloom:[1.25,1,.25],n:36,size:[.32,.42],shadow:1});var $y=[];{let e=(o,n,r,a,i,s)=>{let c=Math.hypot(r-o,a-n),l=Math.floor(c/.9);for(let f=0;f<=l;f++){let u=f/l,h=o+(r-o)*u,p=n+(a-n)*u;i!==void 0&&Math.abs((r!==o?h:p)-i)<s||$y.push([h,p])}};e(Oo.x0+.45,Oo.z0+1.2,Oo.x0+.45,Oo.z1-.45,oe.cz,1),e(Oo.x1-.45,Oo.z0+1.2,Oo.x1-.45,Oo.z1-.45,oe.cz,1),e(Oo.x0+.45,Oo.z1-.45,Oo.x1-.45,Oo.z1-.45,oe.cx,1.9)}var I8=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],su=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Lc(e,t,o,n,r,a,i){let s=e.vert(t,a,i),c=e.vert(o,a,i),l=e.vert(n,a,i),f=e.vert(r,a,i);e.tri(s,c,l),e.tri(s,l,f)}function Un(e,t,o,n,r,a,i,s){e.box(Math.min(t,r),Math.min(o,a),Math.min(n,i),Math.max(t,r),Math.max(o,a),Math.max(n,i),[s,0,0])}function F8(e,t,o){return{vert:(n,r,a)=>e.vert(t(n),o(r),a),tri:e.tri}}var D8={north:[e=>[e[0],e[1],oe.northCol-e[2]],e=>[e[0],e[1],-e[2]]],west:[e=>[oe.westCol+e[2],e[1],e[0]],e=>[e[2],e[1],e[0]]],east:[e=>[oe.eastCol-e[2],e[1],e[0]],e=>[-e[2],e[1],e[0]]]};function Hy(e,t,o,n,r){let a=[];for(let i=0;i<o;i++){let s=e+i*t+(i===0?n:.02),c=e+(i+1)*t-(i===o-1?r:.02);a.push([s,c,e+(i+.5)*t])}return a}var G8=Hy(oe.westCol,op,fu,pt+af,pt+af),Ry=Hy(oe.south,N8,Fy,.32,pt+af),Ac=[oe.cx-32.35,oe.northCol-77],q8=Array.from({length:fu-1},(e,t)=>oe.westCol+(t+1)*op),By=e=>(e[1]-e[0])/2-.2,rf=e=>(e[0]+e[1])/2;function $8(e,t){let o=rf(e),n=By(e);return{u0:e[0],u1:e[1],bottom:t?0:nf,head:r=>{let a=Math.abs(r-o);return a<n?Mr+Math.sqrt(n*n-a*a):Mr},step:.05}}function H8(e,t,o){return{u0:e-o,u1:e+o,bot:n=>t-Math.sqrt(Math.max(0,o*o-(n-e)*(n-e))),head:n=>t+Math.sqrt(Math.max(0,o*o-(n-e)*(n-e))),step:.04,mat:[Je.STONE,0,0]}}function B8(e,t,o,n){return{u0:e-t/2,u1:e+t/2,bottom:o,head:()=>n,step:.5,mat:[Je.STONE,0,0]}}function Ny(e,t,o){let[n,r]=D8[t],a=F8(e,n,r),i=[];o.arches.forEach((f,u)=>i.push($8(f,u===o.open)));let s=[];for(let f of o.bays||o.arches){let u=rf(f);o.oculi&&i.push(H8(u,6.85,.3)),s.push({c:u,y0:o.win[0],y1:o.win[1],w:1.05})}for(let f of o.extraWindows||[])s.push(f);for(let f of s)i.push(B8(f.c,f.w,f.y0,f.y1));for(let f of o.extraHoles||[])i.push(f);R8(a,{u0:o.u0,u1:o.u1,w0:-pt,w1:pt,top:o.top,holes:i,mat:[Je.BRICK,0,0],revealMat:[Je.BRICK,0,0],noEnds:o.noEnds,cuts:o.cuts,topStep:.25});let c=(f,u,h,p,m,d,v)=>{let g=n([f,u,h]),y=n([p,m,d]);Un(e,g[0],g[1],g[2],y[0],y[1],y[2],v)},l=(f,u,h,p,m,d)=>Lc(a,f,u,h,p,m,[d,0,0]);for(let f of o.arches){let u=rf(f),h=By(f),p=28;for(let m of[pt,-pt]){let d=m>0?1:-1,v=m+d*.025;for(let g=0;g<p;g++){let y=Math.PI*g/p,b=Math.PI*(g+1)/p,k=(A,q)=>[u+Math.cos(A)*q,Mr+Math.sin(A)*q],w=k(y,h),_=k(b,h),E=k(y,h+.26),F=k(b,h+.26);l([w[0],w[1],v],[_[0],_[1],v],[F[0],F[1],v],[E[0],E[1],v],[0,0,d],Je.STONE);let N=Math.cos((y+b)/2),H=Math.sin((y+b)/2);l([E[0],E[1],m],[F[0],F[1],m],[F[0],F[1],v],[E[0],E[1],v],[N,H,0],Je.STONE)}}}if(o.arches.forEach((f,u)=>{u!==o.open&&c(f[0]-.02,nf,-pt-.05,f[1]+.02,nf+.09,pt+.05,Je.STONE)}),c(o.u0,Cy,-pt,o.u1,Cy+.18,pt+.09,Je.STONE),c(o.u0,o.win[0]-.12,pt-.01,o.u1,o.win[0],pt+.06,Je.STONE),o.cornice)for(let[f,u,h]of o.cornice)c(f,h-.22,pt-.01,u,h,pt+.16,Je.STONE),c(f,h,pt-.01,u,h+.16,pt+.42,Je.STONE);for(let{c:f,y0:u,y1:h,w:p,door:m}of s){let d=p/2;if(l([f-d-.01,u,.06],[f+d+.01,u,.06],[f+d+.01,h,.06],[f-d-.01,h,.06],[0,0,1],m?Je.DARK:Je.PANE),m){c(f-d-.16,0,pt-.01,f-d,h+.16,pt+.07,Je.STONE),c(f+d,0,pt-.01,f+d+.16,h+.16,pt+.07,Je.STONE),c(f-d-.16,h,pt-.01,f+d+.16,h+.2,pt+.09,Je.STONE),c(f-d,0,.07,f+d,h-.02,.12,Je.SHUTTER),c(f-.012,0,.12,f+.012,h-.02,.14,Je.DARK);continue}for(let v of[-1,1]){let g=f+v*d;c(g+v*.02,u+.02,pt+.02,g+v*(d+.025),h-.02,pt+.06,Je.SHUTTER)}c(f-d-.09,h,pt-.01,f+d+.09,h+.16,pt+.05,Je.STONE),c(f-d-.09,u-.1,pt-.01,f+d+.09,u,pt+.09,Je.STONE),c(f-.015,u,.06,f+.015,h,.09,Je.SHUTTER),c(f-d,(u+h)/2-.015,.06,f+d,(u+h)/2+.015,.09,Je.SHUTTER)}if(o.oculi)for(let f of o.bays||o.arches){let u=rf(f);l([u-.31,6.54,0],[u+.31,6.54,0],[u+.31,7.16,0],[u-.31,7.16,0],[0,0,1],Je.DARK)}for(let f of o.cols){let u=nf+.09,h=n([f,0,0]);Un(e,h[0]-.24,u,h[2]-.24,h[0]+.24,u+.12,h[2]+.24,Je.MARBLE),e.lathe([[.23,u+.12,1],[.24,u+.17],[.2,u+.24],[.215,u+.28],[.17,u+.34,1],[.165,u+.6],[.155,Mr-.5],[.15,Mr-.38,1],[.175,Mr-.34,1],[.17,Mr-.3],[.2,Mr-.22],[.27,Mr-.15],[.29,Mr-.12,1]],h[0],h[2],18,{mat:()=>[Je.MARBLE,0,0]}),Un(e,h[0]-.29,Mr-.12,h[2]-.29,h[0]+.29,Mr+.01,h[2]+.29,Je.STONE)}o.walk&&o.walk(e)}function j8(e){let t=[-1,0,1].map(r=>{let a=oe.cx+r*1.7;return{u0:a-.6,u1:a+.6,bottom:11,head:i=>12.9+Math.sqrt(Math.max(0,.36-(i-a)*(i-a))),step:.04,mat:[Je.STONE,0,0]}});Ny(e,"north",{u0:oe.westCol-pt,u1:oe.eastCol+pt,top:r=>r>fo.x0+1e-6&&r<fo.x1-1e-6?fo.top:Sa,cuts:[fo.x0,fo.x0+1e-5,fo.x1-1e-5,fo.x1],arches:G8,open:Dy,cols:q8,oculi:!0,win:[8,9.9],extraHoles:t,cornice:[[oe.westCol-pt-3.3,fo.x0,Sa],[fo.x1,oe.eastCol+pt+3.3,Sa],[fo.x0-.2,fo.x1+.2,fo.top]],walk:r=>{Un(r,Oo.x0,ds,oe.northCol+pt,Oo.x1,ds+.2,oe.northBack,Je.PLASTER),Un(r,Oo.x0,0,oe.northBack,Oo.x1,ds,oe.northBack+.3,Je.PLASTER);for(let a of[oe.cx-7.2,oe.cx,oe.cx+7.2])Lc(r,[a-.8,0,oe.northBack-.01],[a+.8,0,oe.northBack-.01],[a+.8,2.9,oe.northBack-.01],[a-.8,2.9,oe.northBack-.01],[0,0,-1],[Je.DARK,0,0]),Un(r,a-.98,0,oe.northBack-.06,a+.98,3.12,oe.northBack,Je.STONE),Lc(r,[a-.8,0,oe.northBack-.07],[a+.8,0,oe.northBack-.07],[a+.8,2.9,oe.northBack-.07],[a-.8,2.9,oe.northBack-.07],[0,0,-1],[Je.DARK,0,0])}}),Lc(e,[fo.x0,11,oe.northCol+.2],[fo.x1,11,oe.northCol+.2],[fo.x1,13.6,oe.northCol+.2],[fo.x0,13.6,oe.northCol+.2],[0,0,-1],[Je.DARK,0,0]),Un(e,fo.x0+.3,10.88,oe.northCol-pt-.06,fo.x1-.3,11,oe.northCol-pt+.1,Je.STONE),Un(e,oe.westBack,ds+.2,oe.northBack,oe.eastBack,Sa,oe.northBack+3.4,Je.BRICK),Un(e,oe.westBack,hs,oe.northCol-pt,oe.westCol-pt,Sa,oe.northCol+pt,Je.BRICK),Un(e,oe.eastCol+pt,hs,oe.northCol-pt,oe.eastBack,Sa,oe.northCol+pt,Je.BRICK),Un(e,oe.westBack,ds+.2,oe.northCol+pt+.12,oe.eastBack,Sa,oe.northBack,Je.BRICK),tf(e,[oe.westBack-.5,Sa+.16,oe.northCol-pt-.42],[fo.x0-oe.westBack+.5,0,0],[0,2.6,4.4],Je.ROOF),tf(e,[fo.x1,Sa+.16,oe.northCol-pt-.42],[oe.eastBack+.5-fo.x1,0,0],[0,2.6,4.4],Je.ROOF),tf(e,[fo.x0-.3,fo.top+.16,oe.northCol-pt-.42],[fo.x1-fo.x0+.6,0,0],[0,1.4,3],Je.ROOF),Py(e,[fo.x0-.3,fo.top+.16,oe.northCol-pt-.42],[fo.x0-.3,fo.top+1.56,oe.northCol-pt+2.58],[fo.x0-.3,fo.top+.16,oe.northCol-pt+2.58],[-1,0,0],Je.BRICK),Py(e,[fo.x1+.3,fo.top+.16,oe.northCol-pt-.42],[fo.x1+.3,fo.top+1.56,oe.northCol-pt+2.58],[fo.x1+.3,fo.top+.16,oe.northCol-pt+2.58],[1,0,0],Je.BRICK),Un(e,fo.x0,Sa,oe.northCol+pt,fo.x1,fo.top,oe.northCol+2.6,Je.BRICK);for(let[r,a]of[[oe.cx-9.8,oe.northBack+.6],[oe.cx+9.4,oe.northBack+.4],[oe.cx-4.6,oe.northBack+1]])Un(e,r-.4,12.5,a-.4,r+.4,15.4,a+.4,Je.BRICK),Un(e,r-.52,15.4,a-.52,r+.52,15.62,a+.52,Je.STONE);let o=(r,a,i)=>{let s=r==="west"?-1:1,c=[];Ry.forEach((u,h)=>{let p=rf(u);h===1?c.push({c:p,y0:0,y1:2.9,w:1.4,door:!0}):c.push({c:p,y0:1,y1:2.75,w:1.05}),c.push({c:p,y0:3.85,y1:5.45,w:1.05})}),Ny(e,r,{u0:oe.south,u1:oe.northCol-pt,top:()=>hs,arches:[],bays:Ry,cols:[],win:[7.45,8.85],extraWindows:c,noEnds:!0,cornice:[[oe.south,oe.northCol-pt,hs]]}),Un(e,a,0,oe.south,i+s*(pt+.12),hs,oe.northBack+.3,Je.BRICK);let l=i-s*pt;Un(e,l,0,oe.south,l-s*.06,.55,oe.northCol-pt,Je.STONE);let f=i-s*(pt+.42);tf(e,[f,hs+.16,oe.south],[0,0,oe.northCol-pt-oe.south],[a-f+s*.4,1.9,0],Je.ROOF)};o("west",oe.westBack,oe.westCol),o("east",oe.eastBack,oe.eastCol);let n=us.x1+.7;Un(e,13.65,7.4,oe.south-.02,n,7.62,oe.south+.14,Je.STONE),Un(e,13.65,10.4,oe.south-.02,n,10.6,oe.south+.38,Je.STONE),tf(e,[13.65,10.6,oe.south+.38],[n-13.65,0,0],[0,2.2,-5],Je.ROOF)}function Py(e,t,o,n,r,a){let i=[a,0,0];e.tri(e.vert(t,r,i),e.vert(o,r,i),e.vert(n,r,i))}function tf(e,t,o,n,r){let a=su([o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]]),i=a[1]<0?a.map(l=>-l):a,s=(l,f)=>[t[0]+o[0]*l+n[0]*f,t[1]+o[1]*l+n[1]*f,t[2]+o[2]*l+n[2]*f];Lc(e,s(0,0),s(1,0),s(1,1),s(0,1),i,[r,0,0]);let c=.08;Lc(e,s(0,0),s(1,0),[s(1,0)[0],s(1,0)[1]-c,s(1,0)[2]],[s(0,0)[0],s(0,0)[1]-c,s(0,0)[2]],su([-n[0],0,-n[2]]),[r,0,0])}function U8(e){let t=oe.westBack,o=oe.eastBack,n=oe.south,r=oe.northBack,a=36,i=22,s=[];for(let c=0;c<=a;c++){s.push([]);for(let l=0;l<=i;l++){let f=[t+(o-t)*c/a,0,n+(r-n)*l/i];s[c].push(e.vert(f,[0,1,0],[Je.GROUND,0,0]))}}for(let c=0;c<a;c++)for(let l=0;l<i;l++)e.tri(s[c][l],s[c+1][l],s[c+1][l+1]),e.tri(s[c][l],s[c+1][l+1],s[c][l+1])}var of=.46,l0=.58,s0=[[-.5,0],[-.52,.45],[-.46,.78],[-.3,.95],[0,1],[.3,.95],[.46,.78],[.52,.45],[.5,0]];function W8(e,t,o){let n=c0+o,r=(e>0?Oo.x1-oe.cx:oe.cx-Oo.x0)-f0-o,a=c0+o,i=(t>0?Oo.z1-oe.cz:oe.cz-Oo.z0)-f0-o,s=au+o,c=Math.sqrt(s*s-n*n),l=Math.sqrt(s*s-a*a),f=[[n,c],[n,i],[r,i],[r,a],[l,a]],u=Math.atan2(a,l),h=Math.atan2(c,n);for(let p=1;p<10;p++){let m=u+(h-u)*p/10;f.push([Math.cos(m)*s,Math.sin(m)*s])}return f.map(([p,m])=>[oe.cx+e*p,oe.cz+t*m])}function V8(e,t,o){let n=o[0]-t[0],r=o[1]-t[1],a=Math.hypot(n,r),i=n/a,s=r/a,c=-s,l=i,f=of*.5,u=-f,h=a+f,p=[],m=Math.max(1,Math.ceil((h-u)/1));for(let d=0;d<=m;d++){let v=u+(h-u)*d/m,g=[];for(let y=0;y<s0.length;y++){let[b,k]=s0[y],w=Math.min(s0.length-2,y),_=s0[Math.max(0,y-1)],E=s0[Math.min(s0.length-1,y+1)],F=(E[0]-_[0])*of,H=(E[1]-_[1])*l0,A=-F,q=Math.hypot(H,A)||1,O=[t[0]+i*v+c*b*of,k*l0,t[1]+s*v+l*b*of],B=[c*(-H/q),-A/q,l*(-H/q)];g.push(e.vert(O,B[1]<-.2?[c*Math.sign(b),.3,l*Math.sign(b)]:B,[Je.HEDGE,0,0]))}p.push(g)}for(let d=0;d<m;d++)for(let v=0;v<s0.length-1;v++)e.tri(p[d][v],p[d+1][v],p[d+1][v+1]),e.tri(p[d][v],p[d+1][v+1],p[d][v+1]);for(let[d,v]of[[0,-1],[m,1]]){let g=p[d],y=e.vert([t[0]+i*(d?h:u),l0*.5,t[1]+s*(d?h:u)],[i*v,0,s*v],[Je.HEDGE,0,0]);for(let b=0;b<g.length-1;b++)e.tri(y,g[b],g[b+1])}}function Y8(e){for(let t of[-1,1])for(let o of[-1,1]){let n=W8(t,o,.3);for(let r=0;r<n.length;r++)V8(e,n[r],n[(r+1)%n.length])}}function X8(e){let t=oe.cx,o=oe.cz,n=()=>[Je.STONE,0,0];e.lathe([[1.45,0,1],[1.45,.14,1],[1.12,.14,1],[1.12,.3,1],[0,.3]],t,o,8,{mat:n}),e.lathe([[.76,.3,1],[.8,.38,1],[.74,.44],[.76,.7],[.82,.9],[.8,1.02,1],[.88,1.06,1],[.88,1.18,1],[.6,1.18,1],[.6,.98]],t,o,24,{mat:n}),e.lathe([[.6,.98,1],[0,.98]],t,o,16,{mat:()=>[Je.DARK,0,0]});let r={mat:()=>[Je.IRON,0,0]};e.tube([[t-.72,1.1,o],[t-.72,1.9,o],[t-.7,2.3,o]],()=>.035,8,6,r),e.tube([[t+.72,1.1,o],[t+.72,1.9,o],[t+.7,2.3,o]],()=>.035,8,6,r);let a=[];for(let i=0;i<=10;i++){let s=Math.PI*i/10;a.push([t-Math.cos(s)*.7,2.3+Math.sin(s)*.45,o])}e.tube(a,()=>.03,20,6,r),e.tube([[t-.45,2.25,o],[t,2.38,o],[t+.45,2.25,o]],()=>.02,8,5,r),e.ellipsoid([t,2.32,o],[.03,.13,.13],6,10,r);for(let i of[-1,1]){let s=[];for(let c=0;c<=12;c++){let l=c/12*Math.PI*1.6,f=.16*(1-c/16);s.push([t+i*(.72-.18+Math.cos(l)*f*i*-1+0),1.95+Math.sin(l)*f,o])}e.tube(s,()=>.016,16,5,r)}}function K8(e){for(let[t,o]of np)e.lathe([[.26,0,1],[.3,.06],[.36,.42],[.38,.5,1],[.44,.52,1],[.44,.64,1],[.38,.66,1],[.37,.6]],t,o,20,{mat:()=>[Je.POT,0,0]}),e.lathe([[.37,.6,1],[0,.6]],t,o,12,{mat:()=>[Je.SOIL,0,0]}),e.tube([[t,.6,o],[t+.02,1,o-.01],[t-.01,1.45,o+.02]],n=>.045-n*.02,6,6,{mat:()=>[Je.BARK,0,0]})}function Q8(e){let[t,,o]=fs.c,n=Uy(7),r=[[-1.8,.4,3.6],[1.6,-.9,3.9],[.4,1.9,3.4],[-.6,-1.7,4.2],[2.1,1.2,3.2]];for(let[a,i,s]of r){let c=[[t+a*.05,0,o+i*.05],[t+a*.25,s*.35,o+i*.25],[t+a*.6,s*.7,o+i*.6],[t+a,s,o+i],[t+a*1.35+(n()-.5),s+1.4,o+i*1.35+(n()-.5)]];e.tube(c,l=>.2*(1-l*.75),14,9,{mat:()=>[Je.BARK,0,0]});for(let l=0;l<2;l++){let f=.55+l*.2,u=[t+a*f,s*f,o+i*f],h=n()*Math.PI*2;e.tube([u,[u[0]+Math.cos(h)*1.3,u[1]+.9,u[2]+Math.sin(h)*1.3],[u[0]+Math.cos(h)*2.3,u[1]+1.4+n(),u[2]+Math.sin(h)*2.3]],p=>.08*(1-p*.7),8,6,{mat:()=>[Je.BARK,0,0]})}}for(let a of fi.filter(i=>i.spindle))e.tube([[a.c[0],0,a.c[2]],[a.c[0],1.4,a.c[2]]],()=>.12,3,7,{mat:()=>[Je.BARK,0,0]})}function Z8(e){let t=()=>[Je.FARBRICK,0,0],o=()=>[Je.LEAD,0,0],n=(a,i,s,c,l,f)=>{e.lathe([[s+.3,20,1],[s+.3,c-1.2,1],[s+.8,c-.9,1],[s+.8,c,1],[s,c,1]],a,i,28,{mat:t});let u=[];for(let p=0;p<=12;p++){let m=p/12*Math.PI/2,d=Math.cos(m)*s,v=Math.sin(m)*l;f&&(d*=1-.18*Math.sin(m*2)),u.push([Math.max(d,s*.12),c+v])}e.lathe(u,a,i,28,{mat:o});let h=c+l;e.lathe([[s*.13,h-.2,1],[s*.13,h+3,1],[s*.18,h+3.2,1],[s*.02,h+6.4]],a,i,10,{mat:o})};Un(e,14,0,104,52,26,150,Je.FARBRICK),e.lathe([[3,26],[.1,32]],33,108,4,{mat:t}),n(26,124,7.2,33,9.5,!0),n(40.5,116,6,31,8,!0),n(16.5,117,5.5,30,7.2,!0),e.lathe([[6.4,20,1],[6.4,34,1],[6.9,34.4,1],[6,34.4,1],[.6,46.5,1],[.15,50]],33,132,24,{mat:o});let r=(a,i,s)=>{Un(e,a-1.8,0,i-1.8,a+1.8,s,i+1.8,Je.FARBRICK),e.lathe([[1.9,s,1],[1.6,s+3.5,1],[1.2,s+3.5,1],[1.2,s+6,1],[.9,s+6.2,1],[.05,s+13]],a,i,8,{mat:t})};r(20.5,109,36),r(46.5,112,38)}function J8(e){let o=[oe.cx,0,oe.cz],n=24,r=10,a=[];for(let i=0;i<=n;i++){a.push([]);let s=-Math.PI*.62+Math.PI*1.24*i/n;for(let c=0;c<=r;c++){let l=Math.PI/2*(c/r)-.05,f=[Math.sin(s)*Math.cos(l),Math.sin(l),Math.cos(s)*Math.cos(l)],u=[o[0]+f[0]*420,o[1]+f[1]*420,o[2]+f[2]*420];a[i].push(e.vert(u,[-f[0],-f[1],-f[2]],[Je.SKY,0,0]))}}for(let i=0;i<n;i++)for(let s=0;s<r;s++)e.tri(a[i][s],a[i+1][s],a[i+1][s+1]),e.tri(a[i][s],a[i+1][s+1],a[i][s+1])}function eS(){let e=[],t=[],o=[],n=[],r=C8.createBuilder(e,t,o,n);return U8(r),j8(r),Y8(r),X8(r),K8(r),Q8(r),r.save(),r.translate(Ac[0],0,Ac[1]),Z8(r),r.restore(),J8(r),{position:e,normal:t,elements:o,attr:n}}var jy=[[[13.65,0,us.z0-.7],[us.x1+.7,10.6,oe.south]],[[oe.westBack,ds,oe.northCol-pt],[oe.eastBack,Sa,oe.northBack+3.4]],[[fo.x0,Sa,oe.northCol-pt],[fo.x1,fo.top,oe.northCol+2.6]],[[oe.westBack,0,oe.south],[oe.westCol+pt,hs,oe.northBack+.3]],[[oe.eastCol-pt,0,oe.south],[oe.eastBack,hs,oe.northBack+.3]],[[14+Ac[0],0,104+Ac[1]],[52+Ac[0],26,150+Ac[1]]]];function tS(e,t,o,n){let r=.001,a=1e9;for(let i=0;i<3;i++){if(Math.abs(t[i])<1e-9){if(e[i]<o[i]||e[i]>n[i])return!1;continue}let s=(o[i]-e[i])/t[i],c=(n[i]-e[i])/t[i];if(s>c&&([s,c]=[c,s]),r=Math.max(r,s),a=Math.min(a,c),r>a)return!1}return!0}function ru(e,t,o,n){let r=[(e[0]-o[0])/n[0],(e[1]-o[1])/n[1],(e[2]-o[2])/n[2]],a=[t[0]/n[0],t[1]/n[1],t[2]/n[2]],i=a[0]*a[0]+a[1]*a[1]+a[2]*a[2],s=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2]-1,l=s*s-i*c;if(l<=0)return 0;let f=Math.sqrt(l),u=Math.max(0,(-s-f)/i),h=(-s+f)/i;return Math.max(0,h-u)}function tp(e){for(let[t,o]of jy)if(tS(e,li,t,o))return 0;return 1}function Uy(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function oS(){let e=[],t=[],o=[],n=[],r=[],a=[],i=[],s=Uy(21),c=(m,d,v,g,y,b,k)=>{let w=e.length/3;for(let[_,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(...m),t.push(_,E),o.push(d,v,g),n.push(...y),r.push(...b),a.push(...k);i.push(w,w+1,w+2,w,w+2,w+3)},l=(m,d)=>{let v=1;for(let g of fi){if(g===d||!g.shadow)continue;let y=ru(m,li,g.c,g.r);y>0&&(v*=Math.exp(-y*.9))}return v},f=fi.map(m=>({...m,pts:null}));for(let m of f)for(let d=0;d<m.n;d++){let v;do v=[s()*2-1,s()*2-1,s()*2-1];while(v[0]*v[0]+v[1]*v[1]+v[2]*v[2]>1);let g=Math.hypot(v[0],v[1],v[2])||1,y=Math.pow(s(),.35)*.98,b=[v[0]/g*y,v[1]/g*y,v[2]/g*y];if(m.spindle){let O=b[1],B=Math.sqrt(Math.max(.02,1-O*O))*(O>0?1-O*.55:1+O*.25),se=Math.hypot(b[0],b[2])||1,J=B*Math.min(1,se*1.4);b=[b[0]/se*J,O,b[2]/se*J]}m.magnolia&&b[1]<-.55&&(b[1]=-.55+(b[1]+.55)*.35);let k=[m.c[0]+b[0]*m.r[0],m.c[1]+b[1]*m.r[1],m.c[2]+b[2]*m.r[2]],w,_;if(m.magnolia){let O=0;for(let J of qy)O=Math.max(O,ru(k,li,J.c,J.r));w=Math.exp(-O*1.1);let B=1;for(let J of fi)if(!J.magnolia&&J.shadow){let ue=ru(k,li,J.c,J.r);ue>0&&(B*=Math.exp(-ue*.9))}w*=tp(k)*B;let se=I8(k,fs.c);_=su([se[0]/fs.r[0]+b[0]*.5,se[1]/fs.r[1]+b[1]*.5,se[2]/fs.r[2]+b[2]*.5]),y=Math.min(1,Math.hypot(se[0]/fs.r[0],se[1]/fs.r[1],se[2]/fs.r[2])*.6+y*.4)}else{let O=ru(k,li,m.c,m.r);w=Math.exp(-O*(m.spindle?2.2:1.25)),w*=tp(k)*l(k,fi[f.indexOf(m)]),_=su([b[0]/m.r[0],b[1]/m.r[1],b[2]/m.r[2]])}let E=Math.max(0,_[0]*li[0]+_[1]*li[1]+_[2]*li[2]),F=.25+.75*Math.pow(y,1.5)*(.65+.35*(_[1]*.5+.5)),N=m.size[0]+(m.size[1]-m.size[0])*s(),H=.85+s()*.3,A=m.leaf.map(O=>O*H),q=m.cell;m.cell===3&&s()<.35&&(q=2),c(k,N,q,s()*Math.PI*2,[w,F,.35+.65*E],A,m.bloom)}for(let[m,d]of $y){let v=s()<.5;for(let g=0;g<3;g++){let y=[m+(s()-.5)*.7,.28+s()*.22,d+(s()-.5)*.5],b=tp(y)*l(y,null);c(y,.32+s()*.12,s()<.7?3:2,s()*6.28,[b,.6+s()*.3,.8],[.75,.9,.6],v?[1,.55,.75]:[.85,.8,1.15])}}let u=i.length/6,h=Array.from({length:u},(m,d)=>d);for(let m=u-1;m>0;m--){let d=Math.floor(s()*(m+1));[h[m],h[d]]=[h[d],h[m]]}let p=[];for(let m of h)for(let d=0;d<6;d++)p.push(i[m*6+d]);return{center:e,corner:t,par:o,light:n,tint:r,bloom:a,elements:p}}var ct=e=>e.toFixed(4),sf=e=>`vec3(${ct(e[0])}, ${ct(e[1])}, ${ct(e[2])})`,Wy=`
const vec3 SUN = ${sf(li)};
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
`,nS=jy.map(([e,t])=>`if (hitBox(ro, SUN, ${sf(e)}, ${sf(t)})) return 0.0;`).join(`
	`),rS=fi.filter(e=>e.shadow).map(e=>`tr *= crownShade(ro, ${sf(e.c)}, ${sf(e.r)}, ${e.spindle?"1.8":"1.0"});`).join(`
	`),aS=(e,t,o,n,r,a,i,s,c)=>`
	{
		float t = (${ct(t)} - ro.${e}) / SUN.${e};
		if (t > 0.0) {
			vec3 q = ro + SUN * t;
			float u = q.${e==="z"?"x":"z"};
			if (q.y < ${ct(ds)} && u > ${ct(o-pt)} && u < ${ct(o+n*r+pt)}) {
				float k = floor((u - ${ct(o)}) / ${ct(n)});
				float a = ${ct(o)} + k * ${ct(n)} + (k < 0.5 ? ${ct(a)} : 0.02);
				float b = ${ct(o)} + (k + 1.0) * ${ct(n)} - (k > ${ct(r-1.5)} ? ${ct(i)} : 0.02);
				float c = 0.5 * (a + b), r = 0.5 * (b - a) - 0.2;
				float d = abs(u - c);
				float sill = abs(k - ${ct(s)}) < 0.5 ? 0.0 : ${ct(nf+.09)};
				bool hole = (q.y > sill && q.y < ${ct(Mr)} && u > a && u < b && d < 0.5 * (b - a) - 0.17)
					|| (q.y >= ${ct(Mr)} && d * d + (q.y - ${ct(Mr)}) * (q.y - ${ct(Mr)}) < r * r);
				if (!hole && ${c}) return 0.0;
			}
		}
	}`,cu=c0+.3,lu=c0+.3,cf=au+.3,Oy=Oo.x1-oe.cx-f0-.3,iS=Oo.z1-oe.cz-f0-.3,sS=oe.cz-Oo.z0-f0-.3,cS=Math.sqrt(cf*cf-cu*cu),lS=Math.sqrt(cf*cf-lu*lu),fS=[[oe.cx,oe.cz,.86,1.18],[oe.cx,oe.cz,1.25,.3],...np.map(([e,t])=>[e,t,.42,.65])].map(([e,t,o,n])=>`if (hitCyl(ro, vec2(${ct(e)}, ${ct(t)}), ${ct(o)}, ${ct(n)})) return 0.0;`).join(`
	`),hS=`
float segDist(vec2 p, vec2 a, vec2 b) {
	vec2 pa = p - a, ba = b - a;
	float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
	return length(pa - ba * h);
}

// distance to the nearest hedge line
float hedgeDist(vec2 xz) {
	vec2 q = abs(xz - vec2(${ct(oe.cx)}, ${ct(oe.cz)}));
	float b1 = xz.y > ${ct(oe.cz)} ? ${ct(iS)} : ${ct(sS)};
	vec2 A = vec2(${ct(cu)}, ${ct(cS)}), Bp = vec2(${ct(cu)}, b1), C = vec2(${ct(Oy)}, b1);
	vec2 D = vec2(${ct(Oy)}, ${ct(lu)}), E = vec2(${ct(lS)}, ${ct(lu)});
	float d = min(min(segDist(q, A, Bp), segDist(q, Bp, C)), min(segDist(q, C, D), segDist(q, D, E)));
	float ang = atan(q.y, q.x);
	if (ang > atan(E.y, E.x) && ang < atan(A.y, A.x)) d = min(d, abs(length(q) - ${ct(cf)}));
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
	${nS}
	${aS("z",oe.northCol,oe.westCol,op,fu,pt+af,pt+af,Dy,"ro.z > "+ct(oe.northCol-pt))}
	// on lighter settings only the buildings cast shadows
	if (gardenDetail < 0.5) return 1.0;
	${fS}
	if (ro.y < ${ct(l0)} && ro.x > ${ct(Oo.x0)} && ro.x < ${ct(Oo.x1)}) {
		for (int i = 1; i <= 4; i++) {
			float t = float(i) / 4.0 * (${ct(l0)} - ro.y) / SUN.y;
			vec3 q = ro + SUN * t;
			float w = ${ct(of*.5)} * sqrt(max(0.0, 1.0 - pow(q.y / ${ct(l0)}, 4.0)));
			if (hedgeDist(q.xz) < w) return 0.0;
		}
	}
	float tr = 1.0;
	${rS}
	return tr;
}
`,uS=`
precision highp float;
${Iy}
varying vec3 v_pos, v_normal, v_attr, v_eye;
uniform float time, gardenDetail;
${Wy}
${hS}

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

	if (kind == ${Je.SKY}.0) {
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

	if (kind == ${Je.GROUND}.0) {
		bool yard = P.x > ${ct(Oo.x0)} && P.x < ${ct(Oo.x1)} && P.z < ${ct(Oo.z1)};
		if (!yard) {
			// stone slabs under the arcades
			vec2 g = P.xz / 0.62;
			vec2 fg = fract(g);
			float h = hash(floor(g));
			base = mix(vec3(0.66, 0.60, 0.52), vec3(0.76, 0.70, 0.62), h);
			base *= 1.0 - 0.25 * (step(fg.x, 0.03) + step(fg.y, 0.03)) * (1.0 - lod);
			spec = 0.15;
		} else {
			float ex = min(P.x - ${ct(Oo.x0)}, ${ct(Oo.x1)} - P.x);
			float ez = min(P.z - ${ct(Oo.z0)}, ${ct(Oo.z1)} - P.z);
			float edge = min(ex, ez);
			float dx = abs(P.x - ${ct(oe.cx)}), dz = abs(P.z - ${ct(oe.cz)});
			float rc = length(vec2(dx, dz));
			if (edge < ${ct(f0)}) {
				// brick path laid in rows, with a stone kerb
				vec2 q = ex < ez ? P.zx : P.xz;
				base = brick(q * vec2(1.0, 2.6), 0.4) * 0.9;
				if (abs(edge - ${ct(f0)}) < 0.08) base = vec3(0.70, 0.66, 0.60);
				spec = 0.05;
			} else if (rc < ${ct(au)}) {
				// brick in rings round the wellhead
				float ang = atan(P.z - ${ct(oe.cz)}, P.x - ${ct(oe.cx)});
				vec2 q = vec2(ang * rc, rc);
				base = brick(q * vec2(1.0, 2.6), 0.5) * 0.92;
				if (abs(rc - ${ct(au)}) < 0.1) base = vec3(0.70, 0.66, 0.60);
				spec = 0.05;
			} else if (dx < ${ct(c0)} || dz < ${ct(c0)}) {
				// pale gravel
				float g = noise(P.xz * 40.0) * 0.6 + noise(P.xz * 9.0) * 0.4;
				base = mix(vec3(0.66, 0.58, 0.46), vec3(0.86, 0.79, 0.66), mix(g, 0.5, lod));
				base *= 0.94 + 0.12 * noise(P.xz * 1.3);
				float e = min(${ct(c0)} - min(dx, dz), 1.0);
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
			ao *= 0.6 + 0.4 * smoothstep(0.85, 1.6, length(P.xz - vec2(${ct(oe.cx)}, ${ct(oe.cz)})));
		}
	} else if (kind == ${Je.BRICK}.0) {
		float pink = smoothstep(0.4, 0.6, noise(wq * 0.05 + 7.0));
		base = mix(brick(wq, 0.25 * pink), vec3(0.68, 0.46, 0.33), lod * 0.6);
		base *= 1.0 - 0.18 * smoothstep(0.0, 1.5, 1.6 - P.y) * noise(wq * 1.5);
		ao *= 0.78 + 0.22 * smoothstep(0.0, 1.2, P.y);
	} else if (kind == ${Je.STONE}.0) {
		float n = noise(wq * 3.0) * 0.5 + noise(wq * 0.7) * 0.5;
		base = mix(vec3(0.74, 0.70, 0.62), vec3(0.86, 0.83, 0.76), n);
		spec = 0.1;
	} else if (kind == ${Je.MARBLE}.0) {
		// red Verona marble
		float n = noise3(P * vec3(5.0, 1.5, 5.0)) * 0.6 + noise3(P * 14.0) * 0.4;
		base = mix(vec3(0.56, 0.32, 0.25), vec3(0.68, 0.42, 0.33), n);
		base = mix(base, vec3(0.80, 0.66, 0.56), smoothstep(0.66, 0.74, noise3(P * 9.0 + 3.0)) * 0.35);
		spec = 0.35;
	} else if (kind == ${Je.HEDGE}.0) {
		float n = noise3(P * 9.0) * 0.55 + noise3(P * 2.5) * 0.45;
		base = mix(vec3(0.05, 0.16, 0.04), vec3(0.22, 0.38, 0.10), n);
		ao *= 0.55 + 0.45 * smoothstep(0.0, ${ct(l0)}, P.y) * (0.6 + 0.4 * n);
		N = normalize(N + vec3(noise3(P * 13.0) - 0.5, 0.0, noise3(P * 13.0 + 5.0) - 0.5) * 0.9);
	} else if (kind == ${Je.POT}.0) {
		base = mix(vec3(0.66, 0.34, 0.20), vec3(0.75, 0.44, 0.28), noise(wq * 6.0));
	} else if (kind == ${Je.SOIL}.0) {
		base = vec3(0.20, 0.14, 0.09);
	} else if (kind == ${Je.ROOF}.0) {
		// rows of curved clay tiles
		float along = abs(N.x) > abs(N.z) ? P.z : P.x;
		float rib = abs(fract(along / 0.24) - 0.5) * 2.0;
		float h = hash(vec2(floor(along / 0.24), floor(P.y / 0.42)));
		base = mix(vec3(0.58, 0.30, 0.20), vec3(0.72, 0.44, 0.30), h);
		base = mix(base, vec3(0.45, 0.42, 0.36), smoothstep(0.55, 0.85, noise(P.xz * 0.6)) * 0.4);
		base *= mix(0.62 + 0.38 * (1.0 - rib * rib), 0.85, lod);
	} else if (kind == ${Je.SHUTTER}.0) {
		float slat = fract(P.y / 0.07);
		base = vec3(0.17, 0.30, 0.20) * (0.75 + 0.25 * smoothstep(0.1, 0.5, slat));
	} else if (kind == ${Je.PANE}.0) {
		vec3 R = reflect(-V, N);
		base = vec3(0.03, 0.035, 0.04);
		vec3 refl = skyColor(normalize(vec3(R.x, abs(R.y), R.z))) * 0.25;
		gl_FragColor = vec4(toNight(tonemap(base + refl * (0.4 + 0.6 * pow(1.0 - abs(dot(N, V)), 3.0))), 0.45), 1.0);
		return;
	} else if (kind == ${Je.PLASTER}.0) {
		base = mix(vec3(0.82, 0.76, 0.64), vec3(0.88, 0.83, 0.72), noise(wq * 1.3));
		// a darker dado on the back walls
		if (abs(N.y) < 0.5 && P.y < 1.1) base *= 0.82;
	} else if (kind == ${Je.BARK}.0) {
		base = mix(vec3(0.30, 0.27, 0.24), vec3(0.45, 0.42, 0.38), noise3(P * vec3(8.0, 2.0, 8.0)));
	} else if (kind == ${Je.IRON}.0) {
		base = vec3(0.07, 0.07, 0.07);
		spec = 0.4;
	} else if (kind == ${Je.LEAD}.0) {
		base = mix(vec3(0.30, 0.33, 0.35), vec3(0.40, 0.43, 0.45), noise(P.xy * 0.5));
		// ribs on the domes
		float a = atan(P.z - floor(P.z / 50.0) * 50.0, 1.0);
		base *= 0.9 + 0.1 * step(0.5, fract(a * 6.0));
		far = 1.0;
	} else if (kind == ${Je.FARBRICK}.0) {
		base = mix(vec3(0.66, 0.46, 0.34), vec3(0.74, 0.54, 0.40), noise(P.xy * 0.3));
		// a row of small arches under the eaves and some dark windows
		far = 1.0;
	} else if (kind == ${Je.DARK}.0) {
		base = vec3(0.025, 0.022, 0.02);
	}

	// ---------- light ----------

	// in the arcade walks the sky is mostly hidden
	bool walk = (P.x < ${ct(oe.westCol)} || P.x > ${ct(oe.eastCol)} || P.z > ${ct(oe.northCol)}) && P.y < ${ct(ds+.05)} && P.z > ${ct(oe.south-.1)} && P.z < ${ct(oe.northBack+.5)};
	float skyVis = 0.55 + 0.45 * N.y;
	if (walk) {
		float depth = P.z > ${ct(oe.northCol)} ? P.z - ${ct(oe.northCol)} : (P.x < ${ct(oe.westCol)} ? ${ct(oe.westCol)} - P.x : P.x - ${ct(oe.eastCol)});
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
}`,dS=`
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
}`,pS=`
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
}`,mS=`
precision highp float;
${Iy}
uniform sampler2D leaves;
varying vec2 v_uv;
varying vec3 v_light, v_tint, v_bloom, v_pos;
${Wy}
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
}`;function vS(e,t,o){let n=e.texture({data:[[o]],min:"linear",mag:"linear"});return fetch(t).then(r=>{if(!r.ok)throw new Error("Could not load "+t);return r.blob()}).then(r=>createImageBitmap(r,{premultiplyAlpha:"none"})).then(r=>n({data:r,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",wrapS:"clamp",wrapT:"clamp"})).catch(r=>console.error(r)),n}rp.exports=e=>{let t=eS(),o=oS(),n=vS(e,"res/garden/foliage.webp",[0,0,0,0]),r=Date.now(),a=()=>ep.motion?window.__streetClock!==void 0?window.__streetClock:(Date.now()-r)/1e3:20,i=e({frag:uS,vert:dS,attributes:{position:t.position,normal:t.normal,attr:t.attr},elements:new Uint32Array(t.elements),uniforms:{time:a,gardenDetail:()=>ep.gardenDetail}}),s=e({frag:mS,vert:pS,attributes:{center:o.center,corner:o.corner,par:o.par,light:o.light,tint:o.tint,bloom:o.bloom},elements:new Uint32Array(o.elements),uniforms:{leaves:n,time:a},cull:{enable:!1},count:()=>Math.floor(o.elements.length*ep.leafShare/6)*6});return function(){i(),s()}};rp.exports.layout={G:oe,YARD:Oo,SUN:li}});var Zy=ye((Pz,Qy)=>{"use strict";var gS=hr().GLSL,xS=Ys(),{C:Ky}=fr(),Sr=Ky.x1+.35,cp=Ky.zc,ap=[Sr-7.3,2,cp],Yy=5.2*Math.PI/180,Xy=2100,yS=725,bS=1288,wS=1450,_S=2576,Ni=cp-3.2,du=cp+3.3,ip=Sr+5,sp=Sr+11.7,zc=3.9,lf=Sr+22.7,hu=40;function kS(){let e=[],t=[],o=[],n=[],r=xS.createBuilder(e,t,o,n),a=(f,u,h,p,m,d)=>{let v=[];for(let g=0;g<=m;g++){v.push([]);for(let y=0;y<=d;y++){let b=[0,1,2].map(k=>f[k]+u[k]*g/m+h[k]*y/d);v[g].push(r.vert(b,p,[0,0,0]))}}for(let g=0;g<m;g++)for(let y=0;y<d;y++)r.tri(v[g][y],v[g+1][y],v[g+1][y+1]),r.tri(v[g][y],v[g+1][y+1],v[g][y+1])},i=du-Ni,s=.7;a([Sr-s,0,Ni],[ip-Sr+s,0,0],[0,0,i],[0,1,0],6,4);let c=sp-ip,l=Math.hypot(c,zc);return a([ip,0,Ni],[c,zc,0],[0,0,i],[-zc/l,c/l,0],6,4),a([sp,zc,Ni],[lf-sp,0,0],[0,0,i],[0,1,0],6,4),a([Sr-s,0,Ni],[lf-Sr+s,0,0],[0,hu,0],[0,0,1],12,12),a([Sr-s,0,du],[lf-Sr+s,0,0],[0,hu,0],[0,0,-1],12,12),a([lf,0,Ni],[0,hu,0],[0,0,i],[-1,0,0],8,4),a([Sr-s,hu,Ni],[lf-Sr+s,0,0],[0,0,i],[0,-1,0],6,4),{position:e,normal:t,elements:o,attr:n}}var Br=e=>e.toFixed(5),uu=[[Sr+3.4,3.7,Ni+.01,1],[Sr+8.6,4.1,du-.01,-1],[Sr+14.8,zc+3.3,Ni+.01,1],[Sr+19.6,zc+3.6,du-.01,-1]],MS=`
precision highp float;
${gS}
uniform sampler2D photo;
uniform float time;
varying vec3 v_pos;
varying vec3 v_normal;
const int NLAMP = ${uu.length};
vec4 LAMP[NLAMP];

void main() {
	${uu.map((e,t)=>`LAMP[${t}] = vec4(${Br(e[0])}, ${Br(e[1])}, ${Br(e[2])}, ${Br(e[3])});`).join(`
	`)}
	vec3 d = v_pos - vec3(${Br(ap[0])}, ${Br(ap[1])}, ${Br(ap[2])});
	float c = ${Br(Math.cos(Yy))}, s = ${Br(Math.sin(Yy))};
	float fw = d.x * c + d.y * s;
	float up = -d.x * s + d.y * c;
	fw = max(fw, 0.05);
	vec2 px = vec2(${Br(yS)} + ${Br(Xy)} * d.z / fw, ${Br(bS)} - ${Br(Xy)} * up / fw);
	vec2 uv = px / vec2(${Br(wS)}, ${Br(_S)});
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
	for (int i = 0; i < ${uu.length}; i++) {
		vec4 L = LAMP[i];                       // x, y, z, side (+1 left wall, -1 right)
		vec3 d = L.xyz - v_pos;
		float dd = dot(d, d);
		float fl = 0.92 + 0.05 * sin(time * 7.3 + float(i) * 2.1) + 0.03 * sin(time * 17.0 + float(i));
		// the wall it hangs on is lit across, the paving from above
		float face = v_normal.y > 0.5 ? max(normalize(d).y, 0.0) : 0.35 + 0.65 * max(dot(v_normal, normalize(d)), 0.0);
		lit += albedo * vec3(1.0, 0.62, 0.30) * face * fl * lampK * 3.2 / (0.6 + dd * 0.45);
	}
	gl_FragColor = vec4(lit, 1.0);
}`,SS=`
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
}`;Qy.exports=e=>{let t=kS(),o=e.texture({data:[[[120,105,85]]],min:"linear",mag:"linear"});fetch("res/florence/photo.jpg").then(s=>{if(!s.ok)throw new Error("Could not load the Florence photo");return s.blob()}).then(s=>createImageBitmap(s)).then(s=>o({data:s,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",wrapS:"clamp",wrapT:"clamp"})).catch(s=>console.error(s));let n=e({frag:MS,vert:SS,attributes:{position:t.position,normal:t.normal},elements:new Uint32Array(t.elements),uniforms:{photo:o},cull:{enable:!1}}),r={pos:[],nrm:[],k:[],idx:[]},a=(s,c,l)=>{let[f,u,h]=s,p=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,1],[0,1,0],[-1,0,0]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[0,0,1],[-1,0,0]]];for(let[m,d,v]of p){let g=r.pos.length/3;for(let[y,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.pos.push(f+m[0]*c[0]+d[0]*y*c[0]+v[0]*b*c[0],u+m[1]*c[1]+d[1]*y*c[1]+v[1]*b*c[1],h+m[2]*c[2]+d[2]*y*c[2]+v[2]*b*c[2]),r.nrm.push(...m),r.k.push(l);r.idx.push(g,g+1,g+2,g,g+2,g+3)}};for(let s of uu){let c=s[3],l=s[2]+c*.42;a([s[0],s[1],l],[.11,.17,.11],1);for(let f of[-1,1])for(let u of[-1,1])a([s[0]+f*.11,s[1],l+u*.11],[.014,.18,.014],0);a([s[0],s[1]+.2,l],[.15,.03,.15],0),a([s[0],s[1]+.27,l],[.05,.05,.05],0),a([s[0],s[1]-.19,l],[.09,.025,.09],0),a([s[0],s[1]+.34,s[2]+c*.21],[.015,.015,.21],0),a([s[0],s[1]+.15,s[2]+c*.03],[.04,.24,.03],0)}let i=e({vert:`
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
		}`,attributes:{position:r.pos,normal:r.nrm,k:r.k},elements:new Uint16Array(r.idx),cull:{enable:!1}});return function(){n(),i()}}});var n3=ye((Oz,o3)=>{"use strict";var ES=hr().GLSL,{A:mu,BENCH:fp,SHAFT:lp,TREE:ff,oculusGLSL:TS}=ca(),AS=Or(),pu=ff.sxz,Jy=ff.sy,e3=ff.yaw;function LS(e){let t=new DataView(e),o=t.getUint32(4,!0),n=t.getUint32(8,!0),r=t.getUint32(12,!0),a=[0,1,2].map(h=>t.getFloat32(16+h*4,!0)),i=[0,1,2].map(h=>t.getFloat32(28+h*4,!0)),s=40,c=new Uint16Array(e,s,o*3);s+=o*6;let l=new Uint16Array(e,s,o*2);s+=o*4;let f=new Int8Array(e,s,o*3);s+=o*3,s=s+3&-4;let u=new Uint32Array(e,s,r);return{nV:o,nWood:n,nI:r,mn:a,sz:i,pos:c,uv:l,nrm:f,idx:u}}function zS(e){let t=new Float32Array(e.nV*3),o=new Float32Array(e.nV*3),n=new Float32Array(e.nV*2),r=new Float32Array(e.nV),a=Math.cos(e3),i=Math.sin(e3);for(let s=0;s<e.nV;s++){let c=(e.mn[0]+e.pos[s*3]/65535*e.sz[0])*pu,l=(e.mn[1]+e.pos[s*3+1]/65535*e.sz[1])*Jy,f=(e.mn[2]+e.pos[s*3+2]/65535*e.sz[2])*pu;t[s*3]=mu.cx+a*c+i*f,t[s*3+1]=fp.soil+.02+l,t[s*3+2]=mu.zc-i*c+a*f;let u=e.nrm[s*3]/127/pu,h=e.nrm[s*3+1]/127/Jy,p=e.nrm[s*3+2]/127/pu,m=Math.hypot(u,h,p)||1;u/=m,h/=m,p/=m,o[s*3]=a*u+i*p,o[s*3+1]=h,o[s*3+2]=-i*u+a*p,n[s*2]=e.uv[s*2]/65535,n[s*2+1]=e.uv[s*2+1]/65535,r[s]=s>=e.nWood?1:0}return{position:t,normal:o,uv:n,leaf:r,elements:e.idx}}function t3(e,t,o,n){let r=e.texture({data:[[n]],min:"linear",mag:"linear"});return fetch(t).then(a=>{if(!a.ok)throw new Error("Could not load "+t);return a.blob()}).then(a=>createImageBitmap(a,{premultiplyAlpha:"none"}).catch(()=>new Promise((i,s)=>{let c=new Image;c.onload=()=>i(c),c.onerror=s,c.src=URL.createObjectURL(a)}))).then(a=>r({data:a,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",...o})).catch(a=>console.error(a)),r}var or=e=>e.toFixed(4),Cc=ff.crownC,Rc=ff.crownR,CS=`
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

const vec3 SHAFT = vec3(${or(lp[0])}, ${or(lp[1])}, ${or(lp[2])});

void main() {
	vec3 p = position;
	// the air in the court is never quite still. The whole tree leans
	// with it, slowly, more the higher and the further out on a limb
	// (wood and leaves together, so every leaf stays on its twig) ...
	float h = max(p.y - 1.2, 0.0);
	vec2 out2 = p.xz - vec2(${or(mu.cx)}, ${or(mu.zc)});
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
	vec3 cc = vec3(${or(Cc[0])}, ${or(Cc[1])}, ${or(Cc[2])});
	vec3 cr = vec3(${or(Rc[0])}, ${or(Rc[1])}, ${or(Rc[2])});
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
}`,ms=rs(),RS=`
precision highp float;
${ES}
uniform float time;
${ms.lanternGLSL(ms.TREE_LANTERN)}
const vec3 LANTERN_POS = vec3(${ms.LANTERNS[ms.TREE_LANTERN[0]].x.toFixed(3)}, ${ms.LANTERNS[ms.TREE_LANTERN[0]].y.toFixed(3)}, ${ms.LANTERNS[ms.TREE_LANTERN[0]].z.toFixed(3)});
uniform sampler2D leaves, bark;
varying vec3 v_pos, v_n;
varying vec2 v_uv;
varying float v_leaf, v_shade;
varying vec3 v_eye;

${TS()}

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
	vec3 rel = (v_pos - vec3(${or(Cc[0])}, ${or(Cc[1])}, ${or(Cc[2])})) / vec3(${or(Rc[0])}, ${or(Rc[1])}, ${or(Rc[2])});
	float outer = clamp(length(rel), 0.0, 1.0);
	float ao = mix(0.38, 1.0, outer * outer) * (0.75 + 0.25 * smoothstep(0.4, 2.0, v_pos.y));
	// and the trunk darkens where it meets the soil
	ao *= 0.6 + 0.4 * smoothstep(${or(fp.soil)}, ${or(fp.soil+.5)}, v_pos.y);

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
}`;o3.exports=e=>{let t=null,o=t3(e,"res/tree/leaves.webp",{wrapS:"clamp",wrapT:"clamp"},[60,80,40,0]),n=t3(e,"res/tree/bark.jpg",{wrapS:"repeat",wrapT:"repeat"},[90,80,70]),r=Date.now();return fetch("res/tree.bin").then(a=>{if(!a.ok)throw new Error("Could not load the tree");return a.arrayBuffer()}).then(a=>{let i=zS(LS(a));t=e({vert:CS,frag:RS,attributes:{position:i.position,normal:i.normal,uv:i.uv,leaf:i.leaf},elements:i.elements,uniforms:{leaves:o,bark:n,time:()=>AS.motion?typeof window!="undefined"&&window.__streetClock!==void 0?window.__streetClock:(Date.now()-r)/1e3:0},cull:{enable:!1}})}).catch(a=>console.error(a)),function(){t&&t()}}});var yu=ye((Iz,s3)=>{"use strict";var Nc=Li(),NS="res/audio/go-tomorrow.mp3",PS="res/audio/go-tomorrow.json",a3="gallery-sound",vu=[Nc.PIANO.x,1,Nc.PIANO.z],OS=Nc.R,Jr=!0;try{localStorage.getItem(a3)==="off"&&(Jr=!1)}catch(e){}var Tn=null,xr=null,hf=null,uf=null,vs=null,Pi=null,h0=!1,gu=null,r3=[],IS=(typeof performance!="undefined"?performance.now():0)/1e3;function FS(e){let t=Math.floor(e.sampleRate*2.6),o=e.createBuffer(2,t,e.sampleRate),n=12345,r=()=>(n=n*16807%2147483647,n/10737418235e-1-1);for(let a=0;a<2;a++){let i=o.getChannelData(a),s=0;for(let c=0;c<t;c++){let l=c/e.sampleRate,f=.25+.6*Math.exp(-l*2.2);s+=(r()-s)*f,i[c]=s*Math.pow(1-c/t,2.2)*Math.exp(-l*1.5)*(l<.012?l/.012:1)}}return o}function DS(){if(Tn)return;Tn=new Audio,Tn.src=NS,Tn.loop=!0,Tn.preload="auto",Tn.crossOrigin="anonymous";let e=window.AudioContext||window.webkitAudioContext;if(!e){Tn.volume=.2;return}try{xr=new e;let t=xr.createMediaElementSource(Tn);vs=xr.createBiquadFilter(),vs.type="lowpass",vs.frequency.value=1500,vs.Q.value=.4,hf=xr.createGain(),hf.gain.value=0,uf=xr.createGain(),uf.gain.value=0;let o=xr.createConvolver();o.buffer=FS(xr),Pi=xr.createGain(),Pi.gain.value=Jr?1:0,t.connect(vs),vs.connect(hf),hf.connect(Pi),vs.connect(o),o.connect(uf),uf.connect(Pi),Pi.connect(xr.destination)}catch(t){xr=null,Tn.volume=.2}}function i3(){if(h0||!Jr)return;DS();let e=()=>Tn.play().then(()=>{h0=!0}).catch(()=>{});xr&&xr.state==="suspended"?xr.resume().then(e,e):e()}typeof window!="undefined"&&(["pointerdown","pointerup","touchend","keydown","click"].forEach(e=>window.addEventListener(e,i3,{capture:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{!Tn||!h0||(document.hidden?Tn.pause():Jr&&Tn.play().catch(()=>{}))}),fetch(PS).then(e=>e.ok?e.json():null).then(e=>{if(!e)return;let t=o=>{let n=o.map(i=>i[2]).sort((i,s)=>i-s),r=n[Math.floor(n.length*.03)]||0,a=n[Math.floor(n.length*.97)]||1;return o.map(i=>({t:i[0],w:i[1],x:Math.max(0,Math.min(1,(i[2]-r)/Math.max(a-r,.001)))}))};gu={left:t(e.l),right:t(e.r),level:e.e,dur:e.d}}).catch(()=>{}));var xu={AT:vu,listen(e){if(!xr||!h0)return;let t=e[0]-vu[0],o=e[2]-vu[2],n=Math.hypot(t,o,(e[1]-vu[1])*.5),r=Math.hypot(e[0]-Nc.C.x,e[2]-Nc.C.z)<OS+.4||e[0]<-.2&&Math.abs(e[2]-Nc.C.z)<4,a,i,s;if(r){let l=Math.max(0,Math.min(1,(n-1.2)/5));a=1-.3*l,i=.22+.16*l,s=16e3}else{let l=5.5/Math.max(n,5.5),f=e[0]>14.2&&e[2]<12?.6:1;a=.5*Math.pow(l,1.5)*f,i=.34*Math.pow(l,.95)*f,s=(650+9e3*Math.pow(l,1.3))*(f<1?.7:1)}let c=xr.currentTime;hf.gain.setTargetAtTime(a,c,.35),uf.gain.setTargetAtTime(i,c,.35),vs.frequency.setTargetAtTime(s,c,.35)},time(){let e=gu&&gu.dur||158;return Tn&&h0&&!Tn.paused||Tn&&h0?Tn.currentTime%e:((performance.now()/1e3-IS)%e+e)%e},get cues(){return gu},get on(){return Jr},set(e){Jr=!!e;try{localStorage.setItem(a3,Jr?"on":"off")}catch(t){}Jr?(i3(),Tn&&h0&&Tn.play().catch(()=>{}),Pi&&Pi.gain.setTargetAtTime(1,xr.currentTime,.2)):Pi?Pi.gain.setTargetAtTime(0,xr.currentTime,.15):Tn&&Tn.pause(),r3.forEach(t=>t(Jr))},toggle(){xu.set(!Jr)},onChange(e){r3.push(e)},button(e){let t='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg>',o='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',n=document.createElement("button");n.type="button",n.className=e+" sound-toggle";let r=()=>{n.innerHTML=Jr?t:o,n.setAttribute("aria-label",Jr?"Turn the music off":"Turn the music on"),n.title=Jr?"Music on":"Music off",n.setAttribute("aria-pressed",Jr?"true":"false")};return r(),xu.onChange(r),["mousedown","pointerdown"].forEach(a=>n.addEventListener(a,i=>i.stopPropagation())),n.addEventListener("click",a=>{a.stopPropagation(),xu.toggle()}),n}};s3.exports=xu});var x3=ye((Fz,mp)=>{"use strict";var dp=hr().GLSL,{A:c3,BENCH:p3,oculusGLSL:m3}=ca(),l3=Or(),v3=Li(),f3=yu(),GS=1.74,qS=1.877,Er=GS/qS,d0={x:c3.cx-1.22,z:c3.zc+.02,hipY:p3.seat+.115},Yo=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],Wa=e=>[-e[0],-e[1],-e[2],e[3]],xs=(e,t)=>{let o=Math.hypot(e[0],e[1],e[2])||1,n=Math.sin(t/2);return[e[0]/o*n,e[1]/o*n,e[2]/o*n,Math.cos(t/2)]},bu=(e,t,o)=>Yo(xs([0,0,1],o*Math.PI/180),Yo(xs([0,1,0],t*Math.PI/180),xs([1,0,0],e*Math.PI/180))),pp=e=>{let t=Math.hypot(...e)||1;return e.map(o=>o/t)},hi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],pf=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],gs=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],up=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_u=e=>Math.hypot(e[0],e[1],e[2]),df=e=>{let t=_u(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Mu=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],$S=(e,t)=>{let o=[e[0],e[1],e[2]],n=gs(Mu(o,t),2);return pf(pf(t,gs(n,e[3])),Mu(o,n))},HS=(e,t)=>{let o=Mu(e,t),n=1+up(e,t);return n<1e-6?[0,0,1,0]:pp([o[0],o[1],o[2],n])};function fa(e,t,o){let[n,r,a,i]=t,s=n*n,c=r*r,l=a*a,f=n*r,u=n*a,h=r*a,p=i*n,m=i*r,d=i*a;return[(1-2*(c+l))*o[0],2*(f+d)*o[0],2*(u-m)*o[0],0,2*(f-d)*o[1],(1-2*(s+l))*o[1],2*(h+p)*o[1],0,2*(u+m)*o[2],2*(h-p)*o[2],(1-2*(s+c))*o[2],0,e[0],e[1],e[2],1]}function Wn(e,t){let o=new Array(16);for(let n=0;n<4;n++)for(let r=0;r<4;r++)o[n*4+r]=e[r]*t[n*4]+e[4+r]*t[n*4+1]+e[8+r]*t[n*4+2]+e[12+r]*t[n*4+3];return o}function hp(e){let t=Math.hypot(e[0],e[1],e[2]),o=Math.hypot(e[4],e[5],e[6]),n=Math.hypot(e[8],e[9],e[10]),r=e[0]/t,a=e[1]/t,i=e[2]/t,s=e[4]/o,c=e[5]/o,l=e[6]/o,f=e[8]/n,u=e[9]/n,h=e[10]/n,p=r+c+h,m;if(p>0){let d=Math.sqrt(p+1)*2;m=[(l-u)/d,(f-i)/d,(a-s)/d,d/4]}else if(r>c&&r>h){let d=Math.sqrt(1+r-c-h)*2;m=[d/4,(s+a)/d,(f+i)/d,(l-u)/d]}else if(c>h){let d=Math.sqrt(1+c-r-h)*2;m=[(s+a)/d,d/4,(u+l)/d,(f-i)/d]}else{let d=Math.sqrt(1+h-r-c)*2;m=[(f+i)/d,(u+l)/d,d/4,(a-s)/d]}return pp(m)}var ku={LeftUpLeg:[-62,10,0],LeftLeg:[122,0,0],LeftFoot:[30,0,0],RightUpLeg:[0,-3,-2],RightLeg:[4,0,0],RightFoot:[35,-12,0],Neck:[10,0,0],Head:[6,0,0],LeftShoulder:[0,0,6],LeftArm:[-112.4,3.4,62.5],LeftForeArm:[0,-122.6,0],LeftHand:[0,0,-10],RightShoulder:[0,0,0],RightArm:[0,78,-8],RightForeArm:[0,14,0],RightHand:[0,0,0]};for(let e of["Left","Right"]){let t=e==="Left"?-1:1,o=e==="Left"?1:.35;["Index","Middle","Ring","Pinky"].forEach((n,r)=>{ku[e+"Hand"+n+"1"]=[0,0,t*(18+r*6)*o],ku[e+"Hand"+n+"2"]=[0,0,t*(26+r*6)*o],ku[e+"Hand"+n+"3"]=[0,0,t*16*o]})}function u0(e,t,o){let n=e-t;return n-=Math.round(n),Math.exp(-(n/o)*(n/o))}function h3(e){let t=9+20*Math.cos(2*Math.PI*e),o=4+13*u0(e,.14,.07)+57*u0(e,.72,.12),n=5*u0(e,.06,.04)-9*u0(e,.42,.12)+17*u0(e,.62,.05)-3*u0(e,.85,.1),r=-26*u0(e,.58,.06);return{hip:t,knee:o,ankle:n,toe:r}}function BS(e){let t=(e%1+1)%1,o=h3(t),n=h3(t+.5),r=Math.cos(2*Math.PI*t),a=Math.sin(2*Math.PI*t);return{swing:{LeftArm:[16*r,0,0],RightArm:[-16*r,0,0],LeftForeArm:[0,-14-8*Math.max(0,-r),0],RightForeArm:[0,14+8*Math.max(0,r),0]},pose:{Hips:[0,5*a,1.5*Math.cos(4*Math.PI*t)],Spine1:[3,-4*a,0],LeftUpLeg:[-o.hip,0,0],LeftLeg:[o.knee,0,0],LeftFoot:[o.ankle,0,0],LeftToeBase:[o.toe,0,0],RightUpLeg:[-n.hip,0,0],RightLeg:[n.knee,0,0],RightFoot:[n.ankle,0,0],RightToeBase:[n.toe,0,0],LeftArm:[0,0,-78],RightArm:[0,0,78],LeftHand:[0,0,-8],RightHand:[0,0,8]},sway:.022*r}}var u3=`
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
}`,Su=rs(),d3=`#extension GL_OES_standard_derivatives : enable
precision highp float;
${dp}
uniform float time;
${v3.roomGLSL()}
${Su.lanternGLSL(Su.TREE_LANTERN)}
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
${m3()}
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
}`;function jS(e,t){let o=e.texture({data:[[[120,100,90,255]]],min:"linear",mag:"linear"});return fetch(t).then(n=>{if(!n.ok)throw new Error("Could not load "+t);return n.blob()}).then(n=>createImageBitmap(n,{premultiplyAlpha:"none"}).catch(()=>new Promise((r,a)=>{let i=new Image;i.onload=()=>r(i),i.onerror=a,i.src=URL.createObjectURL(n)}))).then(n=>o({data:n,flipY:!1,min:"mipmap",mipmap:"nice",mag:"linear",wrapS:"clamp",wrapT:"clamp"})).catch(n=>console.error(n)),o}var g3={w:.13,h:.2},wu=e=>.011*(1-Math.pow(1-e,3));function US(){let e=[],t=[],o=[],n=[],r=[],a=(d,v,g,y,b,k,w)=>{let _=e.length/3;[d,v,g,y].forEach((E,F)=>{e.push(...E),t.push(...b),o.push(...w[F]),n.push(k)}),r.push(_,_+1,_+2,_,_+2,_+3)},{w:i,h:s}=g3,c=s/2,l=[[0,1],[1,1],[1,0],[0,0]],f=-.006,u=i+.001,h=c+.001;a([0,f,-h],[u,f,-h],[u,f,h],[0,f,h],[0,-1,0],1,[[0,1],[1,1],[1,0],[0,0]]),a([0,f+.001,-h],[0,f+.001,h],[u,f+.001,h],[u,f+.001,-h],[0,1,0],2,l),a([-u,f,-h],[0,f,-h],[0,f,h],[-u,f,h],[0,-1,0],2,l),a([-u,f+.001,-h],[-u,f+.001,h],[0,f+.001,h],[0,f+.001,-h],[0,1,0],2,l);let p=8;for(let d of[1,-1]){for(let g=0;g<p;g++){let y=g/p,b=(g+1)/p,k=(.002+y*(i-.002))*d,w=(.002+b*(i-.002))*d,_=wu(y),E=wu(b),F=d>0?y:1-y,N=d>0?b:1-b,H=1,A=-(E-_)/(w-k);a([k,_,-c],[w,E,-c],[w,E,c],[k,_,c],[A,H,0],3,[[F,1],[N,1],[N,0],[F,0]]),a([k,f+.001,c],[w,f+.001,c],[w,E,c],[k,_,c],[0,0,1],4,l),a([k,_,-c],[w,E,-c],[w,f+.001,-c],[k,f+.001,-c],[0,0,-1],4,l)}let v=i*d;a([v,f+.001,-c],[v,wu(1),-c],[v,wu(1),c],[v,f+.001,c],[d,0,0],4,l)}let m=10;for(let d=0;d<m;d++){let v=d/m,g=(d+1)/m,y=e.length/3;for(let[b,k]of[[v,-c],[g,-c],[g,c],[v,c]])e.push(b,0,k),t.push(0,1,0),o.push(b,(k+c)/s),n.push(5);r.push(y,y+1,y+2,y,y+2,y+3)}return{pos:e,nrm:t,uv:o,kind:n,idx:r}}function WS(){if(typeof document=="undefined")return null;let e=document.createElement("canvas");e.width=512,e.height=768;let t=e.getContext("2d");t.fillStyle="#ebe5d8",t.fillRect(0,0,512,768);let o=7,n=()=>(o=o*16807%2147483647,o/2147483647),r=(i,s,c,l,f,u,h)=>{for(let p=0;p<u;p++){let m=i+(n()-.5)*c*2,d=s+(n()-.5)*l*2,v=20+n()*60,g=t.createRadialGradient(m,d,0,m,d,v);g.addColorStop(0,`rgba(${f},${h})`),g.addColorStop(1,`rgba(${f},0)`),t.fillStyle=g,t.fillRect(m-v,d-v,v*2,v*2)}},a=t.createRadialGradient(236,280,10,256,300,125);a.addColorStop(0,"#3d4866"),a.addColorStop(1,"#232a3d"),t.fillStyle=a,t.beginPath(),t.arc(256,300,122,0,Math.PI*2),t.fill(),t.fillStyle="#b8873f",t.beginPath(),t.moveTo(64,452);for(let i=64;i<=448;i+=16)t.lineTo(i,446+n()*4);for(let i=448;i>=64;i-=16)t.lineTo(i,466+n()*4);t.fill(),t.strokeStyle="#2b2f3a",t.lineCap="round",[[120,392,500,5],[160,352,530,4],[205,307,558,3]].forEach(([i,s,c,l])=>{t.lineWidth=l,t.beginPath(),t.moveTo(i,c),t.lineTo(s,c),t.stroke()});for(let i=0;i<9e3;i++)t.fillStyle=`rgba(90,80,60,${n()*.05})`,t.fillRect(n()*512,n()*768,1,1);return e}var VS=`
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
		float r = u * ${g3.w.toFixed(3)};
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
}`,YS=`
precision highp float;
${dp}
uniform float time;
${Su.lanternGLSL(Su.TREE_LANTERN)}
uniform sampler2D cover;
varying vec3 v_pos, v_n;
varying vec2 v_uv;
varying float v_kind;
${m3()}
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
}`;function XS(){let e=[],t=[],o=[],n=[],r=[],a=[.36,.11,.07],i=[.1,.07,.05],s=[.78,.76,.72],c=[.55,.41,.26],l=[.8,.55,.22],f=[[0,-.15,l,2],[.0012,-.147,l,2],[.004,-.138,l,2],[.0058,-.125,c,2],[.0064,-.112,c,2],[.006,-.104,c,2],[.0066,-.102,s,1],[.0066,-.08,s,1],[.0062,-.074,s,1],[.0068,-.072,s,1],[.007,-.066,s,1],[.0058,-.064,a,0],[.0062,-.04,a,0],[.0058,0,a,0],[.0046,.06,a,0],[.0036,.11,a,0],[.003,.13,i,0],[.0026,.136,i,0],[0,.139,i,0]],u=16;for(let h=0;h<f.length;h++){let[p,m,d,v]=f[h],g=v===2?.45:1;for(let y=0;y<=u;y++){let b=y/u*Math.PI*2;e.push(Math.cos(b)*p,m,Math.sin(b)*p*g);let k=Math.max(h-1,0),w=Math.min(h+1,f.length-1),_=f[w][0]-f[k][0],E=f[w][1]-f[k][1],F=Math.hypot(_,E)||1;t.push(Math.cos(b)*E/F,-_/F,Math.sin(b)*E/F/g),o.push(...d),n.push(v)}}for(let h=0;h<f.length-1;h++)for(let p=0;p<u;p++){let m=h*(u+1)+p,d=m+u+1;r.push(m,d,m+1,m+1,d,d+1)}return{pos:e,nrm:t,col:o,mat:n,idx:r}}var KS=`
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
}`,QS=`
precision highp float;
${dp}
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
}`,ZS=`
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
}`,JS=`
precision highp float;
uniform float pulse;
varying vec2 v_c;
void main() {
	float d = length(v_c);
	float g = exp(-d * d * 6.0) * 0.10 + exp(-d * d * 30.0) * 0.08;
	gl_FragColor = vec4(vec3(1.0, 0.80, 0.45) * g * (0.75 + 0.25 * pulse), 1.0);
}`;mp.exports=e=>{let t="res/avatar/",o=null,n=Date.now(),r=()=>typeof window!="undefined"&&window.__streetClock!==void 0?window.__streetClock:(Date.now()-n)/1e3,a={glowPos:[d0.x,1.9,d0.z],glow:0};Promise.all([fetch(t+"avatar.json").then(N=>N.json()),fetch(t+"avatar.bin").then(N=>N.arrayBuffer())]).then(([N,H])=>{o=l(N,H)}).catch(N=>console.error(N));let i=null;Promise.all([fetch(t+"motion.json").then(N=>N.ok?N.json():null),fetch(t+"motion.bin").then(N=>N.ok?N.arrayBuffer():null)]).then(([N,H])=>{if(!N||!H)return;let A={};for(let q in N.clips){let O=N.clips[q],B=O.bones.length,se=new Float32Array(H,O.mean,B*4),J={};O.bones.forEach((ue,ie)=>{J[ue]=[se[ie*4],se[ie*4+1],se[ie*4+2],se[ie*4+3]]}),A[q]=Object.assign({},O,{Q:new Int16Array(H,O.q,O.frames*B*4),H:new Float32Array(H,O.hips,O.frames*3),meanQ:J})}i=A}).catch(()=>{});function s(N,H){let A=N.frames,q=N.bones.length,O=(H%A+A)%A,B=Math.floor(O)%A,se=(B+1)%A,J=O-Math.floor(O),ue={};for(let K=0;K<q;K++){let he=(B*q+K)*4,re=(se*q+K)*4,Se=N.Q[he],Ee=N.Q[he+1],lt=N.Q[he+2],ut=N.Q[he+3],Ut=N.Q[re],qe=N.Q[re+1],rt=N.Q[re+2],ft=N.Q[re+3];Se*Ut+Ee*qe+lt*rt+ut*ft<0&&(Ut=-Ut,qe=-qe,rt=-rt,ft=-ft),ue[N.bones[K]]=pp([Se+(Ut-Se)*J,Ee+(qe-Ee)*J,lt+(rt-lt)*J,ut+(ft-ut)*J])}let ie=B*3,ve=se*3;return{q:ue,hips:[N.H[ie]+(N.H[ve]-N.H[ie])*J,N.H[ie+1]+(N.H[ve+1]-N.H[ie+1])*J,N.H[ie+2]+(N.H[ve+2]-N.H[ie+2])*J]}}let c=e.texture({data:[[[255,255,255,255]]]});function l(N,H){let A=(ee,Ge)=>new Float32Array(H,ee,Ge),q=N.bones,O=q.length,B={};q.forEach((ee,Ge)=>{B[ee.name]=Ge});let se=[];for(let ee=0;ee<O;ee++)se.push(Array.from(A(N.ibm+ee*64,16)));let J=q.map(ee=>fa(ee.t,ee.r,ee.s)),ue=[];for(let ee=0;ee<O;ee++){let Ge=q[ee].parent;ue[ee]=Ge<0?J[ee]:Wn(ue[Ge],J[ee])}let ie=ue.map(hp),ve=N.meshes.map(ee=>{let Ge=A(ee.pos,ee.n*3),je=A(ee.nrm,ee.n*3),Fe=A(ee.uv,ee.n*2),mt=new Uint8Array(H,ee.jnt,ee.n*4),Lt=A(ee.wgt,ee.n*4),Et=new Uint16Array(H,ee.idx,ee.ni),yt={};for(let Mt in ee.morphs){let qo=ee.morphs[Mt];yt[Mt]={idx:new Uint16Array(H,qo.idx,qo.n),d:A(qo.d,qo.n*3)}}let Gt=new Float32Array(ee.n*3),kt=new Float32Array(ee.n*3),Xt=new Float32Array(ee.n*3),At=e.buffer({data:Gt,usage:"dynamic"}),zt=e.buffer({data:kt,usage:"dynamic"}),Qt=/avaturn_hair/.test(ee.name),bt=/EyeAO|Eyelash/.test(ee.name),lo=/Body|Head/.test(ee.name),Lo=ee.kind||0;return{m:ee,pos:Ge,nrm:je,uv:Fe,jnt:mt,wgt:Lt,idx:Et,morphs:yt,outP:Gt,outN:kt,work:Xt,pb:At,nbuf:zt,tex:ee.tex?jS(e,t+ee.tex):c,kind:Lo,alphaScale:/EyeAO/.test(ee.name)?.25:1,blend:ee.blend||Qt,alphaCut:Qt?.35:bt?.02:0,skin:lo?1:0}}),K=e({vert:u3,frag:d3,attributes:{position:e.prop("pb"),normal:e.prop("nb"),uv:e.prop("uv")},elements:e.prop("el"),uniforms:{tex:e.prop("tex"),alphaCut:e.prop("alphaCut"),skin:e.prop("skin"),kind:e.prop("kind"),alphaScale:e.prop("alphaScale"),glowPos:()=>a.glowPos,glowLight:()=>a.glow,boothLamp:()=>_&&!E?_.lamp:[0,0,0,0],court:()=>_||E?0:1,candle:()=>E?1:0},cull:{enable:!1}}),he=e({vert:u3,frag:d3,attributes:{position:e.prop("pb"),normal:e.prop("nb"),uv:e.prop("uv")},elements:e.prop("el"),uniforms:{tex:e.prop("tex"),alphaCut:e.prop("alphaCut"),skin:e.prop("skin"),kind:e.prop("kind"),alphaScale:e.prop("alphaScale"),glowPos:()=>a.glowPos,glowLight:()=>a.glow,boothLamp:()=>_&&!E?_.lamp:[0,0,0,0],court:()=>_||E?0:1,candle:()=>E?1:0},cull:{enable:!1},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"one",dstAlpha:"one minus src alpha"}}}),re=.3;for(let ee of ve)if(ee.uvBuf=e.buffer(ee.uv),/Body/.test(ee.m.name)){let Ge=[],je=[];for(let Fe=0;Fe<ee.idx.length;Fe+=3){let mt=ee.idx[Fe],Lt=ee.idx[Fe+1],Et=ee.idx[Fe+2];(ee.pos[mt*3+1]<re&&ee.pos[Lt*3+1]<re&&ee.pos[Et*3+1]<re?je:Ge).push(mt,Lt,Et)}ee.el=e.elements({data:new Uint16Array(Ge),type:"uint16"}),je.length&&(ee.sockEl=e.elements({data:new Uint16Array(je),type:"uint16"}))}else ee.el=e.elements({data:ee.idx,type:"uint16"});let Se=ue[B.Hips],Ee=xs([1,0,0],-Math.PI/2),lt=Wn(fa([d0.x-Se[12]*Er,d0.hipY-Se[14]*Er,d0.z+Se[13]*Er],Ee,[1,1,1]),fa([0,0,0],[0,0,0,1],[Er,Er,Er])),ut=new Array(O),Ut=-1,qe=(ee,Ge,je)=>Wn(fa([ee,0,Ge],xs([0,1,0],je),[1,1,1]),fa([0,0,0],[0,0,0,1],[Er,Er,Er])),rt=["LeftFoot","RightFoot","LeftToeBase","RightToeBase"].map(ee=>B[ee]),ft=rt.map(ee=>ue[ee][13]*Er);function Ot(ee){if(i&&i.walk)return ho(ee);let Ge=BS(ee.phase),je={},Fe=kt=>{for(let Xt in kt){let At=kt[Xt],zt=bu(At[0],At[1],At[2]);je[Xt]=je[Xt]?Yo(je[Xt],zt):zt}};Fe(Ge.swing),Fe(Ge.pose);let mt=Math.cos(ee.heading),Lt=-Math.sin(ee.heading),Et=qe(ee.x+mt*Ge.sway,ee.z+Lt*Ge.sway,ee.heading),yt=new Array(O);for(let kt=0;kt<O;kt++){let Xt=q[kt],At=J[kt],zt=je[Xt.name];if(zt){let Qt=ie[kt],bt=Yo(Wa(Qt),Yo(zt,Qt));At=fa(Xt.t,Yo(Xt.r,bt),Xt.s)}yt[kt]=Xt.parent<0?Wn(Et,At):Wn(yt[Xt.parent],At)}let Gt=1/0;rt.forEach((kt,Xt)=>{Gt=Math.min(Gt,yt[kt][13]-ft[Xt])});for(let kt=0;kt<O;kt++)yt[kt]=yt[kt].slice(),yt[kt][13]-=Gt,ut[kt]=Wn(yt[kt],se[kt]);return{blink:0}}function ho(ee){let Ge=i.walk,je=s(Ge,(ee.phase+Ge.phase0)*Ge.frames),Fe=qe(ee.x,ee.z,ee.heading),mt=new Array(O),Lt=B.Hips;for(let yt=0;yt<O;yt++){let Gt=q[yt],kt=J[yt],Xt=je.q[Gt.name];if(Xt){let At=ie[yt],zt=Yo(Wa(At),Yo(Xt,At)),Qt=yt===Lt?[Gt.t[0]+je.hips[0],Gt.t[1]+je.hips[1],Gt.t[2]+je.hips[2]]:Gt.t;kt=fa(Qt,Yo(Gt.r,zt),Gt.s)}mt[yt]=Gt.parent<0?Wn(Fe,kt):Wn(mt[Gt.parent],kt)}let Et=1/0;rt.forEach((yt,Gt)=>{Et=Math.min(Et,mt[yt][13]-ft[Gt])});for(let yt=0;yt<O;yt++)mt[yt]=mt[yt].slice(),mt[yt][13]-=Et,ut[yt]=Wn(mt[yt],se[yt]);return{blink:0}}function Rt(ee,Ge){let je=Math.sin(ee*2*Math.PI/4.6),Fe=Math.sin(ee*.37)*.6+Math.sin(ee*.83+1)*.4,mt={LeftUpLeg:[-86,-6,0],RightUpLeg:[-84,7,0],LeftLeg:[88,0,0],RightLeg:[82,0,0],LeftFoot:[-4,0,0],RightFoot:[-2,0,0],Spine:[6,0,0],Spine1:[5+je*.8,0,0],Spine2:[4+je*.6,0,0],Neck:[10,0,0],Head:[12+Fe*2,Fe*2.5,0],LeftArm:[0,0,-72],RightArm:[0,0,72],LeftForeArm:[0,-62,0],RightForeArm:[0,62,0],LeftHand:[0,0,-10],RightHand:[0,0,10]},Lt={};for(let At in mt){let zt=mt[At];Lt[At]=bu(zt[0],zt[1],zt[2])}let Et=qe(Ge.x,Ge.z,Ge.heading),yt=new Array(O);for(let At=0;At<O;At++){let zt=q[At],Qt=J[At],bt=Lt[zt.name];if(bt){let lo=ie[At],Lo=Yo(Wa(lo),Yo(bt,lo));Qt=fa(zt.t,Yo(zt.r,Lo),zt.s)}yt[At]=zt.parent<0?Wn(Et,Qt):Wn(yt[zt.parent],Qt)}let kt=yt[B.Hips][13]-(Ge.y+.1);for(let At=0;At<O;At++)yt[At]=yt[At].slice(),yt[At][13]-=kt,ut[At]=Wn(yt[At],se[At]);let Xt=ee%4.1;return{blink:Xt<.16?Math.sin(Xt/.16*Math.PI):0}}let wt=ee=>[ue[ee][12],ue[ee][13],ue[ee][14]],we=(ee,Ge)=>{let je=df(ee),Fe=df(hi(Ge,gs(je,up(Ge,je)))),mt=Mu(je,Fe);return hp([je[0],je[1],je[2],0,Fe[0],Fe[1],Fe[2],0,mt[0],mt[1],mt[2],0,0,0,0,1])},et={};for(let ee of["Left","Right"]){let Ge=B[ee+"Arm"],je=B[ee+"ForeArm"],Fe=B[ee+"Hand"],mt=B[ee+"HandMiddle1"];et[ee]={a:Ge,f:je,h:Fe,upper:_u(hi(wt(je),wt(Ge)))*Er,fore:_u(hi(wt(Fe),wt(je)))*Er,dir0:df(hi(wt(je),wt(Ge))),qf0:we(hi(wt(Fe),wt(je)),[0,1,0]),qh0:we(hi(wt(mt),wt(Fe)),[0,1,0])}}let It={};for(let ee of["Left","Right"])It[et[ee].a]={side:ee,part:0},It[et[ee].f]={side:ee,part:1},It[et[ee].h]={side:ee,part:2};function xt(ee,Ge,je){if(!ee||!ee.length)return{x:.5,lift:0,press:0,finger:1,busy:0};let Fe=0,mt=ee.length-1,Lt=-1;for(;Fe<=mt;){let qo=Fe+mt>>1;ee[qo].t<=Ge?(Lt=qo,Fe=qo+1):mt=qo-1}let Et=ee[ee.length-1],yt=ee[0],Gt=Lt>=0?ee[Lt]:{t:Et.t-je,x:Et.x,w:Et.w},kt=Lt+1<ee.length?ee[Lt+1]:{t:yt.t+je,x:yt.x,w:yt.w},Xt=Math.max(.05,kt.t-Gt.t),At=Math.min(.14,Xt*.45),zt=Math.max(0,Math.min(1,(Ge-Gt.t-At)/Math.max(Xt-At-.03,.02))),Qt=zt*zt*(3-2*zt),bt=Ge-Gt.t,lo=(.55+.45*Gt.w)*Math.exp(-bt/.11),Lo=kt.t-Ge,Mt=Lo<.05?(.55+.45*kt.w)*(1-Lo/.05):0;return{x:Gt.x+(kt.x-Gt.x)*Qt,lift:Math.sin(Math.PI*zt)*Math.min(.05,.012+Xt*.03)*(Xt>2.5?.4:1),press:Math.max(lo,Mt),finger:Mt>lo?((Lt+1)*7+3)%4:(Math.max(Lt,0)*7+3)%4,busy:Math.exp(-bt/.9)}}let tt={lean:0,turn:0,nod:0,pedal:0,last:-1},ko=["Index","Middle","Ring","Pinky"];function S(ee){let Ge=v3.PLAY,je=f3.cues,Fe=f3.time(),mt=je&&je.dur||158,Lt={Left:xt(je&&je.left,Fe,mt),Right:xt(je&&je.right,Fe,mt)},Et=.35;if(je&&je.level&&je.level.length){let ro=Fe*8,vo=Math.floor(ro)%je.level.length,Dn=(vo+1)%je.level.length;Et=je.level[vo]+(je.level[Dn]-je.level[vo])*(ro-Math.floor(ro))}let yt=tt.last<0?0:Math.min(.1,Math.max(0,ee-tt.last));tt.last=ee;let Gt=ro=>Math.min(1,yt*ro);tt.lean+=(Et-tt.lean)*Gt(1.2),tt.turn+=(Lt.Right.busy-Lt.Left.busy-tt.turn)*Gt(1.5),tt.nod+=(Math.max(Lt.Right.press,Lt.Left.press*.7)-tt.nod)*Gt(6),tt.pedal+=((Lt.Left.busy>.35?1:.15)-tt.pedal)*Gt(5);let kt=Math.sin(ee*2*Math.PI/4.6),Xt=Math.sin(Fe*.41)*.6+Math.sin(Fe*.17+1)*.4,At={LeftUpLeg:[-80,-9,0],RightUpLeg:[-77,9,0],LeftLeg:[86,0,0],RightLeg:[64,0,0],LeftFoot:[-2,0,0],RightFoot:[12-10*tt.pedal,0,0],Spine:[9+3.5*tt.lean+Xt*1.6,tt.turn*2.5,-tt.turn*1.6],Spine1:[7+kt*.8+2.5*tt.lean,tt.turn*2.5,-tt.turn*1.2],Spine2:[6+kt*.6+Xt*.8,tt.turn*1.5,0],Neck:[13+3*tt.lean,tt.turn*3,0],Head:[15+tt.nod*3.5+Xt*1.5,tt.turn*5,Xt*1.5]};for(let ro of["Left","Right"]){let vo=ro==="Left"?-1:1,Dn=Lt[ro];ko.forEach((V,ge)=>{let Ke=ge===Dn.finger?Dn.press:Dn.press*.2;At[ro+"Hand"+V+"1"]=[0,0,vo*(20+3*ge+20*Ke)],At[ro+"Hand"+V+"2"]=[0,0,vo*(26+4*ge-6*Ke)],At[ro+"Hand"+V+"3"]=[0,0,vo*14]}),At[ro+"HandThumb1"]=[0,vo*-18,vo*10]}let zt={};for(let ro in At){let vo=At[ro];zt[ro]=bu(vo[0],vo[1],vo[2])}let Qt=ue[B.Hips][13]*Er,bt=Wn(fa([Ge.stoolX,Ge.stoolTop+.1-Qt,Ge.stoolFront+.15],xs([0,1,0],Ge.heading),[1,1,1]),fa([0,0,0],[0,0,0,1],[Er,Er,Er])),lo=(Ge.keyX0+Ge.keyX1)/2,Lo={};for(let ro of["Left","Right"]){let vo=Lt[ro],Dn=ro==="Left"?lo-.4+.33*vo.x:lo+.07+.33*vo.x;Lo[ro]=[Dn,Ge.keyTop+.062+vo.lift-vo.press*.012,Ge.keyFront+.075]}let Mt=new Array(O),qo={},xa=[0,1,0];for(let ro=0;ro<O;ro++){let vo=q[ro],Dn=J[ro],V=zt[vo.name],ge=It[ro];if(ge){let Ke=et[ge.side];if(ge.part===0){let ht=Mt[vo.parent],dt=Wn(ht,J[ro]),rn=[dt[12],dt[13],dt[14]],yn=Yo(hp(ht),Wa(ie[vo.parent])),zr=hi(Lo[ge.side],rn),Zo=_u(zr),Cr=(Ke.upper+Ke.fore)*.995;Zo>Cr&&(zr=gs(zr,Cr/Zo),Zo=Cr);let bn=gs(zr,1/Zo),Fo=(Ke.upper*Ke.upper-Ke.fore*Ke.fore+Zo*Zo)/(2*Zo),Rr=Math.sqrt(Math.max(0,Ke.upper*Ke.upper-Fo*Fo)),So=[ge.side==="Left"?-.6:.6,-.8,.3];So=df(hi(So,gs(bn,up(So,bn))));let un=pf(rn,pf(gs(bn,Fo),gs(So,Rr)));Ke.T=pf(rn,zr),Ke.elbow=un;let Yr=df(hi(un,rn)),ar=Yo(HS($S(yn,Ke.dir0),Yr),yn);qo[ro]=ar,V=Yo(Wa(yn),ar)}else if(ge.part===1){let ht=Yo(we(hi(Ke.T,Ke.elbow),xa),Wa(Ke.qf0));qo[ro]=ht,V=Yo(Wa(qo[vo.parent]),ht)}else{let ht=Lt[ge.side],dt=Yo(we([ge.side==="Left"?.12:-.12,-.2-.1*ht.press,-1],xa),Wa(Ke.qh0));qo[ro]=dt,V=Yo(Wa(qo[vo.parent]),dt)}}if(V){let Ke=ie[ro],ht=Yo(Wa(Ke),Yo(V,Ke));Dn=fa(vo.t,Yo(vo.r,ht),vo.s)}Mt[ro]=vo.parent<0?Wn(bt,Dn):Wn(Mt[vo.parent],Dn)}for(let ro=0;ro<O;ro++)ut[ro]=Wn(Mt[ro],se[ro]);a.pianist={head:[Mt[B.Head][12],Mt[B.Head][13],Mt[B.Head][14]]};let gi=ee%4.3;return{blink:gi<.16?Math.sin(gi/.16*Math.PI):0}}function co(ee,Ge){if(E)return S(ee);if(_)return Rt(ee,_);if(Ge)return Ot(Ge);let je=Math.sin(ee*2*Math.PI/4.2),Fe=ee%3.7,mt=Fe<.16?Math.sin(Fe/.16*Math.PI):0,Lt=Math.sin(ee*.45),Et=Math.sin(ee*.31+.8),yt=Math.max(0,Math.sin(ee*.085)-.75)*4,Gt={RightArm:[0,-22*yt,11*Lt],RightForeArm:[0,8+26*yt,0],RightHand:[38*Et,0,6*Math.sin(ee*.7)],LeftUpLeg:[0,0,3.2*Math.sin(ee*.36)],RightFoot:[5*Math.sin(ee*.52+.4),0,0],Head:[0,1.6*Math.sin(ee*.21),0]};["Index","Middle","Ring","Pinky"].forEach((bt,lo)=>{let Lo=Math.sin(ee*1.1-lo*.5);Gt["RightHand"+bt+"1"]=[0,0,8+12*Lo],Gt["RightHand"+bt+"2"]=[0,0,6+10*Lo]});let kt={},Xt=(bt,lo)=>{for(let Lo in bt){let Mt=bt[Lo],qo=bu(Mt[0]*lo,Mt[1]*lo,Mt[2]*lo);kt[Lo]=kt[Lo]?Yo(kt[Lo],qo):qo}};Xt(ku,1),Xt({Spine1:[je*.8,0,0],Spine2:[je*.6,0,0]},1),Xt(Gt,1);let At=new Array(O),zt=new Array(O);for(let bt=0;bt<O;bt++){let lo=q[bt],Lo=J[bt],Mt=kt[lo.name];if(Mt){let qo=ie[bt],xa=Yo(Wa(qo),Yo(Mt,qo));Lo=fa(lo.t,Yo(lo.r,xa),lo.s)}At[bt]=lo.parent<0?Wn(lt,Lo):Wn(At[lo.parent],Lo),zt[bt]=null}for(let bt=0;bt<O;bt++)ut[bt]=Wn(At[bt],se[bt]);let Qt=bt=>[bt[12],bt[13],bt[14]];return a.headPos=Qt(At[B.Head]),a.hipsPos=Qt(At[B.Hips]),a.headM=At[B.Head],{blink:mt}}function Jt(ee,Ge){let{pos:je,nrm:Fe,jnt:mt,wgt:Lt,outP:Et,outN:yt,work:Gt,m:kt}=ee,Xt=kt.n,At=je;if(Ge){Gt.set(je);for(let zt in ee.morphs){let Qt=Ge[zt]||0;if(Qt<=0)continue;let bt=ee.morphs[zt];for(let lo=0;lo<bt.idx.length;lo++){let Lo=bt.idx[lo]*3;Gt[Lo]+=bt.d[lo*3]*Qt,Gt[Lo+1]+=bt.d[lo*3+1]*Qt,Gt[Lo+2]+=bt.d[lo*3+2]*Qt}}At=Gt}for(let zt=0;zt<Xt;zt++){let Qt=At[zt*3],bt=At[zt*3+1],lo=At[zt*3+2],Lo=Fe[zt*3],Mt=Fe[zt*3+1],qo=Fe[zt*3+2],xa=0,gi=0,ro=0,vo=0,Dn=0,V=0;for(let Ke=0;Ke<4;Ke++){let ht=Lt[zt*4+Ke];if(ht===0)continue;let dt=ut[mt[zt*4+Ke]];xa+=ht*(dt[0]*Qt+dt[4]*bt+dt[8]*lo+dt[12]),gi+=ht*(dt[1]*Qt+dt[5]*bt+dt[9]*lo+dt[13]),ro+=ht*(dt[2]*Qt+dt[6]*bt+dt[10]*lo+dt[14]),vo+=ht*(dt[0]*Lo+dt[4]*Mt+dt[8]*qo),Dn+=ht*(dt[1]*Lo+dt[5]*Mt+dt[9]*qo),V+=ht*(dt[2]*Lo+dt[6]*Mt+dt[10]*qo)}Et[zt*3]=xa,Et[zt*3+1]=gi,Et[zt*3+2]=ro;let ge=Math.hypot(vo,Dn,V)||1;yt[zt*3]=vo/ge,yt[zt*3+1]=Dn/ge,yt[zt*3+2]=V/ge}kt.grid&&!Ro&&!_&&!E&&Mo(ee),ee.sway&&Ui(ee),ee.pb.subdata(Et),ee.nbuf.subdata(yt)}function Mo(ee){let[Ge,je]=ee.m.grid,Fe=ee.outP,mt=ee.outN,Lt=p3.seat+.012;for(let Et=1;Et<Ge;Et++){let yt=Math.pow(1-Et/(Ge-1),1.5);for(let Gt=0;Gt<je;Gt++){let kt=(Et*je+Gt)*3;Fe[kt+1]>Lt?Fe[kt+1]=Lt+(Fe[kt+1]-Lt)*Math.max(yt,.15):Fe[kt+1]=Lt}}for(let Et=0;Et<mt.length;Et+=3)mt[Et]=0,mt[Et+1]=1,mt[Et+2]=0}let Ro=!1,xn=(ee,Ge,je,Fe,mt)=>({bone:B[ee],rate:Ge,damp:je,drag:Fe,most:mt,x:[0,0,0],v:[0,0,0],p:null,vel:[0,0,0]}),Lr={head:xn("Head",15,.32,.012,.035),chest:xn("Spine2",9,.38,.03,.1),hips:xn("Hips",7,.42,.045,.16)},Kn=-1;function ti(ee){let Ge=Kn<0?0:ee-Kn;Kn=ee;for(let je in Lr){let Fe=Lr[je],mt=ut[Fe.bone],Lt=ue[Fe.bone],Et=Lt[12],yt=Lt[13],Gt=Lt[14],kt=[mt[0]*Et+mt[4]*yt+mt[8]*Gt+mt[12],mt[1]*Et+mt[5]*yt+mt[9]*Gt+mt[13],mt[2]*Et+mt[6]*yt+mt[10]*Gt+mt[14]];if(!Fe.p||!(Ge>0)||Ge>.25||Math.hypot(kt[0]-Fe.p[0],kt[1]-Fe.p[1],kt[2]-Fe.p[2])>.5){Fe.p=kt,Fe.x=[0,0,0],Fe.v=[0,0,0],Fe.vel=[0,0,0];continue}let Xt=[(kt[0]-Fe.p[0])/Ge,(kt[1]-Fe.p[1])/Ge,(kt[2]-Fe.p[2])/Ge],At=Math.max(1,Math.ceil(Ge/.016)),zt=Ge/At;for(let bt=0;bt<3;bt++){let lo=Math.max(-30,Math.min(30,(Xt[bt]-Fe.vel[bt])/Ge)),Lo=-Xt[bt]*Fe.drag;for(let Mt=0;Mt<At;Mt++)Fe.v[bt]+=((Lo-Fe.x[bt])*Fe.rate*Fe.rate-2*Fe.damp*Fe.rate*Fe.v[bt]-lo)*zt,Fe.x[bt]+=Fe.v[bt]*zt}let Qt=Math.hypot(Fe.x[0],Fe.x[1],Fe.x[2]);if(Qt>Fe.most){let bt=Fe.most/Qt;Fe.x=[Fe.x[0]*bt,Fe.x[1]*bt,Fe.x[2]*bt]}Fe.p=kt,Fe.vel=Xt}}for(let ee of ve){let Ge=ee.m,je=Ge.n,Fe=null,mt=null;if(Ge.kind===9){mt="head",Fe=new Float32Array(je);for(let Lt=0;Lt<je;Lt++){let Et=ee.uv[Lt*2]<-.5?0:ee.uv[Lt*2+1];Fe[Lt]=Et*Et}}else if(Ge.name==="scarf"){mt="chest",Fe=new Float32Array(je);for(let Lt=0;Lt<je;Lt++)Fe[Lt]=f(1.52,1.12,ee.pos[Lt*3+1])}else if(Ge.grid){mt="hips",Fe=new Float32Array(je);let Lt=Ge.grid[0],Et=Ge.grid[1];for(let yt=0;yt<je;yt++)Fe[yt]=Math.pow(Math.floor(yt/Et)/(Lt-1),1.6)}Fe&&(ee.sway=Fe,ee.spring=Lr[mt],ee.loose=mt)}function Ui(ee){if(!Ro&&!E&&!_)return;let Ge=ee.spring.x,je=ee.sway,Fe=ee.outP;if(!(Math.abs(Ge[0])+Math.abs(Ge[1])+Math.abs(Ge[2])<1e-5))for(let mt=0,Lt=je.length;mt<Lt;mt++){let Et=je[mt];Et>0&&(Fe[mt*3]+=Ge[0]*Et,Fe[mt*3+1]+=Ge[1]*Et,Fe[mt*3+2]+=Ge[2]*Et)}}function I0(ee,Ge){Ro=!!Ge;let je=co(ee,Ge);ti(ee);let Fe={eyeBlinkLeft:je.blink,eyeBlinkRight:je.blink};for(let mt of ve)Jt(mt,Object.keys(mt.morphs).length?Fe:null);a.pose=je}return{parts:ve,update:I0,drawOpaque:K,drawBlend:he,state:a}}function f(N,H,A){let q=Math.min(1,Math.max(0,(A-N)/(H-N)));return q*q*(3-2*q)}let u=US(),h=WS(),p=h?e.texture({data:h,flipY:!1,min:"linear",mag:"linear"}):c,m=e({vert:VS,frag:YS,attributes:{position:u.pos,normal:u.nrm,uv:u.uv,kind:u.kind},elements:new Uint16Array(u.idx),uniforms:{model:e.prop("model"),turn:0,fold:1.12,cover:p},cull:{enable:!1}}),d=XS(),v=e({vert:KS,frag:QS,attributes:{position:d.pos,normal:d.nrm,color:d.col,mat:d.mat},elements:new Uint16Array(d.idx),uniforms:{model:e.prop("model"),pulse:e.prop("pulse")},cull:{enable:!1}}),g=e({vert:ZS,frag:JS,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,uniforms:{center:e.prop("center"),size:e.prop("size"),pulse:e.prop("pulse")},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}},cull:{enable:!1}});function y(N){let H=N.headM,A=ve=>{let K=Math.hypot(...ve)||1;return ve.map(he=>he/K)},q=A([H[4],H[5],H[6]]),O=A([H[8],H[9],H[10]]),B=q,se=O.map(ve=>-ve),J=[se[1]*B[2]-se[2]*B[1],se[2]*B[0]-se[0]*B[2],se[0]*B[1]-se[1]*B[0]],ue=N.headPos,ie=[0,1,2].map(ve=>ue[ve]+q[ve]*.06+O[ve]*.185);return[J[0],J[1],J[2],0,se[0],se[1],se[2],0,B[0],B[1],B[2],0,ie[0],ie[1],ie[2],1]}let b=-1,k="",w=null,_=null,E=!1;function F(N){if(!o)return;let H=(l3.motion,r()),A=w?[w.x,w.z,w.heading,w.phase].map(O=>O.toFixed(4)).join():"";(_||E||A!==k||!w&&Math.abs(H-b)>(l3.isPhone?1/30:0))&&(o.update(H,w),b=H,k=A);for(let O of o.parts)O.blend||(o.drawOpaque({pb:O.pb,nb:O.nbuf,uv:O.uvBuf,el:O.el,tex:O.tex,alphaCut:O.alphaCut,skin:O.skin,kind:O.kind,alphaScale:O.alphaScale}),O.sockEl&&o.drawOpaque({pb:O.pb,nb:O.nbuf,uv:O.uvBuf,el:O.sockEl,tex:c,alphaCut:0,skin:0,kind:8,alphaScale:1}));let q=o.state;if(q.headM&&!w&&!_&&!E){m({model:y(q)});let O=q.headPos,B=Math.sin(H*1.3)*.02,se=[O[0],O[1]+.62+B,O[2]+.05],J=H*.6,ue=fa(se,Yo(xs([0,1,0],J),xs([0,0,1],.18)),[1.2,1.2,1.2]),ie=.5+.5*Math.sin(H*2);v({model:ue,pulse:ie}),a.glowPos=se,a.glow=.06+.03*ie,g({center:[se[0],se[1]-.12,se[2]],size:.1,pulse:ie})}for(let O of o.parts)O.blend&&o.drawBlend({pb:O.pb,nb:O.nbuf,uv:O.uvBuf,el:O.el,tex:O.tex,alphaCut:O.alphaCut,skin:O.skin,kind:O.kind,alphaScale:O.alphaScale})}return F.state=a,F.place=d0,F.setWalk=N=>{w=N||null,w&&(a.glow=0)},F.setSeat=N=>{_=N||null,a.glow=_?0:a.glow,b=-1},F.setPiano=N=>{N=!!N,N!==E&&(E=N,E&&(a.glow=0),b=-1)},F};mp.exports.PLACE=d0});var vp=ye((Dz,y3)=>{"use strict";y3.exports={name:"Muzammil",title:"Hi, I\u2019m Muzammil.",text:`I\u2019m a self-taught artist. I paint emotions. Grief, longing, love, and the quiet ways we keep holding on. I borrow the light and stillness of the Renaissance to talk about very modern feelings.

This gallery is my portfolio, built brick by pixel, so my work has a home that never closes. Every painting comes with a few words, because some feelings need both a frame and a sentence.

You\u2019ll find me in the tree court, catching sunlight and trying not to get too absorbed. Wander the halls, stay as long as you like, and don\u2019t worry about the time. In here, the only thing that\u2019s drying is the paint.`}});var xp=ye((Gz,S3)=>{"use strict";var k3=Or(),b3=Cl(),ys=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function gp(){return k3.isPhone||!window.matchMedia||!window.matchMedia("(pointer: fine)").matches?!1:window.innerWidth>=900&&window.innerHeight>=520}var eE=`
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
`,w3=!1;function M3(){if(w3)return;w3=!0;let e=document.createElement("style");e.textContent=eE,document.head.appendChild(e)}var tE='<svg class="visit-play" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="10.2"/><path d="M10 8.4l6 3.6-6 3.6z" fill="currentColor" stroke="none"/></svg>';function oE(e){return!e||!e.visit||!gp()?"":(M3(),`<button type="button" class="visit-btn" data-visit="${ys(e.slug||"")}" aria-label="Visit what remained: watch ${ys(e.title)} come to life">${tE}<span>Visit what remained</span></button>`)}function nE(e){let t=e.getContext("2d");e.width=e.height=160;let o=t.createImageData(160,160),n=!0,r=0;return function a(i){if(n){if(i-r>70){r=i;let s=o.data;for(let c=0;c<s.length;c+=4){let l=Math.random()*255;s[c]=s[c+1]=s[c+2]=l,s[c+3]=255}t.putImageData(o,0,0),e.style.transform=`translate(${(Math.random()*6-3).toFixed(1)}%, ${(Math.random()*6-3).toFixed(1)}%)`}requestAnimationFrame(a)}}(0),()=>{n=!1}}var mf=null;function rE(e){if(mf||!e||!e.visit)return;M3();let t=document.activeElement;document.body.classList.add("visiting");let o="images/web/"+e.slug+(k3.isPhone?"-1024":"")+".webp",n=document.createElement("div");n.className="visit",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Visiting "+e.title),n.innerHTML=`
		<video muted playsinline preload="auto" ${e.visit.poster?`poster="${ys(e.visit.poster)}"`:""}></video>
		<img class="visit-art" alt="${ys(e.title)}, ${ys(b3(e))}" src="${ys(o)}">
		<canvas class="visit-grain" aria-hidden="true"></canvas>
		<div class="visit-vignette" aria-hidden="true"></div>
		<div class="visit-bar top" aria-hidden="true"></div>
		<div class="visit-bar bottom" aria-hidden="true"></div>
		<div class="visit-title">
			<span class="visit-kicker">A visit</span>
			<span class="visit-name">${ys(e.title)}</span>
			<span class="visit-meta">${ys(b3(e))}</span>
		</div>
		<button type="button" class="visit-close" aria-label="Return to the gallery">\xD7</button>
		<button type="button" class="visit-skip">Skip</button>
		<div class="visit-end">
			<button type="button" class="primary" data-act="back">Return to the gallery</button>
			<button type="button" data-act="again">Watch again</button>
		</div>`,document.body.appendChild(n);let r=n.querySelector("video"),a=n.querySelector(".visit-title"),i=nE(n.querySelector(".visit-grain")),s=[],c=(v,g)=>s.push(setTimeout(v,g)),l=v=>v.stopPropagation();["mousedown","pointerdown","click","wheel","touchstart","touchmove"].forEach(v=>n.addEventListener(v,l));let f=v=>{v.key==="Escape"?(v.preventDefault(),d()):v.key===" "&&!(v.target&&v.target.tagName==="BUTTON")&&(v.preventDefault(),p()),v.stopImmediatePropagation()};window.addEventListener("keydown",f,!0);let u=v=>v.stopImmediatePropagation();window.addEventListener("keyup",u,!0);let h=!1;function p(){h||(h=!0,a.classList.add("on"),n.classList.add("resolved"),c(()=>{let v=n.querySelector('[data-act="back"]');v&&v.focus({preventScroll:!0})},1300))}function m(){h=!1,n.classList.remove("resolved"),a.classList.remove("on");try{r.currentTime=0}catch(g){}let v=r.play();v&&v.catch&&v.catch(()=>p()),n.classList.add("playing"),c(()=>{h||a.classList.add("on")},1600),c(()=>{h||a.classList.remove("on")},6200)}r.addEventListener("timeupdate",()=>{r.duration&&r.currentTime>r.duration-1.2&&p()}),r.addEventListener("ended",p),r.addEventListener("error",p);function d(){if(mf){mf=null,s.forEach(clearTimeout),n.classList.remove("on");try{r.pause()}catch(v){}window.removeEventListener("keydown",f,!0),window.removeEventListener("keyup",u,!0),document.body.classList.remove("visiting"),setTimeout(()=>{i(),n.remove(),t&&t.focus&&t.focus({preventScroll:!0})},1150)}}n.querySelector(".visit-close").addEventListener("click",d),n.querySelector(".visit-skip").addEventListener("click",()=>{try{r.pause()}catch(v){}p()}),n.querySelector(".visit-end").addEventListener("click",v=>{let g=v.target.closest("button");g&&(g.dataset.act==="back"&&d(),g.dataset.act==="again"&&(s.forEach(clearTimeout),m()))}),r.src=e.visit.video,mf={close:d},requestAnimationFrame(()=>{n.classList.add("on"),c(m,1300)})}var _3={};function aE(e){if(!e||!e.visit||_3[e.visit.video]||!gp())return;_3[e.visit.video]=!0;let t=document.createElement("link");t.rel="preload",t.as="video",t.href=e.visit.video,document.head.appendChild(t)}S3.exports={available:gp,button:oE,open:rE,warm:aE,get active(){return!!mf}}});var A3=ye((qz,T3)=>{"use strict";var iE=Or(),Dc=[0,0],Pc=[0,0],Oi=null,bp=0;if(typeof window!="undefined"){window.addEventListener("pointermove",t=>{t.pointerType!=="touch"&&(Dc[0]=Math.max(-1,Math.min(1,t.clientX/window.innerWidth*2-1)),Dc[1]=Math.max(-1,Math.min(1,t.clientY/window.innerHeight*2-1)),bp=performance.now())},{passive:!0});let e=()=>{bp=performance.now()};["wheel","touchstart","touchmove","keydown","pointerdown"].forEach(t=>window.addEventListener(t,e,{passive:!0,capture:!0})),window.addEventListener("deviceorientation",t=>{t.gamma===null||t.beta===null||(Oi||(Oi=[t.gamma,t.beta]),Oi[0]+=(t.gamma-Oi[0])*.01,Oi[1]+=(t.beta-Oi[1])*.01,Dc[0]=Math.max(-1,Math.min(1,(t.gamma-Oi[0])/14)),Dc[1]=Math.max(-1,Math.min(1,(t.beta-Oi[1])/14)))},{passive:!0})}var E3=0,Oc=null,Eu=null,ui=[0,0,0],yp=0,Ic=null,Fc=0,p0={eye:[0,0,0],target:[0,0,0],fov:50,roll:0},sE={apply(e,t){let o=Math.min(.1,Math.max(0,t-E3));E3=t;let n=e.eye,r=e.target,a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],i=Math.hypot(a[0],a[1],a[2])||1;a=[a[0]/i,a[1]/i,a[2]/i];let s=[-a[2],0,a[0]],c=Math.hypot(s[0],s[2])||1;s=[s[0]/c,0,s[2]/c];let l=[s[1]*a[2]-s[2]*a[1],s[2]*a[0]-s[0]*a[2],s[0]*a[1]-s[1]*a[0]],f=!Oc;if(Oc&&o>0){let b=[n[0]-Oc[0],n[1]-Oc[1],n[2]-Oc[2]],k=Math.hypot(b[0],b[1],b[2]);if(k>2.5)f=!0;else{let _=Math.min(1,o*5);for(let E=0;E<3;E++)ui[E]+=(b[E]/o-ui[E])*_}let w=Math.hypot(r[0]-Eu[0],r[1]-Eu[1],r[2]-Eu[2]);Fc=k/o<.12&&w/o<.2?Fc+o:0}f&&(ui[0]=ui[1]=ui[2]=0,Fc=0),Oc=n.slice(),Eu=r.slice(),yp=Math.hypot(ui[0],ui[1],ui[2]);let u=Math.min(1,o*2.6);Pc[0]+=(Dc[0]-Pc[0])*u,Pc[1]+=(Dc[1]-Pc[1])*u;let h=Math.max(.03,Math.min(.32,i*.05)),p=(iE.isPhone&&!Oi?1.5:1)*Math.min(1,Fc/2.5),m=(Math.sin(t*.131)*.55+Math.sin(t*.071+1.3)*.45)*h*.55*p,d=Math.sin(t*.097+.6)*h*.16*p,v=Pc[0]*h+m,g=-Pc[1]*h*.45+d;for(let b=0;b<3;b++)p0.eye[b]=n[b]+s[b]*v+l[b]*g,p0.target[b]=r[b]+(s[b]*v+l[b]*g)*.12;n[1]>.05&&(p0.eye[1]=Math.max(.05,p0.eye[1]));let y=ui[0]*s[0]+ui[2]*s[2];return p0.fov=e.fov+Math.min(3.5,yp*.55),p0.roll=(e.roll||0)+Math.max(-.035,Math.min(.035,-y*.006)),p0},pull(e,t){(Ic===null||!(Math.abs(e.focus-Ic)<40))&&(Ic=e.focus);let o=1/60;Ic+=(e.focus-Ic)*Math.min(1,o*3.2),e.focus=Ic,e.aperture>0&&(e.aperture*=1+.25*Math.min(1,Fc/3))},get speed(){return yp},get resting(){return Fc>2&&performance.now()-bp>2e3}};T3.exports=sE});var wp=ye(($z,L3)=>{L3.exports=1e-6});var _p=ye((Hz,z3)=>{z3.exports=cE;function cE(){var e=new Float32Array(3);return e[0]=0,e[1]=0,e[2]=0,e}});var R3=ye((Bz,C3)=>{C3.exports=lE;function lE(e){var t=new Float32Array(3);return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}});var kp=ye((jz,N3)=>{N3.exports=fE;function fE(e,t,o){var n=new Float32Array(3);return n[0]=e,n[1]=t,n[2]=o,n}});var Mp=ye((Uz,P3)=>{P3.exports=hE;function hE(e,t){var o=t[0],n=t[1],r=t[2],a=o*o+n*n+r*r;return a>0&&(a=1/Math.sqrt(a),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a),e}});var Sp=ye((Wz,O3)=>{O3.exports=uE;function uE(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}});var G3=ye((Vz,D3)=>{D3.exports=pE;var I3=kp(),F3=Mp(),dE=Sp();function pE(e,t){var o=I3(e[0],e[1],e[2]),n=I3(t[0],t[1],t[2]);F3(o,o),F3(n,n);var r=dE(o,n);return r>1?0:Math.acos(r)}});var $3=ye((Yz,q3)=>{q3.exports=mE;function mE(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}});var B3=ye((Xz,H3)=>{H3.exports=vE;function vE(e,t,o,n){return e[0]=t,e[1]=o,e[2]=n,e}});var U3=ye((Kz,j3)=>{j3.exports=gE;var Ep=wp();function gE(e,t){var o=e[0],n=e[1],r=e[2],a=t[0],i=t[1],s=t[2];return Math.abs(o-a)<=Ep*Math.max(1,Math.abs(o),Math.abs(a))&&Math.abs(n-i)<=Ep*Math.max(1,Math.abs(n),Math.abs(i))&&Math.abs(r-s)<=Ep*Math.max(1,Math.abs(r),Math.abs(s))}});var V3=ye((Qz,W3)=>{W3.exports=xE;function xE(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}});var X3=ye((Zz,Y3)=>{Y3.exports=yE;function yE(e,t,o){return e[0]=t[0]+o[0],e[1]=t[1]+o[1],e[2]=t[2]+o[2],e}});var Tp=ye((Jz,K3)=>{K3.exports=bE;function bE(e,t,o){return e[0]=t[0]-o[0],e[1]=t[1]-o[1],e[2]=t[2]-o[2],e}});var Z3=ye((e7,Q3)=>{Q3.exports=Tp()});var Ap=ye((t7,J3)=>{J3.exports=wE;function wE(e,t,o){return e[0]=t[0]*o[0],e[1]=t[1]*o[1],e[2]=t[2]*o[2],e}});var tb=ye((o7,eb)=>{eb.exports=Ap()});var Lp=ye((n7,ob)=>{ob.exports=_E;function _E(e,t,o){return e[0]=t[0]/o[0],e[1]=t[1]/o[1],e[2]=t[2]/o[2],e}});var rb=ye((r7,nb)=>{nb.exports=Lp()});var ib=ye((a7,ab)=>{ab.exports=kE;function kE(e,t,o){return e[0]=Math.min(t[0],o[0]),e[1]=Math.min(t[1],o[1]),e[2]=Math.min(t[2],o[2]),e}});var cb=ye((i7,sb)=>{sb.exports=ME;function ME(e,t,o){return e[0]=Math.max(t[0],o[0]),e[1]=Math.max(t[1],o[1]),e[2]=Math.max(t[2],o[2]),e}});var fb=ye((s7,lb)=>{lb.exports=SE;function SE(e,t){return e[0]=Math.floor(t[0]),e[1]=Math.floor(t[1]),e[2]=Math.floor(t[2]),e}});var ub=ye((c7,hb)=>{hb.exports=EE;function EE(e,t){return e[0]=Math.ceil(t[0]),e[1]=Math.ceil(t[1]),e[2]=Math.ceil(t[2]),e}});var pb=ye((l7,db)=>{db.exports=TE;function TE(e,t){return e[0]=Math.round(t[0]),e[1]=Math.round(t[1]),e[2]=Math.round(t[2]),e}});var vb=ye((f7,mb)=>{mb.exports=AE;function AE(e,t,o){return e[0]=t[0]*o,e[1]=t[1]*o,e[2]=t[2]*o,e}});var xb=ye((h7,gb)=>{gb.exports=LE;function LE(e,t,o,n){return e[0]=t[0]+o[0]*n,e[1]=t[1]+o[1]*n,e[2]=t[2]+o[2]*n,e}});var zp=ye((u7,yb)=>{yb.exports=zE;function zE(e,t){var o=t[0]-e[0],n=t[1]-e[1],r=t[2]-e[2];return Math.sqrt(o*o+n*n+r*r)}});var wb=ye((d7,bb)=>{bb.exports=zp()});var Cp=ye((p7,_b)=>{_b.exports=CE;function CE(e,t){var o=t[0]-e[0],n=t[1]-e[1],r=t[2]-e[2];return o*o+n*n+r*r}});var Mb=ye((m7,kb)=>{kb.exports=Cp()});var Rp=ye((v7,Sb)=>{Sb.exports=RE;function RE(e){var t=e[0],o=e[1],n=e[2];return Math.sqrt(t*t+o*o+n*n)}});var Tb=ye((g7,Eb)=>{Eb.exports=Rp()});var Np=ye((x7,Ab)=>{Ab.exports=NE;function NE(e){var t=e[0],o=e[1],n=e[2];return t*t+o*o+n*n}});var zb=ye((y7,Lb)=>{Lb.exports=Np()});var Rb=ye((b7,Cb)=>{Cb.exports=PE;function PE(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}});var Pb=ye((w7,Nb)=>{Nb.exports=OE;function OE(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}});var Ib=ye((_7,Ob)=>{Ob.exports=IE;function IE(e,t,o){var n=t[0],r=t[1],a=t[2],i=o[0],s=o[1],c=o[2];return e[0]=r*c-a*s,e[1]=a*i-n*c,e[2]=n*s-r*i,e}});var Db=ye((k7,Fb)=>{Fb.exports=FE;function FE(e,t,o,n){var r=t[0],a=t[1],i=t[2];return e[0]=r+n*(o[0]-r),e[1]=a+n*(o[1]-a),e[2]=i+n*(o[2]-i),e}});var qb=ye((M7,Gb)=>{Gb.exports=DE;function DE(e,t){t=t||1;var o=Math.random()*2*Math.PI,n=Math.random()*2-1,r=Math.sqrt(1-n*n)*t;return e[0]=Math.cos(o)*r,e[1]=Math.sin(o)*r,e[2]=n*t,e}});var Hb=ye((S7,$b)=>{$b.exports=GE;function GE(e,t,o){var n=t[0],r=t[1],a=t[2],i=o[3]*n+o[7]*r+o[11]*a+o[15];return i=i||1,e[0]=(o[0]*n+o[4]*r+o[8]*a+o[12])/i,e[1]=(o[1]*n+o[5]*r+o[9]*a+o[13])/i,e[2]=(o[2]*n+o[6]*r+o[10]*a+o[14])/i,e}});var jb=ye((E7,Bb)=>{Bb.exports=qE;function qE(e,t,o){var n=t[0],r=t[1],a=t[2];return e[0]=n*o[0]+r*o[3]+a*o[6],e[1]=n*o[1]+r*o[4]+a*o[7],e[2]=n*o[2]+r*o[5]+a*o[8],e}});var Wb=ye((T7,Ub)=>{Ub.exports=$E;function $E(e,t,o){var n=t[0],r=t[1],a=t[2],i=o[0],s=o[1],c=o[2],l=o[3],f=l*n+s*a-c*r,u=l*r+c*n-i*a,h=l*a+i*r-s*n,p=-i*n-s*r-c*a;return e[0]=f*l+p*-i+u*-c-h*-s,e[1]=u*l+p*-s+h*-i-f*-c,e[2]=h*l+p*-c+f*-s-u*-i,e}});var Yb=ye((A7,Vb)=>{Vb.exports=HE;function HE(e,t,o,n){var r=o[1],a=o[2],i=t[1]-r,s=t[2]-a,c=Math.sin(n),l=Math.cos(n);return e[0]=t[0],e[1]=r+i*l-s*c,e[2]=a+i*c+s*l,e}});var Kb=ye((L7,Xb)=>{Xb.exports=BE;function BE(e,t,o,n){var r=o[0],a=o[2],i=t[0]-r,s=t[2]-a,c=Math.sin(n),l=Math.cos(n);return e[0]=r+s*c+i*l,e[1]=t[1],e[2]=a+s*l-i*c,e}});var Zb=ye((z7,Qb)=>{Qb.exports=jE;function jE(e,t,o,n){var r=o[0],a=o[1],i=t[0]-r,s=t[1]-a,c=Math.sin(n),l=Math.cos(n);return e[0]=r+i*l-s*c,e[1]=a+i*c+s*l,e[2]=t[2],e}});var e5=ye((C7,Jb)=>{Jb.exports=UE;var bs=_p()();function UE(e,t,o,n,r,a){var i,s;for(t||(t=3),o||(o=0),n?s=Math.min(n*t+o,e.length):s=e.length,i=o;i<s;i+=t)bs[0]=e[i],bs[1]=e[i+1],bs[2]=e[i+2],r(bs,bs,a),e[i]=bs[0],e[i+1]=bs[1],e[i+2]=bs[2];return e}});var o5=ye((R7,t5)=>{t5.exports={EPSILON:wp(),create:_p(),clone:R3(),angle:G3(),fromValues:kp(),copy:$3(),set:B3(),equals:U3(),exactEquals:V3(),add:X3(),subtract:Tp(),sub:Z3(),multiply:Ap(),mul:tb(),divide:Lp(),div:rb(),min:ib(),max:cb(),floor:fb(),ceil:ub(),round:pb(),scale:vb(),scaleAndAdd:xb(),distance:zp(),dist:wb(),squaredDistance:Cp(),sqrDist:Mb(),length:Rp(),len:Tb(),squaredLength:Np(),sqrLen:zb(),negate:Rb(),inverse:Pb(),normalize:Mp(),dot:Sp(),cross:Ib(),lerp:Db(),random:qb(),transformMat4:Hb(),transformMat3:jb(),transformQuat:Wb(),rotateX:Yb(),rotateY:Kb(),rotateZ:Zb(),forEach:e5()}});var a5=ye((N7,r5)=>{"use strict";function n5(){let e={};return{on(t,o){return(e[t]=e[t]||[]).push(o),this},emit(t,o){(e[t]||[]).slice().forEach(n=>n(o))}}}r5.exports=function(t){let o=t.ownerDocument||document,n=n5(),r=null,a={dx:0,dy:0,dt:0},i=0,s=()=>o.pointerLockElement||o.webkitPointerLockElement||null,c=()=>{if(s())return;let f=t.requestPointerLock||t.webkitRequestPointerLock;if(f)try{let u=f.call(t);u&&u.catch&&u.catch(()=>{})}catch(u){}};t.addEventListener("mousedown",c,!1);let l=()=>{if(!s()){r&&(n.emit("release"),r.emit("end"),r=null);return}r=n5(),i=Date.now(),n.emit("attain",r)};return o.addEventListener("pointerlockchange",l),o.addEventListener("webkitpointerlockchange",l),o.addEventListener("pointerlockerror",()=>n.emit("error")),(o.body||t).addEventListener("mousemove",f=>{r&&(a.dx=f.movementX||f.webkitMovementX||0,a.dy=f.movementY||f.webkitMovementY||0,a.dt=Date.now()-i,n.emit("data",a),r.emit("data",a))},!1),n.request=c,n.target=s,n.release=()=>{s()&&(o.exitPointerLock||o.webkitExitPointerLock).call(o)},n}});var f5=ye((I7,l5)=>{"use strict";var m0=_c(),v0=o5(),WE=a5(),P7=Math.PI/4,O7=Math.PI/6,i5=2,VE=1,YE=2.4,XE=2.4,KE=1e3,QE=5,ZE=7,Pp=fr().C,vf=[[7,1.6],[7,Pp.zc],[Pp.x1-2.95,Pp.zc]],ws=vf.slice(1).map((e,t)=>{let o=vf[t],n=e[0]-o[0],r=e[1]-o[1],a=Math.hypot(n,r);return{a:o,len:a,dir:[n/a,r/a]}}),Op=ws.reduce((e,t)=>e+t.len,0);function s5(e){let t=Math.max(0,Math.min(Op,e));for(let n of ws){if(t<=n.len)return[n.a[0]+n.dir[0]*t,n.a[1]+n.dir[1]*t];t-=n.len}let o=vf[vf.length-1];return[o[0],o[1]]}function JE(e){let t=0;for(let n=0;n<ws.length;n++){let r=ws[n],a=t+r.len;if(e<a-1e-4||n===ws.length-1){let i=r.dir,c=e<=t+1e-4&&n>0?ws[n-1].dir:r.dir;return{ahead:i,back:[-c[0],-c[1]]}}t=a}let o=ws[ws.length-1].dir;return{ahead:o,back:[-o[0],-o[1]]}}var eT=Math.PI/4,tT=7,oT=140,nT=70,c5=(e,t,o)=>(1-e)*t+e*o,rT=e=>e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;l5.exports=function({getGridSegments:e,getGridParts:t},o){var n=[0,Math.PI],r=[0,Math.PI],a=0,i=[0,0,0],s=[ZE,i5,vf[0][1]],c=0,l=1,f=0,u=[.707,0,.707],h=[0,1,0],p=[0,0,0],m=.5,d=m0.identity([]),v=m0.identity([]),g=!1,y=[0,0,0],b=[0,0,0],k=1,w=!1;let _=qe=>{n[1]+=qe*eT},E=(qe,rt,ft)=>{if(qe=Math.max(Math.min(qe,100),-100),rt=Math.max(Math.min(rt,100),-100),n[0]=0,w){a=0;return}for(a+=qe;a>=ft;)_(1),a-=ft;for(;a<=-ft;)_(-1),a+=ft};WE(document.body).on("attain",qe=>{qe.on("data",rt=>{E(rt.dx,rt.dy,oT)})});let N=null,H=null,A=0,q={x:0,y:0},O=58,B=document.createElement("div");B.id="museum-mobile-controls",B.innerHTML=`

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
	`,document.body.appendChild(B);let se=B.querySelector("#museum-joystick"),J=B.querySelector("#museum-joystick-knob"),ue=()=>{J.style.transform="translate(-50%, -50%)",i[0]=0,i[2]=0},ie=qe=>{let rt=qe.clientX-q.x,ft=qe.clientY-q.y,Ot=Math.hypot(rt,ft);if(Ot>O&&(rt=rt/Ot*O,ft=ft/Ot*O),J.style.transform=`translate(
				calc(-50% + ${rt}px),
				calc(-50% + ${ft}px)
			)`,Ot<10){i[0]=0,i[2]=0;return}let Rt=rt/O,wt=ft/O;i[0]=0,i[2]=Math.abs(wt)>.15?wt:0},ve=(qe,rt)=>{for(let ft=0;ft<qe.length;ft++)if(qe[ft].identifier===rt)return qe[ft];return null},K=qe=>!!(qe&&qe.closest&&qe.closest(".painting-plaque, .story-overlay, .story-card, .story-close, button")),he=qe=>{if(!K(qe.target)&&(qe.cancelable&&qe.preventDefault(),!w))for(let rt=0;rt<qe.changedTouches.length;rt++){let ft=qe.changedTouches[rt];if(N===null&&ft.clientX<window.innerWidth*.48){N=ft.identifier;let Ot=se.getBoundingClientRect();q.x=Ot.left+Ot.width/2,q.y=Ot.top+Ot.height/2,ie(ft)}else H===null&&ft.clientX>=window.innerWidth*.48&&(H=ft.identifier,A=ft.clientX,a=0)}},re=qe=>{if(K(qe.target)||(qe.cancelable&&qe.preventDefault(),w))return;let rt=N===null?null:ve(qe.touches,N);rt&&ie(rt);let ft=H===null?null:ve(qe.touches,H);if(ft){let Ot=ft.clientX-A;A=ft.clientX,E(Ot,0,nT)}},Se=qe=>{if(!K(qe.target)){qe.cancelable&&qe.preventDefault();for(let rt=0;rt<qe.changedTouches.length;rt++){let ft=qe.changedTouches[rt];ft.identifier===N&&(N=null,ue()),ft.identifier===H&&(H=null)}}};document.addEventListener("touchstart",he,{passive:!1}),document.addEventListener("touchmove",re,{passive:!1}),document.addEventListener("touchend",Se,{passive:!1}),document.addEventListener("touchcancel",Se,{passive:!1});let Ee=document.createElement("style");Ee.textContent=`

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
	`,document.head.appendChild(Ee);var lt={};let ut=qe=>{if(document.body.classList.contains("in-conservatory")){lt={};return}if(qe.defaultPrevented||qe.ctrlKey||qe.altKey||qe.metaKey)return;let rt=qe.type==="keydown";lt[qe.code]=rt,rt&&!qe.repeat&&!w&&((qe.code==="KeyA"||qe.code==="ArrowLeft")&&_(-1),(qe.code==="KeyD"||qe.code==="ArrowRight")&&_(1)),g=!1;let ft=lt.KeyW||lt.ArrowUp?1:0;i=[0,0,(lt.KeyS||lt.ArrowDown?1:0)-ft],qe.preventDefault()};window.addEventListener("keydown",ut),window.addEventListener("keyup",ut);var Ut=0;return{pos:s,fmouse:r,forward:u,up:h,setPaused:qe=>{w=!!qe,w&&(i[0]=0,i[2]=0,ue())},place:(qe,rt)=>{c=Math.max(0,Math.min(Op,qe));let ft=s5(c);s[0]=ft[0],s[2]=ft[1],n[1]=rt,r[1]=rt,a=0,l=1},view:()=>d,proj:()=>(m0.perspective(v,o(),window.innerWidth/window.innerHeight,.1,700),v),tick:({time:qe})=>{let rt=qe-Ut;Ut=qe;let ft=[0,0,0],Ot=[];v0.set(u,Math.sin(r[1]),0,-Math.cos(r[1])),v0.set(h,0,1,0);let ho=g?XE:YE,Rt=Math.sin(n[1]),wt=-Math.cos(n[1]),we=JE(c),et=Rt*we.ahead[0]+wt*we.ahead[1],It=Rt*we.back[0]+wt*we.back[1],xt=l;Math.max(et,It)>.3&&(xt=et>=It?1:-1);let tt=w?0:-i[2]*ho;f+=(tt-f)*(1-Math.exp(-Math.min(rt,.1)*5.5)),tt===0&&Math.abs(f)<.01&&(f=0);let ko=f*xt*Math.min(rt,.1);w&&(i[0]=0,i[2]=0,ko=0,f=0),ko!==0&&(l=Math.sign(ko)*Math.sign(-i[2]||1)),c=Math.max(0,Math.min(Op,c+ko));let S=s5(c);v0.set(p,S[0]-s[0],0,S[1]-s[2]);let co=v0.len(p);co===0&&m!==.25&&(m=(Math.abs((m+.5)%1-.5)-.25)*.8+.25,(m+.01)%.25<.02&&(m=.25));let Jt=m;if(m+=co/(g?QE:KE),s[1]=i5,v0.add(s,s,p),k<1){k+=rt/VE,k=Math.min(k,1);let Mo=rT(k);v0.set(s,c5(Mo,y[0],b[0]),s[1],c5(Mo,y[2],b[2]))}r[0]=0,r[1]+=(n[1]-r[1])*Math.min(1,Math.min(rt,.1)*tT),Math.abs(n[1]-r[1])<5e-4&&(r[1]=n[1]),m0.identity(d),m0.rotateX(d,d,0),m0.rotateY(d,d,r[1]),m0.translate(d,d,v0.scale(ft,s,-1))}}}});var u5=ye((F7,h5)=>{"use strict";var{skylightGLSL:aT,Z_START:iT,Z_END:sT,GLASS_Y:cT}=lc(),{oculusGLSL:lT,A:g0}=ca(),{windowLightGLSL:fT,C:Tu}=fr(),{doorLightGLSL:hT}=ts(),Au=hr(),_s=tu(),uT=Jh(),Gc=null,Ea=e=>e.toFixed(4),Ip=.1,Fp=700,qc={exposure:.88,shafts:1,bloom:1,vignette:.42,grain:.032};function dT(e,t){let o=t[0],n=t[1],r=t[2],a=t[3],i=t[4],s=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],m=t[12],d=t[13],v=t[14],g=t[15],y=o*s-n*i,b=o*c-r*i,k=o*l-a*i,w=n*c-r*s,_=n*l-a*s,E=r*l-a*c,F=f*d-u*m,N=f*v-h*m,H=f*g-p*m,A=u*v-h*d,q=u*g-p*d,O=h*g-p*v,B=y*O-b*q+k*A+w*H-_*N+E*F;return B?(B=1/B,e[0]=(s*O-c*q+l*A)*B,e[1]=(r*q-n*O-a*A)*B,e[2]=(d*E-v*_+g*w)*B,e[3]=(h*_-u*E-p*w)*B,e[4]=(c*H-i*O-l*N)*B,e[5]=(o*O-r*H+a*N)*B,e[6]=(v*k-m*E-g*b)*B,e[7]=(f*E-h*k+p*b)*B,e[8]=(i*q-s*H+l*F)*B,e[9]=(n*H-o*q-a*F)*B,e[10]=(m*_-d*k+g*y)*B,e[11]=(u*k-f*_-p*y)*B,e[12]=(s*N-i*A-c*F)*B,e[13]=(o*A-n*N+r*F)*B,e[14]=(d*b-m*w-v*y)*B,e[15]=(f*w-u*b+h*y)*B,e):null}function pT(e,t,o){let n=new Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let i=0;for(let s=0;s<4;s++)i+=t[s*4+a]*o[r*4+s];n[r*4+a]=i}for(let r=0;r<16;r++)e[r]=n[r];return e}var mT=`
precision highp float;
attribute vec2 position;
varying vec2 uv;
void main() {
	uv = position * 0.5 + 0.5;
	gl_Position = vec4(position, 0.0, 1.0);
}`;h5.exports=(e,t)=>{let o=!!t.isPhone,n=e.hasExtension("webgl_depth_texture"),r=o?10:18,a=()=>_s.zone==="studio"?4:t.post>=2?2:4,i=o?7:11,s=re=>e.texture(Object.assign({width:4,height:4,min:"linear",mag:"linear",wrap:"clamp"},re||{})),c=()=>e.framebuffer({color:s(),depth:!1}),l=s(),f=n?e.texture({width:4,height:4,format:"depth",type:"uint32"}):null,u=e.framebuffer({color:l,depth:f||!0}),h=[c(),c()],p=[c(),c()],m=[c(),c()],d=[c(),c()],v=new Array(16).fill(0),g=new Array(16).fill(0),y=[0,0,0],b={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0,glitch:0},k={position:[-1,-1,3,-1,-1,3]},w=(re,Se,Ee)=>e(Object.assign({vert:mT,frag:re,attributes:k,count:3,depth:{enable:!1,mask:!1},cull:{enable:!1},blend:{enable:!1},uniforms:Se,framebuffer:e.prop("out")},Ee||{})),_=[2.6,0,iT-3.2,12.6,cT,sT+.4],E=[g0.x0-.2,0,g0.z0,g0.x1,g0.domeTop,g0.z1],F=[Tu.x0,0,Tu.z0,Tu.x1,7.6,Tu.z1],N=[.35,0,.35,13.65,7.6,9],H=uT.AIR_BOX,A=re=>`vec3(${Ea(re[0])}, ${Ea(re[1])}, ${Ea(re[2])}), vec3(${Ea(re[3])}, ${Ea(re[4])}, ${Ea(re[5])})`,q=`
	#define STUDIO_SUN vec3(0.0, 1.0, 0.0)
	float studioSun(vec3 p) { return 0.0; }`,O=re=>w(`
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

	${aT()}
	${lT()}
	${fT()}
	${hT()}
	${re}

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
			vec2 t = hitBox(eye, rd, ${A(_)});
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
			vec2 t = hitBox(eye, rd, ${A(E)});
			t.y = min(t.y, len);
			if (t.y > t.x) {
				float st = (t.y - t.x) / float(N);
				float acc = 0.0;
				for (int i = 0; i < N; i++) {
					vec3 p = eye + rd * (t.x + (float(i) + jit) * st);
					if (p.y < ${Ea(g0.dome.base)} && p.x > ${Ea(g0.x0-.1)}) acc += oculusOpen(p) * treeShade(p) * air(p);
				}
				float ph = phase(dot(rd, SHAFT), 0.6) + 0.05;
				sum += mix(vec3(1.0, 0.88, 0.68), vec3(0.62, 0.74, 1.0) * 1.2, night) * acc * st * ph * strength.y;
			}
		}

		// the corridor windows
		if (strength.z > 0.0) {
			vec2 t = hitBox(eye, rd, ${A(F)});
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
			vec2 t = hitBox(eye, rd, ${A(N)});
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
			vec2 t = hitBox(eye, rd, ${A(H)});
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
	}`,{depthTex:()=>f,invVP:()=>v,eye:()=>y,time:e.context("time"),night:()=>Au.night,strength:()=>se,strength5:()=>J,...re===q?{}:{studioBake:()=>Gc.bakedSun(e)}}),B=O(q),se=[0,0,0,0],J=0;function ue(){let re=qc.shafts*b.shafts,Se=Au.night;return se[0]=_s.box(_)?.06*re*(1+.9*Se):0,se[1]=_s.box(E,!1,"court")?.1*re*(1+.9*Se):0,se[2]=_s.box(F)?.07*re*(1+.4*Se):0,se[3]=_s.box(N)?.04*re*(1-.75*Se):0,_s.zone==="studio"?(se[0]=se[1]=se[2]=se[3]=0,J=.065*re*(1+1*Se)):J=0,se[0]+se[1]+se[2]+se[3]+J>5e-4}let ie=w(`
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
	}`,{src:e.prop("src"),dir:(re,Se)=>[Se.dir[0]/Se.size[0],Se.dir[1]/Se.size[1]]}),ve=w(`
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
	}`,{src:e.prop("src"),texel:(re,Se)=>[.5/Se.size[0],.5/Se.size[1]],threshold:e.prop("threshold")}),K=w(`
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
		return 2.0 * ${Ea(Ip)} * ${Ea(Fp)} / (${Ea(Fp+Ip)} - z * ${Ea(Fp-Ip)});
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
	}`,{scene:()=>l,depthTex:()=>f||l,soft:()=>h[0],bloomA:()=>p[0],bloomB:()=>m[0],shafts:()=>d[0],res:()=>[u.width,u.height],time:e.context("time"),exposure:()=>qc.exposure*b.exposure,vignette:()=>Math.min(1,qc.vignette+b.vignette+.22*Au.night+(_s.zone==="studio"?.2:0)),night:()=>Au.night,grain:()=>qc.grain,bloomK:()=>qc.bloom,letterbox:()=>b.letterbox,fade:()=>b.fade,fadeColor:()=>b.fadeColor,glitch:()=>b.glitch||0,aperture:()=>t.post>=2?b.aperture:0,focus:()=>b.focus,hasDepth:n?1:0},{framebuffer:null}),he=e({framebuffer:()=>u});return{shot:b,look:qc,hasDepth:n,useStudio(re){Gc!==re&&(Gc=re,B=O(re?re.sunGLSL():q))},capture(re,Se,Ee){let lt=Math.max(.4,Math.min(1,t.scale||1)),ut=Math.max(2,Math.round(re.drawingBufferWidth*lt/2)*2),Ut=Math.max(2,Math.round(re.drawingBufferHeight*lt/2)*2);(u.width!==ut||u.height!==Ut)&&u.resize(ut,Ut);let qe=Math.max(1,Math.ceil(ut/2)),rt=Math.max(1,Math.ceil(Ut/2));h.forEach(ft=>ft.resize(qe,rt)),p.forEach(ft=>ft.resize(Math.max(1,Math.ceil(ut/4)),Math.max(1,Math.ceil(Ut/4)))),m.forEach(ft=>ft.resize(Math.max(1,Math.ceil(ut/8)),Math.max(1,Math.ceil(Ut/8)))),d.forEach(ft=>ft.resize(Math.max(1,Math.ceil(ut/a())),Math.max(1,Math.ceil(Ut/a())))),pT(g,Se.proj,Se.view),dT(v,g),y[0]=Se.eye[0],y[1]=Se.eye[1],y[2]=Se.eye[2],he(()=>{e.clear({color:[0,0,0,1],depth:1}),Ee()})},present(){let re=Se=>[Se.width,Se.height];n&&t.post>=1&&ue()?(B({out:d[0]}),ie({out:d[1],src:d[0],dir:[1,0],size:re(d[0])}),ie({out:d[0],src:d[1],dir:[0,1],size:re(d[0])})):e.clear({color:[0,0,0,1],framebuffer:d[0]}),ve({out:h[0],src:l,size:[u.width,u.height],threshold:0}),ie({out:h[1],src:h[0],dir:[1,0],size:re(h[0])}),ie({out:h[0],src:h[1],dir:[0,1],size:re(h[0])}),ve({out:p[0],src:h[0],size:re(h[0]),threshold:_s.zone==="studio"&&Gc&&Gc.POST&&Gc.POST.threshold||.42}),ie({out:p[1],src:p[0],dir:[1,0],size:re(p[0])}),ie({out:p[0],src:p[1],dir:[0,1],size:re(p[0])}),ve({out:m[0],src:p[0],size:re(p[0]),threshold:0}),ie({out:m[1],src:m[0],dir:[1.5,0],size:re(m[0])}),ie({out:m[0],src:m[1],dir:[0,1.5],size:re(m[0])}),K({out:null})}}}});var g5=ye((D7,v5)=>{"use strict";var d5=hr().GLSL,vT=Ys(),Dp=ts(),{C:gT,FAR_DOOR:xT}=fr(),yT=100*Math.PI/180,p5=e=>[xT.x-e[2],e[1],gT.zc-7+e[0]],m5=e=>[-e[2],e[1],e[0]];function bT(e){let t=[],o=[],n=[],r=[],a=vT.createBuilder(t,o,n,r);Dp.addFrames(a,e);let i=Dp.glassPanes(e),s=c=>{let l=[];for(let f=0;f<c.length;f+=3)l.push([c[f],c[f+1],c[f+2]]);return l};return{position:s(t),normal:s(o),elements:n,glass:i}}v5.exports=e=>{let t=Dp.DOOR,o=["left","right"].map(f=>{let u=bT(f),h=u.position.length;return{part:f,hinge:f==="left"?t.x0:t.x1,sign:f==="left"?-1:1,src:u.position.map(p=>p.slice()),srcN:u.normal.map(p=>p.slice()),srcG:u.glass.map(p=>p.slice()),pos:e.buffer({data:new Float32Array(h*3),usage:"dynamic"}),nrm:e.buffer({data:new Float32Array(h*3),usage:"dynamic"}),gpos:e.buffer({data:new Float32Array(u.glass.length*3),usage:"dynamic"}),gnrm:e.buffer({data:new Float32Array(u.glass.length*3),usage:"dynamic"}),el:e.elements({data:new Uint32Array(u.elements),type:"uint32"}),glassCount:u.glass.length,outP:new Float32Array(h*3),outN:new Float32Array(h*3),outG:new Float32Array(u.glass.length*3),outGN:new Float32Array(u.glass.length*3)}}),n=null;function r(f){if(f!==n){n=f;for(let u of o){let h=u.sign*f,p=Math.cos(h),m=Math.sin(h),d=y=>{let b=y[0]-u.hinge,k=y[2];return[u.hinge+b*p+k*m,y[1],-b*m+k*p]},v=y=>[y[0]*p+y[2]*m,y[1],-y[0]*m+y[2]*p];u.src.forEach((y,b)=>{let k=p5(d(y));u.outP.set(k,b*3),u.outN.set(m5(v(u.srcN[b])),b*3)});let g=m5(v([0,0,1]));u.srcG.forEach((y,b)=>{u.outG.set(p5(d(y)),b*3),u.outGN.set(g,b*3)}),u.pos.subdata(u.outP),u.nrm.subdata(u.outN),u.gpos.subdata(u.outG),u.gnrm.subdata(u.outGN)}}}r(0);let a=`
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
		${d5}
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
		${d5}
		varying vec3 v_pos, v_n, v_eye;
		void main() {
			vec3 V = normalize(v_eye - v_pos);
			float c = abs(dot(V, normalize(v_n)));
			float fres = pow(1.0 - c, 3.0);
			float d = (v_pos.x + v_pos.z) * 0.55 + v_pos.y * 0.85;
			float sheen = smoothstep(0.35, 0.0, abs(fract(d * 0.22) - 0.5)) * 0.05;
			float a = 0.05 + 0.32 * fres + sheen;
			gl_FragColor = vec4(toNight(mix(vec3(0.80, 0.86, 0.90), vec3(1.0, 0.95, 0.86), 0.4), 0.22), a);
		}`,attributes:{position:e.prop("pos"),normal:e.prop("nrm")},count:e.prop("count"),cull:{enable:!1},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"src alpha",dstRGB:"one minus src alpha",srcAlpha:"zero",dstAlpha:"one"}}}),c=0,l=()=>{r(c*yT);for(let f of o)i({pos:f.pos,nrm:f.nrm,el:f.el})};return l.glass=()=>{for(let f of o)s({pos:f.gpos,nrm:f.gnrm,count:f.glassCount})},l.setOpen=f=>{c=f||0},l.openNow=()=>c,l}});var y5=ye((G7,x5)=>{"use strict";var wT=hr().GLSL,{skylightGLSL:_T}=lc(),{oculusGLSL:kT}=ca(),{windowLightGLSL:MT}=fr(),Va=.22;function ST(){let e=[],t=[],o=[],n=[],i=(f,u)=>{let h=Va*.2*Math.pow(Math.sin(Math.PI*Math.pow(f,.85)),.9)*(u>0?1.06:.94),p=f*Va-Va*.12,m=u*h,d=Math.abs(u)*h*.42-.14*f*f*Va;d+=Math.sin(f*17+(u>0?0:2.1))*.012*Va*u*u;let v=(f-.3)*.55,g=Math.cos(v),y=Math.sin(v),b=d*g-m*y,k=d*y+m*g;return[p,b,k+.05*Va*f*f]},s=(f,u)=>{let p=i(Math.min(1,f+.01),u),m=i(Math.max(0,f-.01),u),d=i(f,Math.min(1,u+.01)),v=i(f,Math.max(-1,u-.01)),g=[p[0]-m[0],p[1]-m[1],p[2]-m[2]],y=[d[0]-v[0],d[1]-v[1],d[2]-v[2]],b=[y[1]*g[2]-y[2]*g[1],y[2]*g[0]-y[0]*g[2],y[0]*g[1]-y[1]*g[0]],k=Math.hypot(b[0],b[1],b[2])||1,w=b[1]<0?-1:1;return[b[0]/k*w,b[1]/k*w,b[2]/k*w]};for(let f=0;f<=18;f++){let u=f/18;for(let h=0;h<=5*2;h++){let p=h/5-1;e.push(i(u,p)),t.push(s(Math.min(.97,Math.max(.03,u)),p)),o.push([u,p])}}let c=5*2+1;for(let f=0;f<18;f++)for(let u=0;u<c-1;u++){let h=f*c+u,p=h+1,m=h+c,d=m+1;n.push([h,m,p],[p,m,d])}let l=e.length;return e.push([-Va*.12,0,-.003],[-Va*.12,0,.003],[-Va*.24,-.01,.0015],[-Va*.24,-.01,-.0015]),t.push([0,1,0],[0,1,0],[0,1,0],[0,1,0]),o.push([0,0],[0,0],[-.1,0],[-.1,0]),n.push([l,l+2,l+1],[l,l+3,l+2]),{pos:e,nrm:t,uv:o,idx:n}}x5.exports=e=>{let t=ST(),o=e({vert:`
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
		${wT}
		uniform float time;
		uniform float yScale, visible;
		varying vec3 v_pos, v_normal;
		varying vec2 v_uv;
		varying vec3 v_eye;

		${_T()}
		${kT()}
		${MT()}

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
		}`,attributes:{position:t.pos,normal:t.nrm,uv:t.uv},elements:t.idx,uniforms:{model:e.prop("model"),visible:1},cull:{enable:!1}}),n=hr(),r=e({vert:`
		precision highp float;
		uniform mat4 proj, view, model;
		uniform float yScale;
		attribute vec2 corner;
		varying vec2 v_uv;
		void main() {
			vec3 c = (model * vec4(${(Va*.35).toFixed(3)}, 0.0, 0.0, 1.0)).xyz;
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
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,uniforms:{model:e.prop("model"),night:()=>n.night},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});return function(a){a&&a.visible&&(o({model:a.model}),n.night>.01&&r({model:a.model}))}}});var _5=ye((q7,w5)=>{"use strict";var{skylightGLSL:ET,Z_START:b5,Z_END:TT}=lc(),{oculusGLSL:AT,A:$c}=ca(),{windowLightGLSL:LT,C:x0}=fr();w5.exports=(e,t)=>{let o=t.isPhone?900:2600,n=t.isPhone?350:900,r=t.isPhone?450:1300,a=t.isPhone?13:22,i=7,s=()=>(i=i*16807%2147483647,(i-1)/2147483646),c=x0.x0+.6,l=x0.x1-.3,f=[];for(let m=0;m<o;m++)f.push([2.5+s()*10.5,.3+s()*8,b5-3.5+s()*(TT-b5+4.5),s()]);for(let m=0;m<n;m++)f.push([$c.x0+.3+s()*($c.x1-$c.x0-.6),.3+s()*7.5,$c.z0+.3+s()*($c.z1-$c.z0-.6),s()]);for(let m=0;m<r;m++)f.push([c+s()*(l-c),.2+s()*5.6,x0.z0+.25+s()*(x0.z1-x0.z0-.5),s()]);let u=m=>m.toFixed(4),h=[[0,-50,0,0],[0,-50,0,0],[0,-50,0,0],[0,-50,0,0]],p=e({vert:`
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

		${ET()}
		${AT()}
		${LT()}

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
				p.z = clamp(p.z, ${u(x0.z0+.1)}, ${u(x0.z1-.1)});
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
		}`,attributes:{seed:f},count:f.length,primitive:"points",uniforms:{time:e.context("time"),pixelScale:m=>m.viewportHeight*.006,focus:(m,d)=>d&&d.focus||6,aperture:(m,d)=>d&&d.aperture||0,wake0:(m,d)=>(d&&d.wake||h)[0],wake1:(m,d)=>(d&&d.wake||h)[1],wake2:(m,d)=>(d&&d.wake||h)[2],wake3:(m,d)=>(d&&d.wake||h)[3],wakeDir:(m,d)=>d&&d.wakeDir||[0,0,1],gust:(m,d)=>d&&d.gust||[0,0]},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}},cull:{enable:!1}});return m=>p(m||{})}});var A5=ye(($7,T5)=>{"use strict";var{C:E5}=fr(),k5=hr(),M5=15.3,zT=37.1,S5=E5.z1+.9,CT=E5.z1+.7+16-.6;T5.exports=(e,t)=>{let o=t.isPhone?36:80,n=11,r=()=>(n=n*16807%2147483647,(n-1)/2147483646),a=[];for(let l=0;l<o;l++){let f=.35+Math.pow(r(),1.8)*2.4;a.push([M5+r()*(zT-M5),f,S5+r()*(CT-S5),r()])}let i=[],s=[];a.forEach(l=>{[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(f=>{i.push(f[0],f[1]),s.push(...l)})});let c=e({vert:`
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
		}`,attributes:{corner:i,seed:s},count:i.length/2,uniforms:{time:e.context("time"),night:()=>k5.night},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}});return function(){k5.night>.01&&c()}}});var Cu=ye((H7,da)=>{"use strict";var L5=hr(),di=Li(),RT=_c(),Ms=Math.PI,gt=e=>(+e).toFixed(4),Ya=e=>`vec3(${gt(e[0])}, ${gt(e[1])}, ${gt(e[2])})`,Wo={x0:-2.05,z0:41.45,z1:47.55,top:5.1},_o=-.55,Yn=-2,ln=42.25,In=43.65,La=45.35,jr=46.75,nr=2.75,ha=.12,NT=(_o+Yn)/2,Io={x:-1.3,y:1.42,w:.42,h:.52,z:In,cell:.026},jt={x0:-1.85,x1:-.75,top:.98,z0:In-.3,z1:In-.02},Ta={x0:-1.44,x1:-1.16,y0:jt.top-.002,y1:jt.top+.018},ua={cx:-1.3,cz:In-.165,w:.2,d:.255,y:jt.top+.0012},pr={x:-1.03,z:In-.14,r:.042,h:.075},Xo={x:-.86,z:In-.12,h:.085,r:.019};Xo.flame=[Xo.x,jt.top+.012+Xo.h+.028,Xo.z];var zu={a:[pr.x-.004,jt.top+.03,pr.z+.004],b:[pr.x-.13,jt.top+.34,pr.z-.12]},fn=[-1.5,2.42,44.66],On=[-1.78,1.95,ln+.09],Aa={x:-1.32,z:44.08,y:.64,heading:.32},R5={window:{eye:[-1.3,1.33,42.8],target:[Io.x,1.37,In],fov:54},paper:{eye:[-1.3,1.4,43.23],target:[ua.cx,jt.top,ua.cz+.01],fov:40},front:{eye:[1.6,1.62,43],target:[-.9,1.35,43],fov:55},bay:{eye:[4.2,2.1,44.6],target:[-1,1.9,44.5],fov:55}},Tr={z0:(ln+In)/2+.03,z1:(ln+In)/2+.56,y0:.98,y1:1.78,x:_o+.03,cell:.047};R5.peek={eye:[-1.2,1.42,42.95],target:[di.PLAY.stoolX-di.OFF[0],.85,di.PLAY.keyFront+.2],fov:30};var ks={ink:null,inkDirty:!1,fold:0,slide:0,shown:!0,active:!1};function z5(){return`
	// a quatrefoil hole in the brass (g: metres across the window from its centre)
	float grilleHole(vec2 g) {
		vec2 q = fract(g / ${gt(Io.cell)} + 0.5) - 0.5;
		float d = min(min(length(q - vec2(0.17, 0.0)), length(q + vec2(0.17, 0.0))),
		              min(length(q - vec2(0.0, 0.17)), length(q + vec2(0.0, 0.17))));
		d = min(d, length(q) - 0.04);
		return 1.0 - smoothstep(0.15, 0.19, d);
	}
	// how much of the lamp's light reaches p (on the penitent's side) through the window
	float throughGrille(vec3 p, float soft) {
		vec3 d = p - ${Ya(fn)};
		if (d.z > -0.001) return 0.0;
		float t = (${gt(Io.z)} - ${gt(fn[2])}) / d.z;
		vec2 g = (${Ya(fn)} + d * t).xy - vec2(${gt(Io.x)}, ${gt(Io.y)});
		float inWin = (1.0 - smoothstep(${gt(Io.w/2-.01)}, ${gt(Io.w/2)} + soft, abs(g.x))) *
		              (1.0 - smoothstep(${gt(Io.h/2-.01)}, ${gt(Io.h/2)} + soft, abs(g.y)));
		// the lamp is not a point: the pattern blurs the further it falls
		// from the brass
		float pen = 0.045 * abs(p.z - ${gt(Io.z)}) / abs(${gt(Io.z)} - ${gt(fn[2])}) / ${gt(Io.cell)};
		vec2 qc = fract(g / ${gt(Io.cell)} + 0.5) - 0.5;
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
		vec3 c = ${Ya(Xo.flame)};
		vec3 d = c - p;
		float s = 1.0;
		// the pot: a short upright cylinder
		vec2 a = vec2(${gt(pr.x)}, ${gt(pr.z)}) - p.xz;
		vec2 dd = d.xz;
		float t = clamp(dot(a, dd) / max(dot(dd, dd), 1e-5), 0.0, 1.0);
		float r = length(p.xz + dd * t - vec2(${gt(pr.x)}, ${gt(pr.z)}));
		float y = p.y + d.y * t;
		s *= mix(1.0, 0.25, (1.0 - smoothstep(${gt(pr.r*.7)}, ${gt(pr.r*1.6)}, r)) * (1.0 - smoothstep(${gt(jt.top+pr.h*.8)}, ${gt(jt.top+pr.h*1.3)}, y)));
		// the quill: a thin capsule
		vec3 qa = ${Ya(zu.a)}, qb = ${Ya(zu.b)};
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
		bool inB1 = p.z < ${gt(In)} && p.z > ${gt(ln-.04)} && p.x < ${gt(_o+.02)};
		bool inPriest = p.z >= ${gt(In)} && p.z < ${gt(La)} && p.x < ${gt(_o)};
		bool inB2 = p.z >= ${gt(La)} && p.z < ${gt(jr+.04)} && p.x < ${gt(_o)};
		// how open to the hall it is
		float open = 1.0;
		if (inB1) open = mix(0.7, 1.1, smoothstep(${gt(Yn)}, ${gt(_o)}, p.x));
		if (inPriest) open = 0.16;
		if (inB2) open = 0.10;
		// deeper into the bay, a little less of the hall's light
		open *= mix(0.62, 1.0, smoothstep(${gt(Wo.x0)}, 0.3, p.x));
		// the stair hall's candlelight (it stands there now: see stairhall.js)
		vec3 rs;
		vec3 col = roomLight(p + ${Ya(di.OFF)}, N, V, gloss, rs) * 1.25 * open;
		spec += rs * open;
		// the lamp, warm, behind the brass
		vec3 Ld = ${Ya(fn)} - p;
		float dl = length(Ld);
		vec3 L = Ld / dl;
		float T = inPriest ? 1.0 : (inB1 ? throughGrille(p, 0.0) : 0.0);
		vec3 lampCol = vec3(1.0, 0.70, 0.40) * mix(3.2, 1.0, night);
		vec3 lamp = lampCol * T * max(dot(N, L), 0.0) / (1.0 + dl * dl * 1.6);
		col += lamp;
		spec += lampCol * T * pow(max(dot(N, normalize(L + V)), 0.0), mix(8.0, 60.0, gloss)) * gloss / (1.0 + dl * dl * 1.6);
		// the little lamp in the open booth
		if (inB1) {
			vec3 Sd = ${Ya(On)} - p;
			float ds = length(Sd);
			vec3 Ls = Sd / ds;
			vec3 sc = vec3(1.0, 0.72, 0.42) * mix(1.5, 0.35, night);
			col += sc * (max(dot(N, Ls), 0.0) * 0.8 + 0.2) / (0.15 + ds * ds * 1.6);
			spec += sc * pow(max(dot(N, normalize(Ls + V)), 0.0), mix(8.0, 60.0, gloss)) * gloss * 0.6 / (0.15 + ds * ds * 1.6);
		}
		// the candle
		if (night > 0.01) {
			vec3 Cd = ${Ya(Xo.flame)} - p;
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
	}`}var Vn={WOOD:0,CARVED:1,VELVET:2,CUSHION:3,BRASS:4,INKGLASS:5,QUILL:6,LAMPGLASS:7,DARKWOOD:8};function N5(){let e=[],t=[],o=[],n=[],r=[],a=(l,f)=>[l[0]-f[0],l[1]-f[1],l[2]-f[2]],i=(l,f)=>[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],s=l=>{let f=Math.hypot(l[0],l[1],l[2])||1;return[l[0]/f,l[1]/f,l[2]/f]},c={pos:e,nrm:t,kind:o,uv:n,idx:r,norm:s,cross:i,sub:a};return c.v=(l,f,u,h)=>(e.push(l[0],l[1],l[2]),t.push(f[0],f[1],f[2]),o.push(u),n.push(h?h[0]:0,h?h[1]:0),e.length/3-1),c.quad=(l,f,u,h,p,m)=>{let d=s(i(a(f,l),a(h,l)));m=m||[[0,0],[1,0],[1,1],[0,1]];let v=c.v(l,d,p,m[0]),g=c.v(f,d,p,m[1]),y=c.v(u,d,p,m[2]),b=c.v(h,d,p,m[3]);r.push(v,g,y,v,y,b)},c.box=(l,f,u,h,p,m,d)=>{let v=(g,y,b,k,w,_,E,F)=>c.quad(g,y,b,k,d,[[w,E],[_,E],[_,F],[w,F]]);v([h,f,u],[h,f,m],[h,p,m],[h,p,u],u,m,f,p),v([l,f,m],[l,f,u],[l,p,u],[l,p,m],m,u,f,p),v([l,p,u],[h,p,u],[h,p,m],[l,p,m],l,h,u,m),v([l,f,m],[h,f,m],[h,f,u],[l,f,u],l,h,m,u),v([l,f,m],[h,f,m],[h,p,m],[l,p,m],l,h,f,p),v([h,f,u],[l,f,u],[l,p,u],[h,p,u],h,l,f,p)},c.tube=(l,f,u,h)=>{h=h||6;let p=e.length/3;for(let m=0;m<l.length;m++){let d=l[Math.max(0,m-1)],v=l[Math.min(l.length-1,m+1)],g=s(a(v,d)),y=Math.abs(g[1])>.9?[1,0,0]:[0,1,0],b=s(i(g,y)),k=i(b,g),w=typeof f=="function"?f(m/(l.length-1)):f;for(let _=0;_<=h;_++){let E=_/h*Ms*2,F=Math.cos(E),N=Math.sin(E),H=[b[0]*F+k[0]*N,b[1]*F+k[1]*N,b[2]*F+k[2]*N];c.v([l[m][0]+H[0]*w,l[m][1]+H[1]*w,l[m][2]+H[2]*w],H,u,[m/(l.length-1),_/h])}}for(let m=0;m<l.length-1;m++)for(let d=0;d<h;d++){let v=p+m*(h+1)+d,g=v+h+1;r.push(v,v+1,g,v+1,g+1,g)}},c.lathe=(l,f,u,h,p)=>{p=p||20;let m=e.length/3;for(let d=0;d<u.length;d++){let[v,g]=u[d],y=u[Math.max(0,d-1)],b=u[Math.min(u.length-1,d+1)],k=b[0]-y[0],w=b[1]-y[1];for(let _=0;_<=p;_++){let E=_/p*Ms*2,F=Math.cos(E),N=Math.sin(E),H=s([w*F,-k,w*N]);c.v([l+F*v,g,f+N*v],H,h,[_/p,d/(u.length-1)])}}for(let d=0;d<u.length-1;d++)for(let v=0;v<p;v++){let g=m+d*(p+1)+v,y=g+p+1;r.push(g,y,g+1,g+1,y,y+1)}},c.spire=(l,f,u,h,p,m)=>{let d=[[-h,-h],[h,-h],[h,h],[-h,h]];for(let v=0;v<4;v++){let g=d[v],y=d[(v+1)%4],b=[l+g[0],u,f+g[1]],k=[l+y[0],u,f+y[1]],w=[l,p,f],_=s(i(a(w,b),a(k,b))),E=c.v(b,_,m,[0,0]),F=c.v(k,_,m,[1,0]),N=c.v(w,_,m,[.5,1]);r.push(E,N,F)}},c.orient=()=>{for(let l=0;l<r.length;l+=3){let[f,u,h]=[r[l],r[l+1],r[l+2]],p=v=>[e[v*3],e[v*3+1],e[v*3+2]],m=i(a(p(u),p(f)),a(p(h),p(f))),d=[0,1,2].map(v=>t[f*3+v]+t[u*3+v]+t[h*3+v]);m[0]*d[0]+m[1]*d[1]+m[2]*d[2]<0&&(r[l+1]=h,r[l+2]=u)}return c},c}function Lu(e,t,o,n){if(e<=t)return o;let r=e-t;return r>=n?0:Math.max(0,Math.sqrt(n*n-r*r)-(n-o))}var sn={ys:1.78,a:.56,r:.78};sn.apex=sn.ys+Math.sqrt(sn.r*sn.r-(sn.r-sn.a)*(sn.r-sn.a));function PT(){let e=N5(),t=Vn.WOOD,o=Vn.CARVED,n=Vn.DARKWOOD,r=.06;e.box(Yn,0,ln,_o+.08,ha,jr,n),e.box(Yn,nr-.06,ln-.04,_o+.1,nr,jr+.04,t),e.box(_o,nr-.2,ln-.06,_o+.12,nr-.06,jr+.06,t),e.box(_o+.02,nr,ln-.08,_o+.14,nr+.07,jr+.08,n),e.box(Yn,ha,ln,Yn+.04,nr-.06,jr,t);for(let[f,u,h]of[[ln-r,ln,-1],[jr,jr+r,1]]){e.box(Yn,0,f,_o+.08,nr,u,t);let p=h<0?f-.018:u;e.box(Yn+.18,.45,Math.min(p,p+.018),_o-.12,2.35,Math.max(p,p+.018),n),e.box(Yn+.26,.55,Math.min(p,p+.03*h),_o-.2,2.25,Math.max(p,p+.03*h),t)}{let f=In-.02,u=In+.02,h=Io.x-Io.w/2,p=Io.x+Io.w/2,m=Io.y-Io.h/2,d=Io.y+Io.h/2;e.box(Yn,ha,f,_o,Ta.y0,u,t),e.box(Yn,Ta.y0,f,Ta.x0,Ta.y1,u,t),e.box(Ta.x1,Ta.y0,f,_o,Ta.y1,u,t),e.box(Yn,Ta.y1,f,_o,m,u,t),e.box(Yn,m,f,h,d,u,t),e.box(p,m,f,_o,d,u,t),e.box(Yn,d,f,_o,nr-.06,u,t);let v=.05,g=f-.025;e.box(h-v,m-v,g,p+v,m,f,n),e.box(h-v,d,g,p+v,d+v,f,n),e.box(h-v,m,g,h,d,f,n),e.box(p,m,g,p+v,d,f,n),e.box(h-v-.02,d+v,g-.015,p+v+.02,d+v+.03,f,t),e.box(Ta.x0-.01,Ta.y1,f-.006,Ta.x1+.01,Ta.y1+.008,f,Vn.BRASS)}{let f=Tr,u=_o+.008,h=_o+.052;e.box(u,f.y0,f.z0-.035,h,f.y1,f.z0,n),e.box(u,f.y0,f.z0,h,f.y0+.04,f.z1,n),e.box(u,f.y1-.04,f.z0,h,f.y1,f.z1,n),e.box(u+.008,ha,f.z0-.035,h-.008,f.y0,f.z1,t),e.box(h-.008,ha+.12,f.z0+.03,h,f.y0-.08,f.z1-.06,n),e.box(u-.004,f.y0-.012,f.z0-.045,h+.012,f.y0,f.z1,Vn.BRASS)}e.box(Yn,ha,La-.02,_o,nr-.06,La+.02,t),e.box(jt.x0,jt.top-.035,jt.z0,jt.x1,jt.top,jt.z1,t),e.tube([[jt.x0,jt.top-.018,jt.z0],[jt.x1,jt.top-.018,jt.z0]],.02,t,8);for(let f of[jt.x0+.1,jt.x1-.1]){let u=[];for(let h=0;h<=8;h++){let p=h/8;u.push([f,jt.top-.04-.22*p,jt.z1-.02-.22*Math.cos(p*Ms/2)])}e.tube(u,.018,n,6)}e.box(Yn+.06,.12,ln,_o-.1,.44,ln+.42,n),e.box(Yn+.08,.44,ln+.01,_o-.12,.52,ln+.41,Vn.CUSHION),e.box(Yn+.06,.12,jr-.42,_o-.1,.44,jr,n),e.box(On[0]-.05,On[1]-.16,ln,On[0]+.05,On[1]-.02,ln+.012,Vn.BRASS),e.tube([[On[0],On[1]-.09,ln+.012],[On[0],On[1]-.09,On[2]-.01],[On[0],On[1]-.05,On[2]]],.006,Vn.BRASS,6),e.lathe(On[0],On[2],[[0,On[1]-.05],[.028,On[1]-.035],[.034,On[1]+.01],[.024,On[1]+.06],[.026,On[1]+.065]],Vn.LAMPGLASS,16),e.box(Aa.x-.22,.12,Aa.z-.24,Aa.x+.22,Aa.y-.05,Aa.z+.16,n),e.box(Aa.x-.24,Aa.y-.05,Aa.z-.26,Aa.x+.24,Aa.y,Aa.z+.18,Vn.CUSHION),e.tube([[fn[0],nr-.06,fn[2]],[fn[0],fn[1]+.07,fn[2]]],.005,Vn.BRASS,5),e.lathe(fn[0],fn[2],[[0,fn[1]+.09],[.03,fn[1]+.08],[.02,fn[1]+.06]],Vn.BRASS,12),e.lathe(fn[0],fn[2],[[0,fn[1]-.06],[.035,fn[1]-.04],[.045,fn[1]],[.035,fn[1]+.05],[.018,fn[1]+.07]],Vn.LAMPGLASS,16);let a=_o,i=_o+r;function s(f,u,h){let p=(f+u)/2,m=40,d=[];for(let g=0;g<=m;g++)d.push(ha+(nr-.2-ha)*g/m);let v=[];d.forEach(g=>v.push(g));for(let g=1;g<24;g++)v.push(sn.ys+(sn.apex-sn.ys)*g/24);v.sort((g,y)=>g-y);for(let g=0;g<v.length-1;g++){let y=v[g],b=v[g+1];if(b-y<1e-4)continue;let k=h?Lu(y,sn.ys,sn.a,sn.r):0,w=h?Lu(b,sn.ys,sn.a,sn.r):0,_=(E,F)=>[E,F];e.quad([i,y,p-k],[i,y,f],[i,b,f],[i,b,p-w],t,[_(p-k,y),_(f,y),_(f,b),_(p-w,b)]),e.quad([i,y,u],[i,y,p+k],[i,b,p+w],[i,b,u],t,[_(u,y),_(p+k,y),_(p+w,b),_(u,b)]),(k>0||w>0)&&(e.quad([a,y,p-k],[i,y,p-k],[i,b,p-w],[a,b,p-w],n),e.quad([i,y,p+k],[a,y,p+k],[a,b,p+w],[i,b,p+w],n),e.quad([a,y,f],[a,y,p-k],[a,b,p-w],[a,b,f],t),e.quad([a,y,p+k],[a,y,u],[a,b,u],[a,b,p+w],t))}if(e.box(a,nr-.2,f,i,nr-.06,u,t),e.box(i,nr-.42,f+.05,i+.012,nr-.24,u-.05,o),h){let g=[];for(let y=0;y<=30;y++){let b=y/30,k=b<.5?ha+(sn.apex-ha)*(b*2):sn.apex-(sn.apex-ha)*((b-.5)*2),w=b<.5?-1:1;g.push([i+.01,Math.min(k,sn.apex-.002),p+w*(Lu(k,sn.ys,sn.a,sn.r)+.03)])}e.tube(g,.022,n,6)}}s(ln,In,!0),s(La,jr,!0);{let f=In,u=La,h=(f+u)/2;e.box(a,ha,f,i,nr-.06,u,t);let p={ys:1.85,a:.55,r:.8},m=[];for(let d=0;d<=40;d++){let v=d/40,g=p.ys+Math.sqrt(p.r*p.r-(p.r-p.a)*(p.r-p.a)),y=v<.5?.35+(g-.35)*(v*2):g-(g-.35)*((v-.5)*2),b=v<.5?-1:1;m.push([i+.012,Math.min(y,g-.002),h+b*Lu(y,p.ys,p.a,p.r)])}m.push(m[0]),e.tube(m,.02,n,6),e.box(i,.95,h-.22,i+.015,1.3,h+.22,o),e.box(i,.35,h-.42,i+.01,.75,h+.42,n),e.tube([[i+.03,1.12,u-.13],[i+.06,1.12,u-.13],[i+.06,1.12,u-.2]],.009,Vn.BRASS,6)}[ln-.02,In,La,jr+.02].forEach((f,u)=>{let h=u===1||u===2,p=.075,m=nr+(h?.62:.4);e.box(_o+.06,0,f-p,_o+.06+2*p,m,f+p,t),e.box(_o+.04,m-.04,f-p-.02,_o+.08+2*p,m,f+p+.02,n);let d=_o+.06+p,v=h?.62:.5;e.spire(d,f,m,p*.95,m+v,t);for(let g=1;g<=3;g++){let y=m+v*g/4.2,b=p*.95*(1-g/4.2)+.02;for(let[k,w]of[[1,0],[-1,0],[0,1],[0,-1]])e.tube([[d+k*(b-.02),y-.02,f+w*(b-.02)],[d+k*(b+.015),y+.03,f+w*(b+.015)]],.008,n,4)}e.lathe(d,f,[[0,m+v-.02],[.03,m+v+.03],[.022,m+v+.07],[0,m+v+.1]],t,10)});let l=(f,u,h)=>{let p=(f+u)/2,m=_o+.075,d=nr+.07,v=d+h,g=[1,0,0],y=e.v([m,d,f],g,o,[f,d]),b=e.v([m,d,u],g,o,[u,d]),k=e.v([m,v,p],g,o,[p,v]);e.idx.push(y,b,k);let w=e.v([m-.04,d,f],[-1,0,0],t),_=e.v([m-.04,d,u],[-1,0,0],t),E=e.v([m-.04,v,p],[-1,0,0],t);e.idx.push(w,E,_);let F=[],N=[];for(let O=0;O<=10;O++){let B=O/10;F.push([m+.02,d+h*B,f+(p-f)*B]),N.push([m+.02,d+h*B,u+(p-u)*B])}e.tube(F,.022,n,6),e.tube(N,.022,n,6);for(let O=2;O<=8;O+=2)for(let B of[F[O],N[O]])e.tube([B,[B[0]+.01,B[1]+.06,B[2]+(B===F[O]?-.02:.02)]],.01,n,4);e.lathe(m,p,[[0,v],[.035,v+.06],[.022,v+.12],[0,v+.16]].map(([O,B])=>[O,B]),t,10);let H=Math.min(.17,h*.32),A=d+h*.38,q=[];for(let O=0;O<=24;O++){let B=O/24*Ms*2;q.push([m+.012,A+Math.sin(B)*H,p+Math.cos(B)*H])}e.tube(q,.012,n,5)};l(ln-.02,In,.52),l(In,La,.82),l(La,jr+.02,.52),e.lathe(pr.x,pr.z,[[0,jt.top],[.036,jt.top+.001],[pr.r,jt.top+.012],[pr.r*1.02,jt.top+.035],[.036,jt.top+.052],[.02,jt.top+.062],[.016,jt.top+.068]],Vn.INKGLASS,24),e.lathe(pr.x,pr.z,[[.016,jt.top+.064],[.021,jt.top+.066],[.022,jt.top+.075],[.016,jt.top+.076],[0,jt.top+.072]],Vn.BRASS,20);{let f=zu.a,u=zu.b,h=26,p=y=>{let b=Math.sin(y*Ms)*.025;return[f[0]+(u[0]-f[0])*y+b*.6,f[1]+(u[1]-f[1])*y+b*.4,f[2]+(u[2]-f[2])*y+b]},m=[];for(let y=0;y<=h;y++)m.push(p(y/h));e.tube(m,y=>.0028*(1-.7*y)+6e-4,Vn.QUILL,5);let d=e.norm(e.sub(u,f)),v=e.norm(e.cross(d,[.2,1,.1])),g=e.cross(v,d);for(let y of[-1,1]){let b=e.pos.length/3;for(let k=0;k<=h;k++){let w=k/h,_=p(w),E=w<.28?0:(y>0?.03:.02)*Math.sin(Ms*Math.pow((w-.28)/.72,.75)),F=E*.25,N=[_[0]+v[0]*y*E-g[0]*F,_[1]+v[1]*y*E-g[1]*F,_[2]+v[2]*y*E-g[2]*F];e.v(_,g,Vn.QUILL,[w,0]),e.v(N,g,Vn.QUILL,[w,y])}for(let k=0;k<h;k++){let w=b+k*2;e.idx.push(w,w+2,w+1,w+1,w+2,w+3)}}}return e.orient()}function OT(e,t){let n=Wo.top,r=Wo.x0;e(r-.35,0,Wo.z0-.35,r,n+.35,Wo.z1+.35),e(r,0,Wo.z0-.35,-.35,n,Wo.z0),e(r,0,Wo.z1,-.35,n,Wo.z1+.35),e(r,n,Wo.z0,-.35,n+.35,Wo.z1),e(.35,0,Wo.z0-.42,.35+.16,n,Wo.z0),e(.35,0,Wo.z1,.35+.16,n,Wo.z1+.42),e(.35,n,Wo.z0-.5,.35+.18,n+.42,Wo.z1+.5),e(.35,n+.42,Wo.z0-.6,.35+.26,n+.52,Wo.z1+.6),e(.35,0,Wo.z0-.5,.35+.22,.42,Wo.z0),e(.35,0,Wo.z1,.35+.22,.42,Wo.z1+.5),e(-.35-.01,0,Wo.z0,.35+.12,.02,Wo.z1),t(r,Wo.z0,-.35,Wo.z1)}da.exports=e=>{let t=rs(),o=L5.GLSL,n=PT(),r=`
	precision highp float;
	${o}
	uniform float time;
	${t.lanternGLSL()}
	${di.roomGLSL()}
	${z5()}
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
		}`,attributes:{position:n.pos,normal:n.nrm,kind:n.kind,uv:n.uv},elements:n.idx});function s(ue,ie,ve,K){let he=[],re=[],Se=[],Ee=[],lt=[],qe=_o-.02,rt=sn.apex+.08,ft=ha+.015;for(let Ot=0;Ot<=40;Ot++){let ho=Ot/40,Rt=rt+(ft-rt)*ho;for(let wt=0;wt<=90;wt++){let we=wt/90,et=ve?.2+.13*ho*ho:ie-ue,It=ue+we*et,xt=ve?.05+.02*ho:.035+.01*Math.sin(we*7),tt=we*K*Ms*2+Math.sin(ho*2+we*5)*.6,ko=qe-xt*(.5+.5*Math.sin(tt))-(ve?.02*ho:0),co=[1,0,-(-xt*.5*Math.cos(tt)*K*Ms*2/et)],Jt=Math.hypot(co[0],co[1],co[2]);he.push(ko,Rt,It),re.push(co[0]/Jt,0,co[2]/Jt),Se.push(2),Ee.push(Math.sin(tt),ho)}}for(let Ot=0;Ot<40;Ot++)for(let ho=0;ho<90;ho++){let Rt=Ot*91+ho,wt=Rt+90+1;lt.push(Rt,wt,Rt+1,Rt+1,wt,wt+1)}for(let Ot=0;Ot<lt.length;Ot+=3){let[ho,Rt,wt]=[lt[Ot],lt[Ot+1],lt[Ot+2]],we=tt=>[he[tt*3],he[tt*3+1],he[tt*3+2]],et=[0,1,2].map(tt=>we(Rt)[tt]-we(ho)[tt]),It=[0,1,2].map(tt=>we(wt)[tt]-we(ho)[tt]);et[1]*It[2]-et[2]*It[1]<0&&(lt[Ot+1]=wt,lt[Ot+2]=Rt)}return{pos:he,nrm:re,kind:Se,uv:Ee,idx:lt}}let c=s(ln+.02,ln+.4,!0,6),l=s(La+.04,jr-.04,!1,9),f={pos:c.pos.concat(l.pos),nrm:c.nrm.concat(l.nrm),kind:c.kind.concat(l.kind),uv:c.uv.concat(l.uv),idx:c.idx.concat(l.idx.map(ue=>ue+c.pos.length/3))},u=e({vert:`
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
			vec3 p = vec3(${gt(Io.x)} + corner.x * ${gt(Io.w/2)}, ${gt(Io.y)} + corner.y * ${gt(Io.h/2)}, ${gt(Io.z)});
			v_pos = p; v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${r}
		varying vec3 v_pos, v_eye;
		void main() {
			vec2 g = v_pos.xy - vec2(${gt(Io.x)}, ${gt(Io.y)});
			float hole = grilleHole(g);
			if (hole > 0.5) discard;
			vec3 N = vec3(0.0, 0.0, v_eye.z < ${gt(Io.z)} ? -1.0 : 1.0);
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
			vec3 p = vec3(${gt(Tr.x)}, ${gt((Tr.y0+Tr.y1)/2)} + corner.y * ${gt((Tr.y1-Tr.y0)/2-.04)}, ${gt((Tr.z0+Tr.z1)/2)} + corner.x * ${gt((Tr.z1-Tr.z0)/2)});
			v_pos = p; v_eye = -vec3(dot(view[0].xyz, view[3].xyz), dot(view[1].xyz, view[3].xyz), dot(view[2].xyz, view[3].xyz));
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`${r}
		varying vec3 v_pos, v_eye;
		void main() {
			vec2 g = (v_pos.zy - vec2(${gt((Tr.z0+Tr.z1)/2)}, ${gt((Tr.y0+Tr.y1)/2)})) * ${gt(Io.cell/Tr.cell)};
			float hole = grilleHole(g);
			if (hole > 0.5) discard;
			vec3 N = vec3(v_eye.x < ${gt(Tr.x)} ? -1.0 : 1.0, 0.0, 0.0);
			vec3 V = normalize(v_eye - v_pos);
			vec3 spec;
			vec3 light = boothLight(v_pos + N * 0.01, N, V, 0.8, spec);
			vec3 base = vec3(0.16, 0.10, 0.05);
			vec3 col = base * light + spec * 0.6;
			// the rims of the holes catch the candles in the hall beyond
			float edge = smoothstep(0.25, 0.5, hole);
			col += vec3(1.0, 0.62, 0.30) * edge * (N.x < 0.0 ? 0.30 : 0.10);
			gl_FragColor = vec4(col, 1.0);
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,cull:{enable:!1}}),m=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec2 corner;
		varying vec2 v_c;
		void main() {
			vec3 p = vec3(${gt(Io.x)} + corner.x * 0.75, ${gt(Io.y)} + corner.y * 0.9, ${gt(La-.03)});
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
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}}),d=14,v=[];for(let ue=0;ue<d;ue++)[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(ie=>v.push(ie[0],ie[1],(ue+.5)/d));let g=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale;
		attribute vec3 c;
		varying vec3 v_pos;
		void main() {
			// slices across the booth, from the window back towards the bench
			vec3 p = vec3(${gt(NT)} + c.x * ${gt((_o-Yn)/2-.02)}, 0.9 + (c.y + 1.0) * 0.8, ${gt(In-.03)} - c.z * 1.25);
			v_pos = p;
			p.y *= yScale;
			gl_Position = proj * view * vec4(p, 1.0);
		}`,frag:`
		precision highp float;
		uniform float night, time;
		${z5().split("// the candle's light is hidden")[0]}
		varying vec3 v_pos;
		void main() {
			float T = throughGrille(v_pos, 0.0);
			float d = length(v_pos - ${Ya(fn)});
			// dust drifting in the beam
			float dust = 0.65 + 0.35 * sin(v_pos.x * 23.0 + time * 0.3) * sin(v_pos.y * 17.0 - time * 0.21) * sin(v_pos.z * 19.0 + time * 0.17);
			vec3 col = vec3(1.0, 0.68, 0.36) * T * dust * 0.035 / (0.4 + d * d * 0.5) * mix(1.0, 0.7, night);
			gl_FragColor = vec4(col, 1.0);
		}`.replace("float grilleHole","float grilleHole"),attributes:{c:{buffer:e.buffer(v),size:3}},count:v.length/3,depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}},cull:{enable:!1}}),y=(()=>{if(typeof document=="undefined")return null;let ue=document.createElement("canvas");ue.width=512,ue.height=652;let ie=ue.getContext("2d");ie.fillStyle="#cdb38a",ie.fillRect(0,0,ue.width,ue.height);let ve=7,K=()=>(ve=ve*1664525+1013904223>>>0,ve/4294967296);for(let re=0;re<2400;re++){ie.fillStyle=`rgba(${K()<.5?"90,62,30":"245,230,200"},${.03+K()*.05})`;let Se=K()*ue.width,Ee=K()*ue.height;ie.fillRect(Se,Ee,1+K()*14,1)}for(let re=0;re<26;re++){let Se=K()*ue.width,Ee=K()*ue.height,lt=20+K()*90,ut=ie.createRadialGradient(Se,Ee,0,Se,Ee,lt);ut.addColorStop(0,`rgba(120,80,35,${.04+K()*.06})`),ut.addColorStop(1,"rgba(120,80,35,0)"),ie.fillStyle=ut,ie.fillRect(Se-lt,Ee-lt,lt*2,lt*2)}let he=ie.createRadialGradient(ue.width/2,ue.height/2,ue.width*.3,ue.width/2,ue.height/2,ue.height*.72);return he.addColorStop(0,"rgba(110,70,30,0)"),he.addColorStop(1,"rgba(110,70,30,0.38)"),ie.fillStyle=he,ie.fillRect(0,0,ue.width,ue.height),ue})(),b=y?e.texture({data:y,min:"linear",mag:"linear",flipY:!1}):e.texture(),k=e.texture({shape:[8,8],data:new Uint8Array(8*8*4)}),w=[18,24],_=[],E=[];for(let ue=0;ue<=w[1];ue++)for(let ie=0;ie<=w[0];ie++)_.push(ie/w[0],ue/w[1]);for(let ue=0;ue<w[1];ue++)for(let ie=0;ie<w[0];ie++){let ve=ue*(w[0]+1)+ie,K=ve+w[0]+1;E.push(ve,ve+1,K,ve+1,K+1,K)}let F=e({vert:`
		precision highp float;
		uniform mat4 proj, view;
		uniform float yScale, fold, slide;
		attribute vec2 st;
		varying vec3 v_pos, v_n, v_eye;
		varying vec2 v_st;
		void main() {
			// s across (texture left = +x), t from the near edge (0) to the far (1)
			float s = st.x, t = st.y;
			float x = ${gt(ua.cx+ua.w/2)} - s * ${gt(ua.w)};
			float zNear = ${gt(ua.cz-ua.d/2)};
			vec3 p = vec3(x, ${gt(ua.y)}, zNear + t * ${gt(ua.d)});
			vec3 n = vec3(0.0, 1.0, 0.0);
			// a slight cockle
			p.y += 0.0012 * sin(s * 7.0 + t * 3.0) * sin(t * 5.0);
			// the near half folds up and over onto the far half
			if (t < 0.5) {
				float a = fold * 3.14159 * 0.985;
				float dd = (0.5 - t) * ${gt(ua.d)};
				float zf = zNear + 0.5 * ${gt(ua.d)};
				p.z = zf - dd * cos(a);
				p.y = ${gt(ua.y)} + dd * sin(a) + 0.0016 * fold;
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
			if (v_pos.z > ${gt(In+.015)}) discard;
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
		}`,attributes:{st:{buffer:e.buffer(_),size:2}},elements:E,uniforms:{fold:()=>ks.fold,slide:()=>ks.slide,paperTex:b,inkTex:k},cull:{enable:!1}}),N=N5();N.lathe(Xo.x,Xo.z,[[0,jt.top],[.048,jt.top+.002],[.052,jt.top+.012],[.046,jt.top+.014],[.022,jt.top+.012],[0,jt.top+.012]],Vn.BRASS,24),N.lathe(Xo.x,Xo.z,[[0,jt.top+.012],[Xo.r,jt.top+.012],[Xo.r*1.02,jt.top+.012+Xo.h*.6],[Xo.r,jt.top+.012+Xo.h],[Xo.r*.75,jt.top+.012+Xo.h-.004],[0,jt.top+.012+Xo.h-.008]],9,20),N.tube([[Xo.x,jt.top+.012+Xo.h-.008,Xo.z],[Xo.x+.001,jt.top+.012+Xo.h+.012,Xo.z]],.0012,8,4),N.orient();let H=e({vert:a,frag:`${r}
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
				float up = smoothstep(${gt(jt.top+Xo.h*.4)}, ${gt(jt.top+.012+Xo.h)}, v_pos.y);
				col += vec3(1.0, 0.55, 0.22) * up * 0.22 * candleFlicker();
			}
			gl_FragColor = vec4(col * night, 1.0);
		}`,attributes:{position:N.pos,normal:N.nrm,kind:N.kind,uv:N.uv},elements:N.idx}),A=e({vert:`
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
			vec3 p = ${Ya(Xo.flame)} + right * corner.x * size.x + vec3(0.0, 1.0, 0.0) * corner.y * size.y;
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
		}`,attributes:{corner:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]},count:6,uniforms:{halo:e.prop("halo")},depth:{enable:!0,mask:!1},blend:{enable:!0,func:{srcRGB:"one",dstRGB:"one",srcAlpha:"zero",dstAlpha:"one"}}}),q=[0,0],O=e({uniforms:{view:e.prop("view")}}),B=new Float32Array(16);function se(ue){RT.translate(B,ue.view,di.OFF),O({view:B},()=>J(ue))}function J(ue){let ie=ue&&ue.reflected;if(i(),u(),h(),p(),ks.ink&&ks.inkDirty){let ve=ks.ink;q[0]!==ve.width||q[1]!==ve.height?(k({data:ve,min:"linear",mag:"linear",flipY:!1}),q=[ve.width,ve.height]):k.subimage(ve),ks.inkDirty=!1}ks.shown&&F(),L5.night>.01&&(H(),ie||(A({halo:1}),A({halo:0}))),ie||(m(),g())}return se};da.exports.addBay=OT;da.exports.BAY=Wo;da.exports.OFF=di.OFF;da.exports.STATE=ks;var C5=e=>[e[0]+di.OFF[0],e[1]+di.OFF[1],e[2]+di.OFF[2]];da.exports.SHOTS=Object.fromEntries(Object.entries(R5).map(([e,t])=>[e,Object.assign({},t,{eye:C5(t.eye),target:C5(t.target)})]));da.exports.SEAT=Aa;da.exports.LAMP=fn;da.exports.SCONCE=On;da.exports.GRILLE=Io;da.exports.PAPER=ua;da.exports.ZONE={FRONT:_o,BACK:Yn,ZA:ln,ZB:In,ZC:La,ZD:jr}});var Vp=ye((B7,Y5)=>{"use strict";var Bc=hr(),IT=Jh(),Gp="love-me-like-i-am-already-dead",FT=3621206063,DT=e=>{let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619)>>>0;return t>>>0},bf=/[?&]redroom\b/.test(location.search),P5="a-private-eulogy",GT=[.5,.31],M0=bf||/[?&]studio\b/.test(location.search),y0=[.32,.02,.05],qT=[.3,.37],xf=e=>Math.max(0,Math.min(1,e)),b0=e=>(e=xf(e),e*e*(3-2*e)),$T=e=>(e=xf(e),e*e*e),_0=(e,t,o)=>e+(t-e)*o,O5=(e,t,o)=>[_0(e[0],t[0],o),_0(e[1],t[1],o),_0(e[2],t[2],o)],w0={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0,glitch:0},HT=`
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
`,$5='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8.5c-2.2 0-3.6-1.6-3.6-3.4C8.4 3.6 10 2.5 12 3.6c2-1.1 3.6 0 3.6 1.5 0 1.8-1.4 3.4-3.6 3.4z"/><path d="M12 8.5V21"/><path d="M12 15c-2.5-.2-4-1.6-4.4-3.4 2.3.1 3.8 1.1 4.4 3.4z"/><path d="M12 13c1.8-.4 3-1.6 3.3-3 -1.7.1-2.9 1-3.3 3z"/></svg>',BT='<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V9a6 6 0 0 1 12 0v12"/><path d="M4 21h16"/><path d="M14.5 13.5v1"/></svg>',Ru={},hn=bf?"red":"cons";function Bp(e){return e=e||hn,Ru[e]||(Ru[e]=new Promise((t,o)=>{let n=e==="red"?"__redRoom":"__conservatoryRoom";if(window[n]){t(window[n]);return}let r=document.createElement("script");r.src=e==="red"?"redroom.js?v=0a378f1fb9":"conservatory.js?v=f027c45b8f",r.async=!0,r.onload=()=>window[n]?t(window[n]):o(new Error("The room did not load")),r.onerror=()=>{Ru[e]=null,o(new Error("The room could not be fetched"))},document.head.appendChild(r)})),Ru[e]}var jT={cons:["res/pond/lilypad.webp","res/pond/petals.webp","res/studio/rock_col.webp","res/studio/rock_nrm.webp","res/studio/oldstone_col.webp","res/studio/oldstone_nrm.webp","res/studio/floor_col.webp","res/studio/floor_nrm.webp","res/nymph.bin","res/studio/grave.webp","res/studio/grave.bin","res/conservatory/flower.webp","res/conservatory/flower.bin","res/conservatory/rose_lo.bin","res/tree/leaves.webp","res/studio/plants.webp","res/studio/vleaves.webp","res/studio/rose_col.webp","res/studio/rose.bin","res/pond/gravel.jpg","res/koi.webp","res/koi.bin"],red:["res/redroom/memories.webp","res/redroom/polaroids.webp","res/redroom/print.webp","res/redroom/woman_all.bin","res/redroom/woman_0.webp","res/redroom/veil.bin","res/redroom/tv_crt.bin","res/redroom/tv_old.bin","res/redroom/tv_sony.bin","res/redroom/proj_body.bin","res/redroom/proj_0.webp","res/redroom/enlarger_all.bin","res/redroom/enlarger_0.webp","res/redroom/camera_all.bin","res/redroom/rose_all.bin","res/redroom/rose_0.webp"]},I5={};function F5(e){if(I5[e]||M0||typeof fetch=="undefined")return;I5[e]=!0;let t=()=>{Bp(e).then(()=>{if(e!=="red")return;(a=>window.requestIdleCallback?window.requestIdleCallback(a,{timeout:2500}):setTimeout(a,600))(()=>{An==="idle"&&H5("red").catch(()=>{})})}).catch(()=>{});let o=jT[e].slice(),n=()=>{let r=o.shift();if(!r)return;let a;try{a=fetch(r,{priority:"low"})}catch(i){a=fetch(r)}a.then(i=>i.blob()).catch(()=>{}).finally(n)};n(),n()};window.requestIdleCallback?window.requestIdleCallback(t,{timeout:1500}):setTimeout(t,300)}function H5(e){return Bp(e).then(t=>{if(mi[e]=t,!Fi[e]){let o=performance.now();Fi[e]=t.studio(yf),/tourdebug/.test(location.search)&&console.log("room built in "+Math.round(performance.now()-o)+" ms"),UT(e)}return t})}var qp=null;function UT(e){if(!qp||!Fi[e])return;let t=Fi[e];qp(()=>{t.prewarm?t.prewarm():t({reflected:!0})})}var B5="api/roses",j5="cons-roses-v1",D5="cons-rose-day",U5=()=>{try{let e=JSON.parse(localStorage.getItem(j5));return Array.isArray(e)?e:[]}catch(e){return[]}};function WT(){return fetch(B5,{cache:"no-store"}).then(e=>{if(!e.ok)throw new Error("no roses");return e.json()}).then(e=>({first:e.first||0,roses:Array.isArray(e.roses)?e.roses:[],shared:!0})).catch(()=>({first:0,roses:U5(),shared:!1}))}function jp(e,t){return WT().then(o=>{let n=mi.cons;return n&&n.studio.setRoses(o.roses,o.first,t||0,e),o})}function VT(){let e=new Date().toISOString().slice(0,10),t=null;try{t=localStorage.getItem(D5)}catch(r){}if(t===e&&!/tourdebug/.test(location.search))return;try{localStorage.setItem(D5,e)}catch(r){}let o=Math.random(),n=()=>{try{let r=U5();return r.push({t:Date.now(),s:o}),localStorage.setItem(j5,JSON.stringify(r.slice(-300))),r}catch(r){return[{t:Date.now(),s:o}]}};fetch(B5,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({s:o})}).then(r=>{if(!r.ok)throw new Error("not kept");return r.json()}).then(r=>{if(!Array.isArray(r.roses))throw new Error("not kept");let a=mi.cons;a&&a.studio.setRoses(r.roses,r.first||0,r.added?1:0,!!r.added)}).catch(()=>{let r=n(),a=mi.cons;a&&a.studio.setRoses(r,0,1,!0)})}var yf=null,Nu=null,yr=null,wf=null,Fi={},mi={};function Ou(e){!mi[e]||!Fi[e]||(yr=mi[e],wf=Fi[e],Nu&&Nu.useStudio&&Nu.useStudio(yr.studio))}var G5=null,ma=null,An="idle",W5=0,Hc=0,Ss=null,pa=null,Ii=null,gf=null,Xa=null,Ar=null,Xn=null,YT=!1;function pi(e,t,o){let n=document.createElement(e);return t&&(n.className=t),o!==void 0&&(n.innerHTML=o),n}function k0(e){An=e,W5=Hc}function Iu(e){return e=e||hn,Bp(e).then(t=>{if(mi[e]=t,!Fi[e]){let o=performance.now();Fi[e]=t.studio(yf),/tourdebug/.test(location.search)&&console.log("room built in "+Math.round(performance.now()-o)+" ms")}return e===hn&&Ou(e),t})}var $p=!1;function XT(e){if(e&&e.slug===Gp&&F5("cons"),e&&e.slug===P5&&F5("red"),e&&e.slug===P5&&!M0)return QT(e);if(!e||e.slug!==Gp||M0||$p)return null;let t=pi("button","cons-btn",BT+"<span>The Conservatory of Unsaid Things</span>");return t.type="button",t.setAttribute("aria-label","The Conservatory of Unsaid Things: answer its question to go in"),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{o.stopPropagation(),ZT(e)}),t}var KT='<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 0-5 2.6-5 6.2 0 2.5-1 4.4-2.6 6.3C6.6 18 9 21 12 21s5.4-3 7.6-5.5C18 13.6 17 11.7 17 9.2 17 5.6 15 3 12 3z"/><path d="M9.5 9.5c.7 1.6 1.6 2.5 2.5 2.5s1.8-.9 2.5-2.5"/></svg>';function QT(e){let t=pi("button","cons-btn",KT+"<span>Step through the door of her thoughts</span>");return t.type="button",t.setAttribute("aria-label","Step through the door of her thoughts: go into the room of A Private Eulogy"),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{if(o.stopPropagation(),An==="idle"){try{let n=window.AudioContext||window.webkitAudioContext;n&&!window.__redAudio&&(window.__redAudio=new n),window.__redAudio&&window.__redAudio.state==="suspended"&&window.__redAudio.resume()}catch(n){}Iu("red").catch(n=>console.error(n)),hn="red",Ou("red"),Up(e)}}),t}function ZT(e){if(An!=="idle"||$p)return;document.body.classList.add("cons-asking"),setTimeout(()=>{H5("cons").catch(s=>console.error(s))},120);let t=pi("div","cons-ask");t.setAttribute("role","dialog"),t.setAttribute("aria-label","The Conservatory of Unsaid Things");let o=pi("div","cons-card",`
		<button type="button" class="cons-x" aria-label="Close">\xD7</button>
		<span class="cons-kicker">The Conservatory of Unsaid Things</span>
		<p class="cons-q">They are offered only at the end,<br>and heal nothing they touch.<br>What are they?</p>
		<form class="cons-form" autocomplete="off">
			<input class="cons-in" type="text" aria-label="Your answer" spellcheck="false" autocapitalize="off">
			<button type="submit" class="cons-go">Answer</button>
		</form>
		<p class="cons-msg" aria-live="polite"></p>`);t.appendChild(o),document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("on"));let n=o.querySelector(".cons-in"),r=o.querySelector(".cons-msg"),a=()=>{t.classList.remove("on"),document.body.classList.remove("cons-asking"),setTimeout(()=>t.remove(),600),window.removeEventListener("keydown",i,!0)},i=s=>{s.stopPropagation(),s.key==="Escape"&&a()};window.addEventListener("keydown",i,!0),["pointerdown","wheel","touchstart","touchmove"].forEach(s=>t.addEventListener(s,c=>c.stopPropagation(),{passive:!0})),t.addEventListener("click",s=>{s.target===t&&a()}),o.querySelector(".cons-x").addEventListener("click",a),setTimeout(()=>n.focus(),350),o.querySelector("form").addEventListener("submit",s=>{s.preventDefault();let c=n.value.trim().replace(/[.!?]+$/,"").toLowerCase();if(DT(c)===FT){hn="cons",Ou("cons"),Iu("cons").then(()=>jp(!1,0)).catch(l=>console.error(l)),o.innerHTML=`
				<button type="button" class="cons-x" aria-label="Close">\xD7</button>
				<span class="cons-kicker">The Conservatory of Unsaid Things</span>
				<p class="cons-q">Flowers.</p>
				<button type="button" class="cons-flower">${$5}<span>Bring a flower while it still matters</span></button>`,o.querySelector(".cons-x").addEventListener("click",a),o.querySelector(".cons-flower").addEventListener("click",()=>{a(),Up(e)}),setTimeout(()=>{let l=o.querySelector(".cons-flower");l&&l.focus()},50);return}$p=!0,n.disabled=!0,o.querySelector(".cons-go").disabled=!0,r.textContent="Not this time.",r.classList.add("on"),document.querySelectorAll(".cons-btn").forEach(l=>l.remove()),setTimeout(a,1800)})}function Up(e){let t=e.paintingPosition,o=e.width||1.6,n=e.height||1.1,r=e.side==="right",a=r?[-1,0,0]:[1,0,0],i=r?[0,0,1]:[0,0,-1],s=hn==="red"?GT:qT,c=(s[0]-.5)*o,l=(.5-s[1])*n;pa={at:[t[0]+i[0]*c-a[0]*.04,t[1]+l,t[2]+i[2]*c],n:a},Ss=null,YT=!1,gf=null,document.body.classList.add("in-conservatory"),k0("zoom"),JT()}function JT(){if(Xa){Xa.classList.add("on");let o=Xa.querySelector(".cons-sky");o&&(o.style.display=hn==="red"?"none":""),hn!=="red"&&!Xn&&(Xn=pi("div","cons-name","The Conservatory of Unsaid Things"),document.body.appendChild(Xn)),window.addEventListener("keydown",Hp);return}Xa=pi("div","cons-ui");let e=pi("button","cons-sky",Bc.night>.5?"\u2600":"\u263E");e.type="button",e.setAttribute("aria-label","Day or night"),e.addEventListener("click",o=>{o.stopPropagation(),Bc.toggle(),setTimeout(()=>{e.textContent=Bc.night>.5?"\u2600":"\u263E"},50)});let t=pi("button","cons-back","\u2190 Back to the gallery");t.type="button",t.setAttribute("aria-label","Back to the gallery"),t.addEventListener("click",o=>{o.stopPropagation(),Wp()}),Xa.appendChild(e),Xa.appendChild(t),hn==="red"&&(e.style.display="none"),["pointerdown","pointerup"].forEach(o=>Xa.addEventListener(o,n=>n.stopPropagation())),document.body.appendChild(Xa),requestAnimationFrame(()=>Xa.classList.add("on")),hn!=="red"&&(Xn=pi("div","cons-name","The Conservatory of Unsaid Things"),document.body.appendChild(Xn)),window.addEventListener("keydown",Hp)}var Hp=e=>{e.key==="Escape"&&(An==="room"||An==="wait")&&Wp()};function q5(){Ar&&Ar.remove(),Ar=pi("div","cons-note",`
		<p>You brought a flower while it still matters.<br>Lay it down.</p>
		<button type="button" class="cons-flower">${$5}<span>Place the flower</span></button>`),["pointerdown","pointerup"].forEach(e=>Ar.addEventListener(e,t=>t.stopPropagation())),Ar.querySelector("button").addEventListener("click",e=>{e.stopPropagation(),ma&&ma.placeFlower(),setTimeout(()=>{An==="room"&&hn==="cons"&&VT()},6500),Ar.classList.remove("on"),setTimeout(()=>{Ar&&(Ar.remove(),Ar=null)},1300)}),document.body.appendChild(Ar),requestAnimationFrame(()=>Ar.classList.add("on"))}function Wp(){An!=="room"&&An!=="wait"||(k0("leave"),Ar&&Ar.classList.remove("on"),Xn&&Xn.classList.remove("on"))}var Pu=!1;function eA(){An==="room"&&(Pu=!0,V5())}function V5(){ma&&(ma.dispose(),ma=null),yr&&(yr.studio.setFlower(-1),yr.studio.setGuide({vis:!1})),Ar&&(Ar.remove(),Ar=null),Xa&&Xa.classList.remove("on"),Xn&&(Xn.remove(),Xn=null),window.removeEventListener("keydown",Hp),document.body.classList.remove("in-conservatory"),k0("back")}function tA(e,t,o){if(Hc=e,M0){if(!ma)return null;let r=ma.update(e);return{eye:r.eye,target:r.target,fov:r.fov,roll:r.roll,moving:r.moving,look:Object.assign({},w0,r.look)}}if(An==="idle")return o&&(Ii=o),null;let n=e-W5;if(An==="zoom"){if(!Ss&&(Ss=t?{eye:t.eye.slice(),target:t.target.slice(),fov:t.fov,roll:t.roll||0}:null,Ii=o||w0,!Ss))return null;let a=xf(n/2.8),i=b0(a),s=$T(a),c=[pa.at[0]+pa.n[0]*.09,pa.at[1],pa.at[2]+pa.n[2]*.09],l=O5(Ss.eye,c,_0(i,1,s*.6)),f=O5(Ss.target,pa.at,b0(a*1.6)),u=Ii&&Ii.letterbox||0,h=Object.assign({},w0,Ii,{fade:b0((a-.72)/.28),fadeColor:hn==="red"?[0,0,0]:y0,aperture:0,letterbox:hn==="red"?u:_0(u,.55,b0(a))});return a>=1&&k0("wait"),{eye:l,target:f,fov:_0(Ss.fov,26,i),roll:_0(Ss.roll,0,i),look:h,moving:!0}}if(An==="wait"){let r=yr&&wf&&yr===mi[hn]&&wf===Fi[hn];if(r&&hn!=="red"&&yr.tour.introStart){gf===null&&(gf=Hc);let c=Hc-gf;(yr.studio.ready()&&c>.6||c>3)&&(ma=yr.tour({intro:!0,onLanded:q5,onFlowerSettled:()=>{}}),Xn&&setTimeout(()=>{Xn&&An==="room"&&Xn.classList.add("on"),setTimeout(()=>{Xn&&Xn.classList.remove("on")},5200)},2600),gf=null,k0("room"));let l=yr.tour.introStart(),f=.92+.08*Math.sin(Hc*2.1);return{eye:l.eye,target:l.target,fov:l.fov,roll:0,look:Object.assign({},w0,{letterbox:.55,fade:1,fadeColor:[y0[0]*f,y0[1]*f,y0[2]*f]}),moving:!0}}r&&yr.studio.ready()&&n>(hn==="red"?.9:.35)&&(ma=hn==="red"?yr.tour({onExpel:eA}):yr.tour({intro:!0,onLanded:q5,onFlowerSettled:()=>{}}),Xn&&setTimeout(()=>{Xn&&An==="room"&&Xn.classList.add("on"),setTimeout(()=>{Xn&&Xn.classList.remove("on")},5200)},2600),k0("room"));let i=[pa.at[0]+pa.n[0]*.09,pa.at[1],pa.at[2]+pa.n[2]*.09],s=hn==="red"?1:.92+.08*Math.sin(Hc*2.1);return{eye:i,target:pa.at,fov:26,roll:0,look:Object.assign({},w0,Ii,{fade:1,fadeColor:hn==="red"?[0,0,0]:[y0[0]*s,y0[1]*s,y0[2]*s],letterbox:hn==="red"?Ii&&Ii.letterbox||0:.55}),moving:hn!=="red"}}if(An==="room"||An==="leave"){let r=ma.update(e),a=Object.assign({},w0,r.look);if(An==="leave"){let i=xf(n/.9);a.fade=Math.max(a.fade||0,b0(i)),a.fadeColor=[0,0,0],i>=1&&V5()}return{eye:r.eye,target:r.target,fov:r.fov,roll:r.roll,moving:r.moving,look:a}}if(An==="back"){let a=xf(n/(Pu?2.4:1.2));if(a>=1)return k0("idle"),Pu=!1,null;if(!t)return null;let i=0,s=1-b0(a);return Pu&&(s=1-b0(n/.9),i=Math.max(0,.7*(1-n/.8))+(n>1.7&&n<1.82?.55:0)),{eye:t.eye,target:t.target,fov:t.fov,roll:t.roll||0,look:Object.assign({},w0,o||Ii,{fade:s,fadeColor:[0,0,0],glitch:i}),moving:!0}}return null}typeof window!="undefined"&&/tourdebug/.test(location.search)&&(window.__consDebug={go(e,t){hn=t,Ou(t),Iu(t).then(()=>{t==="cons"&&jp(!1,0)}).catch(o=>console.error(o)),Up(e)},leave:Wp,roses(e,t,o){let n=[];for(let r=0;r<e;r++)n.push({t:r,s:r*.618%1});mi.cons&&mi.cons.studio.setRoses(n,0,t||0,!!o)},place(){ma&&ma.placeFlower()}});Y5.exports={SLUG:Gp,PREVIEW:M0,box:IT,init(e){yf=e.regl,Nu=e.post,qp=e.warm||null;let t=document.createElement("style");t.textContent=HT,document.head.appendChild(t),G5=yf.texture({width:1,height:1,data:[0,0,0,0]}),M0&&oA()},button:XT,update:tA,get draw(){return wf},get active(){return An!=="idle"||M0},get alwaysMirror(){return hn==="red"&&!!wf&&(bf||An==="room"||An==="wait")},bake(){return yr?yr.studio.bakedSun(yf):G5}};function oA(){let e=document.createElement("style");if(e.textContent=".tour, #museum-mobile-controls, .painting-plaque { display: none !important; } .st-ui { position: fixed; top: 18px; right: 18px; z-index: 30; width: 42px; padding: 0; font-size: 20px; letter-spacing: 0; }",document.head.appendChild(e),Iu().then(()=>{ma=yr.tour({}),bf||jp(!1,0)}).catch(o=>console.error(o)),bf)return;let t=document.createElement("button");t.type="button",t.className="st-ui",t.setAttribute("aria-label","Day or night"),t.textContent="\u263E",document.body.appendChild(t),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{o.stopPropagation(),Bc.toggle(),setTimeout(()=>{t.textContent=Bc.night>.5?"\u2600":"\u263E"},50)}),window.addEventListener("keydown",o=>{o.key==="n"&&Bc.toggle()})}});var Fu=ye((j7,K5)=>{"use strict";function nA(e){let t=e>>>0||1;return function(){return t=t*1664525+1013904223>>>0,t/4294967296}}var X5={stroke:.05,letter:.045,word:.15,comma:.28,stop:.45,line:.25,para:.6},rA=["th","ng","er"];function aA(e,t,o){o=Object.assign({ink:"#2a1d12",xh:14,speed:23,lineHeight:2.85,seed:7,width:.12,pace:.45},o||{});let n=e.getContext("2d"),r={};Object.keys(X5).forEach(d=>{r[d]=X5[d]*o.pace});let a=[],i=0,s=0,c=0,l=[];function f(d,v){let g=nA(o.seed),y=o.xh,b={},k=B=>{let se=t[B];if(!se)return null;let J=Math.floor(g()*se.length);return se.length>1&&J===b[B]&&(J=(J+1)%se.length),b[B]=J,se[J]},w=B=>{if(t[B])return{g:k(B),sc:1};let se=B.toLowerCase();return t[se]?{g:k(se),sc:/[A-Z]/.test(B)?1.32:1}:null},_=[],E=.15,F=0,N=0,H=(g()-.5)*.02,A=v/y,q=d.split(/\n\s*\n/);q.forEach((B,se)=>{B.replace(/\s+/g," ").trim().split(" ").forEach(ue=>{let ie=[];for(let re=0;re<ue.length;re++){let Se=ue.substr(re,2).toLowerCase();if(rA.indexOf(Se)>=0&&t[Se]&&g()<.55&&ue[re]===ue[re].toLowerCase()){ie.push({ch:Se,gl:{g:k(Se),sc:1}}),re++;continue}let Ee=w(ue[re]);Ee&&Ee.g&&ie.push({ch:ue[re],gl:Ee})}let ve=ie.map(()=>.17+g()*.07),K=ie.reduce((re,Se,Ee)=>re+Se.gl.g.w*Se.gl.sc+ve[Ee],0);F>0&&F+K>A&&(F=0,N++,E+=r.line,H=(g()-.5)*.02),ie.forEach((re,Se)=>{let Ee=re.gl.g,lt=re.gl.sc*(.95+g()*.1),ut=(g()-.5)*.06,Ut=(g()-.5)*.08+H*F,qe=F,rt=N*o.lineHeight+1.9+Ut,ft=Math.cos(ut),Ot=Math.sin(ut),ho=wt=>[(qe+(wt[0]*ft-wt[1]*Ot)*lt)*y,(rt+(wt[0]*Ot+wt[1]*ft)*lt)*y],Rt=(wt,we)=>{let et=0;for(let xt=1;xt<wt.length;xt++)et+=Math.hypot(wt[xt][0]-wt[xt-1][0],wt[xt][1]-wt[xt-1][1]);let It=Math.max(o.minDur||(we?.06:.07),et/(o.speed*y));_.push({pts:wt,L:et,start:E,dur:It,dot:we}),E+=It};if(Ee.s.forEach((wt,we)=>{we>0&&(E+=r.stroke),Rt(wt.map(ho),!1)}),Ee.dot){let wt=Ee.s[0][0];Ee.s.forEach(et=>et.forEach(It=>{It[1]<wt[1]&&(wt=It)}));let we=ho([wt[0]+.1,-1.36]);E+=r.stroke*1.4,Rt([we,[we[0]+y*.05,we[1]+y*.03]],!0)}E+=r.letter*(.6+g()*.8),F+=Ee.w*lt+ve[Se]});let he=ue[ue.length-1];E+=/[.!?]/.test(he)?r.stop:/[,;:]/.test(he)?r.comma:r.word,F+=.55+g()*.2}),se<q.length-1&&(F=0,N+=1.6,E+=r.para)});let O=(N+1)*o.lineHeight*y+y*1.55;return{strokes:_,total:E,height:O}}function u(d,v){if(o.fixed){let g=o.fixed;n.setTransform(1,0,0,1,g.mx,g.my),n.clearRect(-g.mx,-g.my,e.width,e.height)}else{let g=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(d*g),e.height=Math.round(v*g),e.style.height=v+"px",e.style.width=d+"px",n.setTransform(g,0,0,g,0,0),n.clearRect(0,0,d,v)}n.strokeStyle=o.ink,n.fillStyle=o.ink,n.lineCap="round",n.lineJoin="round",o.shadow&&(n.shadowColor=o.shadow,n.shadowBlur=o.shadowBlur||6)}let h=d=>d<.5?2*d*d:1-Math.pow(-2*d+2,2)/2;function p(d,v){let g=l[d.i]||0;if(v<=g)return;let y=o.width*o.xh,b=0;for(let k=1;k<d.pts.length;k++){let w=d.pts[k-1],_=d.pts[k],E=Math.hypot(_[0]-w[0],_[1]-w[1]),F=b,N=b+E;if(b=N,N<=g||E===0)continue;if(F>=v)break;let H=Math.max(0,(g-F)/E),A=Math.min(1,(v-F)/E),q=[w[0]+(_[0]-w[0])*H,w[1]+(_[1]-w[1])*H],O=[w[0]+(_[0]-w[0])*A,w[1]+(_[1]-w[1])*A],B=(F+N)/2/(d.L||1),se=.72+.28*Math.sin(Math.PI*Math.min(1,Math.max(0,B)));n.lineWidth=y*se,n.globalAlpha=.86+.14*se,n.beginPath(),n.moveTo(q[0],q[1]),n.lineTo(O[0],O[1]),n.stroke()}d.dot&&g===0&&(n.globalAlpha=1,n.beginPath(),n.arc(d.pts[0][0],d.pts[0][1],y*.75,0,Math.PI*2),n.fill()),l[d.i]=v}function m(d){let v=(d-c)/1e3;for(let g=0;g<a.length;g++){let y=a[g];if(y.start>v)break;let b=Math.min(1,(v-y.start)/y.dur);p(y,h(b)*y.L)}if(o.onPen){let g=0;for(;g+1<a.length&&a[g+1].start<=v;)g++;a[g]&&o.onPen(a[g].pts[0][1])}v<i?s=requestAnimationFrame(m):o.onDone&&o.onDone()}return{write(d,v){cancelAnimationFrame(s);let g=o.fixed?e.width-2*o.fixed.mx:e.parentElement.clientWidth,y=f(d,g);a=y.strokes,i=y.total;let b=typeof o.maxTime=="function"?o.maxTime(d):o.maxTime;if(b&&i>b){let w=b/i;a.forEach(_=>{_.start*=w,_.dur*=w}),i=b}a.forEach((w,_)=>{w.i=_}),l=[],u(g,y.height);let k=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(v||k){a.forEach(w=>p(w,w.L));return}return c=performance.now(),s=requestAnimationFrame(m),i},finish(){cancelAnimationFrame(s),a.forEach(d=>p(d,d.L)),o.onDone&&o.onDone()},stop(){cancelAnimationFrame(s)}}}K5.exports=aA});var nm=ye((U7,sw)=>{"use strict";var iA=Fu(),em="the-guardians-i-built-to-defend",sA="res/darkwalk/guardians.jpg",J5=/[?&]darkwalk\b/.test(location.search),Du=600,Kp=883,cA=[[100,190],[118,42],[150,140],[190,42],[215,150],[300,165],[380,190],[450,210],[445,240],[380,270],[290,280],[250,300],[235,420],[200,500],[150,580],[135,700],[140,883],[0,883],[0,640],[60,480],[90,300]],lA=[[310,378],[360,355],[420,335],[470,300],[505,210],[530,285],[560,200],[595,300],[600,883],[540,883],[530,700],[560,640],[520,560],[490,470],[470,430],[400,430],[330,405]],fA=[[360,445],[420,430],[480,445],[500,520],[520,600],[535,630],[510,642],[470,610],[430,575],[400,560],[390,640],[420,760],[470,883],[370,883],[355,700],[345,560]],hA={x:70,y:20,w:420,h:320,eye:[272,196]},Vc=["Not now.","Stop crying.","Who asked you?","Keep it to yourself.","Don't make a scene.","You're too sensitive.","Be quiet, the grown-ups are talking.","Why can't you be more like them?","Nobody wants to hear that.","You'll understand when you're older."].map((e,t)=>({text:e,i:t,known:!1,box:null})),uA=16,Gu=4,tm=e=>Math.max(0,Math.min(1,e)),Wc=e=>(e=tm(e),e*e*(3-2*e)),dA=`
.dw-btn {
	display: inline-flex; align-items: center; gap: 10px;
	min-height: 40px; margin: 2px 0 14px; padding: 0 18px 0 14px;
	border: 1px solid rgba(214,186,130,.55); border-radius: 999px;
	background: rgba(0,0,0,.45); color: #f4ecdf;
	font: 500 12px/1.2 Georgia, serif; letter-spacing: .16em; text-transform: uppercase;
	cursor: pointer; pointer-events: auto;
	transition: background .35s ease, border-color .35s ease, box-shadow .35s ease;
}
.dw-btn:hover { background: rgba(0,0,0,.8); border-color: #e3c48a; box-shadow: 0 0 26px rgba(230,190,120,.18); }
.dw-btn:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }
.dw {
	position: fixed; inset: 0; z-index: 500; background: #000; color: #e9dcc0;
	opacity: 0; transition: opacity 1.6s ease; touch-action: none; user-select: none; -webkit-user-select: none;
	font-family: 'Cormorant Garamond', Georgia, serif; overflow: hidden;
}
.dw.on { opacity: 1; }
.dw canvas.dw-c { position: absolute !important; inset: 0; width: 100% !important; height: 100% !important; display: block; z-index: 0 !important; pointer-events: none; }
.dw-lines {
	position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
	width: min(460px, 82vw); pointer-events: none; z-index: 1;
}
.dw[data-phase="buried"] .dw-lines { top: 7%; transform: translate(-50%, 0); }
.dw-line { opacity: 1; transition: opacity 2.2s ease; margin: 0 0 6px; }
.dw-line.out { opacity: 0; }
.dw-line canvas { display: block; position: static !important; z-index: auto !important; pointer-events: none; }
.dw-line p { margin: 0; font-style: italic; font-size: 22px; line-height: 1.45; color: rgba(226,200,150,.9); }
.dw-notes { position: absolute; z-index: 1; left: 50%; transform: translateX(-50%); width: min(440px, 84vw); pointer-events: none; }
.dw-ui {
	position: absolute; left: 0; right: 0; bottom: 11vh; display: flex; flex-direction: column; align-items: center; gap: 14px;
	opacity: 0; transition: opacity 1.4s ease; pointer-events: none; z-index: 3;
}
.dw-ui.on { opacity: 1; pointer-events: auto; }
.dw-ui button, .dw-link {
	background: none; border: 1px solid rgba(214,186,130,.35); color: rgba(233,220,192,.8);
	border-radius: 999px; padding: 10px 22px; cursor: pointer;
	font: 500 11px/1 Georgia, serif; letter-spacing: .22em; text-transform: uppercase;
}
.dw-ui button.plain { border-color: transparent; color: rgba(233,220,192,.45); }
.dw-ui button:hover { color: #f4ecdf; border-color: rgba(227,196,138,.7); }
.dw-ui input {
	width: min(300px, 70vw); height: 44px; padding: 0 14px; text-align: center;
	background: transparent; color: #ecd9b0; border: 0; border-bottom: 1px solid rgba(214,186,130,.4);
	font: italic 22px 'Cormorant Garamond', Georgia, serif; outline: none; border-radius: 0;
}
.dw-small { font: italic 14px 'Cormorant Garamond', Georgia, serif; color: rgba(233,220,192,.4); letter-spacing: .02em; }
.dw-x {
	position: absolute; top: 12px; right: 12px; width: 40px; height: 40px; z-index: 4;
	background: none; border: 0; color: rgba(233,220,192,.28); font-size: 24px; cursor: pointer;
}
.dw-x:hover { color: rgba(233,220,192,.8); }
.dw-candle {
	position: absolute; right: 14px; bottom: 18px; width: 72px; height: 120px; z-index: 3;
	background: none; border: 0; cursor: pointer; opacity: 0; pointer-events: none;
}
.dw-candle.on { pointer-events: auto; }
`;function Ka(e,t,o){let n=document.createElement(e);return t&&(n.className=t),o!==void 0&&(n.innerHTML=o),n}var Q5=!1;function ew(){if(Q5)return;Q5=!0;let e=document.createElement("style");e.textContent=dA,document.head.appendChild(e)}var Qp=null,Yp=null;function tw(){return Yp||(Yp=fetch("res/hand.json").then(e=>e.ok?e.json():null).then(e=>(Qp=e,e)).catch(()=>null)),Yp}var _f=null;function $u(){return _f||(_f=new Image,_f.decoding="async",_f.src=sA),_f}function om(e){(!e||e.slug===em)&&(tw(),$u())}function ow(){let e=window.AudioContext||window.webkitAudioContext,t=new e,o=t.createGain();o.gain.value=.9;let n=t.createDynamicsCompressor();o.connect(n),n.connect(t.destination);let r=t.createConvolver(),a=Math.floor(t.sampleRate*3.4),i=t.createBuffer(2,a,t.sampleRate);for(let K=0;K<2;K++){let he=i.getChannelData(K);for(let re=0;re<a;re++)he[re]=(Math.random()*2-1)*Math.pow(1-re/a,2.8)}r.buffer=i;let s=t.createGain();s.gain.value=.5,r.connect(s),s.connect(o);let c=(K,he)=>{K.connect(o);let re=t.createGain();re.gain.value=he===void 0?.5:he,K.connect(re),re.connect(r)},l=t.createBuffer(1,t.sampleRate,t.sampleRate);{let K=l.getChannelData(0);for(let he=0;he<K.length;he++)K[he]=Math.random()*2-1}let f=(K,he,re,Se,Ee)=>{K.gain.setValueAtTime(1e-4,he),K.gain.exponentialRampToValueAtTime(Se,he+re),K.gain.exponentialRampToValueAtTime(1e-4,he+re+Ee)},u=56,h=0,p=0;function m(K,he){let re=t.createOscillator(),Se=t.createGain(),Ee=t.createBiquadFilter();Ee.type="lowpass",Ee.frequency.value=180,re.frequency.setValueAtTime(72,K),re.frequency.exponentialRampToValueAtTime(38,K+.14),f(Se,K,.012,he,.26),re.connect(Ee),Ee.connect(Se),c(Se,.15),re.start(K),re.stop(K+.4)}let d=null;function v(K){let he=t.currentTime;if(K&&!d){d=t.createGain(),d.gain.value=1e-4;let re=t.createBiquadFilter();re.type="lowpass",re.frequency.value=300,re.Q.value=.6,[65.41,65.6,98*1.002,523.25,554.37].forEach((lt,ut)=>{let Ut=t.createOscillator();Ut.type=ut>2?"sine":"sawtooth",Ut.frequency.value=lt;let qe=t.createGain();qe.gain.value=ut>2?.05:ut===2?.35:.5,Ut.connect(qe),qe.connect(re),Ut.start()});let Se=t.createOscillator(),Ee=t.createGain();Se.frequency.value=.07,Ee.gain.value=.012,Se.connect(Ee),Ee.connect(d.gain),Se.start(),re.connect(d),c(d,.7),d.gain.setTargetAtTime(.03,he,2.5)}else!K&&d&&(d.gain.setTargetAtTime(1e-4,he,1.2),d=null)}let g=1;function y(K){let he=t.currentTime+.01+(K?.34+Math.random()*.05:0),re=t.createBufferSource();re.buffer=l;let Se=t.createBiquadFilter();Se.type="bandpass",Se.frequency.value=380+Math.random()*260,Se.Q.value=.8,K&&(Se.frequency.value*=.7);let Ee=t.createGain();f(Ee,he,.006,K?.32:.55,K?.26:.2);let lt=t.createStereoPanner?t.createStereoPanner():null;K||(g=-g),re.connect(Se),Se.connect(Ee),lt?(lt.pan.value=K?-g*.6:g*.22,Ee.connect(lt),c(lt,K?1:.7)):c(Ee,.7),re.start(he,Math.random()*.5,.3);let ut=t.createOscillator(),Ut=t.createGain();ut.frequency.setValueAtTime(95,he),ut.frequency.exponentialRampToValueAtTime(50,he+.1),f(Ut,he,.005,.3,.12),ut.connect(Ut),c(Ut,.4),ut.start(he),ut.stop(he+.2)}let b=0,k=0,w=-.7;function _(K){let he=t.createBufferSource();he.buffer=l,he.loop=!0;let re=t.createBiquadFilter();re.type="bandpass",re.frequency.value=700+Math.random()*300,re.Q.value=1.3;let Se=t.createBiquadFilter();Se.type="lowpass",Se.frequency.value=1600;let Ee=t.createGain(),lt=b*(.8+Math.random()*.4);Ee.gain.setValueAtTime(1e-4,K),Ee.gain.linearRampToValueAtTime(lt*.55,K+1.1),Ee.gain.linearRampToValueAtTime(1e-4,K+1.5),Ee.gain.linearRampToValueAtTime(lt,K+1.9),Ee.gain.linearRampToValueAtTime(1e-4,K+3.4);let ut=t.createStereoPanner?t.createStereoPanner():null;he.connect(re),re.connect(Se),Se.connect(Ee),ut?(ut.pan.value=w,Ee.connect(ut),c(ut,.25)):c(Ee,.25),he.start(K,Math.random()*.5),he.stop(K+3.6)}function E(){let K=t.currentTime,he=t.createBiquadFilter();he.type="lowpass",he.frequency.setValueAtTime(2600,K),he.frequency.exponentialRampToValueAtTime(300,K+2.2);let re=t.createGain();f(re,K,.02,.09,2.4),he.connect(re),c(re,.8),[220,233.08,311.13].forEach(lt=>{let ut=t.createOscillator();ut.type="sawtooth",ut.frequency.value=lt,ut.connect(he),ut.start(K),ut.stop(K+2.6)});let Se=t.createOscillator(),Ee=t.createGain();Se.frequency.setValueAtTime(48,K),Se.frequency.exponentialRampToValueAtTime(28,K+1.2),f(Ee,K,.01,.5,1.4),Se.connect(Ee),c(Ee,.3),Se.start(K),Se.stop(K+1.6)}function F(){let K=t.currentTime,he=t.createBufferSource();he.buffer=l;let re=t.createBiquadFilter();re.type="lowpass",re.frequency.setValueAtTime(200,K),re.frequency.exponentialRampToValueAtTime(2400,K+.25),re.frequency.exponentialRampToValueAtTime(220,K+1.3);let Se=t.createGain();f(Se,K,.08,.28,1.2),he.connect(re),re.connect(Se),c(Se,.5),he.start(K),he.stop(K+1.5)}function N(K){let he=t.currentTime;[220,277.18,329.63,440].forEach((re,Se)=>{let Ee=t.createOscillator();Ee.type=Se%2?"triangle":"sine",Ee.frequency.value=re*(1+(Math.random()-.5)*.004);let lt=t.createGain();lt.gain.setValueAtTime(1e-4,he),lt.gain.exponentialRampToValueAtTime(.03*K,he+1.6),lt.gain.exponentialRampToValueAtTime(1e-4,he+6),Ee.connect(lt),c(lt,.8),Ee.start(he),Ee.stop(he+6.2)})}function H(){let K=t.currentTime+.01,he=t.createOscillator();he.frequency.value=523.25*(1+(Math.random()-.5)*.01);let re=t.createGain();f(re,K,.01,.05,1.8),he.connect(re),c(re,.9),he.start(K),he.stop(K+2)}function A(){let K=t.currentTime+.05;[[659.25,.06],[987.77,.03],[1318.5,.015]].forEach(([he,re])=>{let Se=t.createOscillator();Se.frequency.value=he;let Ee=t.createGain();f(Ee,K,.01,re,4.5),Se.connect(Ee),c(Ee,.9),Se.start(K),Se.stop(K+5)})}let q=null;function O(){if(q)return;let K=t.createGain();K.gain.value=1e-4;let he=t.createBiquadFilter();he.type="lowpass",he.frequency.value=450,K.connect(he),c(he,.6);let re=[0,1,2].map(Se=>{let Ee=t.createBufferSource();Ee.buffer=l,Ee.loop=!0;let lt=t.createBiquadFilter();lt.type="bandpass",lt.Q.value=6;let ut=t.createBiquadFilter();ut.type="bandpass",ut.Q.value=8;let Ut=t.createGain();Ut.gain.value=1e-4;let qe=t.createGain();qe.gain.value=1;let rt=t.createGain();rt.gain.value=.6,Ee.connect(lt),Ee.connect(ut),lt.connect(qe),ut.connect(rt),qe.connect(Ut),rt.connect(Ut);let ft=t.createStereoPanner?t.createStereoPanner():null;return ft?(ft.pan.value=(Se-1)*.5,Ut.connect(ft),ft.connect(K)):Ut.connect(K),Ee.start(),{s:Ee,f1:lt,f2:ut,vg:Ut,low:[300,420,360][Se],next:t.currentTime+Se*.7}});q={g:K,lp:he,voices:re,depth:0,quiet:!1}}function B(K){if(!q)return;q.depth=K;let he=t.currentTime;q.g.gain.setTargetAtTime(q.quiet?1e-4:.25+2.2*K*K,he,.3),q.lp.frequency.setTargetAtTime(450+1500*K,he,.3)}function se(){if(!q)return;let K=t.currentTime;q.voices.forEach(he=>{for(;he.next<K+.25;){let re=Math.random()<.12,Se=re?.5+Math.random()*.9:.09+Math.random()*.2;if(!re){let Ee=he.next;he.f1.frequency.setTargetAtTime(he.low+Math.random()*450,Ee,.03),he.f2.frequency.setTargetAtTime(900+Math.random()*1300,Ee,.03),he.vg.gain.setTargetAtTime(.05+Math.random()*.12,Ee,.02),he.vg.gain.setTargetAtTime(1e-4,Ee+Se*.7,.03)}he.next+=Se}})}function J(){if(!q)return;let K=q,he=t.currentTime;K.quiet=!0,K.g.gain.setTargetAtTime(1e-4,he,.02),setTimeout(()=>{q===K&&(K.quiet=!1,K.g.gain.setTargetAtTime(.4+2.6*K.depth*K.depth,t.currentTime,.05))},1500)}function ue(K){if(!q)return;let he=t.currentTime,re=q;re.g.gain.cancelScheduledValues(he),re.g.gain.setValueAtTime(re.g.gain.value,he),re.g.gain.setTargetAtTime(1e-4,he,K?.03:1.2),setTimeout(()=>re.voices.forEach(Se=>{try{Se.s.stop()}catch(Ee){}}),4e3),q=null}let ie=setInterval(()=>{let K=t.currentTime;if(h>.001)for(p<K&&(p=K+.05);p<K+.2;)m(p,h),m(p+.27,h*.62),p+=60/u;if(se(),b>.001)for(k<K&&(k=K+.5);k<K+.2;)_(k),k+=3.9+Math.random()*1.3,w=Math.max(-.9,Math.min(.9,w+(Math.random()-.5)*.5))},50);async function ve(K,he){let re=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),Se=t.createMediaStreamSource(re),Ee=t.createAnalyser();Ee.fftSize=1024,Se.connect(Ee);let lt=new Float32Array(Ee.fftSize),ut=performance.now(),Ut=.01,qe=0,rt=0,ft=ut;return new Promise(Ot=>{let ho=()=>{Ee.getFloatTimeDomainData(lt);let Rt=0;for(let et=0;et<lt.length;et++)Rt+=lt[et]*lt[et];let wt=Math.sqrt(Rt/lt.length),we=performance.now();if(we-ut<500?(Ut=Math.max(Ut,wt),qe++):(wt>Math.max(.025,Ut*2.6)&&(rt+=we-ft),he&&he(tm((wt-Ut)/.12))),ft=we,we-ut<K&&rt<700)requestAnimationFrame(ho);else{re.getTracks().forEach(et=>et.stop());try{Se.disconnect()}catch(et){}Ot(rt>=280)}};requestAnimationFrame(ho)})}return{ac:t,heart(K,he){h=K,he&&(u=he)},get bpm(){return u},breath(K){b=K},sting:E,murHush:J,drone:v,step:y,whoosh:F,swell:N,bell:A,ping:H,murStart:O,murDepth:B,murStop:ue,listen:ve,close(){clearInterval(ie);let K=t.currentTime;o.gain.setTargetAtTime(1e-4,K,.4),setTimeout(()=>{try{t.close()}catch(he){}},1600)}}}var Gi=!1,Yc=0,mr,kf,be,Sf,Ts,qi,As,Ft=null,qu=0,po=0,$o=0,Mf=1,Zp=null,uo={looks:0,voice:"silent",buried:"turned",known:0},Qe={phase:"intro",t0:0,candle:0,glimpse:-10,glow:0,glowTarget:0,depth:0,light:0,ribbon:-1,sink:0,still:0,sorted:0,choosing:!1,reveal:-1,pulse:[0,0,0]},Ef=class extends Error{};function Ko(e){let t=Yc;return new Promise((o,n)=>setTimeout(()=>t===Yc&&Gi?o():n(new Ef),e))}function Di(e){if(e!==Yc||!Gi)throw new Ef}function rr(e,t){t=Object.assign({size:1,box:Sf,hold:3800,ink:"rgba(226,200,150,0.92)"},t||{});let o=Ka("div","dw-line");t.box.appendChild(o);let n=1.5;if(Qp){let a=Ka("canvas");o.appendChild(a),n=iA(a,Qp,{ink:t.ink,shadow:"rgba(255,190,110,0.35)",shadowBlur:10,xh:11*t.size,width:.13,speed:34,pace:.4,seed:e.length*7+3,maxTime:s=>.9+s.length*.042}).write(e)||2}else o.appendChild(Ka("p","",e.replace(/[&<>]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[a]))),o.style.opacity=0,requestAnimationFrame(()=>{o.style.transition="opacity 1.4s ease",o.style.opacity=1});let r=n*1e3;return t.hold!==1/0&&setTimeout(()=>{o.classList.add("out"),setTimeout(()=>o.remove(),2400)},r+t.hold),Ko(r)}function jc(e){(e||Sf).querySelectorAll(".dw-line").forEach(t=>{t.classList.add("out"),setTimeout(()=>t.remove(),2400)})}function br(e){return qi.innerHTML=e||"",qi.classList.toggle("on",!!e),qi}var za=null,Uc=null;function pA(e){e.preventDefault(),za&&za(e.deltaY*(e.deltaMode===1?30:1))}function mA(e){Uc=e.touches[0].clientY}function vA(e){if(Uc===null)return;let t=e.touches[0].clientY;za&&za((Qe.phase==="buried"?t-Uc:Uc-t)*2.2),Uc=t,e.cancelable&&e.preventDefault()}function gA(){Uc=null}function nw(e){if(e.key==="Escape"){Hu();return}za&&((e.key==="ArrowDown"||e.key===" "||e.key==="PageDown")&&(e.preventDefault(),za(140)),(e.key==="ArrowUp"||e.key==="PageUp")&&(e.preventDefault(),za(-140)))}function Jp(){Mf=Math.min(window.devicePixelRatio||1,2),po=window.innerWidth,$o=window.innerHeight,kf.width=Math.round(po*Mf),kf.height=Math.round($o*Mf)}function xA(){ew(),mr=Ka("div","dw"),mr.setAttribute("role","dialog"),mr.setAttribute("aria-label","The dark walk, from The Guardians I Built to Defend"),kf=Ka("canvas","dw-c"),be=kf.getContext("2d"),Sf=Ka("div","dw-lines"),Ts=Ka("div","dw-notes"),qi=Ka("div","dw-ui"),As=Ka("button","dw-candle"),As.type="button",As.setAttribute("aria-label","Light the candle");let e=Ka("button","dw-x","\xD7");e.type="button",e.setAttribute("aria-label","Leave the dark, back to the gallery"),e.addEventListener("click",t=>{t.stopPropagation(),Hu()}),mr.append(kf,Sf,Ts,qi,As,e),mr.addEventListener("wheel",pA,{passive:!1}),mr.addEventListener("touchstart",mA,{passive:!0}),mr.addEventListener("touchmove",vA,{passive:!1}),mr.addEventListener("touchend",gA,{passive:!0}),mr.addEventListener("pointerdown",t=>t.stopPropagation()),mr.addEventListener("click",zA)}function rw(e){if(!Gi){if(mr||xA(),om(),e=e||{},Zp=e.onClose||null,Gi=!0,Yc++,uo.looks=0,uo.voice="silent",uo.buried="turned",uo.known=0,Vc.forEach(t=>{t.known=!1,t.box=null}),Object.assign(Qe,{phase:"intro",candle:0,glimpse:-10,glow:0,glowTarget:0,depth:0,light:0,ribbon:-1,reveal:-1,pulse:[0,0,0],sink:0,still:0,sorted:0,choosing:!1,eyesFrom:0,eyes:[],nextEyes:0}),Sf.innerHTML="",Ts.innerHTML="",br(""),As.classList.remove("on"),document.body.appendChild(mr),document.body.classList.add("visiting","in-darkwalk"),Jp(),window.addEventListener("resize",Jp),window.addEventListener("keydown",nw),requestAnimationFrame(()=>mr.classList.add("on")),Qe.t0=performance.now(),cancelAnimationFrame(qu),qu=requestAnimationFrame(iw),e.fromTap)try{Ft=ow()}catch(t){Ft=null}yA(Yc).catch(t=>{t instanceof Ef||console.error(t)})}}function Hu(){Gi&&(Gi=!1,Yc++,za=null,Ft&&(Ft.close(),Ft=null),mr.classList.remove("on"),window.removeEventListener("resize",Jp),window.removeEventListener("keydown",nw),setTimeout(()=>{Gi||(cancelAnimationFrame(qu),mr.remove(),document.body.classList.remove("visiting","in-darkwalk"),Zp&&Zp())},1500))}async function yA(e){await tw(),Di(e),$u(),Ft?(await Ko(1200),await rr("Put on headphones."),await Ko(900)):(await rr("Put on headphones.",{hold:1/0}),Di(e),await new Promise(f=>{br('<button type="button" class="dw-begin">Begin</button>'),qi.querySelector(".dw-begin").addEventListener("click",()=>{try{Ft=ow()}catch(u){Ft=null}f()},{once:!0})}),Di(e),br(""),jc(),await Ko(1600)),Ft&&(Ft.drone(!0),Ft.heart(.22,56)),await rr("For the next minute, you will not see anything."),await Ko(1600),await rr("Keep going."),await Ko(2600),Di(e),Qe.phase="walk",await rr("If you need light, there is a candle."),Qe.candle=1,As.classList.add("on"),As.onclick=f=>{f.stopPropagation(),!(uo.looks>=Gu||performance.now()-Qe.glimpse<1600)&&(uo.looks++,Qe.glimpse=performance.now(),Ft&&(Ft.whoosh(),Ft.sting(),Ft.heart(Math.min(.5,.22+uo.looks*.07),56+uo.looks*11)))},await Ko(1800),br('<span class="dw-small">scroll or swipe to walk</span>');let t=0,o=0,n=0,r=0;Ft&&Ft.breath(.05),await new Promise(f=>{za=u=>{if(u<=0)return;o+=u;let h=performance.now();o<110||h-n<430||(o=0,n=h,t++,t===1&&br(""),Ft&&Ft.step(),Ft&&t>=6&&(Ft.step(!0),clearTimeout(r),r=setTimeout(()=>{Gi&&Qe.phase==="walk"&&Ft&&Ft.step(!0)},1500)),t===4&&(Qe.eyesFrom=performance.now()),Ft&&t===8&&Ft.breath(.11),t===5&&rr("Keep walking."),t===10&&rr("Nothing here will hurt you."),t>=uA&&(za=null,f()))}}),Di(e),As.classList.remove("on"),await Ko(900),Qe.phase="voice",Ft&&(Ft.heart(.16,Math.max(56,Ft.bpm-8)),Ft.breath(.14)),Qe.eyesFrom=performance.now(),await rr("Stop here."),await Ko(1200),await rr("Say out loud the name of someone you miss.",{hold:1/0}),Di(e),uo.voice=await new Promise(f=>{let u=!1,h=d=>{u||(u=!0,clearTimeout(p),f(d))},p=setTimeout(()=>h("silent"),26e3),m=br('<button type="button" class="dw-say">I will say it</button><button type="button" class="plain dw-write">write it instead</button>');m.querySelector(".dw-say").addEventListener("click",async()=>{clearTimeout(p),br('<span class="dw-small">listening\u2026 only how loud, nothing is recorded</span>');let d=!1;try{d=await Ft.listen(9e3,v=>{Qe.glowTarget=Math.max(Qe.glowTarget,v)})}catch(v){br('<input class="dw-in" maxlength="40" autocomplete="off" aria-label="Their name"><button type="button" class="plain dw-leave">leave it here</button>'),Z5(h),p=setTimeout(()=>h("silent"),26e3);return}h(d?"spoke":"silent")},{once:!0}),m.querySelector(".dw-write").addEventListener("click",()=>{clearTimeout(p),br('<input class="dw-in" maxlength="40" autocomplete="off" aria-label="Their name"><button type="button" class="plain dw-leave">leave it here</button>'),Z5(h),p=setTimeout(()=>h("silent"),3e4)},{once:!0})}),Di(e),br(""),jc(),uo.voice==="spoke"?(Qe.glowTarget=1,Ft&&Ft.swell(1),await Ko(4200)):uo.voice==="wrote"?(Qe.glowTarget=.45,Ft&&Ft.swell(.5),await Ko(3800)):await Ko(3200),Qe.glowTarget=0,await Ko(1800),Qe.phase="buried",Qe.eyesFrom=0,Ft&&(Ft.breath(.06),Ft.heart(.1,52),Ft.murStart(),Ft.murDepth(0)),await Ko(2e3),await rr("Your voice was standing on something."),await Ko(700),await rr("Go down and see what."),br('<span class="dw-small">scroll down, or drag your finger down</span>');let a=0,i=performance.now(),s=!1;uo.buried=await new Promise(f=>{let u=!1,h=d=>{u||(u=!0,za=null,clearInterval(m),clearTimeout(p),f(d))},p=setTimeout(()=>{u||(br('<button type="button" class="plain dw-up">go back up</button>'),qi.querySelector(".dw-up").addEventListener("click",()=>h("turned"),{once:!0}))},1e4);za=d=>{Qe.depth=tm(Qe.depth+d/2800),d>0&&(i=performance.now()),a=Math.max(a,Qe.depth),Ft&&Ft.murDepth(Qe.depth),!s&&Qe.depth>.55&&(s=!0,Ft&&Ft.murHush()),Qe.depth>=1?h("reached"):a-Qe.depth>.2&&h("turned")};let m=setInterval(()=>{performance.now()-i>22e3&&h("turned")},500)}),Di(e),br(""),jc(),uo.buried==="turned"?(Ft&&Ft.murStop(!0),Qe.sink=performance.now(),await Ko(3600)):(Ft&&Ft.murStop(!1),Qe.still=performance.now(),await Ko(1800),await rr("Touch the ones you heard growing up.",{hold:1/0}),Qe.choosing=!0,await new Promise(f=>{let u=setTimeout(f,45e3);br('<button type="button" class="plain dw-done">that is all of them</button>').querySelector(".dw-done").addEventListener("click",()=>{clearTimeout(u),f()},{once:!0})}),Di(e),Qe.choosing=!1,uo.known=Vc.filter(f=>f.known).length,br(""),jc(),Qe.sorted=performance.now(),await Ko(2400),uo.known?await rr(uo.voice==="silent"?"When you stayed silent just now, this is what you were standing on.":uo.voice==="wrote"?"When you wrote the name instead of saying it, this was underneath.":"You said the name anyway, standing on all of this.",{hold:4200}):await rr("Everyone stands on something.",{hold:3600}),await Ko(2600),Ft&&Ft.bell(),Qe.ribbon=performance.now(),await Ko(2600),await rr(uo.known?"You were small when you first heard them.":"You were small once."),await Ko(4200)),Qe.phase="reveal",Qe.reveal=performance.now(),Ft&&(Ft.heart(.07,50),Ft.breath(.2)),await Ko(5200);let c=_A();Ts.style.top=aw().floorY+18+"px";for(let f=0;f<3;f++)Qe.pulse[f]=performance.now(),await rr(c[f],{box:Ts,hold:1/0,size:.82,ink:"rgba(226,206,168,0.88)"}),await Ko(900);await Ko(2600),jc(Ts),await Ko(2200),await rr("I built these so carefully, so early, that I forgot they were built at all.",{box:Ts,hold:1/0,size:.9}),await Ko(1800),await rr("You met yours in the dark.",{box:Ts,hold:1/0,size:.9,ink:"rgba(240,220,180,0.95)"}),Ft&&Ft.drone(!1),await Ko(1800),br('<button type="button" class="dw-back">Back to the gallery</button>').querySelector(".dw-back").addEventListener("click",Hu,{once:!0})}function Z5(e){let t=qi.querySelector(".dw-in"),o=()=>{let n=t.value.trim();if(!n){e("silent");return}t.blur(),br(""),jc(),setTimeout(()=>rr(n,{size:1.5,hold:1400}),600),e("wrote")};t.addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Enter"&&o()}),qi.querySelector(".dw-leave").addEventListener("click",o),setTimeout(()=>{try{t.focus()}catch(n){}},50)}var bA=["","once","twice","three times","four times"],wA=["none","one","two","three","four","five","six","seven","eight","nine","all ten"];function _A(){return[uo.looks?`You lit the candle ${bA[uo.looks]}, just to be sure.`:"You walked without light.",uo.voice==="spoke"?"You said their name out loud.":uo.voice==="wrote"?"You wrote their name, but did not say it.":"You stayed silent.",uo.buried==="turned"?"You turned back before you could read them.":uo.known?`You recognised ${wA[uo.known]} of the voices you grew up with.`:"You read every one of them, and claimed none."]}function aw(){let e=$o>po,t=Math.min($o*(e?.4:.5),po*.8*Kp/Du),o=t*Du/Kp,n=$o*(e?.07:.05);return{x:(po-o)/2,y:n,w:o,h:t,floorY:n+t}}function iw(e){qu=requestAnimationFrame(iw),mr.dataset.phase!==Qe.phase&&(mr.dataset.phase=Qe.phase);let t=(e-Qe.t0)/1e3;be.setTransform(Mf,0,0,Mf,0,0),be.globalCompositeOperation="source-over",be.globalAlpha=1,be.fillStyle="#000",be.fillRect(0,0,po,$o),Qe.glow+=(Qe.glowTarget-Qe.glow)*.04,(Qe.phase==="voice"||Qe.glow>.003)&&TA(t),(Qe.phase==="buried"||Qe.phase==="reveal"&&e-Qe.reveal<4e3)&&AA(e,t),Qe.eyesFrom&&kA(e),(Qe.phase==="walk"||Qe.candle>.01)&&SA(e,t),e-Qe.glimpse<1500&&EA(e),Qe.phase==="reveal"&&CA(e,t),MA()}function kA(e){Qe.eyes||(Qe.eyes=[]);let t=e-Qe.glimpse<1700;if(!t&&e>Qe.nextEyes&&e-Qe.eyesFrom>1500&&Qe.eyes.length<1){let o=Math.random()<.5?-1:1;Qe.eyes.push({at:e,life:1600+Math.random()*1400,x:po/2+o*po*(.28+Math.random()*.17),y:$o*(.3+Math.random()*.45),gap:11+Math.random()*5,blink:400+Math.random()*800}),Qe.nextEyes=e+(Qe.phase==="voice"?9e3:4200)+Math.random()*5e3}Qe.eyes=Qe.eyes.filter(o=>e-o.at<o.life),!t&&Qe.eyes.forEach(o=>{let n=(e-o.at)/o.life,r=Math.sin(Math.PI*n)*.55;Math.abs(e-o.at-o.blink)<90&&(r=0),[-1,1].forEach(a=>{let i=o.x+a*o.gap/2,s=be.createRadialGradient(i,o.y,0,i,o.y,5);s.addColorStop(0,`rgba(255,210,140,${r})`),s.addColorStop(.4,`rgba(200,120,50,${r*.5})`),s.addColorStop(1,"rgba(0,0,0,0)"),be.fillStyle=s,be.fillRect(i-6,o.y-6,12,12)})})}var Xp=null;function MA(){if(!Xp){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),o=t.createImageData(128,128);for(let n=0;n<o.data.length;n+=4){let r=Math.random()*255;o.data[n]=o.data[n+1]=o.data[n+2]=r,o.data[n+3]=255}t.putImageData(o,0,0),Xp=be.createPattern(e,"repeat")}be.save(),be.globalAlpha=.035,be.globalCompositeOperation="lighter",be.translate(Math.random()*128|0,Math.random()*128|0),be.fillStyle=Xp,be.fillRect(-128,-128,po+256,$o+256),be.restore()}function SA(e,t){Qe.phase!=="walk"&&(Qe.candle*=.95);let o=Qe.candle,n=po-50,r=$o-26,i=8+40*(1-uo.looks/Gu);be.save(),be.globalAlpha=o;let s=n-7,c=be.createLinearGradient(s,0,s+14,0);c.addColorStop(0,"rgba(70,58,40,0.9)"),c.addColorStop(.5,"rgba(120,102,74,0.9)"),c.addColorStop(1,"rgba(50,40,28,0.9)"),be.fillStyle=c,be.beginPath(),be.moveTo(s,r),be.lineTo(s,r-i+3),be.quadraticCurveTo(n,r-i-2,s+14,r-i+3),be.lineTo(s+14,r),be.closePath(),be.fill(),be.fillStyle="rgba(130,110,80,0.8)";for(let l=0;l<uo.looks;l++){let f=s+2+l*5%11,u=6+l*3;be.beginPath(),be.ellipse(f,r-i+4+u/2,1.3,u/2,0,0,7),be.fill()}if(uo.looks<Gu){let l=r-i-3,f=1+Math.sin(t*9.3)*.06+Math.sin(t*5.1+1)*.05,u=Math.max(0,1-(e-Qe.glimpse)/1400),h=(1+u*1.6)*f,p=be.createRadialGradient(n,l-6*h,0,n,l-6*h,46*h);p.addColorStop(0,`rgba(255,190,110,${.16+u*.25})`),p.addColorStop(1,"rgba(255,170,90,0)"),be.fillStyle=p,be.fillRect(n-60*h,l-70*h,120*h,120*h);let m=be.createRadialGradient(n,l-3*h,.5,n,l-5*h,9*h);m.addColorStop(0,"rgba(255,248,225,0.95)"),m.addColorStop(.45,"rgba(255,196,110,0.85)"),m.addColorStop(1,"rgba(230,110,40,0)"),be.fillStyle=m,be.beginPath(),be.moveTo(n,l-15*h),be.quadraticCurveTo(n+5*h,l-4*h,n,l+1),be.quadraticCurveTo(n-5*h,l-4*h,n,l-15*h),be.fill()}else{be.strokeStyle="rgba(180,170,150,0.12)",be.lineWidth=1,be.beginPath();for(let l=0;l<30;l++){let f=r-i-2-l*2.2,u=n+Math.sin(t*1.5+l*.35)*(l*.25);l?be.lineTo(u,f):be.moveTo(u,f)}be.stroke()}be.restore()}function EA(e){let t=$u();if(!t.complete||!t.naturalWidth)return;let o=(e-Qe.glimpse)/1500,n=Math.sin(Math.PI*Math.min(1,o*1.15))*.9;if(n<=0)return;let r=t.naturalWidth/Du,a=t.naturalHeight/Kp,i=hA,s=1+uo.looks*.12,c=Math.max(po/i.w,$o/i.h)*s,l=i.eye[0]-i.x,f=i.eye[1]-i.y,u=po*.5-l*c,h=$o*.44-f*c;be.save(),be.globalAlpha=n,be.drawImage(t,i.x*r,i.y*a,i.w*r,i.h*a,u,h,i.w*c,i.h*c),be.globalAlpha=1,be.globalCompositeOperation="multiply",be.fillStyle="rgb(255,196,140)",be.fillRect(0,0,po,$o),be.globalCompositeOperation="source-over";let p=Math.max(po,$o),m=be.createRadialGradient(po*.5,$o*.44,p*.04,po*.5,$o*.44,p*.55);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.55,"rgba(0,0,0,0.75)"),m.addColorStop(1,"rgba(0,0,0,1)"),be.fillStyle=m,be.fillRect(0,0,po,$o),be.restore()}function TA(e){let t=Qe.glow;if(t<.003)return;let o=Math.min(po,$o)*(.25+t*.5),n=$o*.5,r=be.createRadialGradient(po/2,n,0,po/2,n,o);r.addColorStop(0,`rgba(255,196,120,${.28*t})`),r.addColorStop(.4,`rgba(200,120,60,${.12*t})`),r.addColorStop(1,"rgba(0,0,0,0)"),be.fillStyle=r,be.fillRect(0,0,po,$o)}function AA(e,t){let o=Qe.phase==="reveal"?Math.max(0,1-(e-Qe.reveal)/4e3):1;Qe.light+=((Qe.sink?0:Qe.depth)-Qe.light)*.05;let n=Qe.light*o;if(n>.002){let r=$o*(1.15-.55*n),a=Math.max(po,$o)*(.35+.4*n),i=be.createRadialGradient(po/2,r,0,po/2,r,a);i.addColorStop(0,`rgba(120,150,150,${.22*n})`),i.addColorStop(.35,`rgba(60,85,90,${.12*n})`),i.addColorStop(1,"rgba(0,0,0,0)"),be.fillStyle=i,be.fillRect(0,0,po,$o),be.save(),be.globalAlpha=.08*n,be.strokeStyle="rgb(200,220,215)",be.lineWidth=1;for(let s=0;s<9;s++){let c=$o*(.42+s*.065);be.beginPath();for(let l=0;l<=po;l+=12){let f=c+Math.sin(l*.018+t*.7+s*1.7)*5+Math.sin(l*.041-t*.5+s)*2.5;l?be.lineTo(l,f):be.moveTo(l,f)}be.stroke()}be.restore()}if(LA(e,t,o),Qe.ribbon>0){let r=(e-Qe.ribbon)/1e3,a=Wc(r/3)*o;if(a>.003){be.save(),be.globalAlpha=a;let i=po/2,s=$o*.9+Math.sin(r*.6)*6,c=Math.min(po,$o)*.34;be.lineCap="round";for(let l=0;l<2;l++){be.beginPath();for(let f=0;f<=40;f++){let u=f/40,h=i-c/2+u*c+Math.sin(r*.8+u*5+l)*6,p=s+Math.sin(r*.9+u*6.3+l*.6)*c*.09*(.4+u)+(l?2.5:0);f?be.lineTo(h,p):be.moveTo(h,p)}be.strokeStyle=l?"rgba(90,10,14,0.9)":"rgba(170,28,34,0.95)",be.lineWidth=l?3.2:2.6,be.shadowColor="rgba(200,40,40,0.5)",be.shadowBlur=l?0:10,be.stroke()}be.restore()}}}function LA(e,t,o){let n=Vc.length,r=Math.max(16,Math.min(22,po/20));be.save(),be.font=`italic ${r}px 'Cormorant Garamond', Georgia, serif`,be.textAlign="center",be.textBaseline="middle";let a=Qe.still?Wc((e-Qe.still)/2e3):0;Vc.forEach((i,s)=>{let c=.08+s*.075,l=Wc((Qe.depth-c)/.18)*o;if(l<=.003){i.box=null;return}let f=1-Math.max(a,Wc((Qe.depth-c-.1)/.5)),u=s%2?.62:.38,h=po*(u+(s*37%11-5)/100),p=$o*(.24+s/(n-1)*.58);h+=Math.sin(t*.4+s*2.1)*10*f,p+=Math.sin(t*.55+s)*6*f;let m=Qe.sink||(Qe.sorted&&!i.known?Qe.sorted:0);if(m){let g=(e-m)/1e3;p+=g*g*22,l*=Math.max(0,1-g/2.6)}if(l<=.003){i.box=null;return}let d=be.measureText(i.text).width;h=Math.max(d/2+14,Math.min(po-d/2-14,h)),i.box=[h-d/2-12,p-r,d+24,r*2];let v=i.known?1:0;f>.02&&(be.globalAlpha=l*.3*f,be.fillStyle="rgb(170,190,186)",be.fillText(i.text,h+3*f,p-2*f),be.fillText(i.text,h-3*f,p+2*f)),be.globalAlpha=l*(.35+.45*(1-f)+.2*v),be.fillStyle=v?"rgb(240,206,140)":"rgb(196,210,204)",be.shadowColor=v?"rgba(255,190,110,0.7)":"rgba(0,0,0,0)",be.shadowBlur=v?14:0,be.fillText(i.text,h,p),be.shadowBlur=0}),be.restore()}function zA(e){if(!Qe.choosing||e.target&&e.target.closest&&e.target.closest("button, input"))return;let t=mr.getBoundingClientRect(),o=e.clientX-t.left,n=e.clientY-t.top,r=Vc.find(a=>a.box&&o>=a.box[0]&&o<=a.box[0]+a.box[2]&&n>=a.box[1]&&n<=a.box[1]+a.box[3]);r&&(r.known=!r.known,Ft&&r.known&&Ft.ping())}var Es=null;function CA(e,t){let o=(e-Qe.reveal)/1e3,n=aw(),r=Wc((o-.5)/4),a=Wc((o-2.5)/3.5),i=$u();if(r>0){let s=be.createRadialGradient(po/2,n.floorY,0,po/2,n.floorY,Math.max(po,$o-n.floorY)*.95);s.addColorStop(0,`rgba(170,132,80,${.7*r})`),s.addColorStop(.5,`rgba(90,68,40,${.42*r})`),s.addColorStop(1,"rgba(0,0,0,0)"),be.fillStyle=s,be.fillRect(0,n.floorY,po,$o-n.floorY),be.fillStyle=`rgba(150,120,80,${.12*r})`,be.fillRect(0,n.floorY,po,1)}if(a>0&&RA(n,a,e,t),r>0&&i.complete&&i.naturalWidth){be.save(),be.globalAlpha=r,be.shadowColor="rgba(0,0,0,0.9)",be.shadowBlur=30,be.shadowOffsetY=10,be.drawImage(i,n.x,n.y,n.w,n.h),be.shadowColor="transparent";let s=be.createLinearGradient(n.x,0,n.x+n.w,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.55,"rgba(0,0,0,0.12)"),s.addColorStop(1,"rgba(0,0,0,0.55)"),be.fillStyle=s,be.fillRect(n.x,n.y,n.w,n.h),be.restore();let c=be.createRadialGradient(n.x-n.w*.2,n.y+n.h*.3,0,n.x-n.w*.2,n.y+n.h*.3,n.w*1.6);c.addColorStop(0,`rgba(90,74,46,${.1*r})`),c.addColorStop(1,"rgba(0,0,0,0)"),be.save(),be.globalCompositeOperation="lighter",be.fillStyle=c,be.fillRect(0,0,po,n.floorY),be.restore()}}function RA(e,t,o,n){let a=Math.max(2,Math.round(po*.45)),i=Math.max(2,Math.round($o*.45));Es||(Es=document.createElement("canvas")),(Es.width!==a||Es.height!==i)&&(Es.width=a,Es.height=i);let s=Es.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,a,i),s.setTransform(.45,0,0,.45,0,0);let c=$o-e.floorY,l=uo.looks;[{poly:cA,len:.45+.14*Math.min(l,Gu),dark:.55+.08*l,lean:-.15,phase:0},{poly:lA,len:uo.voice==="silent"?1.05:uo.voice==="wrote"?.75:.4,dark:uo.voice==="silent"?.85:uo.voice==="wrote"?.65:.4,lean:uo.voice==="silent"?-.55:.1,phase:2.1},{poly:fA,len:uo.buried==="turned"?.95:.38+.065*uo.known,dark:uo.buried==="turned"?.85:.38+.05*uo.known,lean:uo.buried==="turned"?.25:.05+.02*uo.known,phase:4.2}].forEach((u,h)=>{let p=Qe.pulse[h]?Math.max(0,1-Math.abs((o-Qe.pulse[h])/1e3-1.2)/1.6):0,m=1+.018*Math.sin(n*1.05+u.phase),d=1e9,v=-1e9;u.poly.forEach(g=>{d=Math.min(d,g[1]),v=Math.max(v,g[1])}),s.globalAlpha=Math.min(1,u.dark*(1+p*.35)),s.fillStyle="#000",s.beginPath(),u.poly.forEach((g,y)=>{let b=g[0]/Du,k=(v-g[1])/(v-d),w=e.x+b*e.w,_=k*u.len*m,E=e.floorY+_*c*.98,F=w+(w-po/2)*_*.35+u.lean*_*po*.3;y?s.lineTo(F,E):s.moveTo(F,E)}),s.closePath(),s.fill()}),be.save(),be.globalAlpha=t,be.imageSmoothingEnabled=!0,be.drawImage(Es,0,0,a,i,0,0,po,$o),be.restore()}var NA='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/></svg>';function PA(e){if(!e||e.slug!==em)return null;ew(),om(e);let t=Ka("button","dw-btn",NA+"<span>Walk into the dark</span>");return t.type="button",t.setAttribute("aria-label","Walk into the dark: about a minute, with sound, no pictures"),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>{o.stopPropagation(),rw({fromTap:!0})}),t}J5&&(window.__dw={PHRASES:Vc,R:uo});sw.exports={SLUG:em,PREVIEW:J5,button:PA,open:rw,close:Hu,warm:om,get isOpen(){return Gi}}});var am=ye((W7,cw)=>{"use strict";var rm=hr(),OA='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',IA='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/></svg>';cw.exports=function(t){let o=document.createElement("button");o.type="button",o.className=t+" light-toggle";let n=()=>{let r=rm.isNight;o.innerHTML=r?OA:IA,o.setAttribute("aria-label",r?"Switch to day":"Switch to night"),o.title=r?"Day":"Night",o.setAttribute("aria-pressed",r?"true":"false")};return n(),rm.onChange(n),["mousedown","pointerdown"].forEach(r=>o.addEventListener(r,a=>a.stopPropagation())),o.addEventListener("click",r=>{r.stopPropagation(),rm.toggle()}),o}});var uw=ye((V7,hw)=>{"use strict";var Fn=Cu(),FA=Li(),DA=Fu(),GA="81efb912-50a2-4fcd-b5e8-c3a28eecbe93",lw=100,$i=e=>Math.max(0,Math.min(1,e)),ea=(e,t,o)=>{let n=$i((o-e)/(t-e));return n*n*(3-2*n)},Qa=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,Ca=(e,t,o)=>e+(t-e)*o,Af=(e,t,o)=>[Ca(e[0],t[0],o),Ca(e[1],t[1],o),Ca(e[2],t[2],o)];function S0(e,t){let o=e.length-1,n=$i(t)*o,r=Math.min(o-1,Math.floor(n)),a=n-r,i=e[Math.max(0,r-1)],s=e[r],c=e[r+1],l=e[Math.min(o,r+2)];return[0,1,2].map(f=>.5*(2*s[f]+(-i[f]+c[f])*a+(2*i[f]-5*s[f]+4*c[f]-l[f])*a*a+(-i[f]+3*s[f]-3*c[f]+l[f])*a*a*a))}var Bu=e=>({eye:e.eye.slice(),target:e.target.slice(),fov:e.fov,roll:0});function im(e,t,o){return{eye:Af(e.eye,t.eye,o),target:Af(e.target,t.target,o),fov:Ca(e.fov,t.fov,o),roll:Ca(e.roll||0,t.roll||0,o)}}var Lf=FA.PLAY,Za=[Lf.stoolX,1,Lf.keyFront+.25],ju=[Lf.stoolX,Lf.keyTop+.03,Lf.keyFront-.05],cm=e=>{let t=(15+110*e)*Math.PI/180,o=2.1+.4*e;return[Za[0]+Math.cos(t)*o,1.15+.4*e,Za[2]+Math.sin(t)*o]},Xc=[{eye:cm(1),target:[Za[0],.92,Za[2]-.15],fov:46,aperture:.6},{eye:[-6.93,3.2,45.85],target:[-6.93,.77,45.3],fov:34,aperture:.6,to:ju},{eye:[Za[0]+1,1.14,Za[2]+1.72],target:[ju[0]+.05,.8,ju[2]+.05],fov:40,aperture:1,to:ju}],fw=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Uu=e=>({fade:0,letterbox:.55,exposure:1.3,focus:fw(e.eye,e.to||Za),aperture:e.aperture,vignette:.42,shafts:0}),sm={fade:0,letterbox:.55,exposure:2.1,focus:6.2,aperture:.55,vignette:.45,shafts:0},Kc={fade:0,letterbox:.55,exposure:2,focus:.82,aperture:1.1,vignette:.48,shafts:0},Tf={fade:0,letterbox:.55,exposure:1.8,focus:.42,aperture:1.3,vignette:.5,shafts:0},qA=`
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
`;hw.exports=function(t){let{root:o,avatar:n}=t,r=document.createElement("style");r.textContent=qA,document.head.appendChild(r);let a=document.createElement("div");a.className="conf-ui",a.innerHTML=`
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
		</div>`,o.appendChild(a);let i=a.querySelector(".conf-write"),s=a.querySelector("textarea"),c=a.querySelector('[data-act="send"]'),l=a.querySelector(".conf-hint"),f=a.querySelector(".conf-close"),u=a.querySelector(".conf-final"),h=window.matchMedia&&window.matchMedia("(pointer: fine)").matches,p=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;s.addEventListener("input",()=>{let we=s.value.match(new RegExp("^\\s*(\\S+\\s+){0,"+(lw-1)+"}\\S+"));(s.value.trim()?s.value.trim().split(/\s+/).length:0)>lw&&we&&(s.value=we[0]),c.disabled=!s.value.trim()}),["keydown","keyup","keypress"].forEach(we=>s.addEventListener(we,et=>et.stopPropagation())),a.addEventListener("pointerdown",we=>we.stopPropagation()),a.addEventListener("click",we=>{let et=we.target.closest("button");et&&(we.stopPropagation(),et.dataset.act==="send"&&se(),et.dataset.act==="leave"&&ie())});let m=!1,d="",v=0,g=null,y=null,b="",k=null,w=0,_="",E=document.createElement("canvas");E.width=512,E.height=652;function F(we){we!==_&&(_=we,i.classList.toggle("on",we==="write"),l.classList.toggle("on",we==="hint"),f.classList.toggle("on",m&&we==="hint"&&(d==="room"||d==="peek")),u.classList.toggle("on",we==="final"),we==="write"&&setTimeout(()=>{if(d==="write")try{s.focus({preventScroll:!0})}catch(et){}},900))}function N(we){d=we,v=0}function H(we,et){if(m)return;m=!0,g={eye:we.eye.slice(),target:we.target.slice(),fov:we.fov,roll:we.roll||0},y=Object.assign({},et),b="",s.value="",c.disabled=!0,Fn.STATE.fold=0,Fn.STATE.slide=0,Fn.STATE.shown=!0,Fn.STATE.active=!0;let It=E.getContext("2d");It.setTransform(1,0,0,1,0,0),It.clearRect(0,0,E.width,E.height),Fn.STATE.ink=E,Fn.STATE.inkDirty=!0,document.body.classList.add("confessing");let xt=Xc[0],tt=p?.3:5.5,ko=p?.3:3.6;A.i=0,A.u=0,A.T=tt+ko,A.moving=!0,A.rest=0,A.raw=!0,A.lookFrom=y,A.lookTo=Uu(xt);let S=[g.eye,[3.4,1.75,44.5],[.3,1.72,44.7],[-2.8,1.5,45.4],cm(0)],co=[g.target,[-3,1.9,44.5],[-6.5,1.3,44.9],[Za[0],1,Za[2]-.1],xt.target];A.path=Jt=>{let Mo=Jt*(tt+ko);if(Mo<tt){let Lr=Mo/tt,Kn=1-Math.cos(Lr*Math.PI/2);return{eye:S0(S,Kn),target:S0(co,ea(0,1,Kn*1.05)),fov:Ca(g.fov,52,ea(.4,1,Kn)),roll:(g.roll||0)*(1-Kn)}}let Ro=(Mo-tt)/ko,xn=1-Math.pow(1-Ro,2.4);return{eye:cm(xn),target:xt.target,fov:Ca(52,xt.fov,xn),roll:.05*Math.sin(Math.PI*xn)}},N("room"),F("")}let A={i:0,u:0,T:1,moving:!1,rest:0,raw:!1,path:null,lookFrom:null,lookTo:null},q=()=>h?"Scroll on":"Swipe up";function O(we){let et=he,It=Xc[we],xt={eye:et.eye.slice(),target:et.target.slice(),fov:et.fov,roll:et.roll||0},tt=Af(xt.eye,It.eye,.5),ko=[tt[0]-Za[0],0,tt[2]-Za[2]],S=Math.hypot(ko[0],ko[2])||1,co=[tt[0]+ko[0]/S*.6,tt[1]+.3,tt[2]+ko[2]/S*.6];A.path=Jt=>{let Mo=1-Jt;return{eye:[0,1,2].map(Ro=>Mo*Mo*xt.eye[Ro]+2*Mo*Jt*co[Ro]+Jt*Jt*It.eye[Ro]),target:Af(xt.target,It.target,ea(0,1,Jt)),fov:Ca(xt.fov,It.fov,Jt),roll:xt.roll*Mo}},A.lookFrom=B||Uu(Xc[A.i]),A.lookTo=Uu(It),A.i=we,A.u=0,A.moving=!0,A.rest=0,A.raw=!1,A.T=p?.4:Math.max(2.8,Math.min(4.4,fw(xt.eye,It.eye)*1+1.6)),F("")}let B=null;function se(){if(d!=="write"||(b=s.value.trim(),!b))return;s.blur(),F("");let we=Math.max(10,Math.min(22,24-b.length/28));k=DA(E,t.glyphs(),{ink:"rgba(30,16,8,0.97)",xh:we,width:.15,seed:11+b.length,speed:60,pace:.2,minDur:.03,maxTime:et=>2.4+et.length/160,fixed:{mx:46,my:40},onPen:()=>{Fn.STATE.inkDirty=!0},onDone:()=>{Fn.STATE.inkDirty=!0}}),N("down")}function J(){try{let we={access_key:GA,subject:"A note left in the confessional",from_name:"Your gallery",message:b,page:location.href,when:new Date().toString()};fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(we),keepalive:!0}).catch(()=>{})}catch(we){}}function ue(){d==="ready"&&(J(),N("fold"),F(""))}function ie(){!m||d==="leave"||(F(""),s.blur(),ve=he,K=B,N("leave"))}let ve=null,K=null,he=null,re=Fn.SHOTS.window,Se=Fn.OFF,Ee=we=>[we[0]+Se[0],we[1],we[2]],lt=[[3.4,1.75,44.5],[.3,1.72,44.5],[-2.5,1.66,45],[-4.6,1.6,46.55],[-7,1.58,47.15],[-9.3,1.55,46.4],Ee([1.25,1.5,43.25]),Ee([-.55,1.36,42.92])],ut=[[-3,1.9,44.5],[-6.5,1.5,44.6],[-7,1,44.4],[-7.6,.95,44],[-10.5,1.5,44.6],Ee([-1,1.55,43.6]),Ee([-1.4,1.35,43.1]),Ee([-1.5,1.33,43.3])];function Ut(we){let et=Qa($i(we)),It=[g.eye,...lt,re.eye],xt=[g.target,...ut,re.target];return{eye:S0(It,et),target:S0(xt,ea(0,1,et*1.03)),fov:Ca(g.fov,re.fov,ea(.6,.97,et)),roll:(g.roll||0)*(1-et)}}function qe(we,et){if(p)return we;let It=performance.now()/1e3,xt=.004*et,tt=Math.sin(It*.61)*.6+Math.sin(It*1.37+1.3)*.4,ko=Math.sin(It*.47+2.1)*.6+Math.sin(It*1.13+.4)*.4;return{eye:[we.eye[0]+tt*xt,we.eye[1]+ko*xt*.7,we.eye[2]],target:[we.target[0]+ko*xt*1.5,we.target[1]+tt*xt,we.target[2]],fov:we.fov,roll:we.roll}}function rt(we,et,It){let xt={};for(let tt in et)xt[tt]=typeof et[tt]=="number"&&typeof we[tt]=="number"?Ca(we[tt],et[tt],It):et[tt];return xt}function ft(we){we*=window.__confSpeed||1,v+=we;let et=Bu(re),It=Bu(Fn.SHOTS.paper),xt,tt,ko=Bu(Fn.SHOTS.peek);if(d==="room")A.moving?(A.u=Math.min(1,A.u+we/A.T),xt=A.path(A.raw?A.u:Qa(A.u)),tt=rt(A.lookFrom,A.lookTo,ea(.1,.9,A.u)),A.raw&&(tt.fade=(y.fade||0)*(1-ea(0,.12,A.u))),A.u>=1&&(A.moving=!1,A.rest=0,l.textContent=q(),F("hint"))):(A.rest+=we,xt=qe(Bu(Xc[A.i]),2.5),tt=Uu(Xc[A.i]));else if(d==="enter"){let co=$i(v/(p?.6:9)),Jt=Qa(co),Mo=[Ot.eye,[-7.6,1.9,47.6],[-9.6,1.85,45.6],Ee([.75,1.5,42.95]),Ee([-.25,1.42,42.82]),Ee([-.9,1.42,42.82]),ko.eye];xt={eye:S0(Mo,Jt),target:Af(Ot.target,ko.target,ea(0,.35,Jt)),fov:Ca(Ot.fov,ko.fov,ea(.3,1,Jt)),roll:0},tt=rt(ho,sm,ea(.2,.9,co)),co>=1&&N("peek")}else if(d==="peek")xt=qe(ko,1.5),tt=sm,v>(p?.5:3.2)&&N("turn");else if(d==="turn"){let S=$i(v/(p?.4:3.2));xt=im(ko,et,Qa(S)),tt=rt(sm,Kc,Qa(S)),S>=1&&(N("write"),F("write"))}else if(d==="write")xt=qe(et,1),tt=Kc;else if(d==="down"){let S=$i(v/(p?.4:2));xt=im(et,It,Qa(S)),tt=rt(Kc,Tf,Qa(S)),S>=1&&(w=k.write(b,p)||0,Fn.STATE.inkDirty=!0,N("writing"))}else if(d==="writing")xt=qe(It,.6),tt=Tf,v>w+.8&&(N("ready"),l.textContent=h?"Scroll to fold it and pass it through":"Swipe up to fold it and pass it through",F("hint"));else if(d==="ready")xt=qe(It,.6),tt=Tf;else if(d==="fold"){let S=$i(v/(p?.3:1.5));Fn.STATE.fold=Qa(S),xt=qe(It,.6),tt=Tf,S>=1&&N("slide")}else if(d==="slide"){let co=$i(v/(p?.6:3.4));Fn.STATE.slide=Qa(ea(0,.7,co));let Jt=Qa(ea(.35,1,co));xt=im(It,et,Jt),tt=rt(Tf,Kc,Jt),co>=1&&(Fn.STATE.shown=!1,N("final"),F("final"))}else if(d==="final")xt=qe(et,1),tt=Kc;else if(d==="leave"){let S=p?.6:ve.eye[0]<Se[0]-.3?12:7,co=$i(v/S),Jt={eye:g.eye,target:g.target,fov:g.fov,roll:g.roll},Mo=Qa(co),Ro=ve.eye[0]<Se[0]-.3,xn=Ro?[ve.eye,Ee([-.55,1.4,42.8]),Ee([1.4,1.55,43.3]),[-9.3,1.58,46.4],[-7,1.6,47.15],[-4.6,1.62,46.55],[-2.2,1.68,44.8],[.6,1.72,44.5],Jt.eye]:[ve.eye,[-3.4,1.7,46.2],[-1.2,1.7,44.8],[.6,1.72,44.5],Jt.eye],Lr=Ro?[ve.target,Ee([1.5,1.45,43.4]),[-7,1.2,44.6],[-4,1.5,47],[-1.5,1.7,45.5],[1,1.8,44.5],[4,1.8,44.5],[7,1.9,44.2],Jt.target]:[ve.target,[-1.5,1.7,45.2],[2,1.8,44.5],[6,1.9,44.3],Jt.target];if(xt={eye:S0(xn,Mo),target:S0(Lr,Mo),fov:Ca(ve.fov,Jt.fov,Mo),roll:Jt.roll*Mo},tt=rt(K||Kc,y,ea(.1,.7,co)),tt.fade=(y.fade||0)*ea(.82,1,co),co>=1){m=!1,Fn.STATE.active=!1,Fn.STATE.shown=!0,Fn.STATE.fold=0,Fn.STATE.slide=0;let Kn=E.getContext("2d");Kn.setTransform(1,0,0,1,0,0),Kn.clearRect(0,0,E.width,E.height),Fn.STATE.inkDirty=!0,document.body.classList.remove("confessing"),t.onExit&&t.onExit()}}return he=xt,B=tt,{camera:xt,look:tt}}let Ot=null,ho=null;function Rt(){if(d==="room"){if(A.moving||A.rest<.4)return;A.i<Xc.length-1?O(A.i+1):(Ot=he,ho=B,F(""),N("enter"));return}if(d==="peek"){v>.4&&N("turn");return}d==="ready"?ue():d==="writing"&&k&&(k.finish(),v=Math.max(v,w))}function wt(){d==="room"&&!A.moving&&A.rest>.4&&A.i>0&&O(A.i-1)}return{start:H,update:ft,leave:ie,get active(){return m},get stage(){return d},wheel(we){we>8?Rt():we<-8&&wt()},swipe(we){we>0?Rt():we<0&&wt()},tap(){Rt()},key(we){return["ArrowDown","ArrowRight","PageDown"," ","Enter"].indexOf(we)>=0?(Rt(),!0):["ArrowUp","ArrowLeft","PageUp"].indexOf(we)>=0?(wt(),!0):we==="Escape"?(ie(),!0):!1},_setNote(we){s.value=we,s.dispatchEvent(new Event("input"))}}}});var ww=ye((Y7,bw)=>{"use strict";var Qc=_c(),Wu=vp(),lm=wh(),$A=Cl(),fm=xp(),HA=Or(),Vu=!HA.isPhone&&!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches),{A:va}=ca(),{C:vr,PAINTING_X:tl}=fr(),oa=e=>Math.max(0,Math.min(1,e)),Ve=(e,t,o)=>e+(t-e)*o,Bo=(e,t,o)=>[Ve(e[0],t[0],o),Ve(e[1],t[1],o),Ve(e[2],t[2],o)],so=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],hm=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ur=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Be=(e,t,o)=>{let n=oa((o-e)/(t-e));return n*n*(3-2*n)};function BA(e,t,o,n,r,a){if(r<=0)return[e,o];let i=2/n,s=i*r,c=1/(1+s+.48*s*s+.235*s*s*s),l=a*n,f=Math.max(-l,Math.min(l,e-t)),u=e-f,h=(o+i*f)*r,p=(o-i*h)*c,m=u+(f+h)*c;return t-e>0==m>t&&(m=t,p=0),[m,p]}var dw=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,jA=e=>e*e*e,um=e=>1-Math.pow(1-e,3),gn=e=>-(Math.cos(Math.PI*e)-1)/2;function Ln(e,t){let o=e.length-1,n=oa(t)*o,r=Math.min(o-1,Math.floor(n)),a=n-r,i=e[Math.max(0,r-1)],s=e[r],c=e[r+1],l=e[Math.min(o,r+2)],f=a*a,u=f*a;return[0,1,2].map(h=>.5*(2*s[h]+(-i[h]+c[h])*a+(2*i[h]-5*s[h]+4*c[h]-l[h])*f+(-i[h]+3*s[h]-3*c[h]+l[h])*u))}var no=(e,t,o,n)=>({eye:e,target:t,fov:o,roll:n||0});function z0(e,t,o){return no(Bo(e.eye,t.eye,o),Bo(e.target,t.target,o),Ve(e.fov,t.fov,o),Ve(e.roll,t.roll,o))}var gm=()=>Be(.75,1.3,window.innerWidth/window.innerHeight),Wr=(e,t)=>z0(e,t,gm()),Yu=[7,3.95,vr.hallEnd-.05],UA=[vr.x1,2.9,vr.zc],Jc=[16.75,4.55,6.75],xm=[6.92,2.72,14.5],Ja=[7.3,.015,47.1],WA=[Jc,[16.2,4,7],[15.3,3.45,6.4],[14.1,3.2,5.7],[12.2,3.35,6.6],[10,3.75,9.6],[8.2,3.8,12.2],[7.3,3.4,13.8],xm],VA=[xm,[7.3,4.6,19.5],[7.6,4.9,23.5],[6.6,4.3,28.5],[7.5,3.2,34],[6.8,2.1,39.5],[7.4,1,44.2],[7.2,.3,46.4],Ja],T0=[tl[0],3,vr.z0],A0=[tl[1],3,vr.z0],pm=47.45,yw=4.6,YA=13.2,XA=1.57,zf=[7.55,1.25,46.75],ym=[17.25,2.42,46],bm=[26.05,1.95,46],Cf=[36.15,.015,44],Zu=()=>Ve(6.8,6.15,gm()),KA=[zf,[9.6,1.65,46.2],[12.3,2.05,45.1],[14.6,2.35,44.5],[16.2,2.3,44.7],ym],QA=[ym,[20.2,2.05,45.6],[23.2,1.8,45],bm],L0=[tl[2],3,vr.z0],mm=[34.8,1.35,46],zs=[7.89,.03,19.03],pw=.36,mw=13.64,wr=[{side:"left",z:34.5},{side:"left",z:23.5},{side:"left",z:14.6},{side:"right",z:14.6},{side:"right",z:23.5},{side:"right",z:34.5}];function Ra(e){let t=e.side==="left"?1:-1;return Bo([7-t*1,3,e.z+t*.2],[7-t*.6,3.25,e.z+t*.13],gm())}function ZA(e){return e.side==="left"?Wr(no([8.6,3.9,e.z],[pw,1.45,e.z],76),no([8,3.6,e.z+.7],[pw,3.95,e.z-2],46,-.008)):Wr(no([5.4,3.9,e.z],[mw,1.45,e.z],76),no([6,3.6,e.z-.7],[mw,3.95,e.z+2],46,-.008))}var JA=()=>[Cf,[35.6,.5,44.6],[33.2,1.5,45.6],[29,2.3,46.1],[23.5,2.7,45.9],[18.5,2.9,45.4],[14.8,3.1,44.3],[11,3.3,41.8],[7.4,3.4,38.8],[5.4,3.3,36.6],Ra(wr[0])],eL=()=>[Ra(wr[2]),[3,3.2,13.2],[1.7,3,12],[2.6,3.2,10],[5,3.6,8.9],[7,3.8,8.6],[9,3.6,8.9],[11.4,3.2,10],[12.3,3,12],[11,3.1,13.4],Ra(wr[3])],tL=()=>[Ra(wr[5]),[9,3.4,31],[7.8,2.8,27.5],[6.8,1.9,24.5],[7.4,1,21],[7.75,.35,19.6],zs],vw={2:{pos:()=>xm,amp:[.18,.07,.12],tumble:.5},7:{pos:()=>zf,amp:[.12,.09,.1],tumble:.55},8:{pos:()=>ym,amp:[.1,.08,.08],tumble:.5},9:{pos:()=>bm,amp:[.09,.06,.07],tumble:.45},10:{pos:()=>mm,amp:[.07,.04,.06],tumble:.35},12:{pos:()=>Ra(wr[0]),amp:[.12,.08,.1],tumble:.5},13:{pos:()=>Ra(wr[1]),amp:[.12,.08,.1],tumble:.5},14:{pos:()=>Ra(wr[2]),amp:[.12,.08,.1],tumble:.5},15:{pos:()=>Ra(wr[3]),amp:[.12,.08,.1],tumble:.5},16:{pos:()=>Ra(wr[4]),amp:[.12,.08,.1],tumble:.5},17:{pos:()=>Ra(wr[5]),amp:[.12,.08,.1],tumble:.5}},Ls=[{name:"corridor",ui:"intro",look:{letterbox:1,exposure:1,focus:14,aperture:.25,vignette:.1},cam(e){let t=.9*(1-Math.exp(-e/14)),o=[0,Math.sin(e*.37)*.025,Math.sin(e*.23)*.06],n=Wr(no([vr.x0+.9,1.85,vr.zc+.25],[vr.x1,2.85,vr.zc-.1],64),no([vr.x0+1.2,2,vr.zc+.35],[vr.x1,2.6,vr.zc-.15],50));return n.eye=so(so(n.eye,[t,0,0]),o),n}},{name:"about",ui:"about",look:{letterbox:.55,exposure:1.32,focus:2.9,aperture:.9,vignette:.12,shafts:.65},cam(e){let t=[Math.sin(e*.21)*.08,Math.sin(e*.33)*.03,-.25*(1-Math.exp(-e/12))],o=Wr(no([16.6,1.9,9.2],[17.3,.4,5.6],64),no([15,1.35,7.75],[17.55,1.05,5.5],44,-.02));return o.eye=so(o.eye,t),o}},{name:"sky",ui:"sky",look:{letterbox:.55,exposure:1,focus:2.1,aperture:.45,vignette:.1,shafts:1},cam(e){let t=[Math.sin(e*.12)*.35,Math.sin(e*.2)*.04,(1-Math.cos(e*.12))*.25],o=Wr(no([7,1.35,13],[7.2,7.6,20.4],74,.05),no([6.6,1.5,12.6],[7.3,7.2,20.8],56,.07));return o.eye=so(o.eye,t),o}},{name:"master",ui:"master",look:{letterbox:.55,exposure:1.12,focus:8,aperture:.6,vignette:.3,shafts:.5},cam(e){let t=[Math.sin(e*.17)*.05,Math.sin(e*.29)*.02,-.35*(1-Math.exp(-e/16))],o=Wr(no([7,3.6,43.7],[7,3.85,Yu[2]],74),no([7,3.6,41.3],[7,3.95,Yu[2]],46));return o.eye=so(o.eye,t),o}},{name:"story",ui:"story",look:{letterbox:.55,exposure:1,focus:8.1,aperture:.9,vignette:.4,shafts:.4},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Wr(no([7,3.9,40.3],[7,1.35,Yu[2]],76),no([6.3,3.6,41.2],[3.7,3.95,Yu[2]],46,-.008));return o.eye=so(o.eye,t),o}},{name:"leaf",ui:"leaf",look:{letterbox:.55,exposure:1.15,focus:1.25,aperture:1.3,vignette:.35,shafts:.4},cam(e){let t=[Math.sin(e*.2)*.02,Math.sin(e*.3)*.006,0],o=Wr(no([7.15,.15,46],[7.3,.04,Ja[2]],50),no([7.05,.14,45.9],[7.25,.05,Ja[2]],32));return o.eye=so(o.eye,t),o}},{name:"steps",ui:"steps",look:{letterbox:.9,exposure:1.2,focus:1.6,aperture:1.4,vignette:.4,shafts:.4},cam(e){let t=[Math.sin(e*.2)*.015,0,0],o=Wr(no([7.15,.1,46.3],[7.05,.1,pm],50),no([7.1,.12,45.85],[7,.2,pm],30));return o.eye=so(o.eye,t),o}},{name:"float",ui:"float",look:{letterbox:.55,exposure:1.1,focus:2.2,aperture:.8,vignette:.3,shafts:.6},cam(e){let t=[Math.sin(e*.17)*.05,Math.sin(e*.27)*.02,0],o=Wr(no([7.3,.85,45.65],[7.6,1.38,47.1],64),no([7.25,.82,45.8],[7.65,1.35,47.1],44));return o.eye=so(o.eye,t),o}},{name:"painting1",ui:"p1",look:{letterbox:.55,exposure:1,focus:5.8,aperture:.7,vignette:.32,shafts:.8},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Wr(no([T0[0],2.3,46.85],[T0[0],1.25,T0[2]],74),no([T0[0]-.6,2.55,46.85],[T0[0]+1.9,2.9,T0[2]],46,.008));return o.eye=so(o.eye,t),o}},{name:"painting2",ui:"p2",look:{letterbox:.55,exposure:1,focus:5.8,aperture:.7,vignette:.32,shafts:.8},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Wr(no([A0[0],1.95,46.85],[A0[0],1,A0[2]],74),no([A0[0]-.6,2.1,46.85],[A0[0]+1.9,2.75,A0[2]],46,.008));return o.eye=so(o.eye,t),o}},{name:"painting3",ui:"p3",look:{letterbox:.55,exposure:1,focus:5.8,aperture:.7,vignette:.32,shafts:.9},cam(e){let t=[Math.sin(e*.15)*.04,Math.sin(e*.25)*.015,0],o=Wr(no([L0[0],1.4,46.85],[L0[0],.6,L0[2]],74),no([L0[0]-.6,1.45,46.85],[L0[0]+1.9,2,L0[2]],46,.008));return o.eye=so(o.eye,t),o}},{name:"door",ui:"door",look:{letterbox:.8,exposure:1.05,focus:1.45,aperture:1.1,vignette:.35,shafts:1},cam(e){let t=[Math.sin(e*.2)*.02,Math.sin(e*.3)*.006,0],o=Wr(no([34.75,.5,44.15],[vr.x1,.8,43.95],66),no([34.75,.45,44.3],[vr.x1,.35,43.95],50));return o.eye=so(o.eye,t),o}},...wr.map((e,t)=>({name:"hall"+t,ui:"h"+t,look:{letterbox:.55,exposure:1,focus:7.6,aperture:.7,vignette:.35,shafts:.7},cam(o){let n=[Math.sin(o*.15)*.04,Math.sin(o*.25)*.015,Math.sin(o*.11)*.04],r=ZA(e);return r.eye=so(r.eye,n),r}})),{name:"rest",ui:"end",look:{letterbox:.55,exposure:1.05,focus:2.4,aperture:.5,vignette:.4,shafts:1.15},cam(e){let t=e*.025,o=Wr(no([7.75,2.6,18.6],[7.89,0,19.08],60),no([7.75,2.3,18.45],[7.89,0,19.08],46)),n=o.eye[0]-zs[0],r=o.eye[2]-zs[2];return o.eye=[zs[0]+n*Math.cos(t)-r*Math.sin(t),o.eye[1],zs[2]+n*Math.sin(t)+r*Math.cos(t)],o}}],oL=[1,.96,.88];function gw(e,t){return{dur:t,cam(o,n,r){let a=gn(o),i=z0(n,r,a),s=wr[e].side==="left"?1:-1;return i.eye=so(i.eye,[s*.6*Math.sin(Math.PI*a),.15*Math.sin(Math.PI*a),0]),i},look(o,n,r){let a={};for(let i in r)typeof r[i]=="number"&&(a[i]=Ve(n[i],r[i],o));return a.aperture=Ve(n.aperture,r.aperture,o)*(1-.5*Math.sin(Math.PI*o)),a},leaf(o){let n=gn(o),r=Ra(wr[e]),a=Ra(wr[e+1]),i=wr[e].side==="left"?1:-1,s=so(Bo(r,a,.5),[i*1.2,.5,0]),c=Ln([r,Bo(r,s,.6),s,Bo(a,s,.6),a],n);return{phase:"fly",pos:so(c,[0,Math.sin(o*Math.PI*5)*.07*Math.sin(Math.PI*o),0]),tumble:.5+.35*Math.sin(Math.PI*o)}}}}var dm=[{dur:6.2,cam(e,t,o){if(e<.5){let s=jA(e/.5),c=Bo(t.eye,[vr.x1-3.2,2.6,vr.zc],s),l=Bo(t.target,UA,Be(0,.6,e/.5));return no(c,l,Ve(t.fov,t.fov-8,s),Ve(t.roll,.04,s))}let n=um((e-.5)/.5),r=[[va.cx+.4,10.4,va.zc+.6],[va.cx-.6,7.6,va.zc+1.3],[va.cx-1.9,4.6,va.zc+1.75],o.eye],a=[[va.cx-.1,0,va.zc-.2],[va.cx-1,.4,va.zc-.1],[va.cx-1.1,.8,va.zc-.2],o.target];return no(Ln(r,n),Ln(a,n),Ve(o.fov+14,o.fov,n),Ve(-.25,o.roll,n))},look(e,t,o){let n=Be(.22,.5,e),r=1-Be(.5,.74,e);return{fade:e<.5?n:r,fadeColor:oL,exposure:Ve(t.exposure,o.exposure,Be(.5,.9,e))*(1+2.2*(e<.5?Be(.15,.5,e):1-Be(.5,.8,e))),letterbox:Ve(t.letterbox,o.letterbox,Be(.3,.7,e)),aperture:e<.5?t.aperture*(1-e*2):o.aperture*Be(.6,1,e),focus:Ve(4,o.focus,Be(.5,1,e)),shafts:Ve(t.shafts,o.shafts,Be(.4,.6,e)),vignette:Ve(t.vignette,o.vignette,e)}},leaf(){return{phase:"home"}}},{dur:9,cam(e,t,o,n){let r=[t.eye,[15.6,2.4,8.3],[15.4,2.7,7.1],[12.6,2.6,5.4],[9.6,2,7.4],[7.6,1.6,10.6],o.eye],a=Ln(r,gn(e)),i=Be(0,.12,e)*(1-Be(.82,1,e)),s=Bo(Bo(t.target,o.target,Be(.55,1,e)),n.pos,i),c=Ve(t.fov,o.fov,Be(.3,1,e))-6*Math.sin(Math.PI*e),l=Ve(t.roll,o.roll,e)+.05*Math.sin(Math.PI*2*e);return no(a,s,c,l)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{exposure:Ve(t.exposure,o.exposure,Be(.25,.75,e)),letterbox:Ve(t.letterbox,o.letterbox,e),focus:Ve(a,o.focus,Be(.8,1,e)),aperture:Ve(.7,o.aperture,Be(.8,1,e)),shafts:Ve(t.shafts,o.shafts,Be(.3,.8,e)),vignette:Ve(t.vignette,o.vignette,e)}},leaf(e){let t=dw(e),o=Math.sin(e*Math.PI*7)*.14*Math.sin(Math.PI*e);return{phase:"fly",pos:so(Ln(WA,t),[0,Math.sin(e*Math.PI*9)*.05*Math.sin(Math.PI*e),o]),tumble:1-.5*Be(.8,1,e)}}},{dur:11.5,cam(e,t,o,n){let r=Ln([t.eye,[7,1.9,19],[7.1,1.6,27.5],[6.9,1.1,36],[7,.7,42.5],[7.05,.5,45.7]],Be(0,.8,e)*.6+gn(oa(e/.8))*.4),a=Ln([[7.05,.5,45.7],[7,1.2,45.3],[7,2.6,43.8],o.eye],gn(Be(.8,1,e))),i=e<.8?r:a,s=Bo(Bo(t.target,n.pos,Be(.03,.22,e)),o.target,Be(.82,1,e)),c=Ve(t.fov,o.fov,Be(.15,.7,e))-6*Be(.6,.8,e)*(1-Be(.85,1,e)),l=Ve(t.roll,o.roll,Be(0,.6,e))-.04*Math.sin(Math.PI*e);return no(i,s,c,l)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{exposure:Ve(t.exposure,o.exposure,Be(.5,1,e)),letterbox:Ve(t.letterbox,o.letterbox,e),focus:Ve(a,o.focus,Be(.84,1,e)),aperture:Ve(1.1,o.aperture,Be(.84,1,e)),shafts:Ve(t.shafts,o.shafts,Be(.2,.9,e)),vignette:Ve(t.vignette,o.vignette,Be(.5,1,e))}},leaf(e){let t=Ve(dw(e),e,.35),o=Ln(VA,Be(0,.78,t)),n=Math.sin(e*Math.PI*8)*.35*(1-Be(.55,.76,e)),r=Be(.7,.8,e);return{phase:"fly",pos:so(o,[n,Math.abs(Math.cos(e*Math.PI*8))*.12*(1-r),0]),tumble:1-r,swing:n}}},{dur:2.6,cam(e,t,o){let n=gn(e),r=z0(t,o,n);return r.eye=so(r.eye,[0,0,-.35*Math.sin(Math.PI*n)]),r},look(e,t,o){let n=gn(e),r={};for(let a in o)typeof o[a]=="number"&&(r[a]=Ve(t[a],o[a],n));return r},leaf(){return{phase:"floor"}}},{dur:4.5,cam(e,t,o){let n=gn(e),r=Ln([t.eye,[6.9,1.7,43.9],[7.05,.45,45.4],o.eye],n),a=Bo(t.target,o.target,Be(.1,.85,e));return no(r,a,Ve(t.fov,o.fov,Be(.2,1,e)),Ve(t.roll,o.roll,n))},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=Ve(t[r],o[r],Be(.2,1,e)));return n},leaf(){return{phase:"floor"}}},{dur:5.5,cam(e,t,o){return z0(t,o,gn(e))},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=Ve(t[r],o[r],gn(e)));return n},leaf(){return{phase:"floor"}},walker(e){return Ve(yw,Zu(),e)}},{dur:11,kick:e=>oa((e-Zc())/(1-Zc())),cam(e,t,o,n){let r=Zc(),a=Be(0,r,e)*(1-Be(r+.12,r+.35,e)),i=xw(Math.min(e,el)),s=so(t.target,[(i-t.target[0])*.15*a,0,0]),c=Be(r+.12,1,e),l=Ln([t.eye,t.eye,so(t.eye,[0,.12,-.3]),o.eye],c);return s=Bo(s,n.pos,Be(r+.06,r+.24,e)*(1-Be(.9,1,e))),s=Bo(s,o.target,Be(.88,1,e)),no(l,s,Ve(t.fov,o.fov,c),Ve(t.roll,o.roll,c))},look(e,t,o,n,r){let a=Zc(),i=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]),s=Be(0,.12,e)*(1-Be(a+.25,a+.5,e));return{letterbox:Ve(Ve(t.letterbox,o.letterbox,Be(a,1,e)),1.75,s),exposure:Ve(t.exposure,o.exposure,Be(a,1,e)),focus:e<a?t.focus:Ve(t.focus,i,Be(a,a+.2,e)),aperture:Ve(t.aperture,o.aperture,Be(a,1,e)),vignette:Ve(t.vignette,o.vignette,e),shafts:Ve(t.shafts,o.shafts,e)}},leaf(e){let t=oa((e-Zc())/(1-Zc()));if(t<=0)return{phase:"floor"};let o=Be(0,.85,t)*.85+um(Be(0,.15,t))*.15;return{phase:"fly",pos:so(Ja,[(zf[0]-Ja[0])*o+Math.sin(t*9)*.08*(1-t),(zf[1]-Ja[1])*o,(zf[2]-Ja[2])*o+Math.sin(t*7)*.06*(1-t)]),tumble:1.3-.75*t}},walker(e){return e<.985?xw(e):null}},{dur:9,cam(e,t,o,n){let r=gn(e),a=Ln([t.eye,[9.4,1.35,45.6],[12.4,2,45.9],[15,2.45,46.5],o.eye],r),i=1-Be(.6,.92,e),s=Bo(Bo(t.target,n.pos,Be(0,.15,e)),o.target,1-i),c=Ve(t.fov,o.fov,Be(.3,1,e)),l=Ve(t.roll,o.roll,r)+.04*Math.sin(Math.PI*e);return no(a,s,c,l)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:Ve(t.letterbox,o.letterbox,e),exposure:Ve(t.exposure,o.exposure,Be(.3,.8,e)),focus:Ve(a,o.focus,Be(.6,.95,e)),aperture:Ve(t.aperture,o.aperture,Be(.6,1,e)),vignette:Ve(t.vignette,o.vignette,e),shafts:Ve(t.shafts,o.shafts,Be(.3,.8,e))}},leaf(e){let t=gn(e);return{phase:"fly",pos:so(Ln(KA,t),[0,Math.sin(e*Math.PI*5)*.08*Math.sin(Math.PI*e),Math.sin(e*Math.PI*4)*.12*Math.sin(Math.PI*e)]),tumble:.55+.4*Math.sin(Math.PI*e)}}},{dur:6.5,cam(e,t,o){let n=gn(e),r=z0(t,o,n);return r.eye=so(r.eye,[0,.12*Math.sin(Math.PI*n),.1*Math.sin(Math.PI*n)]),r},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=Ve(t[r],o[r],e));return n.aperture=Ve(t.aperture,o.aperture,e)*(1-.5*Math.sin(Math.PI*e)),n},leaf(e){let t=gn(e);return{phase:"fly",pos:so(Ln(QA,t),[0,Math.sin(e*Math.PI*4)*.07*Math.sin(Math.PI*e),0]),tumble:.5+.3*Math.sin(Math.PI*e)}}},{dur:6.5,cam(e,t,o){let n=gn(e),r=z0(t,o,n);return r.eye=so(r.eye,[0,.1*Math.sin(Math.PI*n),.1*Math.sin(Math.PI*n)]),r},look(e,t,o){let n={};for(let r in o)typeof o[r]=="number"&&(n[r]=Ve(t[r],o[r],e));return n.aperture=Ve(t.aperture,o.aperture,e)*(1-.5*Math.sin(Math.PI*e)),n},leaf(e){let t=gn(e);return{phase:"fly",pos:so(Ln([bm,[29.2,1.75,45.5],[32.2,1.5,45.4],mm],t),[0,Math.sin(e*Math.PI*4)*.06*Math.sin(Math.PI*e),0]),tumble:.45+.25*Math.sin(Math.PI*e)}}},{dur:6,cam(e,t,o,n){let r=gn(e),a=Ln([t.eye,[34.2,1.15,45.6],[34.5,.7,44.8],o.eye],r),i=Be(.05,.3,e)*(1-Be(.8,1,e)),s=Bo(Bo(t.target,o.target,Be(.6,1,e)),n.pos,i);return no(a,s,Ve(t.fov,o.fov,Be(.2,1,e)),Ve(t.roll,o.roll,r))},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:Ve(t.letterbox,o.letterbox,e),exposure:Ve(t.exposure,o.exposure,e),focus:Ve(a,o.focus,Be(.8,1,e)),aperture:Ve(.9,o.aperture,Be(.8,1,e)),vignette:Ve(t.vignette,o.vignette,e),shafts:Ve(t.shafts,o.shafts,e)}},leaf(e){let t=Ln([mm,[35.3,.9,45.2],[35.75,.4,44.4],[36,.08,44.05],Cf],Be(0,.85,e)),o=Math.sin(e*Math.PI*6)*.25*(1-Be(.35,.82,e)),n=Be(.78,.88,e);return{phase:"fly",pos:so(t,[0,Math.abs(Math.cos(e*Math.PI*6))*.07*(1-n),o]),tumble:.7*(1-n),swing:o}}},{dur:12,door(e){let t=oa((e-.02)/.09);return um(t)+.07*Math.sin(oa((e-.08)/.18)*Math.PI)*(1-oa((e-.08)/.3))},cam(e,t,o,n){let r=Math.sin(e*340)*.012*Be(.02,.05,e)*(1-Be(.08,.16,e)),a=Be(.06,1,e),i=Ln([t.eye,[34.3,1,43.6],[31.5,1.9,43.4],[26.5,2.4,43.6],[21,2.6,43.6],[16.5,2.8,43.2],[12.6,3.1,41.2],[9.6,3.4,38],o.eye],a*.55+gn(a)*.45),s=so(n.pos,[1,-.2,-1.45]);i=Bo(i,s,Be(.1,.22,e)*(1-Be(.52,.72,e)));let c=Be(.06,.16,e)*(1-Be(.86,1,e)),l=Bo(t.target,n.pos,c);l=Bo(l,o.target,Be(.86,1,e));let f=Ve(t.fov,o.fov,Be(.1,1,e))+6*Math.sin(Math.PI*Be(.08,.9,e)),u=Ve(t.roll,o.roll,e)+.06*Math.sin(Math.PI*2*Be(.1,.9,e))+r;return no(so(i,[0,r,0]),l,f,u)},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]),i=Be(.02,.06,e)*(1-Be(.08,.3,e));return{letterbox:Ve(t.letterbox,o.letterbox,Be(.1,.4,e)),exposure:Ve(t.exposure,o.exposure,e)*(1+.8*i),focus:Ve(a,o.focus,Be(.86,1,e)),aperture:Ve(.8,o.aperture,Be(.86,1,e)),vignette:Ve(t.vignette,o.vignette,e),shafts:Ve(t.shafts,o.shafts,e)+i}},leaf(e){let t=oa((e-.05)/.95);if(t<=0)return{phase:"floor"};let o=Ln(JA(),t*.6+gn(t)*.4),n=Math.sin(e*Math.PI*9)*.12*Math.sin(Math.PI*t);return{phase:"fly",pos:so(o,[0,n*.6,n]),tumble:1.4-.8*t}}},...[0,1].map(e=>gw(e,7.5)),{dur:10,cam(e,t,o,n){let r=gn(e),a=Ln([t.eye,[7.6,3.2,16.2],[7,2.9,17.2],[6.5,3.2,16],o.eye],r),i=Be(0,.15,e)*(1-Be(.85,1,e)),s=Bo(Bo(t.target,o.target,Be(.5,1,e)),n.pos,i);return no(a,s,Ve(t.fov,o.fov,r)+4*Math.sin(Math.PI*r),Ve(t.roll,o.roll,r))},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:Ve(t.letterbox,o.letterbox,e),exposure:Ve(t.exposure,o.exposure,e),focus:Ve(a,o.focus,Be(.85,1,e)),aperture:Ve(.6,o.aperture,Be(.85,1,e)),vignette:Ve(t.vignette,o.vignette,e),shafts:Ve(t.shafts,o.shafts,e)}},leaf(e){let t=gn(e),o=Ln(eL(),t);return{phase:"fly",pos:so(o,[0,Math.sin(e*Math.PI*6)*.06*Math.sin(Math.PI*e),0]),tumble:.6+.4*Math.sin(Math.PI*e)}}},...[3,4].map(e=>gw(e,7.5)),{dur:10,cam(e,t,o,n){let r=gn(e),a=Ln([t.eye,[7.6,4,30.5],[7.3,4.4,25.5],[7.1,4,21.8],o.eye],r),i=Be(0,.2,e)*(1-Be(.9,1,e)),s=Bo(Bo(t.target,o.target,Be(.5,1,e)),n.pos,i);return no(a,s,Ve(t.fov,o.fov,r),Ve(t.roll,o.roll,r))},look(e,t,o,n,r){let a=Math.hypot(n.pos[0]-r[0],n.pos[1]-r[1],n.pos[2]-r[2]);return{letterbox:Ve(t.letterbox,o.letterbox,e),exposure:Ve(t.exposure,o.exposure,e),focus:Ve(a,o.focus,Be(.85,1,e)),aperture:Ve(.7,o.aperture,Be(.85,1,e)),vignette:Ve(t.vignette,o.vignette,e),shafts:Ve(t.shafts,o.shafts,e)}},leaf(e){let t=Ln(tL(),Be(0,.86,e)),o=Math.sin(e*Math.PI*7)*.3*(1-Be(.4,.84,e)),n=Be(.8,.9,e);return{phase:"fly",pos:so(t,[o,Math.abs(Math.cos(e*Math.PI*7))*.08*(1-n),0]),tumble:.8*(1-n),swing:o}}}],vm=9.2,el=.72;function xw(e){return e<el?Ve(Zu(),vm,e/el):Ve(vm,YA,(e-el)/(1-el))}function Zc(){return el*oa((Ja[0]+.15-Zu())/(vm-Zu()))}var Qu={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0},Xu=e=>Object.assign({},Qu,Ls[e].look),nL=`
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
`;function ta(e,t,o){let n=document.createElement(e);return t&&(n.className=t),o!==void 0&&(n.innerHTML=o),n}var E0=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Ku(e,t,o){e.querySelectorAll(".tour-line").forEach((n,r)=>{n.style.transitionDelay=(t+r*o).toFixed(2)+"s"})}bw.exports=function(t){let o=/tourdebug/.test(location.search),{fps:n}=t;if(!document.querySelector("link[data-tour-font]")){let V=document.createElement("link");V.rel="stylesheet",V.href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap",V.setAttribute("data-tour-font",""),document.head.appendChild(V)}let r=Fu(),a=null;fetch("res/hand.json").then(V=>V.ok?V.json():null).then(V=>{a=V}).catch(()=>{});let i=document.createElement("style");i.textContent=nL+`
	.hand-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: normal; }
	.tour-body canvas.hand { display: block; cursor: pointer; }`,i.textContent+=`
	body.touring #museum-mobile-controls,
	body.touring .painting-plaque { display: none !important; }`,document.head.appendChild(i);let s=ta("div","tour");s.setAttribute("role","region"),s.setAttribute("aria-label","Guided tour of the gallery. Swipe, scroll or press the arrow keys to move on.");let c=ta("div","tour-mark",E0(Wu.name)),l=ta("button","tour-free","Explore freely");l.type="button";let f=ta("div","tour-links",lm.icons("tour-icon"));f.insertBefore(am()("tour-icon"),f.firstChild),f.insertBefore(yu().button("tour-icon"),f.firstChild.nextSibling);let u=ta("button","tour-free tour-note",'<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4c-7 1-11.5 5.5-13 13l-1.5 3 3-1.5c7.500-1.500 12-6 13-13z"/><path d="M5.5 20L13 12.500"/></svg><span>Leave a note</span>');u.type="button",u.setAttribute("aria-label","Leave a note: go to the piano room and the confessional"),f.appendChild(u),Vu&&f.appendChild(l);let h=ta("div","tour-progress",Ls.map(()=>"<i></i>").join("")),p=ta("div","tour-hint",'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 15l6-6 6 6"></path></svg><span></span>'),m=p.querySelector("span"),d=ta("div","tour-card tour-intro",`
		<span class="tour-line tour-kicker">A virtual gallery</span>
		<span class="tour-rule"></span>
		<h1 class="tour-line tour-title">${E0(Wu.name)}</h1>
		<span class="tour-line tour-sub tour-motto">I don\u2019t paint what happened.<br>I paint what remained<br>after it happened</span>`);Ku(d,.4,.35);let v=Wu.text.split(/\n\s*\n/).map(V=>`<p class="tour-line">${E0(V.trim())}</p>`).join(""),g=ta("div","tour-card tour-about",`
		<span class="tour-line tour-kicker">The artist</span>
		<h2 class="tour-line tour-title">${E0(Wu.title)}</h2>
		<span class="tour-rule"></span>
		${lm.line("tour-line tour-contact")}
		${v}`);Ku(g,.25,.28);let y=ta("div","tour-card tour-sky",`
		<span class="tour-line tour-sub">Every painting here waits for the light.</span>`);Ku(y,.6,.3);let b=ta("div","tour-card tour-master","");function k(V){let ge=ta("div","tour-card tour-story",`
			<span class="tour-line tour-kicker"></span>
			<h2 class="tour-title tour-letters"></h2>
			<span class="tour-rule"></span>
			<span class="tour-line visit-row"></span>
			<div class="tour-body"></div>`),Ke=ge.querySelector(".tour-title"),ht=ge.querySelector(".tour-body");return ge.filled=!1,ge.body=ht,ge.fill=()=>{let dt=V();if(!dt||ge.filled)return;ge.filled=!0;let rn=dt.title||"";ge.querySelector(".tour-kicker").textContent=$A(dt)||"Oil on canvas";let yn=ge.querySelector(".visit-row");yn.innerHTML=fm.button(dt),yn.hidden=!yn.innerHTML;let zr=yn.querySelector(".visit-btn");zr&&(zr.addEventListener("click",So=>{So.stopPropagation(),fm.open(dt)}),ge.warm=()=>fm.warm(dt));let Zo=Vp().button(dt);Zo&&(yn.appendChild(Zo),yn.hidden=!1);let Cr=nm().button(dt);Cr&&(yn.appendChild(Cr),yn.hidden=!1);let bn=0;Ke.innerHTML=rn.split(" ").map(So=>'<span class="tour-word">'+So.split("").map(un=>`<span style="transition-delay:${(.35+bn++*.045).toFixed(3)}s">${E0(un)}</span>`).join("")+"</span>").join(" "),Ke.setAttribute("aria-label",rn);let Fo=.35+rn.length*.045+.2;ge.querySelector(".tour-rule").style.transitionDelay=Fo.toFixed(2)+"s";let Rr=String(dt.description||"").split(/\n\s*\n/).filter(So=>So.trim());if(ge.querySelector(".tour-kicker").style.transitionDelay="0.1s",a&&Rr.length){ht.innerHTML=Rr.map(eo=>`<p class="hand-text">${E0(eo.trim())}</p>`).join("")+'<div class="hand-wrap"><canvas class="hand" aria-hidden="true"></canvas></div>';let So=ht.querySelector("canvas"),un=Rr.map(eo=>eo.trim()).join(`

`),Yr=!1,ar=!1,Jo=0;ht.addEventListener("wheel",()=>{Yr=!0},{passive:!0}),ht.addEventListener("touchmove",()=>{Yr=!0},{passive:!0});let Ia=parseFloat(getComputedStyle(ht).fontSize)||17,Gn=r(So,a,{ink:"rgba(244,236,223,0.93)",shadow:"rgba(0,0,0,0.55)",shadowBlur:7,xh:Math.max(8.5,Ia*.56),width:.14,speed:80,pace:.12,minDur:.022,maxTime:eo=>3.5+eo.length/420,seed:3+rn.length,onPen:eo=>{if(Yr)return;let jo=eo-ht.clientHeight*.55;jo>ht.scrollTop+4&&(ht.scrollTop+=Math.min(16,jo-ht.scrollTop))}});So.addEventListener("click",eo=>{eo.stopPropagation(),clearTimeout(Jo),ar?Gn.finish():(ar=!0,Gn.write(un,!0))}),ge.write=()=>{if(clearTimeout(Jo),Yr=!1,ar){Gn.write(un,!0);return}Gn.write("",!0),Jo=setTimeout(()=>{ar=!0,Gn.write(un)},Fo*.6*1e3)},ge.stopWrite=()=>{clearTimeout(Jo),Gn.stop()};let Fa=0;window.addEventListener("resize",()=>{clearTimeout(Fa),Fa=setTimeout(()=>{ar&&ge.classList.contains("on")&&Gn.write(un,!0)},250)})}else ht.innerHTML=Rr.map(So=>`<p class="tour-line">${E0(So.trim())}</p>`).join(""),ht.querySelectorAll(".tour-line").forEach((So,un)=>{So.style.transitionDelay=(Fo+.3+Math.min(un,6)*.35).toFixed(2)+"s"})},ge}let w=()=>t.paintings?t.paintings():[],_=V=>w().find(ge=>ge.side==="corridor"&&Math.abs(ge.paintingPosition[0]-V)<.5),E=k(()=>w().find(V=>V.side==="end")),F=()=>ta("div","tour-card",""),N=k(()=>_(T0[0])),H=k(()=>_(A0[0])),A=k(()=>_(L0[0])),q=wr.map(V=>k(()=>w().find(ge=>ge.side===V.side&&Math.abs(ge.paintingPosition[2]-V.z)<.5))),O=ta("div","tour-card tour-endcard",`
		<span class="tour-line tour-kicker">Thank you for walking with me</span>
		<span class="tour-rule"></span>
		<span class="tour-line tour-sub">${Vu?"The rest of the gallery is yours to wander.":"Swipe back to return to any painting."}</span>
		<span class="tour-line tour-sub tour-confess-line">Before you leave, the confessional is open.<br>Leave me a note; no one else will read it.</span>
		<div class="tour-line tour-end"><button type="button" class="tour-btn" data-act="confess">Leave something behind</button></div>
		${lm.line("tour-line tour-contact")}
		<div class="tour-line tour-end">
			${Vu?'<button type="button" class="tour-btn" data-act="free">Walk the gallery</button>':""}
			<button type="button" class="tour-btn quiet" data-act="list">All paintings</button>
			<button type="button" class="tour-btn quiet" data-act="replay">Replay</button>
		</div>`);Ku(O,.5,.35);let B=[d,g,y,b,E,F(),F(),F(),N,H,A,F(),...q,O];s.append(...B,c,f,h,p),document.body.appendChild(s);let se=uw()({root:s,avatar:t.avatar,glyphs:()=>a,onExit:()=>{xt=-1,yt&&(bt={start:S},yt=!1)}});document.body.classList.add("touring");let J=window.matchMedia&&window.matchMedia("(pointer: fine)").matches,ue=J?"Scroll":"Swipe",ie=Ls.map((V,ge)=>ge===0?J?"Scroll to begin":"Swipe up to begin":ge===1?ue+" to follow the leaf":ge===2?ue+" to follow the light":ge===3?ue+" for its story":ge===6||ge===7||ge===Ls.length-1?"":ue+" on"),ve=[0];dm.forEach(V=>ve.push(ve[ve.length-1]+V.dur));let K=ve[ve.length-1],he=210,re=95,Se=.35,Ee=1.4,lt=.32,ut=1,Ut=1.3,qe=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,rt=2.2,ft=.7,Ot=.9,ho=!0,Rt=0,wt=0,we=0,et=-10,It=!1,xt=-1,tt=0,ko=0,S=0,co=null,Jt=Object.assign({},Xu(0)),Mo=Ls[0].cam(0),Ro={phase:"home",pos:Jc.slice(),tumble:0},xn=0,Lr=V=>{let ge=0;for(let Ke=1;Ke<ve.length;Ke++)Math.abs(ve[Ke]-V)<Math.abs(ve[ge]-V)&&(ge=Ke);return ge};function Kn(V){let ge=B[V];ge&&ge.fill&&(ge.fill(),ge.body.scrollTop=0,ge.offsetWidth),B.forEach((Ke,ht)=>{let dt=Ke.classList.contains("on");Ke.classList.toggle("on",ht===V),ht===V&&!dt&&Ke.write&&Ke.write(),ht!==V&&dt&&Ke.stopWrite&&Ke.stopWrite()}),ge&&ge.warm&&ge.warm(),m.textContent=ie[V]||"",p.classList.toggle("on",!!ie[V])}function ti(){B.forEach(V=>{V.stopWrite&&V.classList.contains("on")&&V.stopWrite(),V.classList.remove("on")}),p.classList.remove("on")}let Ui=null,I0=-1;function ee(V){if(se.active||!ho||co)return;let ge=S-et>Se;if(et=S,ge||!Ui){let Ke=0,ht=K;for(let dt=0;dt<ve.length;dt++)if(ve[dt]<=Rt-.02&&(Ke=ve[dt]),ve[dt]>=Rt+.02){ht=ve[dt];break}Ui={lo:Ke,hi:ht}}S<I0||(It=!1,we=Math.max(Ui.lo,Math.min(Ui.hi,we+V)),we=Math.max(Rt-rt,Math.min(Rt+rt,we)))}function Ge(V){if(se.active||!ho||co)return;let ge=It?we:Rt,Ke;if(V>0)Ke=ve.findIndex(ht=>ht>ge+.05);else{Ke=-1;for(let ht=ve.length-1;ht>=0;ht--)if(ve[ht]<ge-.05){Ke=ht;break}}Ke<0||(we=ve[Ke],It=!0,et=S)}let je=null,Fe=V=>V.stopPropagation();["touchstart","touchmove","touchend","mousedown","mouseup","click","contextmenu"].forEach(V=>s.addEventListener(V,Fe)),s.addEventListener("pointerdown",V=>{if(V.stopPropagation(),!(V.target.closest("button, a")||V.target.closest(".tour-body"))){je={x:V.clientX,y:V.clientY,lx:V.clientX,ly:V.clientY,t:performance.now(),moved:0,v:0,lt:performance.now()};try{s.setPointerCapture(V.pointerId)}catch(ge){}}}),s.addEventListener("pointermove",V=>{if(!je)return;let ge=V.clientX-je.lx,Ke=V.clientY-je.ly;je.lx=V.clientX,je.ly=V.clientY;let ht=Math.abs(Ke)>=Math.abs(ge)?-Ke:-ge;je.moved+=Math.abs(ht);let dt=performance.now(),rn=ht/re;je.v=je.v*.6+rn/Math.max(.008,(dt-je.lt)/1e3)*.4,je.lt=dt,je.moved>6&&ee(rn)});let mt=V=>{let ge=je;if(je=null,!!ge){if(se.active){ge.moved<10&&performance.now()-ge.t<500?se.tap():ge.y-(V?V.clientY:ge.ly)>30&&se.swipe(1);return}ge.moved<10&&performance.now()-ge.t<500?Ge(1):performance.now()-ge.lt<120&&ee(Math.max(-1.6,Math.min(1.6,ge.v*.22)))}};s.addEventListener("pointerup",V=>{V.stopPropagation(),mt(V)}),s.addEventListener("pointercancel",()=>{je=null}),s.addEventListener("wheel",V=>{if(se.active){if(V.target.closest(".conf-ui"))return;V.preventDefault(),se.wheel(V.deltaY);return}if(V.target.closest(".tour-body")){let Ke=V.target.closest(".tour-body"),ht=Ke.scrollTop+Ke.clientHeight>=Ke.scrollHeight-2&&V.deltaY>0,dt=Ke.scrollTop<=0&&V.deltaY<0;if(!ht&&!dt)return}V.preventDefault();let ge=V.deltaMode===1?V.deltaY*16:V.deltaMode===2?V.deltaY*window.innerHeight:V.deltaY;ee(ge/he)},{passive:!1}),window.addEventListener("keydown",V=>{if(!ho||co||document.body.classList.contains("visiting")||document.body.classList.contains("in-conservatory")||document.body.classList.contains("cons-asking"))return;if(se.active){if(V.stopImmediatePropagation(),V.target&&/TEXTAREA|INPUT|BUTTON/.test(V.target.tagName))return;se.key(V.key)&&V.preventDefault();return}let ge=V.key;if(["ArrowDown","ArrowRight","PageDown"," ","Enter"].indexOf(ge)>=0){if((ge==="Enter"||ge===" ")&&V.target&&V.target.tagName==="BUTTON")return;V.preventDefault(),V.stopImmediatePropagation(),Ge(1)}else["ArrowUp","ArrowLeft","PageUp"].indexOf(ge)>=0?(V.preventDefault(),V.stopImmediatePropagation(),Ge(-1)):ge==="Escape"?(V.preventDefault(),zt()):/^[wasdzq]$/i.test(ge)&&V.stopImmediatePropagation()},!0),window.addEventListener("keyup",V=>{ho&&!co&&/^(Arrow|[wasdzq]$)/i.test(V.key)&&V.stopImmediatePropagation()},!0),l.addEventListener("click",V=>{V.stopPropagation(),zt()}),["mousedown","pointerdown"].forEach(V=>u.addEventListener(V,ge=>ge.stopPropagation())),u.addEventListener("click",V=>{V.stopPropagation(),Gt()});let Lt=no([8.6,1.75,44.3],[-3,1.85,44.5],55,0),Et=null,yt=!1;function Gt(){if(!ho||co||se.active||Et)return;ti(),xt=-2;let V=Mo.eye;if(V[0]>.5&&V[0]<13.5&&V[2]>36&&V[2]<50){yt=!1,se.start(Mo,Jt);return}Et={t:0}}O.addEventListener("click",V=>{let ge=V.target.closest("button");ge&&(V.stopPropagation(),ge.dataset.act==="free"&&zt(),ge.dataset.act==="replay"&&Qt(),ge.dataset.act==="list"&&n1().show(!1),ge.dataset.act==="confess"&&(ti(),xt=-2,se.start(Mo,Jt)))});let kt=[null,[va.zc-1.6,Math.PI/2],[11.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[39.4,Math.PI],[42.5+tl[0]-7,0],[42.5+tl[1]-7,0],[42.5+tl[2]-7,0],[1e3,Math.PI/2],...wr.map(V=>[V.z-1.6,V.side==="left"?-Math.PI/2:Math.PI/2]),[zs[2]-1.6,Math.PI]],Xt=null,At=0;function zt(){if(!ho||co||!Vu)return;let V=Lr(Rt),ge=kt[V];Xt=V<=1?{phase:"home",pos:Jc.slice()}:V>=3&&V<=6?{phase:"floor",pos:Ja.slice()}:V===11?{phase:"floor",pos:Cf.slice()}:V===18?{phase:"floor",pos:zs.slice()}:null,At=V>=12?1:0,ge&&n.place&&n.place(ge[0],ge[1]),co={start:S,fromCam:Mo,fromLook:Object.assign({},Jt)},ti(),s.hidden=!0,document.body.classList.remove("touring"),t.onExit&&t.onExit()}function Qt(){Rt=we=0,wt=0,It=!1,xt=-1,tt=0,ko=0,Ro={phase:"home",pos:Jc.slice(),tumble:0},bt={start:S}}let bt={start:-1},lo=!1,Lo=[],Mt={prev:null,vel:[0,0,0],axis:[1,0,0],dir:null,bank:0,rock:0,spin:0,fresh:!0};function qo(V){xn+=V*(Ro.phase==="floor"?0:1);let ge=Ro.tumble===void 0?0:Ro.tumble,Ke=Qc.fromTranslation(Lo,Ro.pos);if(Ro.phase==="home")Ke=Qc.rotateY(Ke,Ke,2.2+Math.sin(xn*.9)*.15),Ke=Qc.rotateZ(Ke,Ke,-1+Math.sin(xn*1.3)*.12),Ke=Qc.rotateX(Ke,Ke,.4);else if(Ro.phase==="floor")Ke=Qc.rotateY(Ke,Ke,.65),Ke=Qc.rotateX(Ke,Ke,.16);else{let ht=Ro.pos;if(Mt.prev&&V>0){let _r=[ht[0]-Mt.prev[0],ht[1]-Mt.prev[1],ht[2]-Mt.prev[2]];if(Math.hypot(_r[0],_r[1],_r[2])<1.5){let ll=Math.min(1,V*6);for(let Is=0;Is<3;Is++)Mt.vel[Is]+=(_r[Is]/V-Mt.vel[Is])*ll}else Mt.vel=[0,0,0]}Mt.prev=ht.slice();let dt=Mt.vel,rn=Math.hypot(dt[0],dt[1],dt[2]),yn=Be(.25,1.4,rn),zr=Be(.5,2,-dt[1]),Zo=xn*.35*(.3+ge)+.65,Cr=[Math.cos(Zo),0,Math.sin(Zo)];rn>.001&&(Cr=Bo(Cr,Ur(dt,-1/rn),yn));let bn=Math.min(1,V*4);Mt.axis=Bo(Mt.axis,Cr,Mt.fresh?1:bn);let Fo=Mt.axis,Rr=Math.hypot(Fo[0],Fo[1],Fo[2])||1;Fo=Ur(Fo,1/Rr);let So=Mo.eye,un=[So[0]-ht[0],So[1]-ht[1],So[2]-ht[2]],Yr=Math.hypot(un[0],un[1],un[2])||1,ar=Ve(.6,.22,yn),Jo=[un[0]/Yr*ar,1+un[1]/Yr*ar,un[2]/Yr*ar],Ia=Fo[0]*Jo[0]+Fo[1]*Jo[1]+Fo[2]*Jo[2];Jo=hm(Jo,Ur(Fo,Ia));let Gn=Math.hypot(Jo[0],Jo[1],Jo[2])||1;Jo=Ur(Jo,1/Gn);let Fa=[Fo[1]*Jo[2]-Fo[2]*Jo[1],Fo[2]*Jo[0]-Fo[0]*Jo[2],Fo[0]*Jo[1]-Fo[1]*Jo[0]],eo=Math.hypot(dt[0],dt[2]),jo=0;if(eo>.15&&Mt.dir&&V>0){let _r=[dt[0]/eo,dt[2]/eo];jo=(Mt.dir[0]*_r[1]-Mt.dir[1]*_r[0])/V,Mt.dir=_r}else eo>.15&&(Mt.dir=[dt[0]/eo,dt[2]/eo]);Mt.bank+=(Math.max(-.8,Math.min(.8,jo*.3))*yn-Mt.bank)*Math.min(1,V*3),Mt.rock+=V*(1.5+2.4*yn),Mt.spin+=V*zr*7*(.4+ge);let ya=Math.sin(Mt.rock)*(.26+.45*ge)*(1-.5*zr)+Mt.bank+Mt.spin,Ps=Math.sin(Mt.rock*.63+1)*(.16+.3*ge)+(Ro.swing||0)*.9,oi=Math.cos(ya),Os=Math.sin(ya),qf=so(Ur(Jo,oi),Ur(Fa,Os)),Wi=so(Ur(Fa,oi),Ur(Jo,-Os));oi=Math.cos(Ps),Os=Math.sin(Ps);let F0=so(Ur(Fo,oi),Ur(qf,Os)),sl=so(Ur(qf,oi),Ur(Fo,-Os)),ad=Math.sin(Mt.rock+1.5708)*.035*(.3+ge)*(1-.5*yn),xi=so(ht,Ur(Fa,ad)),cl=[F0[0],F0[1],F0[2],0,sl[0],sl[1],sl[2],0,Wi[0],Wi[1],Wi[2],0,xi[0],xi[1],xi[2],1];for(let _r=0;_r<16;_r++)Ke[_r]=cl[_r];Mt.fresh=!1}return Ro.phase!=="fly"&&(Mt.prev=null,Mt.vel=[0,0,0],Mt.fresh=!0,Mt.spin=0,Mt.bank=0,Mt.dir=null),{visible:!0,model:Ke}}function xa(V){for(let ge in Qu)Jt[ge]=V[ge]!==void 0?V[ge]:Qu[ge]}function gi(V,ge){if(V<=1)return{phase:"home",pos:Jc.slice(),tumble:0};let Ke=vw[V];if(Ke){let ht=Ke.amp;return{phase:"fly",pos:so(Ke.pos(),[Math.sin(ge*.55)*ht[0],Math.sin(ge*.8)*ht[1],(1-Math.cos(ge*.45))*ht[2]]),tumble:Ke.tumble}}return{phase:"floor",pos:(V>=18?zs:V>=10?Cf:Ja).slice(),tumble:0}}let ro=0,vo=null;function Dn(V){let ge=Math.min(.1,Math.max(0,V-ro));if(ro=V,S=V,lo||(lo=!0,bt.start=V),co)return null;if(Et&&(Et.t+=ge,Et.t>=.7&&(Et=null,yt=!0,se.start(Lt,Object.assign({},Qu,{fade:1,fadeColor:[0,0,0]})))),se.active){let eo=se.update(ge);return Mo=eo.camera,xa(eo.look),o&&window.__camOverride&&(Mo=window.__camOverride),o&&window.__lookOverride&&Object.assign(Jt,window.__lookOverride),{camera:Mo,walker:null,door:1,look:Jt,leaf:qo(ge)}}if(!It&&!je&&S-et>ft){let eo=Lr(we);Math.abs(ve[eo]-we)<Ot&&(we=ve[eo])}let Ke=we-Rt;if(It){let jo=Math.sign(Ke)*Math.min(ut,Math.sqrt(2*Ut*Math.abs(Ke)))-wt;wt+=Math.sign(jo)*Math.min(Math.abs(jo),Ut*ge),Rt+=wt*ge,(Ke>0&&Rt>=we||Ke<0&&Rt<=we||Math.abs(we-Rt)<1e-4)&&(Rt=we,wt=0,It=!1)}else{let eo=BA(Rt,we,wt,lt,ge,3);Rt=eo[0],wt=eo[1],Math.abs(we-Rt)<1e-4&&Math.abs(wt)<.001&&(Rt=we,wt=0)}let ht=0;for(;ht<dm.length-1&&Rt>=ve[ht+1];)ht++;let dt=dm[ht],rn=oa((Rt-ve[ht])/dt.dur),yn=Ls[ht],zr=Ls[ht+1],Zo=Lr(Rt);Zo!==tt&&(tt=Zo,ko=0);let Cr=Math.abs(Rt-ve[Zo])<.02;Cr&&(ko+=ge);let bn=1-Be(0,1.2,Math.abs(Rt-ve[Zo])),Fo=dt.leaf(rn);if(Fo.pos?Ro=Object.assign({},Fo):Ro=Object.assign({},Fo,{pos:Fo.phase==="home"?Jc.slice():(ht>=10?Cf:Ja).slice()}),vw[Zo]&&bn>0){let eo=gi(Zo,ko);Ro.pos=Bo(Ro.pos,eo.pos,bn)}let Rr=dt.walker&&(rn>.01||ht===6)?dt.walker(rn):null;vo=Rr==null?null:{x:Rr,z:pm,heading:Math.PI/2,phase:(Rr-yw)/XA};let So=dt.cam(rn,yn.cam(0),zr.cam(0),Ro);if(bn>0&&ko>0){let eo=Ls[Zo],jo=eo.cam(0),ya=eo.cam(ko);So=no(so(So.eye,Ur(hm(ya.eye,jo.eye),bn)),so(So.target,Ur(hm(ya.target,jo.target),bn)),So.fov+(ya.fov-jo.fov)*bn,So.roll+(ya.roll-jo.roll)*bn)}if(bn>0&&!qe){let eo=S,jo=.006*bn,ya=Math.sin(eo*.61)*.6+Math.sin(eo*1.37+1.3)*.4,Ps=Math.sin(eo*.47+2.1)*.6+Math.sin(eo*1.13+.4)*.4,oi=Math.sin(eo*.53+4)*.5+Math.sin(eo*.97+2.6)*.5;So=no(so(So.eye,[ya*jo,Ps*jo*.7,oi*jo]),so(So.target,[Ps*jo*1.8,ya*jo*1.4,0]),So.fov,So.roll+oi*.0012*bn)}Mo=So;let un=Xu(ht),Yr=Xu(ht+1),ar=Object.assign({},un,dt.look(rn,un,Yr,Ro,So.eye));if(bn>0){let eo=Xu(Zo);for(let jo in eo)typeof eo[jo]=="number"&&(ar[jo]=Ve(ar[jo],eo[jo],bn))}xa(ar);let Ia=Cr&&Math.abs(we-Rt)<.02?Zo:-1;Ia!==xt&&(Ia>=0&&(I0=S+Ee),xt=Ia,Ia>=0?Kn(Ia):ti()),h.querySelectorAll("i").forEach((eo,jo)=>eo.classList.toggle("on",jo===Zo));let Gn=xt>=0?B[xt]:null;Gn&&Gn.fill&&!Gn.filled&&(Gn.fill(),Gn.filled&&(Gn.classList.remove("on"),Gn.offsetWidth,Gn.classList.add("on")));let Fa=oa((V-bt.start)/2.6);return Fa<1&&(Jt.fade=Math.max(Jt.fade,1-Be(0,1,Fa)),Jt.fadeColor=[0,0,0]),o&&window.__camOverride&&(Mo=window.__camOverride),o&&window.__lookOverride&&Object.assign(Jt,window.__lookOverride),{camera:Mo,walker:vo,door:dt.door?dt.door(rn):ht>=12?1:0,look:Et?Object.assign(Jt,{fade:Math.max(Jt.fade||0,oa(Et.t/.6)),fadeColor:[0,0,0]}):Jt,leaf:qo(ge)}}return o&&(window.__tour={go:Ge,exit:zt,wind:ee,confess(){ti(),xt=-2,se.start(Mo,Jt)},note:()=>Gt(),conf:se,paper:Cu().STATE,seek(V,ge){Rt=we=ve[V]+(ve[V+1]-ve[V])*ge,wt=0,It=!1,et=S+1e6,bt.start=S-10,lo=!0},jump(V){Rt=we=ve[V],wt=0,It=!1,ko=0,et=S,bt.start=S-10,lo=!0},state:()=>({current:Lr(Rt),scroll:+Rt.toFixed(3),target:+we.toFixed(3),shown:xt,move:Math.abs(we-Rt)>.02?{p:Rt}:null,camNow:Mo,leaf:Ro,look:Jt})}),{update:Dn,get active(){return ho&&!co},handover(V){if(!co)return null;let ge=oa((V-co.start)/1.8);return ge>=1?(ho=!1,null):{from:co.fromCam,fromLook:co.fromLook,k:gn(ge)}},restingDoor:()=>At,restingLeaf(){return Xt?(Ro=Xt,qo(0)):null},mix:z0,cam:no}}});var Fw=C2(),ei=Or(),Nm=n1(),Of=ei.reflection,rL=!1,Dw=(e,t,o,n,r)=>n+(e-t)*(r-n)/(o-t),Pm=()=>Dw(window.innerWidth/window.innerHeight,16/9,9/16,1.7,Math.PI/3);navigator.userAgent.match(/(iPad)|(iPhone)|(iPod)|(android)|(webOS)/i)&&(Pm=()=>Dw(window.innerWidth/window.innerHeight,16/9,9/16,1.5,Math.PI/3));var Gw=()=>2*Math.atan(Math.tan(Pm()*.5)*window.innerHeight/window.innerWidth),aL=B2(),If=new aL;If.showPanel(0);rL&&document.body.appendChild(If.dom);var Qo,il,nd,Bi,Sm,nn;function iL(){try{let e=document.createElement("canvas"),t=e.getContext("webgl")||e.getContext("experimental-webgl");return!!(t&&t.getExtension("OES_standard_derivatives"))}catch(e){return!1}}if(!iL())throw Fw.finish(),Nm.show(!0),new Error("This device cannot draw the 3D gallery; showing the list instead.");Qo=j2()({extensions:["OES_element_index_uint","OES_standard_derivatives"],optionalExtensions:["EXT_texture_filter_anisotropic","WEBGL_depth_texture"],attributes:{alpha:!1,antialias:!1},pixelRatio:ei.pixelRatio});location.hash==="#list"&&Nm.show(!1);window.addEventListener("hashchange",()=>{location.hash==="#list"&&Nm.show(!1)});il=Cg()();var sL=F1();nd=sL(Qo,il,Of);Bi=ny()(Qo,il);Sm=sy()(Qo);var _w=vy()(Qo,il),kw=Ty()(Qo),Mw=zy()(Qo),Sw=Vy()(Qo),Ew=Zy()(Qo),Tw=n3()(Qo),Rs=x3()(Qo),Em=vp(),qw=wh(),cL=Cl(),Tm=xp(),rd=hr(),zn=tu(),Am=A3(),$w=yu(),{A:al}=ca();nn=f5()(il,Gw);var P0=u5()(Qo,ei),Cs=g5()(Qo),Aw=y5()(Qo),lL=_5()(Qo,ei),fL=A5()(Qo,ei),Lw=rs()(Qo),Ju=Cu()(Qo),Pf=Li(),ol=Pf(Qo),Oa=Vp(),Lm=nm();Lm.PREVIEW&&setTimeout(()=>Lm.open(),400);var hL=Qo.framebuffer({width:32,height:32,depth:!0}),uL=Qo({framebuffer:hL,viewport:{x:0,y:0,width:32,height:32}}),zm=[],Hw=e=>zm.push(e),dL=0;Oa.init({regl:Qo,post:P0,warm:Hw});/tourdebug/.test(location.search)&&(window.__enterCons=()=>{let e=Bi.interactables().find(t=>t.slug===Oa.SLUG);return e&&window.__consDebug.go(e,"cons"),!!e});/tourdebug/.test(location.search)&&(window.__storyRed=()=>{let e=Bi.interactables().find(t=>t.slug==="a-private-eulogy");return!!(e&&Oa.button(e))});/tourdebug/.test(location.search)&&(window.__enterRed=()=>{let e=Bi.interactables().find(o=>o.slug==="a-private-eulogy"),t=e&&Oa.button(e);return t&&t.click(),!!t});var rl=e=>{let t=Oa.draw;t&&t(e)};rl.reflect=(e,t)=>{let o=Oa.draw;o&&o.reflect(e,t)};var vi=ww()({fps:nn,paintings:()=>Bi.interactables(),avatar:Rs,onExit:()=>nn.setPaused(!1)});nn.setPaused(!0);/tourdebug/.test(location.search)&&(window.__post=P0);var Hi=[],Df=[],Na=[7,2,1.6];il.viewer=Na;var zw=Qo({cull:{enable:!0,face:"back"},uniforms:{view:()=>Hi,proj:()=>Df,yScale:1,mirrorOn:()=>Of?1:0,night:()=>rd.night,studioBake:()=>Oa.bake(),candleT:Qo.context("time"),time:Qo.context("time"),shFl0:e=>Pf.flicker(e.time,0),shFl1:e=>Pf.flicker(e.time,1),shFl2:e=>Pf.flicker(e.time,2),shFl3:e=>Pf.flicker(e.time,3)}}),Cw=Qo({cull:{enable:!0,face:"front"},uniforms:{yScale:-1}}),Bw=document.createElement("style");Bw.textContent=`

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
`;document.head.appendChild(Bw);var Pa=document.createElement("button");Pa.className="painting-plaque";Pa.type="button";Pa.setAttribute("aria-label","Read painting");document.body.appendChild(Pa);var Vr=document.createElement("div");Vr.className="story-overlay";Vr.innerHTML=`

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

		${qw.line("story-contact")}

		<div class="visit-row story-visit"></div>

		<p
			class="story-body"
			id="story-body"
		></p>

	</article>
`;document.body.appendChild(Vr);var Ns=document.createElement("div");Ns.className="museum-links";Ns.innerHTML=qw.icons("museum-link");Ns.insertBefore(am()("museum-link"),Ns.firstChild);Ns.insertBefore($w.button("museum-link"),Ns.firstChild.nextSibling);["mousedown","pointerdown","click"].forEach(e=>Ns.addEventListener(e,t=>t.stopPropagation()));document.body.appendChild(Ns);var pL=Vr.querySelector("#story-title"),mL=Vr.querySelector("#story-body"),Rw=Vr.querySelector("#story-meta"),vL=Vr.querySelector(".story-contact"),R0=Vr.querySelector(".story-visit");R0.addEventListener("click",e=>{e.target.closest(".visit-btn")&&O0&&Tm.open(O0)});var gL=Vr.querySelector(".story-close"),O0=null,na={p:0,target:0,last:0},jw={title:Em.title,description:Em.text,isAbout:!0},ji=null;function Om(e){if(e){if(O0=e,pL.textContent=e.title||"",mL.textContent=e.description||"",Rw.textContent=e.isAbout?"":cL(e),Rw.hidden=!!e.isAbout,vL.hidden=!e.isAbout,R0.innerHTML=e.isAbout?"":Tm.button(e),!e.isAbout&&e.paintingPosition){let t=Oa.button(e);t&&e.slug!==Oa.SLUG&&(t.addEventListener("click",()=>Gf()),R0.appendChild(t))}if(!e.isAbout){let t=Lm.button(e);t&&(t.addEventListener("click",()=>Gf()),R0.appendChild(t))}R0.hidden=!R0.innerHTML,R0.hidden||Tm.warm(e),Vr.classList.toggle("about-mode",!!e.isAbout),Vr.classList.add("open"),na.target=e.isAbout?1:0,ji=e,Pa.classList.remove("visible"),nn.setPaused(!0)}}function Gf(){Vr.classList.remove("open"),na.target=0,O0=null,ji=null,nn.setPaused(!1)}function Uw(e){e&&(e.preventDefault(),e.stopPropagation()),ji&&Om(ji)}Pa.addEventListener("pointerup",Uw,!0);Pa.addEventListener("touchend",Uw,{passive:!1,capture:!0});Pa.addEventListener("click",e=>{e&&(e.preventDefault(),e.stopPropagation()),O0===null&&ji&&Om(ji)},!0);gL.addEventListener("click",Gf);Vr.addEventListener("click",e=>{e.target===Vr&&Gf()});window.addEventListener("keydown",e=>{e.code==="Escape"&&Vr.classList.contains("open")&&Gf()});function Nw(e,t){let o=t[0],n=t[1],r=t[2];return[e[0]*o+e[4]*n+e[8]*r+e[12],e[1]*o+e[5]*n+e[9]*r+e[13],e[2]*o+e[6]*n+e[10]*r+e[14],e[3]*o+e[7]*n+e[11]*r+e[15]]}function xL(){if(O0)return;if(vi.active){ji=null,Pa.classList.remove("visible");return}let e=Bi.interactables(),t=nn.forward[0],o=nn.forward[2],n=Math.hypot(t,o)||1,r=null,a=1/0;for(let i of e){let s=i.paintingPosition,c=0,l=0;i.side==="left"?c=1:i.side==="right"?c=-1:i.side==="corridor"?l=1:l=-1;let f=s[0]-nn.pos[0],u=s[2]-nn.pos[2],h=-(f*c+u*l),p=Math.abs(f*l-u*c),m=-(t*c+o*l)/n,d=i.side==="end"?11:8,v=(i.width||2)/2;m>.9&&h>.5&&h<d&&p<v+.8&&h<a&&(r=i,a=h)}if(!r){let i=nn.pos[0],s=nn.pos[2];t/n>.85&&i<13.6&&s>al.z0-.5&&s<al.z1+.5&&(r=Object.assign({},jw,{plaqueTitle:Em.name}))}r?(ji=r,Pa.textContent=r.isAbout?"ABOUT  \xB7  "+r.plaqueTitle:"READ  \xB7  "+r.title,Pa.classList.add("visible")):(ji=null,Pa.classList.remove("visible"))}var Im=_c();function yL(){let e=Rs.state;if(!e||!e.glowPos)return null;let t=Nw(nn.view(),[e.glowPos[0],e.glowPos[1]-.08,e.glowPos[2],1]),o=Nw(nn.proj(),t);return o[3]<=.05?null:[(o[0]/o[3]*.5+.5)*window.innerWidth,(.5-o[1]/o[3]*.5)*window.innerHeight,o[3]]}var Cm=null;window.addEventListener("pointerdown",e=>{Cm={x:e.clientX,y:e.clientY,t:performance.now()}},!0);window.addEventListener("pointerup",e=>{let t=Cm;if(Cm=null,!t||O0||vi.active||!e.target||!/^(CANVAS|BODY)$/.test(e.target.tagName)||Math.hypot(e.clientX-t.x,e.clientY-t.y)>12||performance.now()-t.t>600)return;let o=yL();if(!o)return;let n=!!document.pointerLockElement,r=n?window.innerWidth/2:e.clientX,a=n?window.innerHeight/2:e.clientY,i=Math.max(e.pointerType==="touch"?60:40,260/o[2]);Math.hypot(r-o[0],a-o[1])<i&&(e.preventDefault(),e.stopPropagation(),Om(jw))},!0);function bL(e){let t=Math.min(Math.max(e-na.last,0),.1);na.last=e;let o=t/1.6;if(na.p=na.target>na.p?Math.min(1,na.p+o):Math.max(0,na.p-o),na.p<=0)return;let n=na.p<.5?2*na.p*na.p:1-Math.pow(-2*na.p+2,2)/2,r=window.innerHeight>window.innerWidth,a=Rs.state,i=a&&a.hipsPos?a.hipsPos[0]:al.cx-1.2,s=a&&a.hipsPos?a.hipsPos[2]:al.zc,c=r?[i-2.3,2,s-.1]:[i-1.55,1.55,s+.3],l=r?[i+.1,.2,s-.1]:[i+.1,.7,s+.6],f=nn.pos,u=nn.forward,h=[f[0],f[1],f[2]],p=[f[0]+u[0],f[1]+u[1],f[2]+u[2]],m=(y,b)=>y.map((k,w)=>k+(b[w]-k)*n),d=[al.cx-6.2,1.7,al.zc],v=1-n,g=h.map((y,b)=>v*v*y+2*v*n*d[b]+n*n*c[b]);Im.lookAt(nn.view(),g,m(p,l),[0,1,0])}var X7=Oa.PREVIEW,C0={fade:0,fadeColor:[0,0,0],letterbox:0,focus:6,aperture:0,exposure:1,shafts:1,vignette:0,glitch:0},N0=null,Ff=!1,ed=!1;function wL(e,t,o,n){let r=[o[0]-t[0],o[1]-t[1],o[2]-t[2]],a=Math.hypot(r[0],r[1],r[2])||1,i=[-r[2]/a,0,r[0]/a],s=Math.hypot(i[0],i[2])||1;i=[i[0]/s,0,i[2]/s];let c=Math.cos(n),l=Math.sin(n);return Im.lookAt(e,t,o,[i[0]*l,c,i[2]*l])}function _L(e){let t=window.innerWidth/window.innerHeight,o=P0.shot,n=vi.active?vi.update(e):null,r=n?null:vi.handover(e),a=null,i=C0;if(n){a=n.camera,i=n.look,N0=n.leaf;let s=window.__walkOverride&&/tourdebug/.test(location.search)?window.__walkOverride:n.walker||null;Rs.setWalk(s),Ff=!!s,Cs.setOpen(n.door||0)}else N0=vi.restingLeaf(),Rs.setWalk(null),Ff=!1,Cs.setOpen(vi.restingDoor());if(r){let s=nn.pos,c=nn.forward,l=vi.cam([s[0],s[1],s[2]],[s[0]+c[0],s[1]+c[1],s[2]+c[2]],Gw()*180/Math.PI,0);a=vi.mix(r.from,l,r.k),i={};for(let f in C0)i[f]=Array.isArray(C0[f])?C0[f]:r.fromLook[f]+(C0[f]-r.fromLook[f])*r.k}if(a&&n&&(a=Am.apply(a,e)),!(/tourdebug/.test(location.search)&&window.__camOverride)){let s=a;if(!s){let l=nn.view(),f=l[12],u=l[13],h=l[14],p=[-(l[0]*f+l[1]*u+l[2]*h),-(l[4]*f+l[5]*u+l[6]*h),-(l[8]*f+l[9]*u+l[10]*h)];s={eye:p,target:[p[0]-l[2],p[1]-l[6],p[2]-l[10]],fov:2*Math.atan(1/nn.proj()[5])*180/Math.PI,roll:0}}let c=Oa.update(e,s,i);c&&(Rm=c.moving!==!1,a=c,i=c.look)}if(a)wL(Hi,a.eye,a.target,a.roll||0),Im.perspective(Df,a.fov*Math.PI/180,t,.1,700),Na[0]=a.eye[0],Na[1]=a.eye[1],Na[2]=a.eye[2];else{let s=nn.view(),c=nn.proj();for(let h=0;h<16;h++)Hi[h]=s[h],Df[h]=c[h];let l=s[12],f=s[13],u=s[14];Na[0]=-(s[0]*l+s[1]*f+s[2]*u),Na[1]=-(s[4]*l+s[5]*f+s[6]*u),Na[2]=-(s[8]*l+s[9]*f+s[10]*u)}for(let s in C0)o[s]=i[s]!==void 0?i[s]:C0[s];n&&Am.pull(o,e)}var ga={wake:[[0,-50,0,0],[0,-50,0,0],[0,-50,0,0],[0,-50,0,0]],wakeDir:[0,0,1],gust:[0,0],focus:6,aperture:0},wm=[9,9,9,9],Pw=[0,0,0,0],Rf=0,_m=0,nl=null,Ow=0,Iw=0,Nf=0;function kL(e){let t=Math.min(.1,Math.max(0,e-Ow));Ow=e,ga.focus=P0.shot.focus,ga.aperture=ei.post>=2?P0.shot.aperture:0;for(let i=0;i<4;i++)wm[i]+=t,ga.wake[i][3]=Pw[i]*Math.exp(-wm[i]/1.1);let o=N0&&N0.visible?N0.model:null;if(o&&t>0){let i=[o[12],o[13],o[14]];if(nl){let s=[i[0]-nl[0],i[1]-nl[1],i[2]-nl[2]],c=Math.hypot(s[0],s[1],s[2]),l=c/t;if(c<1.5&&l>.12){let f=Math.min(1,t*8);for(let h=0;h<3;h++)ga.wakeDir[h]+=(s[h]/c-ga.wakeDir[h])*f;let u=Math.hypot(ga.wakeDir[0],ga.wakeDir[1],ga.wakeDir[2])||1;for(let h=0;h<3;h++)ga.wakeDir[h]/=u;if(_m+=t,_m>.14){_m=0;let h=ga.wake[Rf];h[0]=i[0],h[1]=i[1],h[2]=i[2],Pw[Rf]=Math.min(1,(l-.12)/1.6)*.5,wm[Rf]=0,Rf=(Rf+1)%4}}}nl=i}else o||(nl=null);let n=Cs.openNow?Cs.openNow():0,r=t>0?(n-Iw)/t:0;Iw=n;let a=Math.max(-1,Math.min(1,r*1.2));Nf+=(a-Nf)*Math.min(1,t*(Math.abs(a)>Math.abs(Nf)?6:.7)),ga.gust[0]+=Nf*5.5*t,ga.gust[1]=Math.abs(Nf)}var km=0,td=!1,Mm=0,od=0,Rm=!0,ML=/[?&]nocap\b/.test(location.search);Qo.frame(function({time:e}){if(document.body.classList.contains("visiting")){km=0;return}if(Mm++,zn.zone==="studio"&&!ML&&od>0&&e>od){let r=Rm||!rd.settled?.03333333333333333:.041666666666666664;if(e-od<r-.006)return}od=e;let t=Math.max(1,Mm);Mm=0,If.begin(),rd.tick(e);let o=vi.active&&Am.resting&&rd.settled&&(ei.isPhone||ei.scale<1||ei.level>0);if(o){if(td=!td,td){If.end();return}}else td=!1;let n=e-km;if(km=e,ei.frame(o?n/2:n/t),Of=ei.reflection,Oa.alwaysMirror&&(Of=!0),nn.tick({time:e}),bL(e),Bi.update(nn.pos,nn.fmouse[1],Pm()),xL(),_L(e),zn.update(Hi,Df,Na),$w.listen(Na),ed=!Ff&&zn.room("stair")&&(!zn.room("court")||Na[0]<.5||Na[2]>30),Rs.setPiano(ed),kL(e),nd.prepare(),ol.prepare&&ol.prepare(),Fw.isOpen()&&dL++%30===5&&Hw(()=>{ol({reflected:!0}),ol(),Ju({reflected:!0,view:Hi}),Ju({view:Hi})}),zm.length){let r=zm.shift();try{uL(()=>zw(r))}catch(a){}}P0.capture(arguments[0],{view:Hi,proj:Df,eye:Na},()=>{zw(()=>{Of&&zn.floor&&(zn.zone==="studio"&&rl.reflect?rl.reflect(()=>Cw(()=>rl({reflected:!0})),Rm?2:4):Cw(()=>{zn.room("studio",!0)&&rl({reflected:!0}),zn.zone!=="studio"&&(nd(),_w({reflected:!0}),Lw(),zn.room("stair",!0)&&(ol({reflected:!0}),Ju({reflected:!0,view:Hi})),zn.room("court",!0)&&Tw(),(ed||zn.room("court",!0)||Ff)&&Rs(),Sm(Bi.batch()),zn.room("street",!0)&&kw(),zn.room("garden",!0)&&Sw(),zn.room("florence",!0)&&Ew(),Aw(N0),Cs(),Mw(),Cs.glass())})),zn.room("studio")&&rl(),zn.zone!=="studio"&&(nd(),_w(),Lw(),zn.room("stair")&&(ol(),Ju({view:Hi})),zn.room("court")&&Tw(),(ed||zn.room("court")||Ff)&&Rs(),Sm(Bi.batch()),zn.room("street")&&kw(),zn.room("garden")&&(Sw(),fL()),zn.room("florence")&&Ew(),Aw(N0),Cs(),lL(ga),Mw(),Cs.glass())})}),P0.present(),If.end()});})();
