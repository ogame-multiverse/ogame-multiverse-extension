export enum BuffScope {
    Unknown,
    Planet,
    Moon,
    Account,
}
export enum BuffType {
    Unknown,
    MetalProduction,
    CrystalProduction,
    DeuteriumProduction,
    EnergyProduction,
    AllThreeResourcesProduction,
    FleetSlot,
    ExpeditionComputer,
    ExpeditionSlot,
    ExpeditionResources,
    PlanetSlot,
    MoonSlot,
    OrionLithiumProduction,
    OrionAnomalyComputer,
    OrionAnomalyResources,
    OrionAnomalyShips,
    OrionAnomalyLevel,
}
export class Buff {
    public Scope: BuffScope;
    public Type: BuffType;
    public ItemUuid: string;
    public Name: string;
    public Bonus?: number;
    /** Timestamp Unix en secondes (valeur brute de l'API), undefined = permanent */
    public BuffEnd?: number;
    constructor(data: Partial<Buff>) {
        this.Scope = data.Scope ?? BuffScope.Unknown;
        this.Type = data.Type ?? BuffType.Unknown;
        this.ItemUuid = data.ItemUuid ?? '';
        this.Name = data.Name ?? '';
        this.Bonus = data.Bonus;
        this.BuffEnd = data.BuffEnd;
    }
}


/*

(()=>{
const d=s=>new DOMParser().parseFromString((s||'').replace(/<br\s*\/?>/gi,' '),'text/html').body.textContent.replace(/\s+/g,' ').trim();
const n=(t,r)=>{const m=t.match(r);return m?parseFloat(m[1].replace(',','.')):0};
// [regex sur le NOM, scope, type, mode : p = pourcentage, n = entier, x = multiplicateur "xN"]
const R=[
 [/^Energy Booster/i,'Planet','EnergyProduction','p'],
 [/Metal Booster/i,'Planet','MetalProduction','p'],
 [/Crystal Booster/i,'Planet','CrystalProduction','p'],
 [/Deuterium Booster/i,'Planet','DeuteriumProduction','p'],
 [/^Expedition Resource Booster/i,'Account','ExpeditionResources','p'],
 [/^Resource Booster/i,'Planet','AllThreeResourcesProduction','p'],
 [/Expedition Slots/i,'Account','ExpeditionSlot','n'],
 [/Fleet Slots/i,'Account','FleetSlot','n'],
 [/Planet Fields/i,'Planet','PlanetSlot','n'],
 [/Moon Fields/i,'Moon','MoonSlot','n'],
 [/^Expedition Computer/i,'Account','ExpeditionComputer','p'],
 [/^Anomaly Computer/i,'Account','OrionAnomalyComputer','p'],
 [/^Lithium Production/i,'Planet','OrionLithiumProduction','x'],
 [/^Orion Resource Booster/i,'Account','OrionAnomalyResources','p'],
 [/^Orion Ship Booster/i,'Account','OrionAnomalyShips','p']
];
const dur={604800:'7d',2592000:'30d',7776000:'90d'};
const items=(window.inventoryObj&&inventoryObj.items_shop)||[];
if(!items.length){console.error("inventoryObj.items_shop introuvable : ouvre l'onglet Shop");return}
const seen=new Map();
items.forEach(it=>{
  const ref=it.ref;if(!ref||seen.has(ref))return;
  const name=d(it.name),effect=d(it.effect);
  const r=R.find(x=>x[0].test(name));if(!r)return;
  let bonus=0;
  if(r[3]=='p')bonus=n(effect+' '+name,/\+\s?(\d+(?:[.,]\d+)?)\s?%/)/100;
  else if(r[3]=='n')bonus=n(effect,/\+\s?(\d+)/);
  else if(r[3]=='x')bonus=Math.max(0,n(name,/x\s?(\d+)/)-1);
  bonus=parseFloat(bonus.toFixed(4));
  seen.set(ref,{ref,name:name.replace(/`/g,"'"),scope:r[1],type:r[2],bonus,duration:dur[it.duration]||'permanent'});
});
const L=[...seen.values()].sort((a,b)=>a.type.localeCompare(b.type)||a.bonus-b.bonus||a.name.localeCompare(b.name)||a.ref.localeCompare(b.ref));
const lines=L.map(x=>`    '${x.ref}': { scope: BuffScope.${x.scope}, type: BuffType.${x.type}, bonus: ${x.bonus} }, // ${x.name} - ${x.duration}`);
const out="export const BUFF_TYPES: Readonly<Record<string, { scope: BuffScope, type: BuffType, bonus: number }>> = Object.freeze({\n"+lines.join("\n")+"\n} as const);";
copy(out);
console.log(L.length+' items, TypeScript block copied to the clipboard');
console.table(L);
})()

*/
export const BUFF_TYPES: Readonly<Record<string, { scope: BuffScope, type: BuffType, bonus: number }>> = Object.freeze({
    '302b246f44585109ca5b3ed94178707d7d4c32c0': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.15 }, // Resource Booster (15%) Bronze - 30d
    '828c11637d6177cf7369dddeffa63521d9f05c8c': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.15 }, // Resource Booster (15%) Bronze - 90d
    'beff9da8ce9ed2a03f73fb412347ef02adf4e9f4': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.2 }, // Resource Booster (20%) Bronze - 90d
    'bfc5896632e0d809947dac4d8ced39ad7974f686': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.2 }, // Resource Booster (20%) Bronze - 30d
    '4fa71c28e076fd5a5f1fdba2d83b9537e7557295': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.25 }, // Resource Booster (25%) Bronze - 90d
    'f76a859138dab12d181590ff46bb11d0be5b79bd': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.25 }, // Resource Booster (25%) Bronze - 30d
    '98fb2c053a8bd8608e9a307fe6f94e9b87754504': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.3 }, // Resource Booster (30%) Bronze - 90d
    'be06b5c24ec29aadfe9e348ec022e698a5367dd0': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.3 }, // Resource Booster (30%) Bronze - 30d
    '370a7d4f976480fa054ef23068c442fc6e476301': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.4 }, // Resource Booster (40%) Bronze - 30d
    '8cc0f382c3e6bb0751b42b8e9b9a0d3648313f25': { scope: BuffScope.Planet, type: BuffType.AllThreeResourcesProduction, bonus: 0.4 }, // Resource Booster (40%) Bronze - 90d
    '04d8afd5936976e32ce894b765ea8bd168aa07ef': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.2 }, // Silver Crystal Booster - 90d
    '422db99aac4ec594d483d8ef7faadc5d40d6f7d3': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.2 }, // Silver Crystal Booster - 7d
    '5b69663e3ba09a1fe77cf72c5094e246cfe954d6': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.2 }, // Silver Crystal Booster - 30d
    '118d34e685b5d1472267696d1010a393a59aed03': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.3 }, // Gold Crystal Booster - 7d
    '36fb611e71d42014f5ebd0aa5a52bc0c81a0c1cb': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.3 }, // Gold Crystal Booster - 30d
    'd45f00e8b909f5293a83df4f369737ea7d69c684': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.3 }, // Gold Crystal Booster - 90d
    '35d96e441c21ef112a84c618934d9d0f026998fd': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.4 }, // Platinum Crystal Booster - 7d
    '6bf45fcba8a6a68158273d04a924452eca75cf39': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.4 }, // Platinum Crystal Booster - 30d
    '7c2edf40c5cd54ad11c6439398b83020c0a7a6be': { scope: BuffScope.Planet, type: BuffType.CrystalProduction, bonus: 0.4 }, // Platinum Crystal Booster - 90d
    '26416a3cdb94613844b1d3ca78b9057fd6ae9b15': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.2 }, // Silver Deuterium Booster - 30d
    '6f0952a919fd2ab9c009e9ccd83c1745f98f758f': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.2 }, // Silver Deuterium Booster - 90d
    'e4b78acddfa6fd0234bcb814b676271898b0dbb3': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.2 }, // Silver Deuterium Booster - 7d
    '300493ddc756869578cb2888a3a1bc0c3c66765f': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.3 }, // Gold Deuterium Booster - 30d
    '5560a1580a0330e8aadf05cb5bfe6bc3200406e2': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.3 }, // Gold Deuterium Booster - 7d
    'dc5896bed3311434224d511fa7ced6fdbe41b4e8': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.3 }, // Gold Deuterium Booster - 90d
    '4b51d903560edd102467b110586000bd64fdb954': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.4 }, // Platinum Deuterium Booster - 7d
    '620f779dbffa1011aded69b091239727910a3d03': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.4 }, // Platinum Deuterium Booster - 30d
    '831c3ea8d868eb3601536f4d5e768842988a1ba9': { scope: BuffScope.Planet, type: BuffType.DeuteriumProduction, bonus: 0.4 }, // Platinum Deuterium Booster - 90d
    'bedd248aaf288c27e9351cfacfa6be03f1dbb898': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.4 }, // Energy Booster Silver - 30d
    'c2bad58fcec374d709099d11d0549e59ea7e233e': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.4 }, // Energy Booster Silver - 7d
    'e05aa5b9e3df5be3857b43da8403eafbf5ad3b96': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.4 }, // Energy Booster Silver - 90d
    '4fa9a2273ee446284d5177fd9d60a22de01e932b': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.6 }, // Energy Booster Gold - 30d
    '55b52cbfb148ec80cd4e5b0580f7bed01149d643': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.6 }, // Energy Booster Gold - 7d
    '5ad783dcfce3655ef97b36197425718a0dad6b66': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.6 }, // Energy Booster Gold - 90d
    '77c36199102e074dca46f5f26ef57ce824d044dd': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.8 }, // Energy Booster Platinum - 7d
    'c39aa972a971e94b1d9b4d7a8f734b3d8be12534': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.8 }, // Energy Booster Platinum - 90d
    'dfe86378f8c3d7f3ee0790ea64603bc44e83ca47': { scope: BuffScope.Planet, type: BuffType.EnergyProduction, bonus: 0.8 }, // Energy Booster Platinum - 30d
    '615beac7f493e7724db5f6ef4f182e3be8d9545c': { scope: BuffScope.Account, type: BuffType.ExpeditionComputer, bonus: 0 }, // Expedition Computer Bronze
    '221f38f81c21e36e67cd8ebbcc7562ef78da7a06': { scope: BuffScope.Account, type: BuffType.ExpeditionComputer, bonus: 0 }, // Expedition Computer Bronze - 7d
    '28f9c6a547de94fcd2bb3fe82bd7bfd93ef88317': { scope: BuffScope.Account, type: BuffType.ExpeditionComputer, bonus: 0 }, // Expedition Computer Bronze - 90d
    '39bc9d493f9742a31c60ead18f57db9b81717845': { scope: BuffScope.Account, type: BuffType.ExpeditionComputer, bonus: 0 }, // Expedition Computer Bronze - 30d
    '3fe4fb984a1b2bd29e8c14f9f25bea2389727b5e': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.1 }, // Expedition Resource Booster (10%) Bronze - 7d
    '586b20cfd60ef85c6670b62435ca2f44f1071bd8': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.1 }, // Expedition Resource Booster (10%) Bronze - 30d
    'be998009fff22d7eea987cf974a25cacc06d330c': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.1 }, // Expedition Resource Booster (10%) Bronze - 90d
    '6c482898a61fa9ad20e9ce330975f07aa1f76520': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.15 }, // Expedition Resource Booster (15%) Bronze - 7d
    '93eab867affae30157fc660899d9eac7d3b4f971': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.15 }, // Expedition Resource Booster (15%) Bronze - 90d
    'e4b33192361f45f4c61691844d0e8ec95fa5a231': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.15 }, // Expedition Resource Booster (15%) Bronze - 30d
    '01c49a959ed989bd1b86abf0526f91ac0b716bfe': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.2 }, // Expedition Resource Booster (20%) Bronze - 90d
    '03ece11ef535f5ef49b203ff50a0466fda5a76e2': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.2 }, // Expedition Resource Booster (20%) Bronze - 30d
    '335efdb763687e956dfe6a330ceddd32f174d753': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.2 }, // Expedition Resource Booster (20%) Bronze - 7d
    '0049d2538081bea1dc5264a2899a194fe79107f1': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.25 }, // Expedition Resource Booster (25%) Bronze - 30d
    '4cfd5bef27f891a1608b0d1e595cf8bf8cb144c0': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.25 }, // Expedition Resource Booster (25%) Bronze - 90d
    '75154767d49fc6867c9d7465a095371993377c88': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.25 }, // Expedition Resource Booster (25%) Bronze - 7d
    '5e42748915b5cab0ca7fd8e58e842ae9abb12745': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.3 }, // Expedition Resource Booster (30%) Bronze - 30d
    '9c069cb845b9225f9bb191f15d4f6abb0e7e144e': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.3 }, // Expedition Resource Booster (30%) Bronze - 90d
    'b9d9a0d57544363a4ac5531fa01f4b0b17256e24': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.3 }, // Expedition Resource Booster (30%) Bronze - 7d
    '1b709fc34003e171528ec345430cbb2e3aa090e5': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.35 }, // Expedition Resource Booster (35%) Bronze - 90d
    '2466f93d624ef96ffcc9e36f8c953699f525a5eb': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.35 }, // Expedition Resource Booster (35%) Bronze - 30d
    'edd5cb7bfed46a64d4351fa6f4ef2076dc305e10': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.35 }, // Expedition Resource Booster (35%) Bronze - 7d
    'a5ab323cadd8c172957451f8ddd9950f1c101966': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.4 }, // Expedition Resource Booster (40%) Bronze
    '3876b353a7f99b28520a82df01cd86c31b4cbfe0': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.4 }, // Expedition Resource Booster (40%) Bronze - 30d
    '505fa6275e34b816d5059e26632dcaa8c18bde9a': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.4 }, // Expedition Resource Booster (40%) Bronze - 7d
    'b0f6477d68c9683170cb8d32be2df1177669c5a0': { scope: BuffScope.Account, type: BuffType.ExpeditionResources, bonus: 0.4 }, // Expedition Resource Booster (40%) Bronze - 90d
    '8c1f6c6849d1a5e4d9de6ae9bb1b861f6f7b5d4d': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 1 }, // Bronze Expedition Slots - 30d
    'a5784c685c0e1e6111d9c18aeaf80af2e0777ab4': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 1 }, // Bronze Expedition Slots - 90d
    'e54ecc0416d6e96b4165f24238b03a1b32c1df47': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 1 }, // Bronze Expedition Slots - 7d
    '31a504be1195149a3bef05b9cc6e3af185d24ef2': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 2 }, // Silver Expedition Slots - 30d
    '4f6f941bbf2a8527b0424b3ad11014502d8f4fb8': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 2 }, // Silver Expedition Slots - 90d
    'b2bc9789df7c1ef5e058f72d61380b696dde54e8': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 2 }, // Silver Expedition Slots - 7d
    '540410439514ac09363c5c47cf47117a8b8ae79a': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 3 }, // Gold Expedition Slots - 90d
    '9336b9f29d36e3f69b0619c9523d8bec5e09ab8e': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 3 }, // Gold Expedition Slots - 7d
    'fd7d35e73d0e09e83e30812b738ef966ea9ef790': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 3 }, // Gold Expedition Slots - 30d
    '49951fe0713f63e741fc4bb03260f513095b9033': { scope: BuffScope.Account, type: BuffType.ExpeditionSlot, bonus: 4 }, // Platinum Expedition Slots - 7d
    '0684c6a5a42acbb3cd134913d421fc28dae6b90d': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 2 }, // Bronze Fleet Slots - 7d
    '94a28491b6fd85003f1cb151e88dde106f1d7596': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 2 }, // Bronze Fleet Slots - 30d
    'bb47add58876240199a18ddacc2db07789be1934': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 2 }, // Bronze Fleet Slots - 90d
    '4cf9f3295052adcc2e05cf880e1091ef8158ec7f': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 4 }, // Silver Fleet Slots
    'a693c5ce3f5676efaaf0781d94234bea4f599d2e': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 4 }, // Silver Fleet Slots - 90d
    'c4e598a85805a7eb3ca70f9265cbd366fc4d2b0e': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 4 }, // Silver Fleet Slots - 30d
    'f8fd610825fb4a442e27e4e9add74f050e040e27': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 4 }, // Silver Fleet Slots - 7d
    '1808bf7639b81ac3ac87bcb7eb3bbba0a1874d0a': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 6 }, // Gold Fleet Slots - 30d
    '1f7024c4f6493f0c589e1b00c76e6ced258c00e5': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 6 }, // Gold Fleet Slots - 90d
    '5a8000c372cd079292a92d35d4ddba3c0f348d3b': { scope: BuffScope.Account, type: BuffType.FleetSlot, bonus: 6 }, // Gold Fleet Slots - 7d
    '6f44dcd2bd84875527abba69158b4e976c308bbc': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.2 }, // Silver Metal Booster - 90d
    '742743b3b0ae1f0b8a1e01921042810b58f12f39': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.2 }, // Silver Metal Booster - 30d
    'ba85cc2b8a5d986bbfba6954e2164ef71af95d4a': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.2 }, // Silver Metal Booster - 7d
    '05294270032e5dc968672425ab5611998c409166': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.3 }, // Gold Metal Booster - 7d
    '21c1a65ca6aecf54ffafb94c01d0c60d821b325d': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.3 }, // Gold Metal Booster - 90d
    '6fecb993169fe918d9c63cd37a2e541cc067664e': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.3 }, // Gold Metal Booster - 30d
    'a83cfdc15b8dba27c82962d57e50d8101d263cfb': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.4 }, // Platinum Metal Booster - 7d
    'c690f492cffe5f9f2952337e8eed307a8a62d6cf': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.4 }, // Platinum Metal Booster - 30d
    'ca7f903a65467b70411e513b0920d66c417aa3a2': { scope: BuffScope.Planet, type: BuffType.MetalProduction, bonus: 0.4 }, // Platinum Metal Booster - 90d
    'be67e009a5894f19bbf3b0c9d9b072d49040a2cc': { scope: BuffScope.Moon, type: BuffType.MoonSlot, bonus: 2 }, // Bronze Moon Fields - permanent
    'c21ff33ba8f0a7eadb6b7d1135763366f0c4b8bf': { scope: BuffScope.Moon, type: BuffType.MoonSlot, bonus: 4 }, // Silver Moon Fields - permanent
    '05ee9654bd11a261f1ff0e5d0e49121b5e7e4401': { scope: BuffScope.Moon, type: BuffType.MoonSlot, bonus: 6 }, // Gold Moon Fields - permanent
    '8a426241572b2fea57844acd99bc326fe40e35cf': { scope: BuffScope.Moon, type: BuffType.MoonSlot, bonus: 8 }, // Platinum Moon Fields - permanent
    '70240a5c8a57a9420f7960c5b89c0385740ff139': { scope: BuffScope.Account, type: BuffType.OrionAnomalyComputer, bonus: 0 }, // Anomaly Computer Gold (100% – 140%) - 90d
    '7c801b76735ec9b9a9ecd87e14fcf4a2e3760877': { scope: BuffScope.Account, type: BuffType.OrionAnomalyComputer, bonus: 0 }, // Anomaly Computer Gold (100% – 140%) - 30d
    'cd897a1018a8de0a89bedf2daf183d9ae46e3f9c': { scope: BuffScope.Account, type: BuffType.OrionAnomalyComputer, bonus: 0 }, // Anomaly Computer Gold (100% – 140%) - 7d
    '4926b2e5d5dfdc90ee70f0f6df7ce5918b1912d8': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.1 }, // Orion Resource Booster Bronze +10% - 7d
    '535cd2dc648da7849a0bd34e199afc7a6945fce2': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.1 }, // Orion Resource Booster Bronze +10% - 30d
    '9a72c2e24199485f37219c36738018255f47d97f': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.1 }, // Orion Resource Booster Bronze +10% - 90d
    '5475a85e882ea3cc5774a793d49df03a592bcf6e': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.15 }, // Orion Resource Booster Silver +15% - 30d
    '56e58e413257b1147d86885e65575cb5ccb15dcc': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.15 }, // Orion Resource Booster Silver +15% - 7d
    'ad683e1b8c66d80d82dee0be969390c79101f99c': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.15 }, // Orion Resource Booster Silver +15% - 90d
    'c45a4c321ce61d13bfd7ffac38e5e2632b7e40d6': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.2 }, // Orion Resource Booster Silver +20% - 7d
    'cfb2150bb9f4a2d3777566024cef986192548b8a': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.2 }, // Orion Resource Booster Silver +20% - 30d
    'f2224f2d466cfb0d84d62bd1ee47cbc7a06495c4': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.2 }, // Orion Resource Booster Silver +20% - 90d
    '3397f16ff1a1caffdea3c97b2e8d3368a8d3bf99': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.25 }, // Orion Resource Booster Gold +25% - 7d
    '735defcb910c1f5572752b82175275c4bf4f1392': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.25 }, // Orion Resource Booster Gold +25% - 30d
    'a61a7daa1caf2ab059bfb6706a950f45516eb14b': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.25 }, // Orion Resource Booster Gold +25% - 90d
    '1a62291c1905656f7f6b40f9cdd61233ea2e1263': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.3 }, // Orion Resource Booster Gold +30% - 30d
    'e6ec4a0cebbdc5f4f87ca3c7128321463bed3ad9': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.3 }, // Orion Resource Booster Gold +30% - 7d
    'eff17a587e878ad041252ab5f3d9dd42ceb1a6a8': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.3 }, // Orion Resource Booster Gold +30% - 90d
    '156914b29ee9515167f16695816ab7bcdc96003a': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.35 }, // Orion Resource Booster Epic +35% - 7d
    '565ffabb53cfae3ea871cffcf21485bb934133a9': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.35 }, // Orion Resource Booster Epic +35% - 90d
    '88cf86f894a50737180027dc9947e4dedd25ef59': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.35 }, // Orion Resource Booster Epic +35% - 30d
    '41400eec82b57cc49093beb73c06d52f3d50fd5e': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.4 }, // Orion Resource Booster Epic +40% - 7d
    '82b6e0d499d02b71043df343f5838102de80d658': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.4 }, // Orion Resource Booster Epic +40% - 90d
    '96e77704a86ccf5c350ce4a7c77892f747722c50': { scope: BuffScope.Account, type: BuffType.OrionAnomalyResources, bonus: 0.4 }, // Orion Resource Booster Epic +40% - 30d
    '9a0fb01706ccb246dab6b25362578fd924b51782': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.1 }, // Orion Ship Booster Bronze +10% - 7d
    'c5dc71332fed4ea93da472d9198ee86e82a797bb': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.1 }, // Orion Ship Booster Bronze +10% - 30d
    'dc0dd958dfaee4a609e93e0fbda17be509984c3b': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.1 }, // Orion Ship Booster Bronze +10% - 90d
    '2ee86a0566be1d7e79e2304dd623055330f58ffe': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.15 }, // Orion Ship Booster Silver +15% - 90d
    '8c6f68f73d920abd2f703bcbd8308ba218b29f83': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.15 }, // Orion Ship Booster Silver +15% - 7d
    'eddf9f1343b74a05bcb9e2ed6b38bfe48604dcd3': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.15 }, // Orion Ship Booster Silver +15% - 30d
    '6cee682c873f6fe65f9f0f85a92ac47d6afa3152': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.2 }, // Orion Ship Booster Silver +20% - 90d
    'd30aab6e0ed73ba18b3819be4408b214254d0973': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.2 }, // Orion Ship Booster Silver +20% - 7d
    'f8779c1e988220ac98e9cd359550ac6cca3ecb0e': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.2 }, // Orion Ship Booster Silver +20% - 30d
    '1f52f43da8b05a6b0817eb041d7ab27ebb1d50dd': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.25 }, // Orion Ship Booster Gold +25% - 7d
    '2721e6fbb93ab0122c52a2ce659198089f47f981': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.25 }, // Orion Ship Booster Gold +25% - 30d
    'db9b9dc38c3718573a7d889d8ce8c3cff976694e': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.25 }, // Orion Ship Booster Gold +25% - 90d
    '14f8ba2c8671a1d4f9a72bff1f8ac71638ffbee9': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.3 }, // Orion Ship Booster Gold +30% - 7d
    '5d03312ee633724a743f1c0115565db824f70d62': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.3 }, // Orion Ship Booster Gold +30% - 90d
    '79a16dd7c1b7de6192a516c901dffce5643bc4e9': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.3 }, // Orion Ship Booster Gold +30% - 30d
    '13844da62df93cd6b308da8315883c3921a98ce8': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.35 }, // Orion Ship Booster Epic +35% - 30d
    '1f65da08a4e190624ebb20e5799739a125e6b3c3': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.35 }, // Orion Ship Booster Epic +35% - 7d
    '305d6c1b27b97c834dd7253f36ab95a76d440446': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.35 }, // Orion Ship Booster Epic +35% - 90d
    '51326ee0ccf9bc273b8a4eb50f8edd3e6d18e6eb': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.4 }, // Orion Ship Booster Epic +40% - 90d
    '569094f1bbbebcef2ce034f13980836d36cecc46': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.4 }, // Orion Ship Booster Epic +40% - 7d
    'e3f29e479c8ce90001dd08f56b6cca9106b89e15': { scope: BuffScope.Account, type: BuffType.OrionAnomalyShips, bonus: 0.4 }, // Orion Ship Booster Epic +40% - 30d
    '2418861d30e6a54814d26101572991f2df837ab8': { scope: BuffScope.Planet, type: BuffType.OrionLithiumProduction, bonus: 1 }, // Lithium Production Epic x2 - 30d
    'a80cec392618105d8cea33f68d162e49b31879a4': { scope: BuffScope.Planet, type: BuffType.OrionLithiumProduction, bonus: 1 }, // Lithium Production Epic x2 - 90d
    'c422d49932c7412f5be793b08448682825e9a24e': { scope: BuffScope.Planet, type: BuffType.OrionLithiumProduction, bonus: 1 }, // Lithium Production Epic x2 - 7d
    '16768164989dffd819a373613b5e1a52e226a5b0': { scope: BuffScope.Planet, type: BuffType.PlanetSlot, bonus: 4 }, // Bronze Planet Fields - permanent
    '0e41524dc46225dca21c9119f2fb735fd7ea5cb3': { scope: BuffScope.Planet, type: BuffType.PlanetSlot, bonus: 9 }, // Silver Planet Fields - permanent
    '04e58444d6d0beb57b3e998edc34c60f8318825a': { scope: BuffScope.Planet, type: BuffType.PlanetSlot, bonus: 15 }, // Gold Planet Fields - permanent
    'f3d9b82e10f2e969209c1a5ad7d22181c703bb36': { scope: BuffScope.Planet, type: BuffType.PlanetSlot, bonus: 20 }, // Platinum Planet Fields - permanent
} as const);