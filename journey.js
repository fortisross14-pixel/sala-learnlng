/* All positions are % of the painting. e: ellipse [cx, cy, rx, ry]. v: camera [cx, cy, width] or nothing for the whole painting.
   Beats: say · find (tap it) · torch (search in the dark) · trace (draw along p) · bend (curved mirror) · match (drag one hand onto another) */
const ART={
meninas:{t:'Las Meninas',a:'Velázquez',y:1656,p:'Baroque',at:'Prado, Madrid'},
circles:{t:'Self-Portrait with Two Circles',a:'Rembrandt',y:1665,c:'c. 1665',p:'Baroque',at:'Kenwood House, London'},
artem:{t:'Self-Portrait as Painting',a:'Artemisia Gentileschi',y:1638,c:'c. 1638',p:'Baroque',at:'Royal Collection, UK'},
sick:{t:'Young Sick Bacchus',a:'Caravaggio',y:1593,c:'c. 1593',p:'Baroque',at:'Galleria Borghese, Rome'},
atelier:{t:'The Art of Painting',a:'Vermeer',y:1667,c:'c. 1667',p:'Baroque',at:'Kunsthistorisches Museum, Vienna'},
goyafam:{t:'The Family of Charles IV',a:'Goya',y:1800,p:'Romanticism',at:'Prado, Madrid'},
eyck:{t:'The Arnolfini Portrait',a:'Jan van Eyck',y:1434,p:'Northern Renaissance',at:'National Gallery, London'},
selfp:{t:'Self-Portrait in a Convex Mirror',a:'Parmigianino',y:1524,c:'c. 1524',p:'Mannerism',at:'Kunsthistorisches Museum, Vienna',round:1},
rokeby:{t:'The Rokeby Venus',a:'Velázquez',y:1650,c:'c. 1650',p:'Baroque',at:'National Gallery, London'},
bar:{t:'A Bar at the Folies-Bergère',a:'Manet',y:1882,p:'Impressionism',at:'Courtauld, London'},
milk:{t:'The Milkmaid',a:'Vermeer',y:1658,c:'c. 1658',p:'Baroque',at:'Rijksmuseum, Amsterdam'},
calling:{t:'The Calling of St Matthew',a:'Caravaggio',y:1600,p:'Baroque',at:'San Luigi dei Francesi, Rome'},
mayo:{t:'The Third of May 1808',a:'Goya',y:1814,p:'Romanticism',at:'Prado, Madrid'},
adam:{t:'The Creation of Adam',a:'Michelangelo',y:1511,c:'c. 1511',p:'High Renaissance',at:'Sistine Chapel, Vatican'},
watch:{t:'The Night Watch',a:'Rembrandt',y:1642,p:'Baroque',at:'Rijksmuseum, Amsterdam'},
urbino:{t:'Venus of Urbino',a:'Titian',y:1538,p:'Venetian Renaissance',at:'Uffizi, Florence'},
snow:{t:'Hunters in the Snow',a:'Bruegel',y:1565,p:'Northern Renaissance',at:'Kunsthistorisches Museum, Vienna'}};

const OPENING=[
{k:'torch',s:'Madrid, 1656. A dark room in the palace. Move your light. Find the princess.',e:[[48,68,6,7]],hit:'The Infanta Margarita, five years old. Everyone thinks this picture is about her.',v:[48,72,34]},
{k:'find',s:'But somebody here is holding a brush. Tap him.',e:[[24,56,7,8]],hit:'Diego Velázquez. He painted himself, at work, taller than the royals.',v:[24,57,24],
 no:[[[48,72,8,14],'She is five. She has people for that.'],[[72,91,13,7],'Asleep. Or pretending.'],[[94,74,6,8],'Too busy annoying the dog.'],[[59,58,5,8],'He is leaving. Or arriving. Nobody knows.'],[[41.5,56,4,5],'Two ghosts in a mirror. Remember them.'],[[84,68,7,9],'Mari Bárbola. She looks straight at you too.'],[[35,72,8,9],'She is offering a drink, not painting.'],[[65,66,8,9],'She is about to curtsy.']]},
{k:'say',s:'That red cross made him a knight. He got it three years later, so it was painted on afterwards.',v:[24,58.5,11],e:[[24,58.4,2.4,2.6]]}];

const HUB={s:'This painting is full of doors. Choose one.'};
const THREADS=[
{id:'painter',n:'The painter',d:[24.5,52,4.5,4.5],line:'Painters who put themselves in the picture',stops:[
 {w:'circles',in:[45,27,10,9],out:[45,27,10,9],b:[
  {k:'say',s:'1656 is also the year this man goes bankrupt. About ten years later, he looks at himself like this.',v:[45,28,34]},
  {k:'find',s:'He refused to finish something. Tap it.',e:[[68,69,18,11]],hit:'His own hand. Just smears. He could paint every nail, and he chose not to.',v:[66,69,40],no:[[[45,27,11,11],'The face got everything he had.'],[[45,18,12,5],'Four or five strokes of white. But it is done.'],[[85,28,16,30],'A perfect circle. We will come back to it.']]},
  {k:'trace',s:'Now draw the circle with your finger, top to bottom.',p:[[82,3],[74,12],[71,25],[73,37],[80,47],[91,54]],hit:'Freehand. That was a show-off move. Nobody knows what the circles mean.'}]},
 {w:'artem',in:[53,26,8,8],out:[54,26,9,8],b:[
  {k:'say',s:'Rembrandt stares at you. Artemisia Gentileschi has no time for you.',v:[52,28,46]},
  {k:'trace',s:'Follow her eyes. Where is she looking?',p:[[50,26],[40,22.5],[30,19],[20,15.5],[11,13]],hit:'At a canvas you cannot see. You caught her in the middle of a brushstroke.'},
  {k:'find',s:'In the symbol books, Painting is a woman with a tiny mask on a chain. Tap the mask.',e:[[50.5,68,5,4]],hit:'So she is the painter and Painting itself. No man could make this picture.',v:[50,64,30]},
  {k:'say',s:'From this angle, one mirror is not enough. She probably needed two.',v:[56,28,40]}]},
 {w:'sick',in:[42,21,9,8],out:[40,21,10,9],b:[
  {k:'find',s:'Caravaggio, about 22, dressed as the god of wine. Something is wrong. Tap it.',e:[[42,21,13,12]],hit:'Grey lips, yellow skin. A god with a hangover, or worse. He had been ill, and he was the cheapest model in Rome.',v:[43,23,30],no:[[[59,37,8,10],'The grapes look healthier than he does.'],[[66,88,14,10],'The peaches are fine.'],[[25,60,18,18],'Dirty sheet, no toga. But look higher.']]},
  {k:'say',s:'Every painter so far showed a face. The next one will not.'}]},
 {w:'atelier',in:[72,45,7,5],out:[72,45,7,5],b:[
  {k:'say',s:'Vermeer turns his back. That is all we get.',v:[70,52,46]},
  {k:'find',s:'He has painted only one thing so far. Tap it.',e:[[81,52.5,6,4]],hit:'Laurel leaves, the sign of fame. He starts with those, not with her face.',v:[80,52,20],no:[[[47,41,7,5],'Those are the real ones. Where is the copy?'],[[62,18,14,10],'He painted that too, but look at his easel.']]},
  {k:'say',s:'And this curtain is for you. You have just walked in.',v:[20,40,52]}]},
 {w:'goyafam',in:[48.5,34,4,6],out:[14.8,34.5,3,5],b:[
  {k:'torch',s:'Madrid, 1800. Another royal family. Another painter is hiding. Find him.',e:[[14.8,34.5,3.6,6]],hit:'Goya. In the shadows, behind his canvas, exactly where Velázquez stood.',v:[16,38,24]},
  {k:'find',s:'One woman has no face. Tap her.',e:[[29,37,4.5,8]],hit:'Probably the future wife of the prince. Nobody had chosen her yet.',v:[29,42,24]}]}]},
{id:'mirror',n:'The mirror',d:[41.7,56.3,3.6,4.4],line:'Every mirror asks where you are standing',first:{k:'say',s:'A king and a queen, very small. The mirror says they are standing exactly where you are.',v:[41.7,56.5,12]},stops:[
 {w:'eyck',in:[50,29.7,5,3.7],out:[50,29.7,5,3.7],b:[
  {k:'say',s:'Bruges, 1434. The same trick, 222 years earlier. Two people are standing in the doorway.',v:[50,29.7,12]},
  {k:'find',s:'One of them may be the painter. Find his name on the wall.',e:[[48,20.8,9,3]],hit:'“Jan van Eyck was here.” Like graffiti.',v:[48,20.5,20],no:[[[27,18,9,8],'The husband. Rich, cold hands.'],[[75,24,8,8],'She has not signed anything.'],[[48,90,10,8],'Good dog. No signature.']]},
  {k:'say',s:'This painting hung in the palace in Madrid. Velázquez knew it well.'}]},
 {w:'selfp',in:[50,50,46,46],out:[45,35,14,16],b:[
  {k:'bend',s:'Parmigianino, 21, copied a curved mirror. Slide left and right to flatten it.',hit:'The room straightens out. The hand stays huge, because he held it close to the glass.'},
  {k:'find',s:'What does he want you to notice first?',e:[[56,84,27,12]],hit:'The hand. The tool of the job, bigger than his face.',v:[52,80,62],no:[[[47,37,13,15],'Pretty. But it is only the second biggest thing here.']]}]},
 {w:'rokeby',in:[42,37,6.5,11],out:[42,37,6.5,11],b:[
  {k:'find',s:'Velázquez again. Is Venus admiring herself? Tap her reflection.',e:[[42,37,9,14]],hit:'If you can see her face, she can see yours. She is not admiring herself. She is watching you.',v:[42,38,24],no:[[[80,36,9,12],'You will not get her attention from behind.'],[[18,20,10,18],'Cupid is just holding the mirror.']]},
  {k:'say',s:'And he blurred her. You will never know who she was.',v:[41.5,37,13]}]},
 {w:'bar',in:[48,14,6,8],out:[48,14,6,8],b:[
  {k:'say',s:'Paris, 1882. Look behind her. All of that is one big mirror.'},
  {k:'find',s:'Then her reflection is in the wrong place. Tap it.',e:[[83,30,11,28]],hit:'It should be behind her. Manet pushed it aside, on purpose.',v:[80,28,48]},
  {k:'find',s:'Somebody is talking to her. Tap him.',e:[[95,14,6,13]],hit:'In the mirror he is right in front of her. So he is standing where you are. You are the man in the hat.',v:[92,16,26]},
  {k:'find',s:'One more. Somebody is flying. Find the green shoes.',e:[[5,4.5,5,5]],hit:'A trapeze artist, and nobody is watching.',v:[7,7,20]}]}]},
{id:'light',n:'The light',d:[58.5,57,3.8,5.5],line:'Light decides who matters',first:{k:'say',s:'One open door at the back, and a flat canvas becomes a deep room.',v:[58,58,16]},stops:[
 {w:'milk',in:[4,20,5,9],out:[4,20,5,9],b:[
  {k:'say',s:'Delft, about 1658. One window does all the work.'},
  {k:'find',s:'Only one thing in this room is moving. Tap it.',e:[[34,60,4.5,4.5]],hit:'The milk. Everything else is holding its breath.',v:[34,58,24],no:[[[58,26,10,11],'She is as still as the wall.'],[[25,68,18,8],'If the bread moves, call somebody.']]},
  {k:'find',s:'Vermeer painted something nobody asked for. Find the nail in the empty wall.',e:[[46.2,4.2,3.5,3.2]],hit:'A nail, and its shadow. The light treats it as kindly as the maid.',v:[47,6,16],hint:[50,12,40]}]},
 {w:'calling',in:[67,17,8,14],out:[87,38.5,4,5],b:[
  {k:'torch',s:'Rome, 1600. Dark room, men counting money. Somebody has just walked in. Find him.',e:[[87,38,4.5,6]],hit:'Christ, half hidden behind another man. The light comes in with him.',v:[82,42,34]},
  {k:'trace',s:'Follow the beam of light.',p:[[97,30],[82,34],[67,38],[52,41],[36,45]],hit:'It ignores the window completely. It goes where the story needs it.'},
  {k:'find',s:'He is calling Matthew. Which one is Matthew?',e:[[31,46,5,8],[22,54,7,9]],hit:'Most people say the bearded man. Others say the boy still counting coins, who has not noticed. The argument is open.',v:[28,50,34],no:[[[46,48,7,9],'Nice hat. Not him.'],[[60,60,8,14],'He is the one who wants a fight.'],[[22,43.5,5,5],'Too short-sighted to notice anything.']]}]},
 {w:'mayo',in:[60,73,4,7],out:[33,46,5,8],b:[
  {k:'say',s:'Madrid again. The night of 3 May 1808. The light is a box on the floor.',v:[60,72,26]},
  {k:'find',s:'It chooses one man. Tap him.',e:[[31,50,9,17]],hit:'A worker with no weapon, lit like a saint.',v:[31,50,32]},
  {k:'find',s:'Look at his hands. One has a mark.',e:[[21.8,39,3.4,5]],hit:'A wound in the palm, like Christ on the cross.',v:[22,39.5,10],hint:[31,42,30]},
  {k:'say',s:'And the men with guns? No faces at all. That is how Goya takes sides.',v:[76,52,46]}]}]},
{id:'hand',n:'The hand',d:[40,75.5,4.5,3.8],line:'Hands that copy other hands',first:{k:'say',s:'A hand, a small red cup, a princess who takes it without looking.',v:[39.5,75,15]},stops:[
 {w:'adam',in:[37.7,45,4,9],out:[34.6,43.5,4,8],b:[
  {k:'say',s:'Rome, about 1511. The most famous gap in art. There is nothing there but plaster.',v:[37.7,45,14]},
  {k:'find',s:'One of these two hands is hardly trying. Tap it.',e:[[33.5,43,4,9]],hit:'Adam. Limp wrist, barely awake. Remember this hand.',v:[33.5,44,13],start:[37.7,45,18],no:[[[43,46,5,9],'That one is all effort.']]}]},
 {w:'calling',in:[67.5,41.5,4.5,4.5],out:[67.5,41.5,4.5,4.5],b:[
  {k:'match',s:'Rome again, 90 years later. Drag Adam’s hand onto its copy.',from:['adam',[33.4,43.5,4.6,9.5]],e:[[67.5,41.8,5,6]],hit:'Same hand, turned around. Caravaggio’s real first name was Michelangelo.',v:[70,43,26],start:[70,46,52]}]},
 {w:'watch',in:[49,62.5,4,5],out:[49,62.5,4,5],b:[
  {k:'find',s:'Amsterdam, 1642. The captain’s hand is so close that it leaves a shadow. Find the shadow.',e:[[59,71,4,5]],hit:'On the yellow coat, like a grip. The order has already been given.',v:[58,69,17],start:[53,66,46]},
  {k:'say',s:'By the way: it is not night. Old varnish turned a daytime scene into The Night Watch.'}]}]},
{id:'dog',n:'The dog',d:[72,88,6,5],line:'A short history of art, by its dogs',first:{k:'find',s:'Somebody is stepping on him. Tap the foot.',e:[[85.5,88.6,4,4]],hit:'Nicolasito. The dog has decided to ignore it.',v:[82,87,34],start:[80,86,50]},stops:[
 {w:'eyck',in:[49,90,8,6],out:[49,90,8,6],b:[
  {k:'say',s:'Bruges, 1434. The only one in the room who looks at you.',v:[49,90,28]},
  {k:'find',s:'Now check the mirror on the wall. Is he in it?',e:[[50,29.7,8,6]],hit:'No dog. Forgotten, or left out on purpose.',v:[50,29.7,12]}]},
 {w:'urbino',in:[88,65,6,6],out:[88,65,6,6],b:[
  {k:'say',s:'Venice, 1538. This one is fast asleep.',v:[88,65,18]},
  {k:'say',s:'A dog barks at strangers. This one did not. So you must be somebody she knows.'}]},
 {w:'snow',in:[12,87,11,11],out:[12,87,11,11],b:[
  {k:'say',s:'Bruegel, 1565. A whole pack, heads down.',v:[15,83,38]},
  {k:'find',s:'A long day in the snow. Tap everything they caught.',e:[[26,59.5,3.6,6]],hit:'One thin fox. That is dinner for everybody.',v:[27,60,20],start:[22,72,50]}]},
 {w:'watch',in:[82,84,6,6],out:[82,84,6,6],b:[
  {k:'torch',s:'Amsterdam, 1642. Drums, guns, shouting. One dog objects. Find him.',e:[[82,84,8,7]],hit:'Barking at the drum. The men paid Rembrandt to be in this picture. He got in for free.',v:[84,80,34]}]}]}
];
