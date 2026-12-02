/* =====================================================================
   v63 Pati Ağacı ikonları: 42 özgün, elle piksellenmiş 16×16 ikon (+ 4 dal vinyeti 48×32, kese, makara)
   Harf → renk: '.' boş, 'o' kontur (#1A1420, sıcak koyu), diğerleri ikonun kendi paletinden (2–3 ton + vurgu).
   Kullanım: ikonCanvas(id, sc) → canvas (sc: 1 ikon pikseli = sc canvas pikseli), ikonSil(id, sc, renk) → siluet dikişi.
   ===================================================================== */
const IKO = '#1A1420';
const IKON = {
  /* ---------------- TÜCCAR ---------------- */
  tc1: { n: 'deri çanta', p: { a: '#A0623A', b: '#6E3F22', c: '#C98A52', d: '#F2C14E' }, g: [
    '................', '.....oooooo.....', '....oo....oo....', '....o......o....', '.oooooooooooooo.', 'ocaaaaaaaaaaaaao', 'ocaaaaaaaaaaaabo', 'oaaaaaaddaaaaabo',
    'oooooooddooooooo', 'oaaaaaaddaaaaabo', 'oaaaaaaaaaaaaabo', 'oaaaaaaaaaaaaabo', 'obbbbbbbbbbbbbbo', '.oooooooooooooo.', '................', '................'] },
  tc2: { n: 'kedi patisi', p: { a: '#E8CFA5', b: '#CDB084', c: '#F3DFBA', d: '#D98F8F' }, g: [
    '................', '...oo.....oo....', '..oddo...oddo...', '..oddo.oo.oddo..', '...oo.oddo.oo...', '..oo..oddo..oo..', '.oddo..oo..oddo.', '.oddo.oooo.oddo.',
    '..oo.occaao.oo..', '....ocddddao....', '...ocdddddddo...', '...oadddddddbo..', '...oaadddddabo..', '....oaaaaaabo...', '.....oooooo.....', '................'] },
  tc3: { n: 'sakin grafik kağıdı', p: { a: '#F3E6C8', b: '#C9B48A', c: '#1FCB8F', d: '#2DA0E0' }, g: [
    '................', '..oooooooooooo..', '..oaaaaaaaaaabo.', '..oadadadadaabo.', '..oaaaaaaaaaabo.', '..oaaaaaaaaaabo.', '..oacccaaaaaabo.', '..occaacccaaabo.',
    '..oaaaaaaaccccbo', '..oaaaaaaaaaabo.', '..oadadadadaabo.', '..oaaaaaaaaaabo.', '..obbbbbbbbbbbo.', '..oooooooooooo..', '................', '................'] },
  tc4: { n: 'kronometre', p: { a: '#E3EBFF', b: '#9AA8D6', c: '#FF5A6A', d: '#FFB627' }, g: [
    '......oooo......', '......oddo......', '.......oo....oo.', '....oooooooo.oo.', '...oaaaaaaaao...', '..oaaaaoaaaaao..', '.oaaaaaoaaaaabo.', '.oaaaaaoaaaaabo.',
    '.oaaaaaocccaabo.', '.oaaaaaaaaaaabo.', '.oaaaaaaaaaaabo.', '..oabaaaaaabbo..', '...obbbbbbbbo...', '....oooooooo....', '................', '................'] },
  tc5: { n: 'pati izi (seri)', p: { a: '#FF8A4C', b: '#C45F2A', c: '#FFC2A0' }, g: [
    '................', '...........oo...', '..........ocao..', '.........oo.oo..', '..........ocbo..', '..........oaao..', '......oo...oo...', '.....ocao.......', '....oo.oo.......', '.....ocbo.......', '.....oaao.......', '.oo...oo........', 'ocaoo...........', 'oaoo.o..........', '.ocbo...........', '.oaao...........'] },
  tc6: { n: 'altın yığını', p: { a: '#FFB627', b: '#B8861F', c: '#FFE39A', d: '#8E5E12' }, g: [
    '................', '................', '......oooo......', '.....occaao.....', '.....oaaabo.....', '...ooooooooo....', '..occaaoccaaoo..', '..oaaabooaaabo..',
    '.ooooooooooooooo', 'occaaoccaaoccaao', 'oaaaboaaaboaaabo', 'oddddoddddoddddo', 'oaaabbaaabbaaabo', 'obbbbbbbbbbbbbbo', '.oooooooooooooo.', '................'] },
  tc7: { n: 'dur levhası', p: { a: '#E5484D', b: '#A83236', c: '#FF8A8D', d: '#F5F7FF', e: '#8C99D6' }, g: [
    '.....oooooo.....', '....occccaao....', '...occaaaaaao...', '..ocaaaaaaaabo..', '.ocaaaaaaaaaabo.', '.oaaaaaaaaaaabo.', '.oadddddddddabo.', '.oadddddddddabo.',
    '.oaaaaaaaaaaabo.', '.oaaaaaaaaaaabo.', '..obaaaaaaaabo..', '...obbbbbbbbo...', '....oooooooo....', '.......oeo......', '.......oeo......', '......ooooo.....'] },
  tc8: { n: 'manivela', p: { a: '#BAC5F2', b: '#6E7FC0', c: '#FFB627', d: '#B8861F' }, g: [
    '................', '..............oo', '............ooao', '..........ooaabo', '........ooaabbo.', '......ooaabbo...', '....ooaabbo.....', '..ooaabbo.......',
    'ooaabbo.........', 'oabbo...........', '.oo....oo.......', '......occo......', '.....occddo.....', '....occdddo.....', '...oooooooooo...', '................'] },
  tc9: { n: 'hedef tahtası ve ok', p: { a: '#F5F7FF', b: '#E5484D', c: '#A83236', d: '#FFB627', e: '#6B4128' }, g: [
    '...........o.o..', '....oooooo..odo.', '...obbbbbbo.odo.', '..obaaaaaabo.o..', '.obabbbbbbabe...', '.obabaaaaeebabo.', '.obabaoceeababo.', '.obabaoeebababo.',
    '.obabaeeaababo..', '.obabbeebbbabo..', '..obaaaaaaabo...', '...obbbbbbbo....', '....ooccccoo....', '......oooo......', '................', '................'] },
  tc10: { n: 'çöküş radarı', p: { a: '#0E3B2A', b: '#1FCB8F', c: '#8BE8B4', d: '#FF5A6A', e: '#5E6A8A' }, g: [
    '................', '.oooooooooooooo.', '.oeeeeeeeeeeeeo.', '.oeoooooooooeeo.', '.oeoaaabaaaaoeo.', '.oeoaabbbaaaoeo.', '.oeoabaacaabaoeo', '.oeobbbcaabbbeo.',
    '.oeoabaabaaaboeo', '.oeoaaabaadaoeo.', '.oeoaaabaaaaoeo.', '.oeoooooooooeeo.', '.oeeeeeeeeeeeeo.', '.oooooooooooooo.', '...oeo....oeo...', '...ooo....ooo...'] },
  tc11: { n: 'buz küpü', p: { a: '#9FE0F2', b: '#4FA3E6', c: '#F5F7FF', d: '#2F7EC2' }, g: [
    '................', '................', '.....oooooooo...', '....occcaaaaoo..', '...occaaaaaaobo.', '..oooooooooobbo.', '..occcaaaaaobbo.', '..occaaaaaaobbo.',
    '..ocaaaaaaaobbo.', '..oaaaaaaaaobbo.', '..oaaaaacaaobo..', '..oaaaacaaaoo...', '..obbbbbbbbo....', '..oooooooooo....', '................', '................'] },
  tc12: { n: 'altın asma kilit', p: { a: '#FFB627', b: '#B8861F', c: '#FFE39A', d: '#5A3A10', e: '#BAC5F2' }, g: [
    '................', '.....oooooo.....', '....oeeeeeeo....', '...oeoooooooe...', '...oeo....oeo...', '...oeo....oeo...', '..oooooooooooo..', '..occccaaaaaabo.',
    '..ocaaaaaaaaabo.', '..oaaaaoddaaabo.', '..oaaaaoddaaabo.', '..oaaaaaodaaabo.', '..oaaaaaodaaabo.', '..obbbbbbbbbbbo.', '..oooooooooooo..', '................'] },
  /* ---------------- OTOMASYON ---------------- */
  ot1: { n: 'kemik ve tasma', p: { a: '#F4EFE4', b: '#CFC7B4', c: '#C0453F', d: '#F2C14E' }, g: [
    '................', '..oo........oo..', '.oaao......oaao.', '.oaaaoooooooaabo', '..oaaaaaaaaaabo.', '.oaabbbbbbbbaabo', '.oabo.oooooobbo.', '..oo.occccccoo..',
    '....occooooocco.', '...occo.....oco.', '...oco......oco.', '...occo....occo.', '....occooooccdo.', '.....oooccooodo.', '..........oddo..', '...........oo...'] },
  ot2: { n: 'dambıl', p: { a: '#5E6A8A', b: '#2E2A38', c: '#9AA8D6', d: '#FFB627' }, g: [
    '................', '................', '..ooo......ooo..', '.ocao......ocao.', 'oocaoo....oocaoo', 'ocaaao....ocaaao', 'ocaaaooooooaaabo', 'oaaaadddddddaabo',
    'oaaaaddddddaaabo', 'oaaaaooooooaaabo', 'obbbbo....obbbbo', 'oobboo....oobboo', '.obbo......obbo.', '..ooo......ooo..', '................', '................'] },
  ot3: { n: 'başlangıç bayrağı', p: { a: '#F5F7FF', b: '#1A1420', c: '#6B4128', d: '#C9A46A' }, g: [
    '..oo............', '.oddoooooooooo..', '.odoabababababo.', '.odobababababao.', '.odoabababababo.', '.odobababababao.', '.odoabababababo.', '.odoooooooooooo.',
    '.odo............', '.odo............', '.odo............', '.odo............', '.ooco...........', '.occo...........', 'ooooooo.........', '................'] },
  ot4: { n: 'dolu köpek kabı', p: { a: '#C0453F', b: '#8E2A2A', c: '#E8A486', d: '#8B5A3C', e: '#F3DFBA' }, g: [
    '................', '................', '................', '.....oo.oo......', '...oocdoecoo....', '..ocdddcddedo...', '.oddcdeddcdddo..', 'ooooooooooooooo.',
    'oaaaaaaaaaaaaao.', '.oaaaaaaaaaaabo.', '.oaeaeaeaeaeabo.', '..oaaaaaaaaabo..', '..obbbbbbbbbbo..', '...oooooooooo...', '................', '................'] },
  ot5: { n: 'klipsli liste', p: { a: '#F3E6C8', b: '#C9A46A', c: '#8E5E2A', d: '#1FCB8F', e: '#BAC5F2' }, g: [
    '.....oooooo.....', '..oooeeeeeeooo..', '.occoeoooooeoco.', '.ocao......oaco.', '.ocaaaaaaaaaaco.', '.ocadaaoooooaco.', '.ocdddaaaaaaaco.', '.ocadaaoooooaco.',
    '.ocaaaaaaaaaaco.', '.ocadaaoooooaco.', '.ocdddaaaaaaaco.', '.ocadaaoooooaco.', '.ocaaaaaaaaaaco.', '.ocbbbbbbbbbbco.', '.oooooooooooooo.', '................'] },
  ot6: { n: 'anahtar ve vida', p: { a: '#BAC5F2', b: '#6E7FC0', c: '#E3EBFF', d: '#C9A46A', e: '#8E5E2A' }, g: [
    '..oo........ooo.', '.oco.......odddo', 'oca.o.....oddeo.', 'oaa.o....odddeo.', 'oaaoo...oddeo...', '.oabbo.oddeo....', '..oabbooddeo....', '...oabbbbo......',
    '....oabbbo......', '....oddoabbo....', '...oddo.oabbo...', '..oddo...oabbo..', '.odeo.....oabbo.', '.oeo.......oabo.', '..o.........oo..', '................'] },
  ot7: { n: 'büyüteç', p: { a: '#9FE0F2', b: '#4FA3E6', c: '#F5F7FF', d: '#8B5A3C', e: '#BAC5F2' }, g: [
    '................', '....oooooo......', '...oeeeeeeo.....', '..oeaccaaabeo...', '.oeaccaaaaabeo..', '.oeacaaaaaabeo..', '.oeaaaaaaaabeo..', '.oeaaaaaaabbeo..',
    '.oeaaaaaabbbeo..', '..oebaabbbbeo...', '...oeeeeeeeoo...', '....oooooooddo..', '...........oddo.', '............oddo', '.............odo', '..............o.'] },
  ot8: { n: 'yıldız filesi', p: { a: '#F5F7FF', b: '#9AA8D6', c: '#FFD23F', d: '#B8861F', e: '#8B5A3C' }, g: [
    '...oooooo.......', '..oababababo....', '.obabaocabao....', '.oabaoccoabo....', '.obaoccccoao....', '.oaboccddobo....', '..obaocdoao.....', '...obabbao......',
    '....oooooeo.....', '..........oeo...', '...........oeo..', '............oeo.', '.............oeo', '..............oo', '................', '................'] },
  ot9: { n: 'parıltılı kemik', p: { a: '#F4EFE4', b: '#CFC7B4', c: '#FFD23F' }, g: [
    '............o...', '...........oco..', '............o...', '.........o......', '..oo....ocoo....', '.oaao....o......', '.oaaaoooooooo...', '..oaaaaaaaaaao..', '..obbaaaaaabbbo.', '.oabo.oooooobbo.', '.oao........oaao', '..o.........oabo', '.............oo.', '................', '................', '................'] },
  ot10: { n: 'düdük', p: { a: '#E3EBFF', b: '#8C99D6', c: '#FF8A4C', d: '#C45F2A' }, g: [
    '................', '................', '..oo............', '.occo...........', '.ocdo...........', '..oco...........', '...ocooooooooo..', '...ocaaaaaaaaaoo',
    '..ooaaaaaaaaaaao', '.oaaaaooaaaaaaao', 'oaaaaobboaaaaabo', 'oaaaaobboooooooo', 'oaaaaaoo........', '.obbbbbo........', '..ooooo.........', '................'] },
  ot11: { n: 'metronom', p: { a: '#A0623A', b: '#6E3F22', c: '#C98A52', d: '#F3E6C8', e: '#FFB627' }, g: [
    '.......oo.......', '......oaao......', '......oaao..o...', '.....oaccao.oo..', '.....oacdaooeo..', '....oaacdoeoo...', '....oacdoeooo...', '...oaacoedao.....',
    '...oacoeddaao...', '..oaaoeddddaao..', '..oacdddddddao..', '.oaaaaaaaaaaabo.', '.oaaaaaaaaaaabo.', 'obbbbbbbbbbbbbbo', 'oooooooooooooooo', '................'] },
  ot12: { n: 'yağdanlık', p: { a: '#2DD4A7', b: '#1F9A72', c: '#8BE8CF', d: '#5E6A8A', e: '#FFB627' }, g: [
    '................', '..............o.', '.............oeo', '............oo..', '...oooo....odo..', '..oddddo..odo...', '...oooo..odo....', '..oooooooodo....',
    '.occaaaaaaaoo...', 'occaaaaaaaaabo..', 'ocaaaaaaaaaabo..', 'oaaaaaaaaaaabo..', 'oaaaaaaaaaabbo..', 'obbbbbbbbbbbo...', '.ooooooooooooo..', '................'] },
  /* ---------------- KASA ---------------- */
  ks1: { n: 'kumbara kedi', p: { a: '#4C8DFF', b: '#2F63C8', c: '#A9C6FF', d: '#FFB627', e: '#D98F8F' }, g: [
    '.....oooo.......', '.oo..oddo...oo..', 'oaao.oooo..oaao.', 'oaeaoooooooaeao.', 'oaaaaaaaaaaaaao.', 'ocaoaaaaaoaaabo.', 'ocaaaaaaaaaaabo.', 'ocaaaaeeaaaaabo.',
    'ocaaaaoooaaaabbo', 'oaaaaaaaaaaaabbo', 'oaaaaaaaaaaaabo.', '.obbbbbbbbbbbo..', '..obo.....obo...', '..ooo.....ooo...', '................', '................'] },
  ks2: { n: 'aşçı şapkası', p: { a: '#F5F7FF', b: '#BAC5F2', c: '#FFFFFF', d: '#FF8A4C' }, g: [
    '....oooo.oooo...', '...occaaoaaaao..', '..occaaaaaaaabo.', '.occaaaaaaaaaabo', '.ocaaaaaaaaaaabo', '.oaaaaaaaaaaaabo', '..oaaaaaaaaaabo.', '...oaaaaaaaabo..',
    '...oaaaaaaaabo..', '...oaaaaaaaabo..', '...oddddddddbo..', '...oaaaaaaaabo..', '...obbbbbbbbbo..', '...ooooooooooo..', '................', '................'] },
  ks3: { n: 'jackpot yıldızı', p: { a: '#FFD23F', b: '#D99A12', c: '#FFF1BE', d: '#4C8DFF' }, g: [
    '.......o........', '......oco....d..', '......oco...ddd.', '.....occao...d..', '.ooooocaaaooooo.', '.occccaaaaaaaao.', '..occaaaaaaaao..', '...oaaaaaaaao...',
    '....oaaaaaabo...', '....oaaobaabo...', '...oaabo.obabo..', '...oabo...obao..', '..oabo.....obo..', '..ooo.......oo.d', '..............ddd', '...............d'] },
  ks4: { n: 'tabakta balık', p: { a: '#7CC8FF', b: '#3E8FE0', c: '#C9ECFF', d: '#F5F7FF', e: '#BAC5F2' }, g: [
    '................', '................', '................', '.....oooooo.....', '...oocaccaaoo.oo', '..ocaccaaaaaaoao', '.ocaoaaaaaaaaaao', '.oaaaaaaaaaaaobo',
    '..obbaabbaabbo.o', '...oobbbbbboo...', 'oooooooooooooooo', 'odddddddddddddeo', '.oeeeeeeeeeeeeo.', '..oooooooooooo..', '................', '................'] },
  ks5: { n: 'yükselen grafik + pati', p: { a: '#E8CFA5', c: '#F3E6C8', d: '#1FCB8F' }, g: [
    'oooooooooooooooo', 'occccccccccccco.', 'oc..........dco.', 'oc.........ddco.', 'oc...d....dd.co.', 'oc..ddd..dd..co.', 'oc.dd.dddd...co.', 'ocdd...dd....co.', 'oc...........co.', 'oc.oo.oo.....co.', 'oc.oaooao....co.', 'oc..oaao.....co.', 'oc.oaaaao....co.', 'oc..oooo.....co.', 'occccccccccccco.', 'oooooooooooooo..'] },
  ks6: { n: 'yıldız albümü', p: { a: '#4C8DFF', b: '#2F63C8', c: '#F3E6C8', d: '#FFD23F', e: '#A9C6FF' }, g: [
    '................', '.ooooooo.ooooooo', '.oeaaaaaoaaaaaao', '.oaccccoocccccbo', '.oacdccoocdcccbo', '.oaddccooccddcbo', '.oacdccoocdcccbo', '.oaccccoocccccbo',
    '.oaccdcoocccdcbo', '.oacdddoocccdcbo', '.oaccdcooccdddbo', '.oaccccoocccccbo', '.oaaaaaooaaaaabo', '.oooooooooooooo.', '................', '................'] },
  ks7: { n: 'parşömen', p: { a: '#F3E6C8', b: '#C9A46A', c: '#8E5E2A', d: '#5E6A8A' }, g: [
    '................', '..oooooooooooo..', '.obcbaaaaaaaaao.', '.obbboaaaaaaaabo', '..oooaddddddabo.', '....oaaaaaaaabo.', '....oaddddaaabo.', '....oaaaaaaaabo.',
    '....oadddddaabo.', '....oaaaaaaaabo.', '....oaddaaaaabo.', '..oooaaaaaaaabo.', '.obbboaaaaaaabo.', '.obcbbbbbbbbbo..', '..oooooooooooo..', '................'] },
  ks8: { n: 'kedi kulaklı şemsiye', p: { a: '#4C8DFF', b: '#2F63C8', c: '#A9C6FF', d: '#BAC5F2' }, g: [
    '...oo......oo...', '..oao.oo..oao...', '..oaaoccoooaao..', '..ocaaaaaaaaabo.', '.ocaaaaaaaaaabo.', '.ocaaaaaaaaaabo.', 'ocaaaaaaaaaaaabo', 'obbobbobbobbobbo', 'oo.oo.oddo.oo.oo', '.......odo......', '.......odo......', '.......odo......', '.......odo......', '...oo..odo......', '...odoodo.......', '....ooo.........'] },
  ks9: { n: 'tek gözlük', p: { a: '#FFB627', b: '#B8861F', c: '#C9ECFF', d: '#7CC8FF', e: '#FFE39A' }, g: [
    '................', '....oooooo......', '...oeaaaaao.....', '..oeaoooooao....', '.oeaoccccdoao...', '.oaocccccddoao..', '.oaoccccdddoao..', '.oaocccdddddoao.',
    '.oaoccddddddobo.', '.obaoddddddobo..', '..obaoooooobo...', '...obbbbbbbo.o..', '....oooooooo.o..', '..............o.', '..............o.', '...............o'] },
  ks10: { n: 'kupa', p: { a: '#FFB627', b: '#B8861F', c: '#FFE39A', d: '#8E5E12', e: '#C0453F' }, g: [
    '................', '..oooooooooooo..', 'oooccaaaaaaaaooo', 'o.ocaaaaaaaabo.o', 'o.ocaaaaaaaabo.o', '.oocaaaaaaaaboo.', '...oaaaaaaaabo..', '....oaaaaaabo...',
    '.....obaaabo....', '......obbbo.....', '.......oao......', '.......obo......', '.....oooooo.....', '....oeeeeeeo....', '....oooooooo....', '................'] },
  ks11: { n: 'kum saati', p: { a: '#F3DFBA', b: '#C9A46A', c: '#8E5E2A', d: '#BAC5F2', e: '#E8F4FF' }, g: [
    '..oooooooooooo..', '..occcccccccco..', '...odaaaaaaedo...', '...odeaaaaaado..', '....odeaaaado...', '.....odaaado....', '......odado.....', '.......oao......',
    '......odoado....', '.....odeoooado...', '....odeeoaaado..', '...odeoaaaaaado.', '...odaaaaaaaado.', '..occcccccccco..', '..oooooooooooo..', '................'] },
  ks12: { n: 'mama sepeti', p: { a: '#C9A46A', b: '#8E5E2A', c: '#E3C98E', d: '#C0453F', e: '#F3DFBA' }, g: [
    '................', '.....oooooo.....', '....oo....oo....', '...oo......oo...', '...o..oeeo..o...', '..ooooeddeoooo..', '.ocacacacacacao.', '.oaaaaaaaaaaaao.',
    '.ocbcbcbcbcbcbo.', '..oaaaaaaaaaao..', '..obcbcbcbcbcbo.', '..oaaaaaaaaaao..', '...obbbbbbbbbo..', '...ooooooooooo..', '................', '................'] },
  /* ---------------- TECRÜBE (her biri yara bandı rozetinin içinde gösterilir) ---------------- */
  tx1: { n: 'pazı', p: { a: '#E8CFA5', b: '#CDB084', c: '#F3DFBA', d: '#FF8A4C' }, g: [
    '................', '.......ooo......', '......occao.....', '.....ocaaabo....', '.....oaaaabo....', '......oaabo.....', '..oo..oaabo.....', '.oaao.oaaabo....',
    '.oaaaooaaaabo...', '.ocaaaaaaaaabo..', '..ocaaaaaaaabo..', '..oaaaaaaaaabo..', '...obbbbbbbbo...', '....oddddddo....', '....oooooooo....', '................'] },
  tx2: { n: 'bozuk para kesesi', p: { a: '#C08BFF', b: '#8A5ACF', c: '#E3CFFF', d: '#FFB627', e: '#B8861F' }, g: [
    '................', '......oooo......', '.....occaao.....', '......oddo......', '.....oddddo.....', '....ooooooooo...', '...occaaaaaabo..', '..occaaaaaaaabo.',
    '..ocaaaoooaaabo.', '..oaaaoddeoaabo.', '..oaaaoddeoaabo.', '..oaaaaoooaaabo.', '..oaaaaaaaaaabo.', '...obbbbbbbbbo..', '....ooooooooo...', '................'] },
  tx3: { n: 'dört yapraklı yonca', p: { a: '#1FCB8F', b: '#13895F', c: '#8BE8B4', d: '#6B4128' }, g: [
    '................', '...ooo...ooo....', '..occao.ocaao...', '..ocaaaoaaabo...', '..oaaaaoaaabo...', '...oaaaoaabo....', '.ooooooooooooo..', 'occaaaooccaaabo.',
    'ocaaaaooaaaaabo.', 'oaaaabooaaaabo..', '.oaabo.oaaabo...', '..ooo.oobbbo....', '.....odooo......', '....odo.........', '...odo..........', '...oo...........'] },
  tx4: { n: 'köstekli cep saati', p: { a: '#FFB627', b: '#B8861F', c: '#F5F7FF', d: '#1A1420', e: '#FFE39A' }, g: [
    'o.o.o...........', '.o.o.o..........', '..o.o.o.oo......', '.......oeeo.....', '......ooooooo...', '....ooaaaaaaao..', '...oaecccccccao.', '..oaecccdccccabo',
    '..oacccdcccccabo', '..oaccdddddccabo', '..oaccccccccabo.', '..oacccccccccabo', '...oaccccccaabo.', '....obbbbbbbbo..', '.....ooooooooo..', '................'] },
  tx5: { n: 'iş eldiveni', p: { a: '#FF8A4C', b: '#C45F2A', c: '#FFC2A0', d: '#F5F7FF' }, g: [
    '....oo.oo.......', '...ocoocoo......', '...ocaocaoo.....', '...oaaoaaoco....', '.oooaaoaaoaao...', 'occoaaaaaaaao...', 'ocaaaaaaaaaabo..', '.oaaaaaaaaaabo..',
    '..oaaaaaaaaabo..', '..oaaaaaaaaabo..', '...oaaaaaaabo...', '...oddddddddo...', '...odbdbdbdbo...', '...oooooooooo...', '................', '................'] },
  tx6: { n: 'kurdeleli gazi madalyası', p: { a: '#FFB627', b: '#B8861F', c: '#FFE39A', d: '#D7263D', e: '#4C8DFF' }, g: [
    '...oooooooooo...', '...odddeeddd o..', '....oddeeddo....', '.....oddeeo.....', '......oooo......', '.....oooooo.....', '....occaaaao....', '...occaoaaaao...',
    '...ocaooobaabo..', '...oaaaoaaaabo..', '...oaaobobaabo..', '...oaaaaaaaabo..', '....obbbbbbbo...', '.....oooooooo...', '................', '................'] },
};
/* kese (Pati sayacı), makara (Sıfırla), düğüm (maks) */
const IKONX = {
  kese: { p: { a: '#C08BFF', b: '#8A5ACF', c: '#E3CFFF', d: '#C9A46A', e: '#F5F7FF' }, g: [
    '................', '......o..o......', '.....odood......', '......oddo......', '.....oooooo.....', '....occaaaao....', '...occaaaaaao...', '..occaaaeaaaao..',
    '..ocaaaeeeaaabo.', '..oaaaaeeeaaabo.', '..oaaaeeeeeaabo.', '..oaaaeaeaeaabo.', '...oaaaaaaaabo..', '....obbbbbbbo...', '.....ooooooo....', '................'] },
  makara: { p: { a: '#C9A46A', b: '#8E5E2A', c: '#E3C98E', d: '#FF8A4C', e: '#C45F2A' }, g: [
    '................', '...oooooooooo...', '...ocaaaaaaabo..', '...oooooooooo...', '....odedededo....', '....oedededeo...', '....odedededo....', '....oedededeo...',
    '....odedededo....', '...oooooooooo...', '...ocaaaaaaabo..', '...oooooooooo...', '..........oeo...', '...........oeo..', '............oo..', '................'] },
};
const IKONALL = Object.assign({}, IKON, IKONX);
/* satır uzunluğu düzeltmesi (el çiziminde kayan satırlar 16'ya kırpılır/doldurulur) */
for (const k in IKONALL) IKONALL[k].g = IKONALL[k].g.map(r => (r.replace(/ /g, '.') + '................').slice(0, 16));
const _mix = (h, t, k) => { const a = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), b = [1, 3, 5].map(i => parseInt(t.substr(i, 2), 16)); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join('') };
/* ortak stil (tur 3): aynı kontur, sol üstten ışık (kenar 1 ton açık), sağ alt 1 ton koyu, tek parıltı pikseli */
function ikonRenk(ic, i, j) { const ch = ic.g[j][i]; if (ch === '.') return null; if (ch === 'o') return IKO; let c = ic.p[ch] || IKO; const at = (u, v) => v < 0 || v > 15 || u < 0 || u > 15 ? '.' : ic.g[v][u];
  const up = at(i, j - 1), lf = at(i - 1, j), dn = at(i, j + 1), rt = at(i + 1, j);
  if ((up === 'o' || up === '.') && (lf === 'o' || lf === '.')) return ic._p ? c : (ic._p = 1, '#FFFFFF');
  if (up === 'o' || lf === 'o') return _mix(c, '#FFFFFF', .28); if (dn === 'o' || rt === 'o') return _mix(c, '#0A0F2E', .22); return c }
function ikonCanvas(id, sc, opt) {
  const ic = IKONALL[id]; sc = sc || 1; const c = document.createElement('canvas'); c.width = c.height = 16 * sc; const x = c.getContext('2d');
  ic._p = 0; ic.g.forEach((r, y) => [...r].forEach((ch, i) => { const col = ikonRenk(ic, i, y); if (!col) return; x.fillStyle = col; x.fillRect(i * sc, y * sc, sc, sc) }));
  return c
}
/* kilitli: ikonun siluet dikişi (yalnız dış kenar, 2-1 aralıklı) */
function ikonSil(id, sc, col) {
  const ic = IKONALL[id]; sc = sc || 1; const c = document.createElement('canvas'); c.width = c.height = 16 * sc; const x = c.getContext('2d'); x.fillStyle = col || '#2B3A8C';
  const f = (i, j) => j >= 0 && j < 16 && i >= 0 && i < 16 && ic.g[j][i] !== '.';
  let n = 0; for (let j = 0; j < 16; j++)for (let i = 0; i < 16; i++) if (f(i, j) && (!f(i - 1, j) || !f(i + 1, j) || !f(i, j - 1) || !f(i, j + 1))) { if ((n++ % 3) !== 2) x.fillRect(i * sc, j * sc, sc, sc) }
  return c
}
/* dal vinyetleri 48×32 (başlık yanında): basit sahneler, ikon paletleriyle */
const VIN = {
  0: { p: { a: '#4A70E0', b: '#142063', c: '#1FCB8F', d: '#8B5A3C', e: '#E8CFA5', f: '#6E3F22', g: '#B8825A' }, g: [ /* kedi küçük monitör başında */
    '................................................', '................................................', '.....oooooooooooooooo...........................', '....oaaaaaaaaaaaaaaaao..........................', '....oabbbbbbbbbbbbbbao..........................',
    '....oabbbbbbbbbbbbcbao..........oo.......oo.....', '....oabbbbbbbbbbbcbbao.........odo.....odo......', '....oabbbcbbbbbbcbbbao........odddoooodddo......', '....oabbcbcbbbbcbbbbao........oddddddddddo......', '....oabcbbbcbbcbbbbbao.......oddoddddoddo.......',
    '....oacbbbbbcbbbbbbbao.......odddddddddddo......', '....oabbbbbbbbbbbbbbao.......oddeeddddeeddo.....', '....oaaaaaaaaaaaaaaaao.......oddeeeooeeeddo.....', '.....oooooooaaooooooo.........odddeeeeeddo......', '...........oaao...............oddddddddddo......',
    '.........oaaaaaao............oddddeeeedddddo....', '.........oooooooo...........oddddeeeeeddddddo...', '...........................oddddeeeeedddddgdo...', '..........................oddddeeeeeeddddddgo...', '..........................oddddeeeeeedddddddo...',
    '..........................oddddoeeeedoddddddo....', '..........................oeeeooeeeooeeeooo.....', '...........................ooo..ooo..ooo........', 'ffffffffffffffffffffffffffffffffffffffffffffffff', 'oooooooooooooooooooooooooooooooooooooooooooooooo'] },
};
