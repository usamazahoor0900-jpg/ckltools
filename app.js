
/* QRCode.js (davidshimjs qrcodejs 1.0.0, MIT) — pehle ye library cdnjs se load hoti thi; wahan load fail ho jaye (slow/blocked network) to QR generator aur us ka Download PNG button dono khamoshi se band ho jate thay. Ab library isi page ke andar hai, taake QR hamesha bane aur download hamesha chale. GymDesk demo ke QR codes bhi isi library se bante hain. */
var QRCode;!function(){function a(a){this.mode=c.MODE_8BIT_BYTE,this.data=a,this.parsedData=[];for(var b=[],d=0,e=this.data.length;e>d;d++){var f=this.data.charCodeAt(d);f>65536?(b[0]=240|(1835008&f)>>>18,b[1]=128|(258048&f)>>>12,b[2]=128|(4032&f)>>>6,b[3]=128|63&f):f>2048?(b[0]=224|(61440&f)>>>12,b[1]=128|(4032&f)>>>6,b[2]=128|63&f):f>128?(b[0]=192|(1984&f)>>>6,b[1]=128|63&f):b[0]=f,this.parsedData=this.parsedData.concat(b)}this.parsedData.length!=this.data.length&&(this.parsedData.unshift(191),this.parsedData.unshift(187),this.parsedData.unshift(239))}function b(a,b){this.typeNumber=a,this.errorCorrectLevel=b,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}function i(a,b){if(void 0==a.length)throw new Error(a.length+"/"+b);for(var c=0;c<a.length&&0==a[c];)c++;this.num=new Array(a.length-c+b);for(var d=0;d<a.length-c;d++)this.num[d]=a[d+c]}function j(a,b){this.totalCount=a,this.dataCount=b}function k(){this.buffer=[],this.length=0}function m(){return"undefined"!=typeof CanvasRenderingContext2D}function n(){var a=!1,b=navigator.userAgent;return/android/i.test(b)&&(a=!0,aMat=b.toString().match(/android ([0-9]\.[0-9])/i),aMat&&aMat[1]&&(a=parseFloat(aMat[1]))),a}function r(a,b){for(var c=1,e=s(a),f=0,g=l.length;g>=f;f++){var h=0;switch(b){case d.L:h=l[f][0];break;case d.M:h=l[f][1];break;case d.Q:h=l[f][2];break;case d.H:h=l[f][3]}if(h>=e)break;c++}if(c>l.length)throw new Error("Too long data");return c}function s(a){var b=encodeURI(a).toString().replace(/\%[0-9a-fA-F]{2}/g,"a");return b.length+(b.length!=a?3:0)}a.prototype={getLength:function(){return this.parsedData.length},write:function(a){for(var b=0,c=this.parsedData.length;c>b;b++)a.put(this.parsedData[b],8)}},b.prototype={addData:function(b){var c=new a(b);this.dataList.push(c),this.dataCache=null},isDark:function(a,b){if(0>a||this.moduleCount<=a||0>b||this.moduleCount<=b)throw new Error(a+","+b);return this.modules[a][b]},getModuleCount:function(){return this.moduleCount},make:function(){this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(a,c){this.moduleCount=4*this.typeNumber+17,this.modules=new Array(this.moduleCount);for(var d=0;d<this.moduleCount;d++){this.modules[d]=new Array(this.moduleCount);for(var e=0;e<this.moduleCount;e++)this.modules[d][e]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(a,c),this.typeNumber>=7&&this.setupTypeNumber(a),null==this.dataCache&&(this.dataCache=b.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,c)},setupPositionProbePattern:function(a,b){for(var c=-1;7>=c;c++)if(!(-1>=a+c||this.moduleCount<=a+c))for(var d=-1;7>=d;d++)-1>=b+d||this.moduleCount<=b+d||(this.modules[a+c][b+d]=c>=0&&6>=c&&(0==d||6==d)||d>=0&&6>=d&&(0==c||6==c)||c>=2&&4>=c&&d>=2&&4>=d?!0:!1)},getBestMaskPattern:function(){for(var a=0,b=0,c=0;8>c;c++){this.makeImpl(!0,c);var d=f.getLostPoint(this);(0==c||a>d)&&(a=d,b=c)}return b},createMovieClip:function(a,b,c){var d=a.createEmptyMovieClip(b,c),e=1;this.make();for(var f=0;f<this.modules.length;f++)for(var g=f*e,h=0;h<this.modules[f].length;h++){var i=h*e,j=this.modules[f][h];j&&(d.beginFill(0,100),d.moveTo(i,g),d.lineTo(i+e,g),d.lineTo(i+e,g+e),d.lineTo(i,g+e),d.endFill())}return d},setupTimingPattern:function(){for(var a=8;a<this.moduleCount-8;a++)null==this.modules[a][6]&&(this.modules[a][6]=0==a%2);for(var b=8;b<this.moduleCount-8;b++)null==this.modules[6][b]&&(this.modules[6][b]=0==b%2)},setupPositionAdjustPattern:function(){for(var a=f.getPatternPosition(this.typeNumber),b=0;b<a.length;b++)for(var c=0;c<a.length;c++){var d=a[b],e=a[c];if(null==this.modules[d][e])for(var g=-2;2>=g;g++)for(var h=-2;2>=h;h++)this.modules[d+g][e+h]=-2==g||2==g||-2==h||2==h||0==g&&0==h?!0:!1}},setupTypeNumber:function(a){for(var b=f.getBCHTypeNumber(this.typeNumber),c=0;18>c;c++){var d=!a&&1==(1&b>>c);this.modules[Math.floor(c/3)][c%3+this.moduleCount-8-3]=d}for(var c=0;18>c;c++){var d=!a&&1==(1&b>>c);this.modules[c%3+this.moduleCount-8-3][Math.floor(c/3)]=d}},setupTypeInfo:function(a,b){for(var c=this.errorCorrectLevel<<3|b,d=f.getBCHTypeInfo(c),e=0;15>e;e++){var g=!a&&1==(1&d>>e);6>e?this.modules[e][8]=g:8>e?this.modules[e+1][8]=g:this.modules[this.moduleCount-15+e][8]=g}for(var e=0;15>e;e++){var g=!a&&1==(1&d>>e);8>e?this.modules[8][this.moduleCount-e-1]=g:9>e?this.modules[8][15-e-1+1]=g:this.modules[8][15-e-1]=g}this.modules[this.moduleCount-8][8]=!a},mapData:function(a,b){for(var c=-1,d=this.moduleCount-1,e=7,g=0,h=this.moduleCount-1;h>0;h-=2)for(6==h&&h--;;){for(var i=0;2>i;i++)if(null==this.modules[d][h-i]){var j=!1;g<a.length&&(j=1==(1&a[g]>>>e));var k=f.getMask(b,d,h-i);k&&(j=!j),this.modules[d][h-i]=j,e--,-1==e&&(g++,e=7)}if(d+=c,0>d||this.moduleCount<=d){d-=c,c=-c;break}}}},b.PAD0=236,b.PAD1=17,b.createData=function(a,c,d){for(var e=j.getRSBlocks(a,c),g=new k,h=0;h<d.length;h++){var i=d[h];g.put(i.mode,4),g.put(i.getLength(),f.getLengthInBits(i.mode,a)),i.write(g)}for(var l=0,h=0;h<e.length;h++)l+=e[h].dataCount;if(g.getLengthInBits()>8*l)throw new Error("code length overflow. ("+g.getLengthInBits()+">"+8*l+")");for(g.getLengthInBits()+4<=8*l&&g.put(0,4);0!=g.getLengthInBits()%8;)g.putBit(!1);for(;;){if(g.getLengthInBits()>=8*l)break;if(g.put(b.PAD0,8),g.getLengthInBits()>=8*l)break;g.put(b.PAD1,8)}return b.createBytes(g,e)},b.createBytes=function(a,b){for(var c=0,d=0,e=0,g=new Array(b.length),h=new Array(b.length),j=0;j<b.length;j++){var k=b[j].dataCount,l=b[j].totalCount-k;d=Math.max(d,k),e=Math.max(e,l),g[j]=new Array(k);for(var m=0;m<g[j].length;m++)g[j][m]=255&a.buffer[m+c];c+=k;var n=f.getErrorCorrectPolynomial(l),o=new i(g[j],n.getLength()-1),p=o.mod(n);h[j]=new Array(n.getLength()-1);for(var m=0;m<h[j].length;m++){var q=m+p.getLength()-h[j].length;h[j][m]=q>=0?p.get(q):0}}for(var r=0,m=0;m<b.length;m++)r+=b[m].totalCount;for(var s=new Array(r),t=0,m=0;d>m;m++)for(var j=0;j<b.length;j++)m<g[j].length&&(s[t++]=g[j][m]);for(var m=0;e>m;m++)for(var j=0;j<b.length;j++)m<h[j].length&&(s[t++]=h[j][m]);return s};for(var c={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},d={L:1,M:0,Q:3,H:2},e={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},f={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(a){for(var b=a<<10;f.getBCHDigit(b)-f.getBCHDigit(f.G15)>=0;)b^=f.G15<<f.getBCHDigit(b)-f.getBCHDigit(f.G15);return(a<<10|b)^f.G15_MASK},getBCHTypeNumber:function(a){for(var b=a<<12;f.getBCHDigit(b)-f.getBCHDigit(f.G18)>=0;)b^=f.G18<<f.getBCHDigit(b)-f.getBCHDigit(f.G18);return a<<12|b},getBCHDigit:function(a){for(var b=0;0!=a;)b++,a>>>=1;return b},getPatternPosition:function(a){return f.PATTERN_POSITION_TABLE[a-1]},getMask:function(a,b,c){switch(a){case e.PATTERN000:return 0==(b+c)%2;case e.PATTERN001:return 0==b%2;case e.PATTERN010:return 0==c%3;case e.PATTERN011:return 0==(b+c)%3;case e.PATTERN100:return 0==(Math.floor(b/2)+Math.floor(c/3))%2;case e.PATTERN101:return 0==b*c%2+b*c%3;case e.PATTERN110:return 0==(b*c%2+b*c%3)%2;case e.PATTERN111:return 0==(b*c%3+(b+c)%2)%2;default:throw new Error("bad maskPattern:"+a)}},getErrorCorrectPolynomial:function(a){for(var b=new i([1],0),c=0;a>c;c++)b=b.multiply(new i([1,g.gexp(c)],0));return b},getLengthInBits:function(a,b){if(b>=1&&10>b)switch(a){case c.MODE_NUMBER:return 10;case c.MODE_ALPHA_NUM:return 9;case c.MODE_8BIT_BYTE:return 8;case c.MODE_KANJI:return 8;default:throw new Error("mode:"+a)}else if(27>b)switch(a){case c.MODE_NUMBER:return 12;case c.MODE_ALPHA_NUM:return 11;case c.MODE_8BIT_BYTE:return 16;case c.MODE_KANJI:return 10;default:throw new Error("mode:"+a)}else{if(!(41>b))throw new Error("type:"+b);switch(a){case c.MODE_NUMBER:return 14;case c.MODE_ALPHA_NUM:return 13;case c.MODE_8BIT_BYTE:return 16;case c.MODE_KANJI:return 12;default:throw new Error("mode:"+a)}}},getLostPoint:function(a){for(var b=a.getModuleCount(),c=0,d=0;b>d;d++)for(var e=0;b>e;e++){for(var f=0,g=a.isDark(d,e),h=-1;1>=h;h++)if(!(0>d+h||d+h>=b))for(var i=-1;1>=i;i++)0>e+i||e+i>=b||(0!=h||0!=i)&&g==a.isDark(d+h,e+i)&&f++;f>5&&(c+=3+f-5)}for(var d=0;b-1>d;d++)for(var e=0;b-1>e;e++){var j=0;a.isDark(d,e)&&j++,a.isDark(d+1,e)&&j++,a.isDark(d,e+1)&&j++,a.isDark(d+1,e+1)&&j++,(0==j||4==j)&&(c+=3)}for(var d=0;b>d;d++)for(var e=0;b-6>e;e++)a.isDark(d,e)&&!a.isDark(d,e+1)&&a.isDark(d,e+2)&&a.isDark(d,e+3)&&a.isDark(d,e+4)&&!a.isDark(d,e+5)&&a.isDark(d,e+6)&&(c+=40);for(var e=0;b>e;e++)for(var d=0;b-6>d;d++)a.isDark(d,e)&&!a.isDark(d+1,e)&&a.isDark(d+2,e)&&a.isDark(d+3,e)&&a.isDark(d+4,e)&&!a.isDark(d+5,e)&&a.isDark(d+6,e)&&(c+=40);for(var k=0,e=0;b>e;e++)for(var d=0;b>d;d++)a.isDark(d,e)&&k++;var l=Math.abs(100*k/b/b-50)/5;return c+=10*l}},g={glog:function(a){if(1>a)throw new Error("glog("+a+")");return g.LOG_TABLE[a]},gexp:function(a){for(;0>a;)a+=255;for(;a>=256;)a-=255;return g.EXP_TABLE[a]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)},h=0;8>h;h++)g.EXP_TABLE[h]=1<<h;for(var h=8;256>h;h++)g.EXP_TABLE[h]=g.EXP_TABLE[h-4]^g.EXP_TABLE[h-5]^g.EXP_TABLE[h-6]^g.EXP_TABLE[h-8];for(var h=0;255>h;h++)g.LOG_TABLE[g.EXP_TABLE[h]]=h;i.prototype={get:function(a){return this.num[a]},getLength:function(){return this.num.length},multiply:function(a){for(var b=new Array(this.getLength()+a.getLength()-1),c=0;c<this.getLength();c++)for(var d=0;d<a.getLength();d++)b[c+d]^=g.gexp(g.glog(this.get(c))+g.glog(a.get(d)));return new i(b,0)},mod:function(a){if(this.getLength()-a.getLength()<0)return this;for(var b=g.glog(this.get(0))-g.glog(a.get(0)),c=new Array(this.getLength()),d=0;d<this.getLength();d++)c[d]=this.get(d);for(var d=0;d<a.getLength();d++)c[d]^=g.gexp(g.glog(a.get(d))+b);return new i(c,0).mod(a)}},j.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],j.getRSBlocks=function(a,b){var c=j.getRsBlockTable(a,b);if(void 0==c)throw new Error("bad rs block @ typeNumber:"+a+"/errorCorrectLevel:"+b);for(var d=c.length/3,e=[],f=0;d>f;f++)for(var g=c[3*f+0],h=c[3*f+1],i=c[3*f+2],k=0;g>k;k++)e.push(new j(h,i));return e},j.getRsBlockTable=function(a,b){switch(b){case d.L:return j.RS_BLOCK_TABLE[4*(a-1)+0];case d.M:return j.RS_BLOCK_TABLE[4*(a-1)+1];case d.Q:return j.RS_BLOCK_TABLE[4*(a-1)+2];case d.H:return j.RS_BLOCK_TABLE[4*(a-1)+3];default:return void 0}},k.prototype={get:function(a){var b=Math.floor(a/8);return 1==(1&this.buffer[b]>>>7-a%8)},put:function(a,b){for(var c=0;b>c;c++)this.putBit(1==(1&a>>>b-c-1))},getLengthInBits:function(){return this.length},putBit:function(a){var b=Math.floor(this.length/8);this.buffer.length<=b&&this.buffer.push(0),a&&(this.buffer[b]|=128>>>this.length%8),this.length++}};var l=[[17,14,11,7],[32,26,20,14],[53,42,32,24],[78,62,46,34],[106,84,60,44],[134,106,74,58],[154,122,86,64],[192,152,108,84],[230,180,130,98],[271,213,151,119],[321,251,177,137],[367,287,203,155],[425,331,241,177],[458,362,258,194],[520,412,292,220],[586,450,322,250],[644,504,364,280],[718,560,394,310],[792,624,442,338],[858,666,482,382],[929,711,509,403],[1003,779,565,439],[1091,857,611,461],[1171,911,661,511],[1273,997,715,535],[1367,1059,751,593],[1465,1125,805,625],[1528,1190,868,658],[1628,1264,908,698],[1732,1370,982,742],[1840,1452,1030,790],[1952,1538,1112,842],[2068,1628,1168,898],[2188,1722,1228,958],[2303,1809,1283,983],[2431,1911,1351,1051],[2563,1989,1423,1093],[2699,2099,1499,1139],[2809,2213,1579,1219],[2953,2331,1663,1273]],o=function(){var a=function(a,b){this._el=a,this._htOption=b};return a.prototype.draw=function(a){function g(a,b){var c=document.createElementNS("http://www.w3.org/2000/svg",a);for(var d in b)b.hasOwnProperty(d)&&c.setAttribute(d,b[d]);return c}var b=this._htOption,c=this._el,d=a.getModuleCount();Math.floor(b.width/d),Math.floor(b.height/d),this.clear();var h=g("svg",{viewBox:"0 0 "+String(d)+" "+String(d),width:"100%",height:"100%",fill:b.colorLight});h.setAttributeNS("http://www.w3.org/2000/xmlns/","xmlns:xlink","http://www.w3.org/1999/xlink"),c.appendChild(h),h.appendChild(g("rect",{fill:b.colorDark,width:"1",height:"1",id:"template"}));for(var i=0;d>i;i++)for(var j=0;d>j;j++)if(a.isDark(i,j)){var k=g("use",{x:String(i),y:String(j)});k.setAttributeNS("http://www.w3.org/1999/xlink","href","#template"),h.appendChild(k)}},a.prototype.clear=function(){for(;this._el.hasChildNodes();)this._el.removeChild(this._el.lastChild)},a}(),p="svg"===document.documentElement.tagName.toLowerCase(),q=p?o:m()?function(){function a(){this._elImage.src=this._elCanvas.toDataURL("image/png"),this._elImage.style.display="block",this._elCanvas.style.display="none"}function d(a,b){var c=this;if(c._fFail=b,c._fSuccess=a,null===c._bSupportDataURI){var d=document.createElement("img"),e=function(){c._bSupportDataURI=!1,c._fFail&&_fFail.call(c)},f=function(){c._bSupportDataURI=!0,c._fSuccess&&c._fSuccess.call(c)};return d.onabort=e,d.onerror=e,d.onload=f,d.src="data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==",void 0}c._bSupportDataURI===!0&&c._fSuccess?c._fSuccess.call(c):c._bSupportDataURI===!1&&c._fFail&&c._fFail.call(c)}if(this._android&&this._android<=2.1){var b=1/window.devicePixelRatio,c=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(a,d,e,f,g,h,i,j){if("nodeName"in a&&/img/i.test(a.nodeName))for(var l=arguments.length-1;l>=1;l--)arguments[l]=arguments[l]*b;else"undefined"==typeof j&&(arguments[1]*=b,arguments[2]*=b,arguments[3]*=b,arguments[4]*=b);c.apply(this,arguments)}}var e=function(a,b){this._bIsPainted=!1,this._android=n(),this._htOption=b,this._elCanvas=document.createElement("canvas"),this._elCanvas.width=b.width,this._elCanvas.height=b.height,a.appendChild(this._elCanvas),this._el=a,this._oContext=this._elCanvas.getContext("2d"),this._bIsPainted=!1,this._elImage=document.createElement("img"),this._elImage.style.display="none",this._el.appendChild(this._elImage),this._bSupportDataURI=null};return e.prototype.draw=function(a){var b=this._elImage,c=this._oContext,d=this._htOption,e=a.getModuleCount(),f=d.width/e,g=d.height/e,h=Math.round(f),i=Math.round(g);b.style.display="none",this.clear();for(var j=0;e>j;j++)for(var k=0;e>k;k++){var l=a.isDark(j,k),m=k*f,n=j*g;c.strokeStyle=l?d.colorDark:d.colorLight,c.lineWidth=1,c.fillStyle=l?d.colorDark:d.colorLight,c.fillRect(m,n,f,g),c.strokeRect(Math.floor(m)+.5,Math.floor(n)+.5,h,i),c.strokeRect(Math.ceil(m)-.5,Math.ceil(n)-.5,h,i)}this._bIsPainted=!0},e.prototype.makeImage=function(){this._bIsPainted&&d.call(this,a)},e.prototype.isPainted=function(){return this._bIsPainted},e.prototype.clear=function(){this._oContext.clearRect(0,0,this._elCanvas.width,this._elCanvas.height),this._bIsPainted=!1},e.prototype.round=function(a){return a?Math.floor(1e3*a)/1e3:a},e}():function(){var a=function(a,b){this._el=a,this._htOption=b};return a.prototype.draw=function(a){for(var b=this._htOption,c=this._el,d=a.getModuleCount(),e=Math.floor(b.width/d),f=Math.floor(b.height/d),g=['<table style="border:0;border-collapse:collapse;">'],h=0;d>h;h++){g.push("<tr>");for(var i=0;d>i;i++)g.push('<td style="border:0;border-collapse:collapse;padding:0;margin:0;width:'+e+"px;height:"+f+"px;background-color:"+(a.isDark(h,i)?b.colorDark:b.colorLight)+';"></td>');g.push("</tr>")}g.push("</table>"),c.innerHTML=g.join("");var j=c.childNodes[0],k=(b.width-j.offsetWidth)/2,l=(b.height-j.offsetHeight)/2;k>0&&l>0&&(j.style.margin=l+"px "+k+"px")},a.prototype.clear=function(){this._el.innerHTML=""},a}();QRCode=function(a,b){if(this._htOption={width:256,height:256,typeNumber:4,colorDark:"#000000",colorLight:"#ffffff",correctLevel:d.H},"string"==typeof b&&(b={text:b}),b)for(var c in b)this._htOption[c]=b[c];"string"==typeof a&&(a=document.getElementById(a)),this._android=n(),this._el=a,this._oQRCode=null,this._oDrawing=new q(this._el,this._htOption),this._htOption.text&&this.makeCode(this._htOption.text)},QRCode.prototype.makeCode=function(a){this._oQRCode=new b(r(a,this._htOption.correctLevel),this._htOption.correctLevel),this._oQRCode.addData(a),this._oQRCode.make(),this._el.title=a,this._oDrawing.draw(this._oQRCode),this.makeImage()},QRCode.prototype.makeImage=function(){"function"==typeof this._oDrawing.makeImage&&(!this._android||this._android>=3)&&this._oDrawing.makeImage()},QRCode.prototype.clear=function(){this._oDrawing.clear()},QRCode.CorrectLevel=d}();

;

(function(){
  "use strict";
  function el(id){ return document.getElementById(id); }
  function num(id){ var e = el(id); var v = e ? parseFloat(e.value) : NaN; return isNaN(v) ? 0 : v; }
  function fmtPKR(n){ return "PKR " + Math.round(n).toLocaleString("en-US"); }
  function fmtUSD(n){ return "$" + n.toLocaleString("en-US",{minimumFractionDigits:2, maximumFractionDigits:2}); }
  function setOut(id, text, val){ var o = el(id); if (!o) return; o.textContent = text; o.className = "big " + (val >= 0 ? "pos" : "neg"); }
  function margin(price, profit){ return price > 0 ? (profit / price * 100).toFixed(1) + "%" : "—"; }
  var updaters = [];
  function bind(ids, fn){ var els = ids.map(el); if (els.some(function(e){ return !e; })) return; els.forEach(function(e){ e.addEventListener("input", fn); e.addEventListener("change", fn); }); updaters.push(fn); fn(); }

  /* ================= i18n ================= */
  function I18N(){ return window.__I18N || {}; }
  var EN_JS = {
    "doc.title": "Free E-Commerce Profit Calculators Worldwide — Amazon FBA, Shopify, eBay, Walmart, Etsy, AliExpress, Alibaba & Daraz | CKL Tools",
    "js.profit": "Profit",
    "js.perOrder": " per order",
    "js.perUnit": " per unit",
    "js.afterReturns": " (after returns)",
    "js.perMonth": " / month",
    "js.copied": "✔ Link copied!",
    "qr.empty": "Type something first — a link, number or text.",
    "qr.nolib": "The QR library could not load — check your internet and reload the page.",
    "qr.toolong": "That text is too long for one QR code — shorten it and try again.",
    "qr.saved": "✔ PNG downloaded — check your downloads folder."
  };
  var RTL = { ur: true, ar: true };
  var curLang = "en";
  var i18nEls = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var enVals = i18nEls.map(function(node){
    return node.tagName === "OPTION" ? node.textContent : node.innerHTML;
  });
  function t(key){
    var d = I18N()[curLang];
    if (d && d[key] != null) return d[key];
    if (EN_JS[key] != null) return EN_JS[key];
    return key;
  }
  window.__t = t;
  /* ---- Body text ka Urdu tarjuma ----
     Page ke kai hisson (SMM packages, Website Building, Software demos,
     Country Tools, Video Tools, File Tools ke labels waghera) par data-i18n
     laga hi nahi tha — is liye language badalne par sirf navigation/footer
     badalte thay, asal body English reh jati thi. Ye layer unhi hisson ke
     static text nodes ko window.__UR_TEXT dictionary (neeche Urdu wale
     script mein) se badalti hai; English par wapas aane par asal text
     restore ho jata hai. Jin cheezon ko doosre scripts khud badalte hain —
     data-i18n wale hisse, currency switcher ki prices (data-pkr), demo ki
     dynamic lists aur live results — unhein ye layer nahi chherti. */
  var bodyTextNodes = null;
  function collectBodyText(){
    bodyTextNodes = [];
    if (!document.createTreeWalker || !window.NodeFilter) return;
    var skipSel = ".demo-list, #qrBox, .vs-cuelist, .vs-cap, .urdu-out, .pw-out, #cvPreview, #invPreview, #qPreview, #rfReport, #sdReport, #sdCard, #cfStockAlert, #p2iList, .dl-list";
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node){
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.tagName === "TEXTAREA") return NodeFilter.FILTER_REJECT;
        if (p.closest("[data-i18n]")) return NodeFilter.FILTER_REJECT;
        if (p.closest("[data-pkr]")) return NodeFilter.FILTER_REJECT;
        if (p.closest(skipSel)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) bodyTextNodes.push({ node: n, en: n.nodeValue });
  }
  function applyBodyText(lang){
    if (!bodyTextNodes) collectBodyText();
    var dict = (lang === "ur" && window.__UR_TEXT) ? window.__UR_TEXT : (lang === "ur-roman" && window.__ROMAN_TEXT) ? window.__ROMAN_TEXT : null;
    for (var i = 0; i < bodyTextNodes.length; i++){
      var rec = bodyTextNodes[i];
      if (!rec.node.isConnected) continue;
      if (!dict) { if (rec.node.nodeValue !== rec.en) rec.node.nodeValue = rec.en; continue; }
      var key = rec.en.trim().replace(/\s+/g, " ");
      var val = dict[key];
      if (val == null) { if (rec.node.nodeValue !== rec.en) rec.node.nodeValue = rec.en; continue; }
      var lead = rec.en.match(/^\s*/)[0], trail = rec.en.match(/\s*$/)[0];
      rec.node.nodeValue = lead + val + trail;
    }
  }
  function applyLang(lang){
    if (!I18N()[lang] && lang !== "en" && lang !== "ur-roman") lang = "en";
    curLang = lang; window.__curLang = lang;
    document.documentElement.lang = (lang === "ur-roman") ? "ur" : lang;
    document.documentElement.dir = RTL[lang] ? "rtl" : "ltr";
    document.title = t("doc.title");
    var d = I18N()[lang] || {};
    i18nEls.forEach(function(node, i){
      var key = node.getAttribute("data-i18n");
      var val = (lang === "en") ? enVals[i] : (d[key] != null ? d[key] : enVals[i]);
      if (node.tagName === "OPTION") node.textContent = val; else node.innerHTML = val;
    });
    applyBodyText(lang);
    /* Placeholders: Roman Urdu mode mein badlein, baaki modes mein asal English */
    document.querySelectorAll("[placeholder]").forEach(function(inp){
      if (!inp.dataset.enPh) inp.dataset.enPh = inp.getAttribute("placeholder");
      var enPh = inp.dataset.enPh;
      inp.setAttribute("placeholder", (lang === "ur-roman" && window.__ROMAN_TEXT && window.__ROMAN_TEXT[enPh]) ? window.__ROMAN_TEXT[enPh] : enPh);
    });
    var sel = el("langSel"); if (sel && sel.value !== lang) sel.value = lang;
    updaters.forEach(function(fn){ fn(); });
  }
  function detectLang(){
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++){
      var code = String(langs[i]).toLowerCase().split("-")[0];
      if (code === "ur") return "ur";
      if (code === "ar") return "ar";
      if (code === "ja") return "ja";
      if (code === "zh") return "zh";
      if (code === "es") return "es";
      if (code === "fr") return "fr";
      if (code === "de") return "de";
      if (code === "tr") return "tr";
      if (code === "en") return "en";
    }
    return "en";
  }

  /* ---- Currency converter: PKR per 1 unit (indicative) ---- */
  var PKRper = { PKR:1, USD:276.27, GBP:359.88, EUR:319.4, AED:75.22, SAR:73.67, INR:3.13, BDT:2.26, CAD:197.3, AUD:179.6, CNY:38.86, TRY:6.58 };
  function currency(){
    var amt = num("curAmt"), from = el("curFrom").value, to = el("curTo").value;
    var out = amt * PKRper[from] / PKRper[to];
    var dec = (to === "PKR" || to === "INR" || to === "BDT") ? 0 : 2;
    el("curOut").textContent = to + " " + out.toLocaleString("en-US",{minimumFractionDigits:dec, maximumFractionDigits:dec});
    el("curRateFrom").textContent = from;
    el("curRateOut").textContent = "= " + to + " " + (PKRper[from] / PKRper[to]).toLocaleString("en-US",{maximumFractionDigits:4});
  }
  bind(["curAmt","curFrom","curTo"], currency);
  /* Live rates — open.er-api.com se; fail ho to indicative rates hi rehte hain.
     Speed: first paint ke baad idle time mein load hota hai */
  __idle(function(){ try {
    fetch("https://open.er-api.com/v6/latest/USD").then(function(r){ return r.json(); }).then(function(d){
      if (!d || !d.rates || !d.rates.PKR) return;
      Object.keys(PKRper).forEach(function(k){ if (d.rates[k]) PKRper[k] = d.rates.PKR / d.rates[k]; });
      currency();
      var cn = el("curNote");
      if (cn) cn.textContent = "Live rates loaded from open.er-api.com — your bank or exchange rate may differ slightly.";
      var cu = el("curUpdated");
      if (cu) cu.textContent = "✔ Live rates · Last updated: " + (d.time_last_update_utc || new Date().toUTCString()) + " · Source: open.er-api.com";
    }).catch(function(){
      var cu2 = el("curUpdated");
      if (cu2) cu2.textContent = "Live rates could not load (no internet?) — showing indicative fallback rates (updated 10 Dec 2026 — SBP interbank: USD 276.27, GBP 359.88). Please verify with your bank or exchange.";
    });
  } catch (e) {} });

  /* ---- EMI — reducing balance ya flat rate ---- */
  function emi(){
    var P = num("emiAmt"), annual = num("emiRate"), n = Math.max(1, Math.round(num("emiMonths")));
    var type = el("emiType") ? el("emiType").value : "reducing";
    var m, total;
    if (type === "flat") {
      total = P + P * annual / 100 * (n / 12);
      m = total / n;
    } else {
      var r = annual / 100 / 12;
      if (r === 0) { m = P / n; } else { var f = Math.pow(1 + r, n); m = P * r * f / (f - 1); }
      total = m * n;
    }
    el("emiOut").textContent = fmtPKR(m) + t("js.perMonth");
    el("emiTotal").textContent = fmtPKR(total);
    el("emiInterest").textContent = fmtPKR(total - P);
  }
  bind(["emiAmt","emiRate","emiMonths","emiType"], emi);

  /* ---- Shopify / full e-commerce ---- */
  /* Supplier presets — applied when the selling model is picked (every field stays editable).
     Markaz + Oshi VERIFIED from Usama's seller accounts, 12 Dec 2026:
     Markaz: delivery Rs 99/order, NO COD fee, failed-delivery/RTO deduction Rs 99,
     payout to Easypaisa/JazzCash deducts 6% of profit (bank/transaction fee).
     Oshi: delivery Rs 180 standard 1kg (TCS 250), processing 5% of subtotal (min Rs 30),
     COD taxes WHT 2% + SST 2% of COD amount, return = shipping + processing.
     Oshi % fees auto-fill their Rs fields until the user edits a field by hand.
     HHC: delivery tiers + Rs 30 packing + return from 300 (new-user level) as reported by avada.io;
     NOT yet verified — confirm. HHC delivery tiers are NOT auto-computed. */
  var SUPPLIER_PRESETS = {
    oshi:   { del: 180, pack: 0,  proc: null, other: null, retShip: null, retHandle: 0, payoutPct: 0 },
    markaz: { del: 99,  pack: 0,  proc: 0,    other: 0,    retShip: 99,   retHandle: 0, payoutPct: 6 },
    hhc:    { del: 180, pack: 30, proc: 0,    other: 0,    retShip: 300,  retHandle: 0, payoutPct: 0 }
  };
  var suppAuto = { proc: true, other: true, retShip: true };
  function applySupplierPreset(){
    var model = el("shModel").value, p = SUPPLIER_PRESETS[model];
    if (!p) return;
    suppAuto = { proc: true, other: true, retShip: true };
    el("shDel").value = p.del; el("shPack").value = p.pack;
    if (p.proc !== null) el("shProcFee").value = p.proc;
    if (p.other !== null) el("shOtherFee").value = p.other;
    if (p.retShip !== null) el("shRetShip").value = p.retShip;
    el("shRetHandle").value = p.retHandle;
    el("shPayoutPct").value = p.payoutPct;
    shopify();
  }
  if (el("shModel")) el("shModel").addEventListener("change", applySupplierPreset);
  /* User haath se field badle to Oshi auto-fill us field ke liye ruk jata hai */
  [["shProcFee","proc"],["shOtherFee","other"],["shRetShip","retShip"]].forEach(function(pair){
    if (el(pair[0])) el(pair[0]).addEventListener("input", function(){ suppAuto[pair[1]] = false; });
  });
  function shopify(){
    var price = num("shPrice"), cost = num("shCost"), del = num("shDel"), pack = num("shPack"),
        ad = num("shAd"), feePct = num("shFee"), ret = Math.min(90, Math.max(0, num("shReturn"))) / 100,
        model = el("shModel").value,
        qty = Math.max(1, Math.round(num("shQty") || 1));
    var isDrop = model === "oshi" || model === "markaz" || model === "hhc";
    var showLabel = model === "white" || model === "private";
    el("shLabelWrap").style.display = showLabel ? "" : "none";
    el("shSetupRow").style.display = showLabel ? "" : "none";
    el("shSuppRow").style.display = isDrop ? "" : "none";
    var labelPerUnit = 0;
    if (showLabel) {
      var batch = Math.max(1, num("shBatch"));
      labelPerUnit = num("shLabel") + num("shSetup") / batch;
    }
    /* Oshi % fees: Rs fields auto-fill (processing 5% of cost min 30, COD taxes 4% of
       price, return = delivery + processing) until the user edits a field by hand. */
    if (model === "oshi") {
      if (suppAuto.proc) el("shProcFee").value = Math.round(Math.max(30, cost * 0.05) * 100) / 100;
      if (suppAuto.other) el("shOtherFee").value = Math.round(price * 0.04 * 100) / 100;
      if (suppAuto.retShip) el("shRetShip").value = Math.round((del + num("shProcFee")) * 100) / 100;
    }
    /* Supplier fees only apply to dropshipping models; hidden fields must not leak into other models. */
    var proc = isDrop ? num("shProcFee") : 0,
        other = isDrop ? num("shOtherFee") : 0,
        retShip = isDrop ? num("shRetShip") : 0,
        retHandle = isDrop ? num("shRetHandle") : 0;
    var fee = price * feePct / 100;
    var sunk = del + pack + ad + proc + other + labelPerUnit;
    var totalCost = cost + sunk + fee;
    var successProfit = price - totalCost;
    /* Payout deduction (Markaz: 6% of profit) — sirf munafe par, nuqsan par nahi */
    var payoutPct = isDrop ? Math.min(90, Math.max(0, num("shPayoutPct"))) : 0;
    var payoutCut = successProfit > 0 ? successProfit * payoutPct / 100 : 0;
    var netSuccess = successProfit - payoutCut;
    var retLoss = del + pack + ad + labelPerUnit + (isDrop ? retShip + retHandle : 0);
    var expRetLoss = ret * retLoss;
    var expected = (1 - ret) * netSuccess - expRetLoss;
    setOut("shOut", t("js.profit") + ": " + fmtPKR(expected) + t("js.perOrder") + t("js.afterReturns"), expected);
    el("shMargin").textContent = margin(price, expected);
    el("shTotalCost").textContent = fmtPKR(totalCost);
    el("shUnitProfit").textContent = fmtPKR(netSuccess);
    var denom = (1 - feePct / 100);
    el("shBE").textContent = denom > 0 ? fmtPKR((ret * retLoss / ((1 - ret) * (1 - payoutPct / 100)) + cost + sunk) / denom) : "—";
    el("shRetLoss").textContent = fmtPKR(retLoss);
    el("shRetPerOrder").textContent = fmtPKR(expRetLoss);
    var tot = el("shTotal"); tot.textContent = fmtPKR(expected * qty); tot.style.color = expected >= 0 ? "" : "var(--red)";
    var tret = el("shTotalRet"); tret.textContent = fmtPKR(expRetLoss * qty); tret.style.color = expRetLoss > 0 ? "var(--red)" : "";
    var parts = [[cost, "product"], [del, "delivery"], [proc, "processing"], [other, "other"], [pack, "packaging"], [labelPerUnit, "label"], [ad, "ad"], [fee, "fee"]];
    var bd = parts.filter(function(p){ return p[0] !== 0; }).map(function(p){ return Math.round(p[0]).toLocaleString("en-US") + " " + p[1]; }).join(" + ");
    el("shBreakdown").textContent = (bd || "0") + " = " + fmtPKR(totalCost) + (payoutCut > 0 ? " · payout deduction " + fmtPKR(payoutCut) : "");
  }
  bind(["shPrice","shCost","shDel","shPack","shAd","shFee","shReturn","shModel","shLabel","shSetup","shBatch","shQty","shProcFee","shOtherFee","shRetShip","shRetHandle","shPayoutPct"], shopify);

  /* ---- Amazon FBA ---- */
  function amazon(){
    var price = num("amPrice"), cost = num("amCost"), ref = price * num("amRef") / 100, fba = num("amFba"),
        shipIn = num("amShipIn"), other = num("amOther"), storage = num("amStorage"),
        acos = price * num("amAcos") / 100,
        qty = Math.max(1, Math.round(num("amQty") || 1));
    var fees = ref + fba, net = price - fees, profit = net - cost - shipIn - other - storage - acos;
    setOut("amOut", t("js.profit") + ": " + fmtUSD(profit) + t("js.perOrder"), profit);
    el("amFees").textContent = fmtUSD(fees);
    el("amNet").textContent = fmtUSD(net);
    el("amMargin").textContent = margin(price, profit);
    var ret = Math.min(90, Math.max(0, num("amReturn"))) / 100, exp = (1 - ret) * profit - ret * num("amRetCost");
    /* Snap to 10 decimals: binary floats make exact-cent maths print 1 cent low
       (e.g. $6.4915 × 50 = 324.5749999… instead of 324.575). */
    exp = Math.round(exp * 1e10) / 1e10;
    var amx = el("amExp"); amx.textContent = fmtUSD(exp); amx.style.color = exp >= 0 ? "" : "var(--red)";
    var retPerUnit = Math.round(ret * num("amRetCost") * 1e10) / 1e10;
    el("amRetPerUnit").textContent = fmtUSD(retPerUnit);
    var amt = el("amTotal"); amt.textContent = fmtUSD(exp * qty); amt.style.color = exp >= 0 ? "" : "var(--red)";
    var amtr = el("amTotalRet"); amtr.textContent = fmtUSD(retPerUnit * qty); amtr.style.color = retPerUnit > 0 ? "var(--red)" : "";
    var denom = 1 - num("amRef") / 100 - num("amAcos") / 100;
    var fixed = cost + fba + shipIn + other + storage;
    var be = denom > 0 ? (fixed + (ret < 1 ? ret / (1 - ret) * num("amRetCost") : 0)) / denom : 0;
    var ambe = el("amBreakEven"); if (ambe) ambe.textContent = be > 0 ? fmtUSD(be) : "—";
    var landed = cost + shipIn;
    var amroi = el("amRoi"); if (amroi) { amroi.textContent = landed > 0 ? (exp / landed * 100).toFixed(1) + "%" : "—"; amroi.style.color = exp >= 0 ? "" : "var(--red)"; }
  }
  bind(["amPrice","amCost","amRef","amFba","amShipIn","amOther","amStorage","amAcos","amReturn","amRetCost","amQty"], amazon);

  /* ---- eBay ---- */
  function ebay(){
    var price = num("ebPrice"), cost = num("ebCost"), fees = price * num("ebFee") / 100 + num("ebFixed"),
        ship = num("ebShip"), other = num("ebOther");
    var net = price - fees, profit = net - cost - ship - other;
    setOut("ebOut", t("js.profit") + ": " + fmtUSD(profit) + t("js.perOrder"), profit);
    el("ebFees").textContent = fmtUSD(fees);
    el("ebNet").textContent = fmtUSD(net);
    el("ebMargin").textContent = margin(price, profit);
    var ret = Math.min(90, Math.max(0, num("ebReturn"))) / 100, exp = (1 - ret) * profit - ret * num("ebRetCost");
    var ebx = el("ebExp"); ebx.textContent = fmtUSD(exp); ebx.style.color = exp >= 0 ? "" : "var(--red)";
  }
  bind(["ebPrice","ebCost","ebFee","ebFixed","ebShip","ebOther","ebReturn","ebRetCost"], ebay);

  /* ---- Walmart ---- */
  function walmart(){
    var price = num("wmPrice"), cost = num("wmCost"), ref = price * num("wmRef") / 100, wfs = num("wmWfs"),
        shipIn = num("wmShipIn"), other = num("wmOther");
    var fees = ref + wfs, net = price - fees, profit = net - cost - shipIn - other;
    setOut("wmOut", t("js.profit") + ": " + fmtUSD(profit) + t("js.perOrder"), profit);
    el("wmFees").textContent = fmtUSD(fees);
    el("wmNet").textContent = fmtUSD(net);
    el("wmMargin").textContent = margin(price, profit);
    var ret = Math.min(90, Math.max(0, num("wmReturn"))) / 100, exp = (1 - ret) * profit - ret * num("wmRetCost");
    var wmx = el("wmExp"); wmx.textContent = fmtUSD(exp); wmx.style.color = exp >= 0 ? "" : "var(--red)";
  }
  bind(["wmPrice","wmCost","wmRef","wmWfs","wmShipIn","wmOther","wmReturn","wmRetCost"], walmart);

  /* ---- Etsy ---- */
  function etsy(){
    var price = num("etPrice"), shipCharged = num("etShipCharged"), cost = num("etCost"),
        shipCost = num("etShipCost"), other = num("etOther"), ads = num("etAds");
    var base = price + shipCharged;
    var fees = base * 0.065 + base * 0.03 + 0.25 + 0.20;
    var net = base - fees, profit = net - cost - shipCost - other - ads;
    setOut("etOut", t("js.profit") + ": " + fmtUSD(profit) + t("js.perOrder"), profit);
    el("etFees").textContent = fmtUSD(fees);
    el("etNet").textContent = fmtUSD(net);
    el("etMargin").textContent = margin(base, profit);
    var ret = Math.min(90, Math.max(0, num("etReturn"))) / 100, exp = (1 - ret) * profit - ret * num("etRetCost");
    var etx = el("etExp"); etx.textContent = fmtUSD(exp); etx.style.color = exp >= 0 ? "" : "var(--red)";
  }
  bind(["etPrice","etCost","etShipCharged","etShipCost","etOther","etAds","etReturn","etRetCost"], etsy);

  /* ---- AliExpress ---- */
  function aliexpress(){
    var price = num("aePrice"), cost = num("aeCost"), ship = num("aeShip"),
        fees = price * (num("aeComm") + num("aePay")) / 100, other = num("aeOther");
    var net = price - fees, profit = net - cost - ship - other;
    setOut("aeOut", t("js.profit") + ": " + fmtUSD(profit) + t("js.perOrder"), profit);
    el("aeFees").textContent = fmtUSD(fees);
    el("aeNet").textContent = fmtUSD(net);
    el("aeMargin").textContent = margin(price, profit);
    var ret = Math.min(90, Math.max(0, num("aeReturn"))) / 100, exp = (1 - ret) * profit - ret * num("aeRetCost");
    var aex = el("aeExp"); aex.textContent = fmtUSD(exp); aex.style.color = exp >= 0 ? "" : "var(--red)";
  }
  bind(["aePrice","aeCost","aeShip","aeComm","aePay","aeOther","aeReturn","aeRetCost"], aliexpress);

  /* ---- Alibaba ---- */
  function alibaba(){
    var resale = num("abResale"), unit = num("abUnit"), freight = num("abFreight"),
        customs = unit * num("abCustoms") / 100, fee = unit * num("abFee") / 100, local = num("abLocal"),
        qty = Math.max(1, Math.round(num("abQty")));
    var landed = unit + freight + customs + fee + local;
    var profit = resale - landed;
    setOut("abOut", t("js.profit") + ": " + fmtUSD(profit) + t("js.perUnit"), profit);
    el("abLanded").textContent = fmtUSD(landed);
    el("abMargin").textContent = margin(resale, profit);
    var tt = el("abTotal"); tt.textContent = fmtUSD(profit * qty); tt.style.color = profit >= 0 ? "" : "var(--red)";
  }
  bind(["abResale","abUnit","abFreight","abCustoms","abFee","abLocal","abQty"], alibaba);

  /* ---- Daraz ---- */
  function daraz(){
    var price = num("dzPrice"), cost = num("dzCost"),
        fees = price * (num("dzComm") + num("dzPayFee")) / 100 * (1 + num("dzFeeTax") / 100),
        ship = num("dzShip"), pack = num("dzPack");
    var net = price - fees - ship - pack, profit = net - cost;
    setOut("dzOut", t("js.profit") + ": " + fmtPKR(profit) + t("js.perOrder"), profit);
    el("dzFees").textContent = fmtPKR(fees);
    el("dzNet").textContent = fmtPKR(net);
    el("dzMargin").textContent = margin(price, profit);
    var ret = Math.min(90, Math.max(0, num("dzReturn"))) / 100, exp = (1 - ret) * profit - ret * num("dzRetCost");
    var dzx = el("dzExp"); dzx.textContent = fmtPKR(exp); dzx.style.color = exp >= 0 ? "" : "var(--red)";
  }
  bind(["dzPrice","dzCost","dzComm","dzPayFee","dzShip","dzPack","dzFeeTax","dzReturn","dzRetCost"], daraz);

  /* ---- WhatsApp link ---- */
  function walink(){
    var n = el("waNum").value.replace(/[^0-9]/g, "");
    /* Pakistani local number baghair country code ke: 03xx... ka 0 hata kar
       aur sirf 3 se shuru hone wale 10-digit number par khud 92 laga do.
       Number pehle se 92 ya + se shuru ho to waisa hi rehne do. */
    if (n.indexOf("92") !== 0) {
      if (n.charAt(0) === "0") n = "92" + n.slice(1);
      else if (n.charAt(0) === "3" && n.length === 10) n = "92" + n;
    }
    var msg = el("waMsg").value.trim();
    var link = "https://wa.me/" + n + (msg ? "?text=" + encodeURIComponent(msg) : "");
    el("waOut").value = link;
    el("waOpen").href = link;
  }
  bind(["waNum","waMsg"], walink);

  /* ---- QR code generator ---- */
  function qrgen(){
    var box = el("qrBox");
    if (!box) return;
    var status = el("qrStatus");
    var text = el("qrText").value.trim();
    box.innerHTML = "";
    status.textContent = "";
    if (!text) {
      var s = document.createElement("span");
      s.className = "qr-empty";
      s.textContent = t("qr.empty");
      box.appendChild(s);
      return;
    }
    if (typeof QRCode === "undefined") { status.textContent = t("qr.nolib"); return; }
    var size = parseInt(el("qrSize").value, 10) || 512;
    try {
      new QRCode(box, {
        text: text,
        width: size,
        height: size,
        colorDark: el("qrDark").value || "#000000",
        colorLight: el("qrLight").value || "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
      });
    } catch (e) {
      status.textContent = t("qr.toolong");
    }
  }
  bind(["qrText","qrSize","qrDark","qrLight"], qrgen);
  if (el("qrDownload")) el("qrDownload").addEventListener("click", function(){
    var status = el("qrStatus");
    var text = el("qrText").value.trim();
    if (!text) { status.textContent = t("qr.empty"); return; }
    if (typeof QRCode === "undefined") { status.textContent = t("qr.nolib"); return; }
    var size = parseInt(el("qrSize").value, 10) || 512;
    var saved = false;
    function save(url){
      if (saved || !url) return;
      saved = true;
      var a = document.createElement("a");
      a.href = url;
      a.download = "ckl-qr-code.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      status.textContent = t("qr.saved");
      if (url.indexOf("blob:") === 0) setTimeout(function(){ try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
    }
    /* Download preview wale DOM par depend nahi karta: QR ko chune hue size
       par ek nayi off-screen jagah dobara bana kar usi ke canvas se PNG
       nikala jata hai. Pehle wala tareeqa preview ke <img> par ruk jata tha —
       qrcodejs woh img.src aik async test-image ke load hone ke BAAD lagata
       hai; woh step atak jaye to canvas/img dono khaali milte thay aur click
       khamoshi se kuch nahi karta tha. Canvas hamesha synchronously paint
       hota hai, is liye yahan se export kabhi khaali nahi milta. */
    try {
      var holder = document.createElement("div");
      holder.style.cssText = "position:absolute;left:-9999px;top:0;width:" + size + "px;height:" + size + "px;overflow:hidden";
      document.body.appendChild(holder);
      new QRCode(holder, {
        text: text,
        width: size,
        height: size,
        colorDark: el("qrDark").value || "#000000",
        colorLight: el("qrLight").value || "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
      });
      var canvas = holder.querySelector("canvas");
      var img = holder.querySelector("img");
      if (canvas && canvas.toBlob) {
        try {
          canvas.toBlob(function(blob){
            if (blob) save(URL.createObjectURL(blob));
            else if (img && img.src) save(img.src);
            holder.remove();
          }, "image/png");
          return;
        } catch (e) { /* neeche wale fallback par jao */ }
      }
      if (canvas) { try { save(canvas.toDataURL("image/png")); } catch (e) {} }
      if (!saved && img && img.src) save(img.src);
      holder.remove();
    } catch (e) {
      /* Aakhri fallback: jo preview mein pehle se bana hai, wahi export karo */
      var box = el("qrBox");
      var pc = box ? box.querySelector("canvas") : null;
      var pi = box ? box.querySelector("img") : null;
      var url = "";
      if (pc) { try { url = pc.toDataURL("image/png"); } catch (err) { url = ""; } }
      if (!url && pi && pi.src) url = pi.src;
      if (url) save(url);
    }
    if (!saved) status.textContent = t("qr.toolong");
  });

  /* ---- Language switcher ---- */
  if (el("langSel")) el("langSel").addEventListener("change", function(){ applyLang(this.value); });
  window.__applyLang = applyLang;
  window.__detectLang = detectLang;
})();

;

window.__I18N = window.__I18N || {};
window.__I18N.ur = {
"doc.title":"دنیا بھر کے لیے مفت ای کامرس منافع کیلکولیٹر — Amazon FBA، Shopify، eBay، Walmart، Etsy، AliExpress، Alibaba اور Daraz | CKL Tools",
"js.profit":"منافع","js.perOrder":" فی آرڈر","js.perUnit":" فی یونٹ","js.afterReturns":" (واپسی کے بعد)","js.perMonth":" / مہینہ","js.copied":"✔ لنک کاپی ہو گیا!",
"lang.label":"زبان",
"music.btn":"موسیقی","sound.btn":"آواز",
"dash.h":"ڈیش بورڈ — جائزہ","dash.sub":"اس ویب سائٹ کے تمام ٹولز، سافٹ ویئر اور خدمات — ایک ہی ڈیش بورڈ پر۔ کسی بھی بار یا ٹول پر کلک کریں، سیدھا وہاں پہنچ جائیں۔",
"dash.k1":"مفت ٹولز","dash.k1s":"کیلکولیٹر · فائل · ویڈیو · ملکی ٹولز","dash.k2":"سیلر پلیٹ فارم","dash.k2s":"Shopify · Amazon · eBay · Daraz + مزید 4","dash.k3":"سافٹ ویئر لائیو ڈیمو","dash.k3s":"سیلون · ریستوراں · جم · سکول · ہسپتال","dash.k4":"زبانیں","dash.k4s":"انگریزی · اردو · عربی + مزید 6",
"dash.chart":"ہر کیٹیگری میں ٹولز","dash.note":"کسی بھی بار پر کلک کریں — سیدھا اس کیٹیگری کا صفحہ کھل جائے گا۔","dash.top":"سب سے زیادہ استعمال ہونے والے ٹولز",
"dash.c1":"منافع کیلکولیٹر","dash.c2":"فائل و امیج ٹولز","dash.c3":"ملکی ٹولز","dash.c4":"ویڈیو ٹولز","dash.c5":"سافٹ ویئر ڈیمو","dash.c6":"مصنوعات",
"dash.t1":"Shopify منافع کیلکولیٹر","dash.t1s":"پہلے منافع نکالیں، پھر بیچیں","dash.t2":"QR کوڈ جنریٹر","dash.t2s":"لنک، WhatsApp، دکان — PNG ڈاؤن لوڈ کے ساتھ","dash.t3":"کرنسی کنورٹر","dash.t3s":"12 کرنسیاں، فوراً حساب","dash.t4":"WhatsApp لنک جنریٹر","dash.t4s":"ایک کلک میں چیٹ لنک","dash.t5":"وائرل سب ٹائٹل اسٹوڈیو","dash.t5s":"ویڈیو پر وائرل اسٹائل کیپشنز",
"prod.phys.h":"فزیکل مصنوعات — دیسی گھی اور پنجیری","prod.phys.sub":"گھر کی بنی چیزیں — آرڈر WhatsApp پر کریں، قیمت، پیکنگ اور ڈیلیوری کی تفصیل چیٹ پر مل جائے گی۔",
"p8.thumb":"دیسی گھی","p8.h":"دیسی گھی","p8.desc":"گھر کے کھانوں کے لیے روایتی دیسی گھی — پراٹھے، دال اور روزمرہ کے کھانوں کے لیے۔ قیمت، پیکنگ سائز اور ڈیلیوری کی تفصیل WhatsApp پر۔","p8.l1":"بھرپور روایتی ذائقہ","p8.l2":"کھانا پکانے اور تلنے کے لیے","p8.l3":"آرڈر WhatsApp پر — ڈیلیوری کی تفصیل چیٹ پر","p8.m1":"کیٹیگری: کھانا",
"p9.thumb":"پنجیری","p9.h":"پنجیری","p9.desc":"پنجیری — میوہ جات، بیجوں اور خشک میووں کا روایتی پنجابی توانائی مکس۔ قیمت، پیکنگ اور ڈیلیوری کی تفصیل WhatsApp پر۔","p9.l1":"میوہ جات اور خشک میووں سے بنی","p9.l2":"روایتی پنجابی کھانا","p9.l3":"آرڈر WhatsApp پر — ڈیلیوری کی تفصیل چیٹ پر","p9.m1":"کیٹیگری: کھانا",
"prop.h":"کلائنٹ پروپوزل — ویب سائٹ اور سوشل میڈیا","prop.sub":"برطانیہ، امریکہ اور پاکستان کے کاروباروں کے لیے — ہمارا مکمل پروپوزل ایک ہی جگہ: ویب سائٹ بنانا (بزنس، آن لائن اسٹور اور کسٹم پیکیجز میں فل ایڈمن پینل کے ساتھ)، اور مکمل سوشل میڈیا ہینڈلنگ۔ یہ صفحہ کسی کو بھی بھیجیں — نیچے ہر پیکیج براہِ راست WhatsApp پر آرڈر ہو سکتا ہے۔",
"prop.audit":"مفت آڈٹ اور مشورہ — ہر کام کی شروعات مفت آڈٹ سے ہوتی ہے: پہلے ہم آپ کے کاروبار اور پیجز کا جائزہ لیتے ہیں، پھر ایمانداری سے صحیح پیکیج تجویز کرتے ہیں۔ ماہانہ SMM معاہدہ — کوئی لمبا لاک اِن نہیں۔",
"prop.web.h":"ویب سائٹ بنانا — پروپوزل","prop.smm.h":"سوشل میڈیا ہینڈلنگ — پروپوزل","prop.cta":"یہ پروپوزل WhatsApp پر حاصل کریں",
"prop.admin.h":"بزنس، آن لائن اسٹور اور کسٹم پیکیجز میں فل ایڈمن پینل شامل ہے","prop.admin.l1":"پیجز اور مواد — متن اور تصاویر خود بدلیں، ڈویلپر کی ضرورت نہیں","prop.admin.l2":"مصنوعات اور آرڈرز — اپنے اسٹور کا مکمل کنٹرول","prop.admin.l3":"صارفین اور گاہک — اکاؤنٹس اور رولز سنبھالیں","prop.admin.l4":"اینالیٹکس ڈیش بورڈ — فروخت، وزٹرز اور آمدنی ایک نظر میں","prop.admin.l5":"بکنگ اور انکوائریاں — تمام درخواستیں ایک ہی جگہ","prop.admin.l6":"سیٹنگز اور اسٹاف رسائی — ٹیم کو الگ الگ رسائی دیں",
"prop.inc.h":"ہر SMM پیکیج میں کیا شامل ہے","prop.inc.l1":"Starter: 1 پلیٹ فارم (Facebook یا Instagram) · ماہانہ 12 پوسٹس + 4 ریلز · اسٹوریز · WhatsApp سپورٹ — ماہانہ رپورٹ نہیں، ایڈز مینجمنٹ نہیں","prop.inc.l2":"Standard: 2–3 پلیٹ فارمز · ماہانہ 20 پوسٹس + 8 ریلز · اسٹوریز · ماہانہ کارکردگی رپورٹ · WhatsApp سپورٹ","prop.inc.l3":"Premium: تمام پلیٹ فارمز (Facebook، Instagram، TikTok اور LinkedIn) + YouTube چینل بنانا اور سنبھالنا · روزانہ پوسٹس + ریلز · ایڈز مینجمنٹ (ایڈ اسپینڈ الگ ہے) · ماہانہ کارکردگی رپورٹ · WhatsApp سپورٹ",
"prop.domain":"ڈومین الگ ہے اور اصل قیمت پر لی جاتی ہے۔ ہوسٹنگ Rs 499/ماہ (پاکستان) یا $10/ماہ (UK / USA) سے شروع ہوتی ہے۔ کسٹم ویب ایپ کی قیمت آپ کی ضرورت کے مطابق کوٹیشن کے بعد دی جاتی ہے۔",
"prop.adspend":"اشتہارات کا بجٹ آپ براہِ راست Facebook / Instagram کو دیتے ہیں — یہ ہماری ماہانہ فیس میں شامل نہیں۔ ہماری فیس میں مواد، پوسٹنگ، اشتہارات کی مینجمنٹ اور رپورٹنگ شامل ہے۔",
"hero.h1a":"CKL Tools —","hero.h1b":"ہر وہ ٹول جو ایک سیلر کو چاہیے۔","hero.h1c":"سب ایک ہی جگہ۔","hero.h1d":"","hero.h1e":"",
"hero.lead":"Shopify، Amazon، Daraz، eBay، Etsy اور مزید کے لیے مفت پرافٹ کیلکولیٹر — اس کے ساتھ کرنسی، EMI، QR اور WhatsApp ٹولز، فائل اور امیج ٹولز، بزنس سافٹ ویئر، SMM سروسز اور ویب سائٹ بنانا۔ سیلر کو جو کچھ چاہیے، مفت، ایک ہی جگہ۔",
"hero.cta1":"Shopify کیلکولیٹر","hero.cta2":"تمام پلیٹ فارم کیلکولیٹر","hero.cta3":"WhatsApp پر رابطہ کریں",
"hero.card.title":"اس ویب سائٹ سے کمائی کیسے ہوتی ہے؟",
"earn1.t":"مفت ٹولز ← روزانہ ٹریفک","earn1.d":"دنیا بھر کے بیچنے والے روزانہ کیلکولیٹر استعمال کرنے آتے ہیں — اور یہی ٹریفک آگے اشتہارات اور فروخت میں بدلتی ہے۔",
"earn2.t":"ڈیجیٹل مصنوعات ← براہ راست فروخت","earn2.d":"ایک بار بنی گائیڈ یا ٹیمپلیٹ بار بار بکتی ہے — نہ اسٹاک، نہ ڈیلیوری کا خرچ۔",
"earn3.t":"اشتہارات ← روزانہ کمائی","earn3.d":"جب لوگ روزانہ آئیں گے تو صفحے پر Google کے اشتہارات چلیں گے — ہر اشتہار دیکھنے اور کلک سے کمائی ہوگی۔",
"nav.currency":"کرنسی کنورٹر","nav.shopify":"Shopify / ای کامرس","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"EMI کیلکولیٹر","nav.walink":"WhatsApp لنک","nav.products":"مصنوعات","nav.about":"ہمارے بارے میں","nav.links":"ہمارے لنکس","nav.community":"کمیونٹی","nav.courses":"کورسز",
"tools.h":"مفت ای کامرس ٹولز — دنیا بھر کے لیے","tools.sub":"یہ تمام ٹولز اسی صفحے پر چلتے ہیں — نمبر لکھیں، جواب فوراً نیچے مل جائے گا۔ کچھ ڈاؤن لوڈ یا انسٹال نہیں کرنا۔ برطانیہ، امریکہ، پاکستان، متحدہ عرب امارات، سعودی عرب اور دنیا بھر کے بیچنے والوں کے لیے بنائے گئے ہیں۔",
"cur.tag":"دنیا بھر · 12 کرنسیاں","cur.h":"کرنسی کنورٹر — دنیا بھر","cur.desc":"PKR، USD، GBP، EUR، AED، SAR، INR، BDT، CAD، AUD، CNY اور TRY کے درمیان تبدیل کریں — فری لانسنگ، بین الاقوامی خریداری (Alibaba / AliExpress) اور آن لائن شاپنگ کے لیے۔",
"cur.amount":"رقم","cur.from":"اس سے","cur.to":"اس میں","cur.rate":"شرح",
"cur.note":"شرحیں لائیو ہیں — یہ صفحہ کھلنے پر open.er-api.com سے تازہ شرحیں آتی ہیں اور اوپر آخری اپڈیٹ کا وقت دکھتا ہے۔ اگر لائیو شرحیں لوڈ نہ ہو سکیں تو اشارتی فال بیک شرحیں استعمال ہوتی ہیں۔ کسی بھی لین دین سے پہلے اصل شرح اپنے بینک یا ایکسچینج سے تصدیق کریں۔",
"curname.USD":"USD — امریکی ڈالر","curname.PKR":"PKR — پاکستانی روپیہ","curname.GBP":"GBP — برطانوی پاؤنڈ","curname.EUR":"EUR — یورو","curname.AED":"AED — اماراتی درہم","curname.SAR":"SAR — سعودی ریال","curname.INR":"INR — بھارتی روپیہ","curname.BDT":"BDT — بنگلہ دیشی ٹکا","curname.CAD":"CAD — کینیڈین ڈالر","curname.AUD":"AUD — آسٹریلوی ڈالر","curname.CNY":"CNY — چینی یوان","curname.TRY":"TRY — ترک لیرا",
"emi.tag":"قرض / قسطیں","emi.h":"قرض / EMI کیلکولیٹر","emi.desc":"قرض لینے یا قسطوں پر چیز خریدنے سے پہلے ماہانہ قسط اور کل ادائیگی نکال لیں۔",
"emi.amount":"قرض کی رقم (PKR)","emi.rate":"سالانہ سود / منافع (%)","emi.months":"مدت (مہینے)","emi.total":"کل ادائیگی","emi.interest":"کل سود / منافع",
"wa.tag":"کاروبار کے لیے","wa.h":"WhatsApp لنک جنریٹر","wa.desc":"اپنا WhatsApp چیٹ لنک بنائیں — گاہک نمبر محفوظ کیے بغیر ایک کلک میں چیٹ شروع کر دے گا۔ لنک Facebook، Instagram اور TikTok بائیو میں لگائیں۔",
"wa.num":"WhatsApp نمبر (ملکی کوڈ کے ساتھ)","wa.msg":"پہلا پیغام (گاہک کی طرف سے بھیجا جائے گا)","wa.out":"آپ کا لنک","wa.copy":"لنک کاپی کریں","wa.test":"لنک ٹیسٹ کریں","nav.qr":"QR کوڈ","qr.tag":"مفت ٹول · ڈیجیٹل مصنوعات","qr.h":"QR کوڈ جنریٹر — کسی بھی چیز کے لیے","qr.desc":"کسی بھی چیز کا QR کوڈ بنائیں — ویب سائٹ یا دکان کا لنک، WhatsApp نمبر، YouTube ویڈیو، Facebook / Instagram پیج، دکان کی لوکیشن، ادائیگی کی تفصیل یا کوئی بھی متن۔ نیچے لکھیں، QR فوراً بن جائے گا — PNG ڈاؤن لوڈ کر کے پرنٹ کریں یا کہیں بھی شیئر کریں۔","qr.text":"متن، لنک یا نمبر — QR کھولنے پر کیا آئے؟","qr.size":"ڈاؤن لوڈ سائز","qr.dark":"QR کا رنگ","qr.light":"پس منظر کا رنگ","qr.download":"⬇ PNG ڈاؤن لوڈ کریں","qr.caption":"موبائل کیمرے سے اسکین کر کے ٹیسٹ کریں","qr.note":"QR کوڈ آپ کے براؤزر میں ہی بنتا ہے — آپ جو لکھتے ہیں وہ کہیں اپ لوڈ نہیں ہوتا۔ دکان کے کاؤنٹر، مینیو، فلائر اور پیکجنگ کے لیے 1024 سائز ڈاؤن لوڈ کریں تاکہ پرنٹ صاف آئے۔","qr.empty":"پہلے کچھ لکھیں — لنک، نمبر یا متن۔","qr.nolib":"QR لائبریری لوڈ نہیں ہو سکی — انٹرنیٹ چیک کر کے صفحہ دوبارہ لوڈ کریں۔","qr.toolong":"یہ متن ایک QR کوڈ کے لیے بہت لمبا ہے — مختصر کر کے دوبارہ کوشش کریں۔","p7.thumb":"QR کوڈز — کسی بھی چیز کے لیے","p7.h":"QR کوڈ جنریشن — کسٹم QR کوڈز","p7.desc":"سادہ QR نہیں چاہیے؟ اپنے کاروبار کے لیے کسٹم QR کوڈ بنوائیں — آپ کے رنگ، پرنٹ کے لیے تیار، مینیو، فلائر، پیکجنگ اور دکان کے کاؤنٹر کے لیے۔ یا اوپر والے جنریٹر سے عام QR مفت بنا لیں۔","p7.l1":"لنک، WhatsApp، YouTube، Facebook اور نقشے کے لیے QR","p7.l2":"آپ کی دکان / برانڈ سے ملتا رنگین QR","p7.l3":"ہائی ریزولوشن PNG — پرنٹ کے لیے تیار","p7.l4":"مینیو، فلائر، پیکجنگ اور کاؤنٹر کے لیے","p7.m1":"فارمیٹ: PNG (پرنٹ کے لیے تیار)","p7.try":"مفت جنریٹر آزمائیں",
"shop.h":"Shopify منافع کیلکولیٹر — مکمل ای کامرس کیلکولیٹر","shop.sub":"صرف Shopify نہیں — یہ مکمل ای کامرس منافع کیلکولیٹر ہے۔ ہول سیل پروڈکٹ لاگت، ڈیلیوری، پیکجنگ، اشتہارات، پلیٹ فارم فیس اور واپسی کا تناسب — ہر خرچ شامل کر کے اصل منافع، منافع مارجن % اور بریک ایون قیمت نکالیں۔ وائٹ لیبل / پرائیویٹ لیبل بیچنے والوں کے لیے برانڈنگ لاگت کا آپشن بھی ہے۔",
"shop.tag":"Shopify · WooCommerce · آپ کی اپنی ویب سائٹ","shop.h3":"Shopify / ای کامرس منافع کیلکولیٹر","shop.desc":"پروڈکٹ بیچنے سے پہلے اصل منافع نکالیں — واپسی کے نقصان کے ساتھ۔ تمام قیمتیں PKR میں ہیں؛ اپنے ملک کی کرنسی کے حساب سے نمبر بدلیں، حساب ویسا ہی رہے گا۔",
"shop.price":"فروخت قیمت (PKR)","shop.cost":"پروڈکٹ لاگت — ہول سیل قیمت (PKR)","shop.del":"ڈیلیوری لاگت (PKR)","shop.pack":"پیکجنگ لاگت (PKR)","shop.ad":"فی آرڈر اشتہار خرچ (PKR)","shop.fee":"پلیٹ فارم / ادائیگی فیس (%)","shop.ret":"واپسی کا تناسب (%)","shop.model":"فروخت کا ماڈل","shop.model.standard":"عام / ری سیلنگ","shop.model.white":"وائٹ لیبل","shop.model.private":"پرائیویٹ لیبل (اپنا برانڈ)","shop.model.oshi":"Oshi ڈراپ شپنگ (پاکستان)","shop.model.markaz":"Markaz ڈراپ شپنگ (پاکستان)","shop.model.hhc":"HHC ڈراپ شپنگ (پاکستان)","shop.label":"لیبل / برانڈنگ لاگت فی یونٹ (PKR)","shop.setup":"ایک بار کی سیٹ اپ / ڈیزائن لاگت (PKR)","shop.batch":"پہلا بیچ — کتنے یونٹ؟ (سیٹ اپ لاگت فی یونٹ تقسیم ہوگی)","shop.qty":"کتنی پروڈکٹس / آرڈرز؟","shop.qtyhint":"1 سے لامحدود تک — کل منافع نیچے آپ کی تعداد کے حساب سے دکھے گا۔","shop.procfee":"پروسیسنگ / COD فیس فی آرڈر (PKR)","shop.otherfee":"دیگر فیسیں اور ٹیکس فی آرڈر (PKR)","shop.retship":"واپسی کی شپنگ فی واپس شدہ آرڈر (PKR)","shop.rethandle":"واپسی کی ہینڈلنگ فی واپس شدہ پروڈکٹ (PKR)","shop.payoutpct":"پے آؤٹ / بینک کٹوتی (منافع کا ٪)","shop.suppnote":"سپلائر پری سیٹ: ماڈل چنتے ہی فیسیں بھر جاتی ہیں — ہر نمبر اپنے اصل ریٹ کے حساب سے بدل سکتے ہیں۔ Markaz اور Oshi کے ریٹس 12 دسمبر 2026 کو سیلر اکاؤنٹس سے کنفرم کیے گئے ہیں۔ Markaz: ڈیلیوری Rs 99، کوئی COD فیس نہیں، ڈیلیوری فیل ہونے پر Rs 99 کٹتا ہے، اور Easypaisa/JazzCash پر پے آؤٹ میں منافع کا 6٪ کٹتا ہے (بینک/ٹرانزیکشن فیس)۔ Oshi: ڈیلیوری Rs 180 (اسٹینڈرڈ 1 کلو تک؛ TCS Rs 250)، پروسیسنگ پروڈکٹ لاگت کا 5٪ (کم از کم Rs 30)، COD ٹیکس COD رقم کا 4٪ (2٪ WHT + 2٪ SST)، واپسی = ڈیلیوری + پروسیسنگ — پروسیسنگ، ٹیکس اور واپسی قیمت/لاگت کے ساتھ خود بدلتے رہتے ہیں جب تک آپ خود نہ بدلیں۔ HHC: ڈیلیوری ہول سیل کے حساب سے (Rs 1,800 تک: 180؛ 1,800–5,000: 10٪؛ 5,000 سے زیادہ: 5٪) + پیکنگ 30، واپسی نئے صارفین کے لیے 300 سے شروع (لیول کے حساب سے کم ہوتی ہے) — HHC کے ریٹس ابھی کنفرم نہیں، براہ کرم کنفرم کریں۔ ڈراپ شپنگ میں پیکجنگ اور لیبل سپلائر کرتا ہے — اس لیے پیکجنگ 0 ہے (HHC کی Rs 30 پیکنگ اس کی فلفلمنٹ چارج ہے)۔",
"shop.totalcost":"فی آرڈر کل لاگت (قیمت کے بغیر)","shop.unitprofit":"فی پروڈکٹ منافع — اگر ڈیلیور ہو جائے","shop.be":"بریک ایون قیمت (واپسی کے ساتھ)","shop.retloss":"ہر واپس شدہ آرڈر پر نقصان (ڈیلیوری + پیکجنگ + اشتہار + واپسی چارجز)","shop.retperorder":"متوقع واپسی نقصان فی آرڈر","shop.total":"کل متوقع منافع — تمام آرڈرز","shop.totalret":"کل واپسی نقصان — تمام آرڈرز","shop.breakdown":"لاگت کی تفصیل — فی آرڈر","shop.p100":"متوقع منافع — 100 آرڈرز پر","res.margin":"منافع مارجن","res.net":"آپ کو ملنے والی رقم (فیس کے بعد)",
"shop.note":"واپسی کا تناسب کیسے کام کرتا ہے: واپس شدہ آرڈر پر پروڈکٹ واپس آ جاتی ہے (اور دوبارہ بک سکتی ہے)، لیکن ڈیلیوری، پیکجنگ اور اشتہار کا پیسہ ضائع ہو جاتا ہے — اس لیے متوقع منافع = کامیاب آرڈرز کا منافع − واپسیوں کی ڈوبی لاگت۔ ڈراپ شپنگ (Oshi / Markaz / HHC) میں واپسی پر واپسی شپنگ + ہینڈلنگ بھی لگتی ہے، اور پیکجنگ / لیبل کی لاگت صفر ہے کیونکہ سپلائر پیک کر کے بھیجتا ہے۔ ڈیلیوری بطور ڈیفالٹ PKR 275 (عام حد 250–300) اور پیکجنگ PKR 100 رکھی ہے — اپنے اصل خرچوں کے حساب سے بدلیں۔ وائٹ / پرائیویٹ لیبل پر لیبل لاگت اور سیٹ اپ لاگت (فی یونٹ تقسیم) آپ کے خرچوں میں شامل ہو جاتی ہے۔ 'کتنی پروڈکٹس / آرڈرز؟' میں اپنی تعداد لکھیں — منافع فی پروڈکٹ اور کل دونوں دکھے گا۔",
"plat.h":"پلیٹ فارم منافع کیلکولیٹر — Amazon، eBay، Walmart، Etsy، AliExpress، Alibaba، Daraz","plat.sub":"ہر پلیٹ فارم کا اپنا فیس ڈھانچہ ہوتا ہے — ریفرل فیس، تکمیل (FBA / WFS)، شپنگ اور پروسیسنگ۔ نیچے ہر کیلکولیٹر میں اس پلیٹ فارم کی عام فیسیں پہلے سے لگی ہیں؛ فیسیں کیٹیگری کے حساب سے بدلتی ہیں، اس لیے % فیلڈز آپ خود بھی بدل سکتے ہیں۔ USD والے کیلکولیٹر امریکہ / برطانیہ / بین الاقوامی فروخت کے لیے ہیں، Daraz PKR میں ہے۔",
"am.tag":"امریکہ · برطانیہ · دنیا بھر","am.h":"Amazon FBA منافع کیلکولیٹر","am.desc":"ریفرل فیس + FBA تکمیل فیس کے بعد اصل منافع — Amazon پر بیچنے سے پہلے لازمی چیک کریں۔",
"am.ref":"ریفرل فیس (%)","am.fba":"FBA تکمیل فیس (USD)","am.shipin":"Amazon تک ان باؤنڈ شپنگ (USD / یونٹ)","am.other":"اشتہارات + اسٹوریج + دیگر (USD)","am.fees":"Amazon کی کل فیسیں (ریفرل + FBA)","am.qty":"کتنے یونٹ؟","am.qtyhint":"1 سے لامحدود تک — کل منافع نیچے آپ کی تعداد کے حساب سے دکھے گا۔","am.retperunit":"متوقع واپسی نقصان فی یونٹ","am.total":"کل متوقع منافع — تمام یونٹ","am.totalret":"کل واپسی نقصان — تمام یونٹ",
"am.note":"ریفرل فیس زیادہ تر کیٹیگریز میں 8–15% ہوتی ہے؛ FBA فیس سائز اور وزن پر منحصر ہے — اپنی کیٹیگری کی اصل فیسیں Seller Central سے تصدیق کریں۔",
"f.priceUSD":"فروخت قیمت (USD)","f.costUSD":"پروڈکٹ لاگت (USD)",
"eb.h":"eBay منافع کیلکولیٹر","eb.desc":"eBay کی فائنل ویلیو فیس اور شپنگ کے بعد کتنا بچے گا — پہلے ہی نکال لیں۔",
"eb.price":"فروخت قیمت + خریدار شپنگ (USD)","eb.fee":"فائنل ویلیو فیس (%)","eb.fixed":"فی آرڈر فکسڈ فیس (USD)","eb.ship":"آپ کی شپنگ لاگت (USD)","eb.other":"اشتہارات (Promoted Listings) + دیگر (USD)","eb.fees":"eBay کی کل فیسیں",
"eb.note":"فائنل ویلیو فیس زیادہ تر کیٹیگریز میں تقریباً 13.25% + $0.30–0.40 فکسڈ ہوتی ہے اور پروڈکٹ قیمت + شپنگ دونوں پر لگتی ہے — اپنی کیٹیگری کے لیے eBay فیس ٹیبل چیک کریں۔",
"wm.tag":"امریکی مارکیٹ پلیس","wm.h":"Walmart منافع کیلکولیٹر","wm.desc":"Walmart Marketplace ریفرل فیس اور WFS (Walmart Fulfillment Services) کے ساتھ منافع کا حساب۔",
"wm.wfs":"WFS تکمیل / شپنگ (USD)","wm.shipin":"ان باؤنڈ شپنگ (USD / یونٹ)","wm.other":"اشتہارات + دیگر (USD)","wm.fees":"Walmart کی کل فیسیں (ریفرل + WFS)",
"wm.note":"ریفرل فیس کیٹیگری کے حساب سے 6–15% تک ہوتی ہے؛ WFS فیس سائز/وزن پر منحصر ہے۔ خود شپ کریں تو WFS کی جگہ اپنی شپنگ لاگت لکھیں۔",
"et.tag":"ہاتھ کی بنی · ڈیجیٹل · دنیا بھر","et.h":"Etsy فیس اور منافع کیلکولیٹر","et.desc":"Etsy کی ٹرانزیکشن فیس، ادائیگی پروسیسنگ اور لسٹنگ فیس کے بعد اصل منافع۔",
"et.cost":"پروڈکٹ / مواد لاگت (USD)","et.shipcharged":"خریدار سے لی گئی شپنگ (USD)","et.shipcost":"آپ کی اصل شپنگ لاگت (USD)","et.other":"پیکجنگ + دیگر (USD)","et.ads":"فی آرڈر Etsy اشتہارات (USD)","et.fees":"Etsy کی کل فیسیں (6.5% ٹرانزیکشن + 3% + $0.25 پروسیسنگ + $0.20 لسٹنگ)",
"et.note":"Etsy فیسیں قیمت + خریدار شپنگ دونوں پر لگتی ہیں۔ کچھ ممالک میں الگ ریگولیٹری فیس بھی لگتی ہے — اپنے Etsy Payments اکاؤنٹ سے تصدیق کریں۔",
"ae.tag":"ڈراپ شپنگ · دنیا بھر","ae.h":"AliExpress منافع کیلکولیٹر","ae.desc":"AliExpress سے خریداری / ڈراپ شپنگ کرنے والوں کے لیے — پلیٹ فارم کمیشن اور شپنگ کے ساتھ مارجن چیک کریں۔",
"ae.price":"آپ کی فروخت قیمت (USD)","ae.cost":"AliExpress پروڈکٹ لاگت (USD)","ae.ship":"شپنگ لاگت (USD)","ae.comm":"پلیٹ فارم کمیشن (%)","ae.pay":"ادائیگی فیس (%)","ae.other":"فی آرڈر اشتہارات + دیگر (USD)","ae.fees":"کل فیسیں (کمیشن + ادائیگی)",
"ae.note":"AliExpress بیچنے والے کا کمیشن کیٹیگری کے حساب سے عام طور پر 5–10% ہوتا ہے۔ ڈراپ شپنگ میں کمیشن کو اپنے اسٹور (مثلاً Shopify) کی فیس سے بدل دیں — طریقہ ویسا ہی ہے۔",
"ab.tag":"B2B · تھوک خریداری","ab.h":"Alibaba منافع کیلکولیٹر (فی یونٹ)","ab.desc":"Alibaba سے تھوک / بڑی مقدار میں خرید کر بیچنے والوں کے لیے — فی یونٹ لینڈڈ لاگت اور مارجن، فریٹ اور کسٹم کے ساتھ۔",
"ab.resale":"فی یونٹ دوبارہ فروخت قیمت (USD)","ab.unit":"Alibaba یونٹ قیمت (USD)","ab.freight":"فی یونٹ بین الاقوامی فریٹ (USD)","ab.customs":"کسٹم / ڈیوٹی (%)","ab.fee":"پلیٹ فارم / Trade Assurance فیس (%)","ab.local":"فی یونٹ مقامی ڈیلیوری + پیکجنگ (USD)","ab.qty":"آرڈر مقدار (یونٹ) — کل منافع کے لیے","ab.landed":"فی یونٹ لینڈڈ لاگت (تمام خرچے شامل)","ab.total":"کل منافع — پوری مقدار پر",
"ab.note":"Alibaba پر اصل لاگت یونٹ قیمت + فریٹ + کسٹم ہوتی ہے؛ سپلائر فیسیں اور Trade Assurance چارجز آرڈر کے حساب سے بدلتے ہیں — کوٹیشن فائنل کرنے سے پہلے سپلائر سے پوری لینڈڈ لاگت تصدیق کریں۔ MOQ (کم از کم آرڈر مقدار) ہر سپلائر کی الگ ہوتی ہے۔",
"dz.tag":"پاکستان · جنوبی ایشیا","dz.h":"Daraz فیس اور منافع کیلکولیٹر","dz.desc":"Daraz کمیشن اور فیسوں کے بعد آپ کے ہاتھ میں کتنا آئے گا اور منافع کتنا بچے گا — پہلے ہی جان لیں۔",
"dz.price":"پروڈکٹ قیمت (PKR)","dz.cost":"آپ کی لاگت (PKR)","dz.comm":"Daraz کمیشن (%)","dz.ship":"شپنگ جو آپ دیں گے (PKR)","dz.pack":"پیکجنگ (PKR)","dz.fees":"Daraz کی کل فیسیں",
"dz.note":"کمیشن کیٹیگری کے حساب سے بدلتا ہے — اپنی کیٹیگری کا اصل % Daraz Seller Center سے دیکھ کر یہاں لکھیں۔",
"prod.h":"ڈیجیٹل مصنوعات","prod.sub":"تیار گائیڈز اور ٹیمپلیٹس — ایک بار خریدیں، ہمیشہ استعمال کریں۔ آرڈر WhatsApp پر ہوتا ہے: ادائیگی کی تصدیق ہوتے ہی فائل آپ کے WhatsApp پر بھیج دی جاتی ہے — پاکستان ہو یا دنیا میں کہیں بھی۔ قیمت پروڈکٹ کارڈ پر لکھی ہے — ہر پروڈکٹ کے ساتھ CKL کی رہنمائی بھی ملتی ہے۔",
"order.btn":"WhatsApp پر آرڈر کریں","price.note":"قیمت WhatsApp پر","pill.delivery":"ڈیلیوری: WhatsApp",
"p1.thumb":"Canva ٹیمپلیٹس پیک","p1.h":"Canva ٹیمپلیٹس پیک — سوشل میڈیا","p1.desc":"کاروباری پوسٹس، سیل بینرز اور کارڈز کے تیار ٹیمپلیٹس — صرف متن اور تصویر بدلیں، پوسٹ تیار۔",
"p1.l1":"Facebook / Instagram پوسٹ ٹیمپلیٹس","p1.l2":"سیل اور آفر بینر ڈیزائن","p1.l3":"بزنس کارڈ اور پرائس لسٹ لے آؤٹ","p1.l4":"Canva میں براہ راست ترمیم — کوئی سافٹ ویئر نہیں چاہیے","p1.m1":"فارمیٹ: Canva لنکس","p1.m3":"اردو + انگریزی متن",
"p2.thumb":"Shopify اسٹور چیک لسٹ","p2.h":"Shopify اسٹور چیک لسٹ — مرحلہ وار","p2.desc":"صفر سے لائیو اسٹور تک کی مکمل چیک لسٹ — اکاؤنٹ، تھیم، مصنوعات، ادائیگی اور ڈیلیوری؛ ایک بھی مرحلہ نہیں چھوٹے گا۔",
"p2.l1":"اسٹور سیٹ اپ کے تمام مراحل، ترتیب کے ساتھ","p2.l2":"ادائیگی اور COD سیٹنگز کی رہنمائی","p2.l3":"پروڈکٹ پیج لکھنے کا فارمولا","p2.l4":"پہلے آرڈر تک کا لانچ پلان","p2.m1":"فارمیٹ: PDF گائیڈ","p2.m3":"ابتدائی افراد کے لیے موزوں",
"p3.thumb":"Daraz سیلر گائیڈ","p3.h":"Daraz سیلر گائیڈ — ای بک","p3.desc":"Daraz پر بیچنے والے بننے سے پہلی فروخت تک — اکاؤنٹ، لسٹنگ، فیسیں، مہمات اور رینکنگ کا مکمل طریقہ۔",
"p3.l1":"سیلر اکاؤنٹ بنانے کا مکمل طریقہ","p3.l2":"ایسی لسٹنگ لکھنا جو تلاش میں آئے","p3.l3":"فیسیں اور منافع واضح سمجھایا گیا","p3.l4":"سیل مہمات میں شامل ہونے کی گائیڈ","p3.m1":"فارمیٹ: PDF ای بک","p3.m3":"رومن اردو",
"p4.thumb":"فری لانسنگ اسٹارٹر پیک","p4.h":"فری لانسنگ اسٹارٹر پیک","p4.desc":"Fiverr اور Upwork پر شروعات کے لیے تیار فائلیں — تجاویز، گگ تفصیل اور کلائنٹ پیغامات؛ کاپی پیسٹ کر کے استعمال کریں۔",
"p4.l1":"جیتنے والی تجاویز کے ٹیمپلیٹس","p4.l2":"گگ عنوان اور تفصیل کے نمونے","p4.l3":"کلائنٹ گفتگو کے لیے تیار جوابات","p4.l4":"پروفائل لکھنے کی مرحلہ وار گائیڈ","p4.m1":"فارمیٹ: Docs + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFTs — ڈیجیٹل کلیکٹیبلز","p5.h":"NFTs — ڈیجیٹل آرٹ اور کلیکٹیبلز","p5.desc":"CKL کا اپنا NFT مجموعہ — منفرد ڈیجیٹل آرٹ اور کلیکٹیبل ٹکڑے۔ قیمتیں مجموعے کے آغاز پر بتائی جائیں گی۔",
"p5.l1":"منفرد ڈیجیٹل آرٹ ٹکڑے","p5.l2":"محدود کلیکٹیبل ایڈیشنز","p5.l3":"قیمتیں آغاز پر بتائی جائیں گی","p5.m1":"کیٹیگری: NFTs / ڈیجیٹل آرٹ","p5.m2":"حیثیت: جلد آ رہا ہے",
"p6.thumb":"Shopify تھیمز — 40 اوریجنل ڈارک تھیمز","p6.h":"Shopify تھیمز — 40 اوریجنل ڈارک تھیمز","p6.desc":"CKL کے اپنے اوریجنل Shopify اسٹور تھیمز — 40 ڈارک، جدید ڈیزائن، اسی صفحے پر لائیو پری ویو کے ساتھ۔ ابھی پری آرڈر کریں؛ انسٹال کرنے والی Liquid فائلیں لائیو اسٹور ٹیسٹ (11 دسمبر 2026) کے بعد ملیں گی۔",
"p6.l1":"40 اوریجنل ڈارک اسٹور ڈیزائن","p6.l2":"موبائل دوست، تیز لوڈنگ","p6.l3":"کسی بھی Shopify اسٹور پر آسان انسٹال","p6.l4":"پری آرڈر: $39–$59 فی تھیم · $199 مکمل بنڈل","p6.m1":"فارمیٹ: Shopify تھیم فائلیں","p6.m2":"حالت: پری آرڈر — $39–$59 فی تھیم، $199 بنڈل",
"soon.note":"جلد آ رہا ہے",
"prod.note":"نیچے دی گئی تمام پروڈکٹس ڈیجیٹل ڈاؤن لوڈ ہیں — ایک بار خریدیں، فوراً ڈاؤن لوڈ کریں، اور ہمیشہ استعمال کریں۔",
"earn.h":"اس ویب سائٹ سے پیسے کیسے کمائے جاتے ہیں؟","earn.sub":"یہ ویب سائٹ بالکل مفت ٹولز دیتی ہے — اور کمائی ان تین طریقوں سے ہوتی ہے:",
"e1.h":"1. مفت ٹولز لوگوں کو لاتے ہیں","e1.p":"کرنسی کنورٹر اور منافع کیلکولیٹر جیسے ٹولز روزمرہ کی ضرورت ہیں — دنیا بھر کے بیچنے والے روزانہ انہیں استعمال کرنے اس صفحے پر آتے ہیں، اور یہی ٹریفک اس ویب سائٹ کی بنیاد ہے۔",
"e2.h":"2. اشتہارات سے کمائی","e2.p":"جب لوگ روزانہ آئیں گے تو صفحے پر Google کے اشتہارات چلیں گے — جتنے زیادہ زائرین، اتنی زیادہ اشتہاری کمائی۔ زائرین کو کچھ ادا نہیں کرنا پڑتا۔",
"e3.h":"3. ڈیجیٹل مصنوعات کی فروخت","e3.p":"اوپر والی گائیڈز اور ٹیمپلیٹس WhatsApp پر آرڈر ہوتے ہیں — ایک بار بنی پروڈکٹ بار بار بکتی ہے، نہ اسٹاک کا خرچ، نہ ڈیلیوری کا۔ یہ براہ راست فروخت کی کمائی ہے۔",
"comm.h":"CKL ای کامرس کمیونٹی میں شامل ہوں","comm.p":"پاکستان کی ای کامرس کمیونٹی — Shopify، Daraz، Amazon، TikTok Shop اور فری لانسنگ سیکھنے اور آگے بڑھنے والوں کا گروپ۔ بیچنے والے اپنے تجربات، جیتنے والی مصنوعات اور مسائل شیئر کرتے ہیں — اور CKL ٹیم رہنمائی دیتی ہے۔ شامل ہونا بالکل مفت ہے: WhatsApp پر پیغام بھیجیں، آپ کو کمیونٹی میں شامل کر دیا جائے گا۔",
"comm.k1t":"روزانہ ٹپس اور اپڈیٹس","comm.k1d":"پلیٹ فارم فیسیں، پالیسیاں اور نئے طریقے — سب سے پہلے جانیں۔","comm.k2t":"بیچنے والوں سے سیکھیں","comm.k2d":"اصل بیچنے والوں کا تجربہ — کیا بکتا ہے، کیا نہیں، اور کیوں۔","comm.k3t":"سوالات پوچھیں","comm.k3d":"اسٹور، اشتہارات یا پروڈکٹ کا مسئلہ ہو — کمیونٹی اور CKL ٹیم جواب دیتی ہے۔","comm.btn1":"WhatsApp پر شامل ہوں — +92 310 4430089 (Normal WhatsApp)",
"about.h":"CKL E-Com Solution کے بارے میں","about.sub":"ہم کون ہیں، کیا کرتے ہیں، اور ہمیں کہاں تلاش کریں۔",
"about.who.h":"ہم کون ہیں","about.p1":"CKL E-Com Solution چکوال، پاکستان میں قائم ایک ای کامرس ایجنسی اور تربیتی ادارہ ہے۔ ہم لوگوں کو اپنا آن لائن کاروبار شروع کرنے اور بڑھانے میں مدد دیتے ہیں — اسٹور بنانے سے لے کر اس کی مارکیٹنگ اور اکاؤنٹس سنبھالنے تک — اور یہی مہارتیں عملی، ہاتھوں سے سیکھنے والے کورسز میں سکھاتے ہیں۔",
"about.p2":"ایجنسی خدمات کے ساتھ ساتھ ہمارا ادارہ Digital Marketing، Social Media Marketing، Shopify، Daraz، Canva Designing اور Freelancing کے کورسز کرواتا ہے تاکہ طلبہ حقیقی، روزگار کے قابل مہارتوں کے ساتھ آن لائن کما سکیں۔ اس ویب سائٹ کے مفت کیلکولیٹر اور ڈیجیٹل مصنوعات اسی مشن کا حصہ ہیں: ای کامرس کو ہر کسی کے لیے آسان بنانا، پاکستان میں اور دنیا بھر میں۔",
"about.courses.h":"ہمارے کورسز","course.dm":"ڈیجیٹل مارکیٹنگ","course.smm":"سوشل میڈیا مارکیٹنگ","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Canva ڈیزائننگ","course.freelancing":"فری لانسنگ",
"about.plat.h":"بڑے پلیٹ فارم جن پر ہم کام کرتے ہیں","about.loc.h":"ہماری لوکیشن","about.loc.name":"CKL E-Com Solution — دفتر","about.loc.addr":"تلہ گنگ روڈ، کناف بیکرز کے قریب، چکوال، پاکستان","about.loc.maps":"📍 Google Maps لائیو لوکیشن جلد آ رہی ہے۔",
"links.h":"ہمارے لنکس — CKL کو ہر جگہ فالو کریں","links.sub":"ہمارے YouTube چینلز، TikTok، LinkedIn، Facebook پیج اور بلاگز — روزانہ ای کامرس ٹپس، ویڈیوز اور مضامین کے لیے ہمیں ہر جگہ فالو کریں۔",
"lk.linkedin.d":"اسامہ ظہور — CKL E-Com Solution، پیشہ ورانہ پروفائل","lk.ytckl.d":"کورس ویڈیوز، طلبہ کی کہانیاں اور ای کامرس اسباق","lk.ytdl.d":"60 سیکنڈ میں مالی اسباق — امریکی سامعین کے لیے پیسے کی ٹپس","lk.tiktok.d":"روزانہ مختصر ویڈیوز — ڈیجیٹل مارکیٹنگ اور ای کامرس ٹپس","lk.fb.d":"ہمارا سرکاری Facebook پیج — پوسٹس، ویڈیوز اور کورس اپڈیٹس","lk.blog1.d":"Dollar Lab چینل کے پیسے اور مالیات پر مضامین","lk.blog2.d":"دبئی انٹیریئر، فرنیچر اور گھڑیاں — مضامین اور منتخب چیزیں",
"courses.h":"ہمارے کورسز — داخلے جاری ہیں","courses.p":"ہمارے کورسز چل رہے ہیں — ڈیجیٹل مارکیٹنگ، سوشل میڈیا مارکیٹنگ، Shopify، Daraz، Canva ڈیزائننگ اور فری لانسنگ۔ داخلے کے لیے WhatsApp پر رابطہ کریں: +92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"چکوال، پاکستان سے، دنیا بھر کے بیچنے والوں کے لیے — عملی ای کامرس تربیت اور مفت ٹولز کے ساتھ اپنا آن لائن کاروبار شروع کریں۔",
"f.quick.h":"فوری لنکس","f.tools.h":"ٹولز","f.services.h":"خدمات","f.shopify":"Shopify منافع کیلکولیٹر","f.community":"CKL ای کامرس کمیونٹی میں شامل ہوں","f.contact.h":"رابطہ","f.addr":"تلہ گنگ روڈ، کناف بیکرز کے قریب، چکوال، پاکستان","f.timing":"اوقات: دوپہر 1:00 – 3:00 (پیر – ہفتہ، اتوار بند)"
};

;

/* Urdu body-text dictionary — un hisson ke liye jahan data-i18n nahi laga
   (SMM, Website Building, Software, Countries, Video Tools, File Tools,
   home ke category cards waghera). applyLang("ur") in text nodes ko is
   dictionary se badal deti hai; English wapas chunne par asal text
   restore ho jata hai. Is ke saath woh data-i18n keys bhi mukammal ki
   gayi hain jo Urdu dictionary mein missing thin. */
if (window.__I18N && window.__I18N.ur) {
  var __urMissing = {
    "nav.profit": "منافع کیلکولیٹر",
    "nav.money": "کرنسی و EMI",
    "nav.generators": "جنریٹرز",
    "groupnav.money.small": "کرنسی کنورٹر · EMI کیلکولیٹر",
    "groupnav.gen.small": "WhatsApp لنک جنریٹر · QR کوڈ جنریٹر",
    "profit.h": "منافع کیلکولیٹر",
    "profit.sub": "یہاں سے شروع کریں — بیچنے سے پہلے اپنا اصل منافع نکالیں۔ ہر پلیٹ فارم ترتیب سے: پہلے Shopify، پھر Amazon، eBay، Walmart، Etsy، AliExpress، Alibaba اور Daraz۔ ہر کیلکولیٹر میں اس پلیٹ فارم کی عام فیسیں پہلے سے شامل ہیں؛ فیسیں کیٹیگری کے حساب سے بدلتی ہیں، اس لیے % فیلڈز آپ خود بھی بدل سکتے ہیں۔",
    "money.h": "کرنسی کنورٹر و EMI کیلکولیٹر",
    "money.sub": "منافع کیلکولیٹرز کے بعد: سورسنگ، فری لانسنگ اور خریداری کے لیے 12 کرنسیوں کے درمیان رقم بدلیں — اور عزم کرنے سے پہلے قرض یا قسط کی رقم نکال لیں۔",
    "gen.h": "جنریٹرز",
    "gen.sub": "ٹولز میں آخری: اپنے کاروبار کے لیے WhatsApp چیٹ لنک بنائیں، اور کسی بھی چیز کا QR کوڈ — لنک، نمبر، پیج یا لوکیشن۔",
    "qr.saved": "✔ PNG ڈاؤن لوڈ ہو گیا — اپنے ڈاؤن لوڈز فولڈر میں دیکھیں۔"
  };
  for (var __k in __urMissing) { if (window.__I18N.ur[__k] == null) window.__I18N.ur[__k] = __urMissing[__k]; }
}

/* Roman Urdu (Pakistan) mode — English body text ko Roman Urdu mein badalta hai.
   English mode hamesha proper English rehta hai; ye dictionary sirf tab lagti hai
   jab visitor khud "Roman Urdu (Pakistan)" chune. */
window.__ROMAN_TEXT = {"↗ Urdu also included": "↗ Urdu bhi shamil hai", "All 48 of 48 tools are completely free — no sign-up, no card. A monthly plan applies only after the business software live demo.": "48 mein se 48 tools bilkul free hain — koi sign-up nahi, koi card nahi. Sirf business software ke live demo ke baad monthly plan lagta hai.", "PDF Tools · Image Tools · Text Tools · Generators — Merge, Compress, Background Remover, Invoice, QR and much more": "PDF Tools · Image Tools · Text Tools · Generators — Merge, Compress, Background Remover, Invoice, QR aur bohat kuchh", "72 viral hooks · Trending Topic Checker · Competitor Ad Explorer (Meta Ad Library) · Competitor Watchlist — for sellers and creators, with free preview": "72 viral hooks · Trending Topic Checker · Competitor Ad Explorer (Meta Ad Library) · Competitor Watchlist — sellers aur creators ke liye, free preview ke saath", "Flat rate — installment plans (interest on the full amount, for the full term)": "Flat rate — installment plans (interest poori rakam par, poori muddat)", "📑 PDF Merge — Combine Multiple PDFs Into One": "📑 PDF Merge — Kai PDF Ek Banayein", "Reduce its size by re-saving the PDF — works best on scanned and heavy PDFs.": "PDF ko dobara save karke us ka size kam karein — scanned aur bhari PDFs par sab se zyada asar hota hai.", "Extract only the pages you need from a PDF — for example": "PDF mein se sirf wohi pages nikalein jo chahiyein — maslan", "Convert photos into a PDF — for documents, assignments and product catalogs.": "Photos ko ek PDF mein badlein — documents, assignments aur product catalogs ke liye.", "Turn every PDF page into a PNG image — for sending on WhatsApp or printing.": "PDF ke har page ko PNG image banayein — WhatsApp par bhejne ya print ke liye.", "Works best on a plain / white / solid background": "Plain / white / solid background par sab se best kaam karta hai", "Remove Background": "Background Hatayein", "Choose Image": "Image chunein", "Change image format — PNG to JPG (smaller size) or JPG to PNG.": "Image ka format badlein — PNG se JPG (chhota size) ya JPG se PNG.", "Type Roman Urdu and it will convert to Urdu script — for captions, posts and messages. Common words convert accurately.": "Roman Urdu likhein, Urdu script mein badal jayega — captions, posts aur messages ke liye. Aam alfaaz bilkul durust badalte hain.", "Copy Urdu Text": "Urdu Text Copy Karein", "Skills (comma separated)": "Skills (comma se alag)", "Calculate exact age from date of birth — with years, months and days. For forms and ID.": "Date of birth se exact umar nikalein — saal, mahine aur din ke saath. Forms aur ID ke liye.", "do it — for freelancers and shopkeepers. Every currency (PKR, USD, GBP, EUR, AED, SAR, INR, BDT, CNY, JPY) and every country's tax / VAT option is included. Write each line like this:": "karein — freelancers aur dukandaron ke liye. Har currency (PKR, USD, GBP, EUR, AED, SAR, INR, BDT, CNY, JPY) aur har mulk ka tax / VAT option shamil hai. Har line is tarah likhein:", "Client name": "Client ka naam", "There is no single EU VAT rate — each country has its own rate (from Luxembourg 17% to Hungary 27%), so select the country. Pakistan's standard GST is 18%. JPY has no decimals — amounts are rounded automatically. All calculations happen in the browser — data goes nowhere.": "EU VAT ka koi aik rate nahi hota — har mulk ka apna rate hai (Luxembourg 17% se Hungary 27% tak), is liye mulk select karein. Pakistan ka standard GST 18% hai. JPY mein decimals nahi hote — rakamain khud round ho jati hain. Sab hisaab browser mein hota hai — data kahin nahi jata.", "Free tools for sellers and creators — all run 100% in your browser. No file is uploaded to any server, no API key, no sign-up. USD is the default; options for every country including Pakistan are available in every tool. (Background Remover is above in Image Tools, and Invoice Generator is in Generators — you'll find both there.)": "Sellers aur creators ke free tools — sab 100% aap ke browser mein chalte hain. Koi file kisi server par upload nahi hoti, koi API key nahi, koi sign-up nahi. USD default hai; Pakistan samet har mulk ke options har tool mein maujood hain. (Background Remover upar Image Tools mein hai, aur Invoice Generator Generators mein — dono wahin se milein ge.)", "Honest truth: this is browser-based enhancement, not AI upscale": "Saaf sach: ye browser-based enhancement hai, AI upscale nahi", "Upscale": "Upscale Karein", "Create Description": "Description Banayein", "Your keyword (optional)": "Apna keyword (optional)", "💡 Best posting time (general guidance): post at 7–9 in the morning or 6–9 in the evening according to your audience's country time — your own Insights will tell you the actual best time.": "💡 Best posting time (aam hidayat): apne audience ke mulk ke waqt ke mutabiq subah 7–9 ya shaam 6–9 baje post karein — asal best time aap ke apne Insights batayenge.", "— video processing happens on your phone / computer itself. (Only in the mic-based \"Live Captions by Speaking\" does voice go to the browser's speech service — details are written below there.)": "— video ki processing aap ke phone / computer par hi hoti hai. (Sirf mic wale \"Bol Kar Live Captions\" mein awaz browser ki speech service ko jati hai — us ki tafseel wahan neeche likhi hai.)", "Write or Speak the Script": "Script Likhein Ya Bolein", "Bold pop captions, karaoke word-highlight, Urdu Nastaliq — the style that works in viral videos. Captions are placed by dividing the script into equal parts across the video length (or estimated length); you can also change each caption's timing and text later.": "Bold pop captions, karaoke word-highlight, Urdu Nastaliq — jo style viral videos mein chalta hai. Captions script ko barabar hisson mein baant kar video ki lambai (ya andaza lambai) par rakhe jate hain; har caption ki timing aur text aap baad mein bhi badal sakte hain.", "1 · Choose your video / audio (MP4, MOV, MP3 — file stays in the browser)": "1 · Apni video / audio chunein (MP4, MOV, MP3 — file browser mein hi rehti hai)", "No video yet — create captions from the demo script below and try the style.": "Abhi koi video nahi — neeche wali demo script se captions bana kar style try kar lein.", "Words in one caption": "Ek caption mein alfaaz", "🎤 Live Captions by Speaking": "🎤 Bol Kar Live Captions", "sends to Google / Microsoft servers": "Google / Microsoft ke servers par bhejti hai", "should be in. The demo script above is in Roman Urdu — first": "mein honi chahiye. Upar wali demo script Roman Urdu mein hai — use pehle", "Captions — you can change timing (seconds) and text, ▶ will play the video from there": "Captions — timing (seconds) aur text badal sakte hain, ▶ se video wahan se chalegi", "The SRT file uploads directly to YouTube, Facebook, TikTok and CapCut / Premiere — captions will appear stuck on the video. If you want captions burned permanently into the video or the whole video edited, contact us on WhatsApp in the Dubbing section below — the CKL team will do it.": "SRT file YouTube, Facebook, TikTok aur CapCut / Premiere mein seedha upload hoti hai — captions video par chipke hue nazar aayenge. Video ke andar captions hamesha ke liye burn karwana ho ya poori video edit karwani ho, to neeche Dubbing wale hisse mein WhatsApp par rabta kar lein — CKL team kar degi.", "To be clear: this is not AI dubbing": "Saaf baat: ye AI dubbing nahi hai", "Voice — available voices for this language": "Awaz (voice) — is zuban ki available awazein", "Dubbing script — paste the translated text here": "Dubbing ki script — tarjuma shuda text yahan paste karein", "▶ Play Dub — With Video": "▶ Dub Play Karein — Video Ke Saath", "Country Tools — Every Country, Its Own Language": "Country Tools — Har Country, Apni Language", "Enter units — an estimated bill will be calculated according to NEPRA's current tariff (S.R.O. 279(I)/2026, effective 1 Jan 2026). FPA (Fuel Price Adjustment) and QTA (Quarterly Tariff Adjustment) change every month — these": "Units likhein — NEPRA ke current tariff (S.R.O. 279(I)/2026, effective 1 Jan 2026) ke mutabiq andaza bill nikal ayega. FPA (Fuel Price Adjustment) aur QTA (Quarterly Tariff Adjustment) har mahine badalte hain — ye", "Tariff (NEPRA S.R.O. 279(I)/2026): Lifeline — up to 50 units Rs 3.95, 51–100 Rs 7.74 · Protected — 1–100 Rs 10.54, 101–200 Rs 13.01 · Non-protected — 1–100 Rs 22.44 · 101–200 Rs 28.91 · 201–300 Rs 33.10 · 301–400 Rs 36.46 · 401–500 Rs 38.95 · 501–600 Rs 40.22 · 601–700 Rs 41.85 · 700+ Rs 47.20 per unit. Fixed charges Rs 200–675/kW/month (depending on category; not on Lifeline). GST 18% applies only to non-protected — protected / lifeline are exempt. (PTV fee ended from July 2025 — not in the bill.)": "Tariff (NEPRA S.R.O. 279(I)/2026): Lifeline — 50 units tak Rs 3.95, 51–100 Rs 7.74 · Protected — 1–100 Rs 10.54, 101–200 Rs 13.01 · Non-protected — 1–100 Rs 22.44 · 101–200 Rs 28.91 · 201–300 Rs 33.10 · 301–400 Rs 36.46 · 401–500 Rs 38.95 · 501–600 Rs 40.22 · 601–700 Rs 41.85 · 700+ Rs 47.20 per unit. Fixed charges Rs 200–675/kW/month (category ke hisaab se; Lifeline par nahi). GST 18% sirf non-protected par lagta hai — protected / lifeline exempt hain. (PTV fee July 2025 se khatam — bill mein nahi.)", "Estimated PTA tax to register a mobile brought from abroad in Pakistan — the phone's": "Bahir se laya gaya mobile Pakistan mein register karne ka andaza PTA tax — phone ki", "estimate": "andaza (estimate)", "Product photo ready in one click: clean background + 800×800 size + compress — perfect for Daraz and Shopify listings. Difference from Background Remover: that only gives a transparent PNG — this prepares the complete listing photo in one click.": "Ek click mein product photo tayyar: background saaf + 800×800 size + compress — Daraz aur Shopify listing ke liye perfect. Background Remover se farq: wo sirf transparent PNG deta hai — ye poori listing photo ek click mein tayyar karta hai.", "Works best on photos with white / light backgrounds.": "Safed / halke background wali photos par sab se behtar kaam karta hai.", "Panjeeri — the traditional Punjabi energy mix of nuts, seeds and dry fruits. Price, packing and delivery details on WhatsApp.": "Panjeeri — the traditional Punjabi energy mix of nuts, seeds and dry fruits. Price, packing aur delivery ki tafseel WhatsApp par.", "A theme just for your business — your colours, logo, pages? We create custom themes for you. Price on quote.": "Apne business ke liye sirf aap ki theme — aap ke colours, logo, pages? Hum custom themes bana kar dete hain. Price quote par.", "Our signature theme — dark cinematic store, 3D product cards, benefit-first photos, catalogs and COD-first checkout. For every niche.": "Hamari signature theme — dark cinematic store, 3D product cards, benefit-first photos, catalogs aur COD-first checkout. Har niche ke liye.", "Kitchen gadgets, heaters and smart home products — demo-first cards that turn video traffic into orders.": "Kitchen gadgets, heaters aur smart home products — demo-first cards jo video traffic ko order mein badlein.", "CKL wrote these prompts itself — in each prompt the subject, action, camera, lighting and style are already set, so you only need to change your name / product. Paste into any AI image or video tool (Google Flow, Runway, Kling, Midjourney, DALL·E) and see the result. Each category has its own page — every card has a one-click button to copy the prompt.": "Ye prompts CKL ne khud likhe hain — har prompt mein subject, action, camera, lighting aur style pehle se set hai, taake aap ko sirf apna naam / product badalna pare. Kisi bhi AI image ya video tool (Google Flow, Runway, Kling, Midjourney, DALL·E) mein paste karein aur result dekhein. Har category ka apna page hai — prompt copy karne ke liye ek click ka button har card par hai.", "DALL·E does not support negative prompts at all": "DALL·E negative prompts support hi nahi karta", "is used": "istemal hota hai", "Office · Home · Teacher-student · Doctor-patient · Shopkeeper-customer": "Office · Ghar · Teacher-student · Doctor-patient · Dukaandar-gahak", "— what is happening (walking, punching, smiling).": "— kya ho raha hai (chal raha hai, punch maar raha hai, muskura raha hai).", "For MMA, boxing and martial-arts brands — gym promos, fighter intros and event posters. Use by changing your gym / brand name and colours.": "MMA, boxing aur martial-arts brands ke liye — gym promos, fighter intros aur event posters. Apne gym / brand ka naam aur colours badal kar use karein.", "Best for: business explainer videos, character standing with the product.": "Best for: business explainer videos, product ke saath khara character.", "Golden rule of logo prompts: always write \"plain background, vector, no mockup\" — otherwise AI makes a photo of a visiting card and signboard, not the actual logo.": "Logo prompts ka golden rule: hamesha \"plain background, vector, no mockup\" likhein — warna AI visiting-card aur signboard ki photo bana deta hai, asal logo nahi.", "For Shopify / Daraz sellers — use these prompts with your product photo as reference, so the ad looks exactly like your own product.": "Shopify / Daraz sellers ke liye — apni product photo ko reference bana kar ye prompts use karein, taake ad bilkul aap ki hi product jaisa lage.", "Best for: watch, jewellery and premium product reels.": "Best for: watch, jewellery aur premium product reels.", "Complete formats for creators — talking-head, tutorial, vlog, behind-the-scenes, day-in-life, challenge, reaction and storytelling. UK, USA, Gulf, Europe and Pakistan — for creators everywhere.": "Creators ke liye mukammal formats — talking-head, tutorial, vlog, behind-the-scenes, day-in-life, challenge, reaction aur storytelling. UK, USA, Gulf, Europe aur Pakistan — har jagah ke creators ke liye.", "Best for: Iftar comedy (respectful, light-hearted)": "Best for: Iftar comedy (respectful, halki phulki)", "Best for: Electricity comedy part 2": "Best for: Bijli comedy part 2", "Lion and Animals — Jungle · Village · Zoo Stories": "Sher Aur Janwar — Jungle · Gaon · Zoo Stories", "Mother Elephant and Baby — Crossing the River": "Hathi Maa Aur Bacha — Nadi Paar", "Deer and Hunting Dog — Help": "Hiran Aur Shikari Kutta — Madad", "Peacock's Dance — Before the Rain": "Mor Ka Naach — Barish Se Pehle", "Cow and Calf — Morning Walk": "Gaaye Aur Bachra — Subah Ki Sair", "Lion and Mouse — Old Friendship": "Sher Aur Chooha — Purani Dosti", "Butterfly and Flower Garden": "Titali Aur Phool Bagh", "Peahen and Babies — Rain Dance": "Morni Aur Bache — Barish Dance", "Mouse and Elephant — Lesson of Size": "Chuha Aur Haathi — Size Ka Sabak", "With respect and reverence — Ramadan, Eid, mosque, charity, good morals and children's prayers. Never a picture or likeness of any Prophet or Companion — only respectful general Islamic topics.": "Izzat aur ehteram ke saath — Ramadan, Eid, masjid, sadqa, achhe akhlaq aur bachon ki duayein. Kisi Nabi ya Sahabi ki tasveer ya shakal kabhi nahi — sirf respectful aam Islami mauzuaat.", "Eid Morning — New Clothes": "Eid Subah — Naye Kapre", "Recitation of the Holy Quran — Morning Light": "Quran Pak Ki Tilawat — Subah Ka Noor", "Value of Time — Fajr Club": "Waqt Ki Qadr — Fajr Club", "Nasheed Evening — Quiet Gathering": "Nasheed Shaam — Khamosh Mehfil", "Funny Skits — Office · Home · Shop · Clinic": "Funny Skits — Office · Ghar · Dukaan · Clinic", "Fruit Seller — It's Sweet, Right?": "Fruit Wala — Meetha Hai Na", "Friend's Shoulder — Difficult Time": "Dost Ka Kandha — Mushkil Waqt", "Small Saving — Big Work": "Chhoti Bachat — Bara Kaam", "One Bread, Two Hungry People": "Aik Roti Do Bhookay", "Sister's Letter — To Brother in Hostel": "Behan Ka Khat — Hostel Mein Bhai Ke Naam", "Best for: Parents' time story": "Best for: Walidain waqt story", "POV — Waking Up at 5 AM": "POV — Subah 5 Baje Uthna", "Book Nook Build — Small World": "Book Nook Build — Chhoti Duniya", "Night Routine — Skincare and Peace": "Night Routine — Skincare Aur Sukoon", "Fresh exchange rates load as soon as the page opens — the rate date also shows in \"Updated\" below. If a live rate is unavailable due to the internet, calculation uses old indicative rates and this is clearly stated.": "Page khulte hi taaza exchange rates load hote hain — neeche \"Updated\" mein rate ki date bhi dikhti hai. Agar internet ki wajah se live rate na mile to purane indicative rates par hisaab hota hai aur wazeh likha aata hai.", "City name (English)": "Sheher ka naam (English)", "Pages &amp; content — change text and photos yourself, no developer needed": "Pages &amp; content — text aur photos khud badlein, developer ki zaroorat nahi", "Settings &amp; staff access — give the team separate access": "Settings &amp; staff access — team ko alag alag access dein", ", first": ", pehle", "— try booking, queue, orders, kitchen display, check-in, attendance, fees and billing yourself. Plans:": "— booking, queue, orders, kitchen display, check-in, attendance, fees aur billing khud try kar ke dekhein. Plans:", "Prices of all demos below will convert to this currency — live rates are loading…": "Neeche saare demos ki prices isi currency mein badal jayengi — live rates load ho rahe hain…", "Solution to salon rush: customers book online in advance — whose turn comes at what time is decided beforehand.": "Salon ke rush ka hal: customers advance mein online booking karein — kis time kis ka number aayega, pehle se tay ho jata hai.", "Clear dashboard of daily bookings and earnings": "Roz ki bookings aur kamai ka saaf dashboard", "Entire restaurant on automation: from table booking to kitchen orders and billing — everything in one place.": "Poora restaurant automation par: table booking se lekar kitchen order aur billing tak — sab ek hi jagah.", "Billing and receipts — daily sales account prepared automatically": "Billing aur receipts — roz ki sale ka hisaab khud tayyar", "Record of members and membership plans": "Members aur membership plans ka record", "Daily attendance sheets (Present / Absent) and monthly attendance report": "Rozana hazri sheets (Present / Absent) aur monthly attendance report", "Live OPD queue and patient records": "Live OPD queue aur patient records", "For those selling fast food from home, your own online menu and order link — customer's order straight to your WhatsApp.": "Ghar se fast food bechne walon ke liye apna online menu aur order link — customer ka order seedha aap ke WhatsApp par.", "Share your personal order link on TikTok, Facebook and WhatsApp": "Apna personal order link TikTok, Facebook aur WhatsApp par share karein", "This is a LIVE DEMO — with sample data.": "Ye LIVE DEMO hai — sample data ke saath.", "Book — Get a Token": "Book Karein — Token Lein", "➕ Add New Order / Menu Item — Click Here": "➕ Naya Order / Menu Item Add Karein — Yahan Click Karein", "➕ Add New Member — Click Here": "➕ Naya Member Add Karein — Yahan Click Karein", "press the button:": "button dabayein:", "➕ Add New Student — Click Here": "➕ Naya Student Add Karein — Yahan Click Karein", "Choose Student": "Student chunein", "➕ Add New Patient / Token — Click Here": "➕ Naya Patient / Token Add Karein — Yahan Click Karein", "Get a Token — Join the Queue": "Token Lein — Queue Mein Shamil Hon", "Save Prescription": "Prescription Save Karein", "How to start?": "Shuru kaise karein?", "32 original themes — live previews and one-time prices on the themes page.": "32 original themes — live previews aur one-time prices themes page par.", "CKL E-Com Solution Facebook Page — daily updates and offers": "CKL E-Com Solution Facebook Page — rozana updates aur offers", "Hashtags will appear here…": "Hashtags yahan aayenge…", "↗ Cash on Delivery — order now": "↗ Cash on Delivery — order karein", "Calculate your profit first, then sell": "Pehle munafa nikaalein, phir bechein", "Viral Subtitle Studio · Dubbing (Device Voices) — viral-style captions on your video, SRT / VTT download and dubbing previews in other languages, all in your browser": "Viral Subtitle Studio · Dubbing (Device Voices) — video par viral style captions, SRT / VTT download aur doosri zubanon mein dubbing preview, sab browser mein", "Live crypto prices · Currency converter with live rates · Live weather — CoinGecko · ExchangeRate-API · Open-Meteo": "Crypto prices live · Currency converter live rates ke saath · Weather live — CoinGecko · ExchangeRate-API · Open-Meteo", "With a flat rate, the total interest is always higher, because interest is charged on the full principal for the entire term — compare both methods before taking an installment plan.": "Flat rate par total interest hamesha zyada banta hai, kyunke interest poori asal rakam par poori muddat ke liye lagta hai — installment plan lene se pehle dono tareeqe mila kar dekhein.", "Merge two or more PDF files into one PDF — completely free, and your files never leave your browser.": "Do ya zyada PDF files ko ek PDF mein jodein — bilkul free, file browser se bahar nahi jati.", "Choose PDFs": "PDF chunein", "write.": "likhein.", "Choose images (you can select several)": "Images chunein (kai ho sakti hain)", "Create Images": "Images Banayein", "— edges may not come out perfect on a busy background. Adjust the cleanup with the Tolerance slider. For transparent PNGs only — if you need background removal + 800×800 resize + compression together, use the Product Photo Kit.": "— busy background par kinare perfect nahi aate. Tolerance slider se safai adjust karein. Sirf transparent PNG ke liye — agar background + 800×800 resize + compress ek saath chahiye to Product Photo Kit use karein.", "Privacy: your photo is processed only in your browser — it is not uploaded anywhere.": "Privacy: photo sirf aap ke browser mein process hoti hai — kahin upload nahi hoti.", "Resize a photo to any size — 800×800 for Daraz / Shopify, 1080×1080 for Instagram.": "Photo ko kisi bhi size mein badlein — Daraz / Shopify ke liye 800×800, Instagram ke liye 1080×1080.", "Count the words in an essay, article or assignment — for students and writers.": "Essay, article ya assignment ke alfaaz ginein — students aur writers ke liye.", "Write Roman Urdu here": "Roman Urdu yahan likhein", "Enter your details — get a clean, polished CV ready, download the PDF and apply for the job.": "Apni maloomat likhein — saaf suthra CV tayyar, PDF download karein aur job ke liye apply karein.", "Enter your details above — your CV will be built here as you type.": "Upar maloomat likhein — CV yahan banta jayega.", "Create a professional invoice and": "Professional invoice banayein aur", "Item name | Quantity | Rate": "Item ka naam | Quantity | Rate", "Tax rate % (custom / for the USA)": "Tax rate % (custom / USA ke liye)", "Create a professional quotation / estimate to send to your client and download the PDF. Each line:": "Client ko bhejne ke liye professional quotation / estimate banayein aur PDF download karein. Har line:", "🔍 Image Upscaler — Enlarge Photos 2x / 4x (Not AI Upscaling)": "🔍 Image Upscaler — Photo 2x / 4x Bari Karein (AI Upscale Nahi)", "— lost detail cannot be restored, but the size and clarity improve for print and listings.": "— gumshuda detail wapas nahi aati, lekin print aur listings ke liye size aur safai behtar ho jati hai.", "Enter the product name and features — get a professional title, complete description, bullet points and hashtags ready. In 9 languages (all the site's languages) and in the style of every major platform. USD is the default currency.": "Product ka naam aur features likhein — professional title, mukammal description, bullet points aur hashtags tayyar. 9 zubanon mein (site ki tamam languages) aur har bare platform ke andaaz mein. USD default currency hai.", "#️⃣ Hashtag Generator — Trends for Every Country": "#️⃣ Hashtag Generator — Har Mulk Ke Trends", "Market / Country": "Market / Mulk", "The same tool the big apps offer for Reels, Shorts and TikTok — now on CKL Tools, completely free. Open your video here, captions will be created automatically in viral style, the SRT / VTT file will download, and you can also dub the video into another language and listen to it.": "Reels, Shorts aur TikTok ke liye wohi tool jo bari apps deti hain — ab CKL Tools par, bilkul free. Apni video yahan kholein, captions khud-ba-khud viral style mein ban jayenge, SRT / VTT file download ho jayegi, aur video ko doosri zuban mein dub kar ke sun bhi sakte hain.", "Open Video": "Video Kholein", "Paste the video script, or speak into the mic to dictate live captions (Chrome / Edge). Then get timed captions ready in one click.": "Video ki script paste karein, ya mic se bol kar live captions likhwayein (Chrome / Edge). Phir ek click mein timed captions tayyar.", "To be clear — the captions will NOT sync with the audio:": "Saaf baat — captions awaz ke saath sync NAHI honge:", "Your video will play here — choose a file or drag and drop it here.": "Video yahan chalegi — file chunein ya yahan drag kar ke chhorein.", "Video / estimated length": "Video / andaaza lambai", "3 · Write or paste the video script / spoken words here": "3 · Video ki script / boli hui baat yahan likhein ya paste karein", "Clear Script": "Script Saaf Karein", ". The \"video is not uploaded anywhere\" claim above applies only to the video file — mic audio is not included in it. The video file still always stays on your device.": ". Upar wala \"video kahin upload nahi hoti\" dawa sirf video file ke liye hai — mic ki awaz is mein shamil nahi. Video file phir bhi hamesha aap ke device par hi rehti hai.", "convert it into Urdu script, then paste it here and choose the Nastaliq style.": "se Urdu script mein badlein, phir yahan paste kar ke Nastaliq style chunein.", "No captions have been created yet — press the button above.": "Abhi captions nahi bane — upar wala button dabayein.", "🗣️ Dubbing (Device Voices) — Hear Your Video in Another Language": "🗣️ Dubbing (Device Voices) — Apni Video Doosri Zuban Mein Sunayein", "— these are your device's own text-to-speech voices, and you translate the script yourself with Google Translate and paste it in. So only the languages available on your phone / computer will appear here — most devices have 30–50+ languages. The script translation opens in Google Translate in one click; paste the translation here and play the dub.": "— ye aap ke device ki apni text-to-speech awazein (voices) hain, aur script ka tarjuma aap khud Google Translate se kar ke paste karte hain. Is liye jo zubanein aap ke phone / computer mein mojood hain, wohi yahan nazar aayengi — zyada tar devices par 30–50+ zubanein mil jati hain. Script ka tarjuma Google Translate se ek click mein khul jata hai; tarjuma yahan paste karein aur dub chala dein.", "Voice speed:": "Awaz ki raftaar:", "⬆ Bring the Caption Text Here": "⬆ Captions Wala Text Yahan Layein", "🔊 Play Voice Only": "🔊 Sirf Awaz Sunayein", "Each country has its own separate section — that country's own popular tools, in that country's language: Pakistan (اردو), United Kingdom (English), United States (English), China (中文), Japan (日本語).": "Har country ka apna alag section — us country ke apne mashhoor tools, usi country ki language mein: Pakistan (اردو), United Kingdom (English), United States (English), China (中文), Japan (日本語).", "so they are not included in the total; check your actual bill.": "hain, is liye total mein shamil nahi; apne asal bill par check karein.", "This is only an estimate — verify your actual bill with your DISCO (LESCO, IESCO, K-Electric, etc.).": "Ye sirf andaza hai — apna asal bill apni DISCO (LESCO, IESCO, K-Electric waghera) se verify karein.", "Is the Electricity Bill Calculator free?": "Is the Bijli Bill Calculator free?", "enter it, and the tax will be calculated from the current DIRBS slabs (S.R.O. 1064(I)/2026). No withholding tax applies on a passport; it does apply on a CNIC (filer / non-filer rates differ).": "likhein, current DIRBS slabs (S.R.O. 1064(I)/2026) se tax nikal ayega. Passport par withholding tax nahi lagta; CNIC par lagta hai (filer / non-filer alag).", "is — slabs: S.R.O. 1064(I)/2026 (Tax Year 2026-27). DIRBS determines the actual amount from the FBR valuation and the dollar rate on the day of payment (a ±5–10% difference is possible).": "hai — slabs: S.R.O. 1064(I)/2026 (Tax Year 2026-27). Asal rakam DIRBS FBR ki valuation aur payment wale din ke dollar rate se tay karta hai (±5–10% farq mumkin hai).", "Choose a product photo": "Product photo chunein", "Homemade items — order on WhatsApp, and you'll get price, packing and delivery details in the chat.": "Ghar ki bani cheezein — order WhatsApp par karein, price, packing aur delivery ki tafseel chat par mil jayegi.", "The old themes have been removed and now there's only the flagship line — fewer themes, higher quality. Every theme is in dark cinematic Mercato style, with a COD-first approach, in Urdu + English. See the Live Demo first, then buy. The PKR price is a Pakistan special; the international price is in USD.": "Purani themes hata kar ab sirf flagship line hai — kam themes, zyada quality. Har theme dark cinematic Mercato style mein, COD-first soch ke saath, Urdu + English. Pehle Live Demo dekhein, phir khareedein. PKR price Pakistan special hai, international price USD hai.", "see — 5 store themes with live demos.": "dekhein — 5 store themes live demos ke saath.", "For hoodies, tracksuits and winter fashion — size-friendly cards, catalog filters, COD checkout, Urdu + English.": "Hoodies, tracksuits aur winter fashion ke liye — size-friendly cards, catalog filters, COD checkout, Urdu + English.", "Golden dark luxury for perfume and attar brands — gift sets, long-lasting badges, COD checkout.": "Perfume aur attar brands ke liye golden dark luxury — gift sets, long-lasting badges, COD checkout.", "⚠️ Note — Negative prompts do NOT work the same way in every tool": "⚠️ Note — Negative prompts har tool mein aik jaise kaam NAHI karte", "— there, use positive wording instead of \"no text\", for example \"clean image with empty space at the top\".": "— wahan \"no text\" ki jagah positive wording likhein, masalan \"clean image with empty space at the top\".", ". In Runway, Kling and Google Flow, paste the Negative line separately as-is — these tools provide a negative prompt field.": ". Runway, Kling aur Google Flow mein Negative line waise hi alag paste kar dein — ye tools negative prompt ka field dete hain.", "CKL Prompt Formula — every good prompt is built from these 6 things": "CKL Prompt Formula — har achha prompt in 6 cheezon se banta hai", "— angle and movement (slow push-in, tracking shot, macro orbit).": "— angle aur movement (slow push-in, tracking shot, macro orbit).", "Best for: fight event poster, match announcement post (space for the title is left blank at the top).": "Best for: fight event poster, match announcement post (upar title ki jagah khaali rakhi gayi hai).", "For anime channels and fan-art pages — action scenes, original characters and loop backgrounds. Create your own original characters; do not copy characters from any famous series.": "Anime channels aur fan-art pages ke liye — action scenes, original characters aur loop backgrounds. Apne original characters banayein, kisi mashhoor series ke characters copy na karein.", "Best for: software, agency and tech startup logos.": "Best for: software, agency aur tech startup logos.", "Best for: restaurant / fast-food reels and menu ads.": "Best for: restaurant / fast-food reels aur menu ads.", "Best for: interior design, furniture and renovation brands (perfect for Dubai Interior-style pages).": "Best for: interior design, furniture aur renovation brands (Dubai Interior style pages ke liye perfect).", "CKL's own original desi comedy characters — two funny friends, the neighbourhood, a chai dhaba, a rickshaw, the bazaar, a wedding and street cricket. Not a copy of any famous cartoon — 100% original, family-friendly desi humour.": "CKL ke apne original desi comedy characters — do funny dost, mohalla, chai dhaba, rikshaw, bazaar, shaadi aur gali cricket. Kisi mashhoor cartoon ki copy nahi — 100% original, family-friendly desi humour.", "The Sweet Shop — Free Sweets": "Halwai Ki Dukaan — Muft Mithaas", "The Last Over — The Home Match": "Aakhri Over — Ghar Ka Match", "Original stories of lions, elephants, monkeys, foxes and many more animals — in a realistic cinematic style, safe and engaging for children and families.": "Sher, hathi, bandar, lomri aur bohat se janwaron ki original kahaniyan — realistic cinematic andaaz mein, bachon aur family ke liye mehfooz aur dilchasp.", "The Fox and the Grapes — A New Lesson": "Lomri Aur Angoor — Nai Seekh", "The Parrot and the Shopkeeper": "Tota Aur Dukaandar", "The Bear and the Honey": "Bhalu Aur Shehad", "The Crow and the Pitcher — Clever Thinking": "Kawwa Aur Ghara — Akalmandi", "Best for: Moral fable — even the small can be useful": "Best for: Moral fable — chhota bhi kaam ka", "The Sheep and the Wolf — False News": "Bhed Aur Bhediya — Jhooti Khabar", "The Cuckoo and the Mango Orchard": "Koyal Aur Aam Bagh", "The Donkey and the Load — A Day of Rest": "Gadha Aur Bojh — Aaram Ka Din", "The Iftar Table — Dates First": "Iftar Dastarkhwan — Pehle Khajoor", "Preparing for Jummah — A Clean, Tidy Day": "Jummah Ki Tayyari — Saf Suthra Din", "The Story of Hajj — Grandfather Tells It": "Hajj Ki Kahani — Dada Ji Sunate Hain", "A Day of Gratitude — Small Blessings": "Shukr Ka Din — Chhoti Naimatein", "Fasting and Studying — Exam Season": "Roza Aur Parhai — Exam Season", "Complete scene prompts for short comedy skits — office, home, teacher-student, doctor-patient, shopkeeper-customer and everyday funny situations. Family-friendly, clean humour.": "Chhoti comedy skits ke mukammal scene prompts — office, ghar, teacher-student, doctor-patient, dukaandar-gahak aur roz-marra ki funny surat-e-haal. Family-friendly, saaf suthra humour.", "The Sweet Maker — A Free Taste": "Halwai — Muft Taste", "The Old Neighbour — The Empty House": "Purana Padosi — Khali Ghar", "The Poor Student — Free Books": "Gareeb Talib Ilm — Muft Kitabein", "The First Eid Without Mother": "Maa Ke Baghair Pehli Eid", "The Lamp of Hope — The House With Electricity": "Umeed Ka Diya — Bijli Wala Ghar", "Best for: A story of courage and hope": "Best for: Himmat aur umeed story", "Desk Setup Evolution — 3 Years": "Desk Setup Evolution — 3 Saal", "Language Challenge — 7 Days of Urdu (or any language)": "Language Challenge — 7 Din Urdu (ya koi zuban)", "Live prices of Bitcoin, Ethereum and top coins in USD and PKR, with 24-hour change. Refreshes automatically every 60 seconds.": "Bitcoin, Ethereum aur top coins ki live qeemat USD aur PKR mein, 24 ghante ki tabdeeli ke saath. Har 60 second mein khud refresh hoti hai.", "Status: live rates are loading…": "Status: live rates load ho rahe hain…", "Weather is loading…": "Weather load ho raha hai…", "Users &amp; customers — manage accounts and roles": "Users &amp; customers — accounts aur roles manage karein", "Ready-made software for everyday businesses —": "Rozana ke businesses ke liye ready-made software —", ", then a small monthly plan. Every software runs on both phone and laptop.": ", phir chhota sa monthly plan. Har software phone aur laptop dono par chalta hai.", "⚠ These are LIVE DEMOs — with sample data": "⚠ Ye LIVE DEMO hain — sample data ke saath", "Register on WhatsApp": "WhatsApp par register karein", "Book by choosing a service, barber, date and time slot — get your token number instantly": "Service, barber, date aur time slot chun kar booking — token number foran milta hai", "🛒 Order Now — Rs 2,000/month": "🛒 Order Karein — Rs 2,000/month", "Table booking and order management on one screen": "Table booking aur order management ek screen par", "Change the menu, items and rates anytime": "Menu, items aur rates kabhi bhi badlein", "Trainers, batches and income reports": "Trainers, batches aur income reports", "Exams, results and downloadable report cards · timetable · notices": "Exams, results aur downloadable report cards · timetable · notices", "Writing prescriptions and billing (consultation + tests, auto total)": "Prescription likhna aur billing (consultation + tests, auto total)", "Create a seller account, add your business name and your own logo (at the top alongside the CKL logo)": "Seller account banayein, business naam aur apna logo lagayein (CKL logo ke saath top par)", "The customer builds a cart and places the order — name, address and total go straight to the seller's WhatsApp": "Customer cart bana kar order kare — naam, address aur total seedha seller ke WhatsApp par", "No account is created here, there is no sign-in, and your data is not saved. Anything you type is only for trying it out — do not enter real data here.": "Yahan koi account nahi banta, koi sign-in nahi hai aur aap ka data save nahi hota. Jo kuch type karein wo sirf try karne ke liye hai — asal data yahan mat likhein.", "Place an order for the table — the order will go straight to the Kitchen Display. Every order": "Table ke liye order lagayein — order seedha Kitchen Display par jayega. Har order", "Save Reservation": "Reservation Save Karein", "Add Member": "Member Add Karein", "Enter PIN": "PIN likhein", "Add Student": "Student Add Karein", "Save Marks": "Marks Save Karein", "Age (years)": "Age (saal)", "💊 Write Prescription": "💊 Prescription Likhein", "Add Stock": "Stock Add Karein", "Try the live demo of each software above, right here on this website. This is only a demo with sample data — no account is created here and no data is saved. If you like it, message us on WhatsApp and we will activate your 14-day free trial. If you don't like it, there are no charges.": "Upar har software ka live demo isi website mein chala kar dekhein. Ye sirf sample data ke saath demo hai — yahan koi account nahi banta aur data save nahi hota. Pasand aaye to WhatsApp par message karein, hum aap ka 14-day free trial activate kar denge. Pasand na aaye to koi charges nahi.", "Start writing here...": "Yahan likhna shuru karein...", "Click any bar — that category's page will open directly.": "Kisi bhi bar par click karein — seedha us category ka page khul jayega.", "Link, WhatsApp, shop — with PNG download": "Link, WhatsApp, shop — PNG download ke saath", "Monthly packages — posts, reels, ads and YouTube channel handling, Pakistan + UK / USA": "Monthly packages — posts, reels, ads aur YouTube channel handling, Pakistan + UK / USA", "The world's most widely used problem-solving tools, organized into their sub-categories: PDF Tools, Image Tools, Text &amp; Everyday Tools and Generators. Every tool runs right in your browser — files are never uploaded anywhere, and heavy libraries load only when you open a PDF or invoice tool, so the page stays fast.": "Duniya bhar mein sab se zyada use hone wale problem-solving tools, apni sub-categories mein tartib se: PDF Tools, Image Tools, Text &amp; Everyday Tools aur Generators. Har tool aap ke browser mein hi chalta hai — file kahin upload nahi hoti, aur bhaari libraries sirf tab load hoti hain jab aap koi PDF ya invoice tool kholte hain, taake page fast rahe.", "Select PDF files (2 or more)": "PDF files chunein (2 ya zyada)", "✂️ PDF Split — Separate Pages": "✂️ PDF Split — Pages Alag Karein", "Extract Pages &amp; Download": "Pages Nikalein &amp; Download", "Create PDF &amp; Download": "PDF Banayein &amp; Download", "Remove a product photo's background right in your browser and download a transparent PNG — for Daraz / Shopify photos.": "Product photo ka background browser mein hi hatayein aur transparent PNG download karein — Daraz / Shopify photos ke liye.", "Upload a product photo (JPG / PNG)": "Product photo upload karein (JPG / PNG)", "Reduce a photo's size without spoiling quality — for websites, Daraz and WhatsApp.": "Photo ka size kam karein baghair quality kharab kiye — website, Daraz aur WhatsApp ke liye.", "No — exact size": "Nahi — exact size", "Write / paste your text here": "Apna text yahan likhein / paste karein", "my name is Usama and I live in Chakwal": "mera naam usama hai aur mein chakwal mein rehta hoon", "Full name": "Poora naam", "direct PDF download": "seedha PDF download", "Your / company name": "Aap ka / company ka naam", "Items — each line: Name | Qty | Rate": "Items — har line: Naam | Qty | Rate", "Create a strong, hard-to-guess password — to protect your accounts. The password is created in your browser and is never saved anywhere.": "Mazboot, mushkil password banayein — accounts ki hifazat ke liye. Password browser mein banta hai, kahin save nahi hota.", "Enlarge a small photo by 2x or 4x — high-quality smoothing with light sharpening is applied so edges come out clean.": "Chhoti photo ko 2x ya 4x bara karein — high-quality smoothing ke saath halki sharpening bhi lagti hai, taake edges saaf aayein.", "Upload a photo (JPG / PNG)": "Photo upload karein (JPG / PNG)", "Currency (with price)": "Currency (price ke saath)", "Choose your niche and country — 30 relevant hashtags ready, Copy All in one click. UK, USA, Gulf, Europe, Pakistan and global trends are separate.": "Apna niche aur mulk chunein — 30 relevant hashtags tayyar, ek click mein Copy All. UK, USA, Gulf, Europe, Pakistan aur global trends alag alag.", "Generate 30 Hashtags": "30 Hashtags Banayein", "The video file is never uploaded anywhere outside your browser": "Video file aap ke browser se bahar kahin upload nahi hoti", "Select your reel / short here — or try creating captions from a script alone, without a video.": "Apni reel / short yahan select karein — ya baghair video ke sirf script se captions bana kar try karein.", "Choose a viral style, see a live preview on the video, download SRT / VTT — and listen to a dub in another language.": "Viral style chunein, video par live preview dekhein, SRT / VTT download karein — aur doosri zuban mein dub sunayein.", "This tool does not create timing by listening to your voice. Timing is based on the script's estimated length, so captions may run ahead of or behind the spoken words. You can fix each caption's timing yourself from the list below.": "ye tool aap ki awaz ko sun kar timing nahi banata. Timing script ki andaza lambai se banti hai, is liye captions boli hui baat se aage-peeche ho sakte hain. Har caption ki timing neeche wali list se khud theek kar sakte hain.", "Captions can be created even without a video.": "Baghair video ke bhi captions ban sakte hain.", "2 · Video language": "2 · Video ki zuban", "Assalam o Alaikum! Today I'll tell you how a Shopify store is built in just three steps. Step one, choose a winning product. Step two, make the store mobile friendly. Step three, run your first ad campaign. If you do these three things, your first sale is not far away!": "Assalam o Alaikum! Aaj main aap ko batata hoon ke Shopify store sirf teen steps mein kaise banta hai. Pehla step, ek winning product choose karein. Doosra step, store ko mobile friendly banayein. Teesra step, apni pehli ad campaign chalayein. Agar aap ye teen kaam kar lein, to aap ki pehli sale door nahi!", "\"Speak for Live Captions\" uses Chrome / Edge speech recognition, which converts your voice into text for": "\"Bol Kar Live Captions\" Chrome / Edge ki speech recognition use karta hai, jo aap ki awaz ko text banane ke liye", "script for": "ke liye script", "✨ Generate Captions — With Timing": "✨ Captions Banayein — Timing Ke Saath", "Copy Captions": "Captions Copy Karein", "One video, many languages — dub an Urdu video into English, Arabic, Hindi or any other language and listen.": "Ek hi video, kai zubanein — Urdu video ko English, Arabic, Hindi ya kisi aur zuban mein dub kar ke sunayein.", "Dubbing language (target language)": "Dubbing ki zuban (target language)", "Voice tone (pitch):": "Awaz ka lehja (pitch):", "🌐 Translate the Script — Open Google Translate ↗": "🌐 Script Ka Tarjuma — Google Translate Kholein ↗", "In Dub Play, the original video's audio is muted and the new language's voice speaks at each caption's time — just like dubbing. This preview uses your device's voice; if you want a studio-quality dubbed video file (natural AI voice, with burned-in captions, ready-to-upload MP4), get it made by CKL:": "Dub Play mein asal video ki awaz band (mute) ho jati hai aur har caption ke waqt par nayi zuban ki awaz bolti hai — bilkul dubbing ki tarah. Ye preview aap ke device ki awaz hai; studio-quality dubbed video file (natural AI awaz, captions burn ke saath, ready-to-upload MP4) chahiye to CKL se banwa lein:", "💡 Electricity Bill Calculator": "💡 Bijli Bill Calculator — بجلی بل کیلکولیٹر", "Sanctioned load (kW) — for fixed charges": "Sanctioned load (kW) — fixed charges ke liye", "Electricity Bill Calculator": "Bijli Bill Calculator", "Passport (no withholding tax)": "Passport (withholding tax nahi)", "— always confirm on dirbs.pta.gov.pk with your IMEI (or SMS your IMEI to 8484).": "— hamesha dirbs.pta.gov.pk par apne IMEI se confirm karein (ya IMEI 8484 par SMS karein).", "Prepare Photo": "Photo Tayyar Karein", "Traditional desi ghee for home cooking — for parathas, lentils and everyday meals. Price, packing sizes and delivery details on WhatsApp.": "Traditional desi ghee for home cooking — parathay, daal aur roz-marra ke khanon ke liye. Price, packing sizes aur delivery ki tafseel WhatsApp par.", "Dark Mercato admin for sellers — orders, a COD profit calculator inside the theme, RTO tracking, Urdu + English.": "Sellers ke liye dark Mercato admin — orders, COD profit calculator theme ke andar, RTO tracking, Urdu + English.", "All themes on the market are white and look the same. The CKL Flagship line is different: dark cinematic 3D design, COD-first checkout (80%+ of orders in Pakistan/MENA are COD), Urdu + English, benefit-first product photos. Premium themes on the market cost $320–500 — flagship launch prices are far lower.": "Market ki saari themes safed aur ek jaisi hain. CKL Flagship line mukhtalif hai: dark cinematic 3D design, COD-first checkout (Pakistan/MENA ke 80%+ orders COD par hote hain), Urdu + English, benefit-first product photos. Premium themes market mein $320–500 ke hain — flagship launch prices us se bohat kam hain.", "A dark luxury store for makeup, skincare and hair care — benefit-first photos, shade-guide style cards, COD checkout.": "Makeup, skincare aur hair care ke liye dark luxury store — benefit-first photos, shade guide style cards, COD checkout.", "The complete flagship line together — 5 store themes + Dashboard Pro. $714 separately, only $399 in the bundle.": "Poori flagship line ek saath — 5 store themes + Dashboard Pro. Alag alag $714, bundle mein sirf $399.", "line is given (the thing that is NOT wanted), but not every AI tool supports it in the same way.": "line di gayi hai (jo cheez NAHI chahiye), lekin har AI tool isay aik jaise support nahi karta.", "In Midjourney, for the negative, at the end of the prompt": "Midjourney mein negative ke liye prompt ke aakhir mein", "Lion · Elephant · Monkey · Fox · Original jungle and village stories": "Sher · Hathi · Bandar · Lomri · Jungle aur gaon ki original kahaniyan", "— who / what it is (fighter, product, character) — clear in the first line.": "— kaun / kya hai (fighter, product, character) — pehli line mein wazeh.", "— what is NOT wanted: no text, no watermark, no logo, no distorted hands, no extra fingers, no blurry faces, no plastic AI look. This same negative prompt is applied in every prompt card — the card only says \"[CKL standard negative prompt]\" so the prompt stays short.": "— jo NAHI chahiye: no text, no watermark, no logo, no distorted hands, no extra fingers, no blurry faces, no plastic AI look. Har prompt card mein yehi negative prompt lagta hai — card par sirf \"[CKL standard negative prompt]\" likha hota hai taake prompt chhota rahe.", "For kids' channels, explainer videos and brand mascots — style, palette and background are preset in every prompt.": "Kids channels, explainer videos aur brand mascots ke liye — har prompt mein style, palette aur background pehle se set hai.", "Best for: designing your own original anime character (the foundation of a series / manga).": "Best for: apna original anime character design karna (series / manga ki bunyad).", "Best for: jewellery, perfume, premium boutique brands. Replace with your initials in the prompt.": "Best for: jewellery, perfume, premium boutique brands. Apne initials prompt mein badal dein.", "Film-grade prompts for brand reels — macro B-roll, transformation videos and founder stories.": "Brands ki reels ke liye film-grade prompts — macro B-roll, transformation videos aur founder stories.", "Prompts showing a product in real use — unboxing, hands-on demo, lifestyle use, how-to, before/after. For sellers in every country: useful for Amazon, Shopify, Daraz, eBay and social shops alike.": "Product ko asal istemal mein dikhane wale prompts — unboxing, hands-on demo, lifestyle use, how-to, before/after. Har mulk ke sellers ke liye: Amazon, Shopify, Daraz, eBay aur social shops sab ke kaam ke.", "The Power Went Out — Neighborhood Panic": "Bijli Gayi — Mohalla Panic", "The Electricity Bill — Everyone Shocked": "Bijli Ka Bill — Sab Hairaan", "🦁 Animal Stories — Lion and Animal Prompts": "🦁 Animal Stories — Sher Aur Janwar Prompts", "The Lion — Morning Patrol of the Jungle": "Sher — Jungle Ka Subah Ka Gasht", "The Dog and the Cat — Umbrella in the Rain": "Kutta Aur Billi — Barish Ki Chhatri", "The Goat and the Kid — Mountain Path": "Bakri Aur Bacha — Pahari Rasta", "The Rabbit and the Tortoise — A New Race": "Khargosh Aur Kachhwa — Nai Race", "The Fish and the Fisherman — Friends": "Machhli Aur Machhera — Dost", "The Cat and the Mirror": "Billi Aur Aaina", "The Nightingale's Song — The Morning Garden": "Bulbul Ka Geet — Subah Wala Bagh", "The White Swan — The Clean Pond": "Safed Hans — Saaf Talab", "Best for: A story of hard work and gratitude": "Best for: Mehnat aur shukr ki story", "The Charity Box — A Small Act of Help": "Sadqa Ka Dabba — Chhoti Madad", "Learning to Make Dua — Young Age, Big Lesson": "Dua Seekhna — Chhoti Umer Bari Baat", "Returning a Trust — The Lost Wallet": "Amanat Wapas — Gumshuda Batawa", "Dining Etiquette — Starting with Bismillah": "Dastarkhwan Adab — Bismillah Se Shuru", "Best for: A story of gratitude and sharing": "Best for: Shukr aur sharing story", "Auto Rickshaw — No Change": "Auto Rickshaw — Change Nahi Hai", "Heart-touching realistic stories — a mother's love, a father's sacrifice, friendship, siblings, dignified help for the poor, homeland, and success through hard work.": "Dil ko chhune wali realistic kahaniyan — maa ki mohabbat, baap ki qurbani, dosti, bhai-behan, gareeb ki izzat-daar madad, watan aur mehnat ki kamyabi.", "The Teacher Mother — A Second Mother": "Teacher Maa — Doosri Maa", "A Grateful Heart — Small Joys": "Shukr Guzar Dil — Chhoti Khushiyan", "Best for: A story of memory and love": "Best for: Yaad aur mohabbat story", "Time and Parents — Don't Be Late": "Waqt Aur Walidain — Der Na Karo", "Formats going viral these days — transformation, before/after, challenges, transitions, glow-up, day-in-life, reaction and loop videos. Every format is realistic and honest — no false claims.": "Aaj kal viral chalne wale formats — transformation, before/after, challenges, transitions, glow-up, day-in-life, reaction aur loop videos. Har format realistic aur honest — koi jhoota dawa nahi.", "Closet Declutter — Before and After": "Closet Declutter — Pehle Aur Baad", "Wedding Decor — Hall Before and After": "Wedding Decor — Hall Se Pehle Baad", "Live prices are loading…": "Live prices load ho rahi hain…", "Live weather for any city in the world — current temperature, feels-like temperature, wind, humidity — and the forecast for the next 7 days.": "Duniya ke kisi bhi sheher ka live weather — abhi ka temperature, mehsoos hone wala darja, hawa, nami — aur agle 7 din ki forecast.", "Free audit &amp; consultation — every job starts with a free audit: first we review your business and pages, then honestly suggest the right package. Monthly SMM contract — no long lock-in.": "Free audit &amp; consultation — har kaam ki shuruaat free audit se hoti hai: pehle hum aap ke business aur pages review karte hain, phir honestly sahi package suggest karte hain. Monthly SMM contract — no long lock-in.", "Analytics dashboard — sales, visitors and revenue at a glance": "Analytics dashboard — sales, visitors aur revenue ek nazar mein", "Free Trial — register on WhatsApp": "Free Trial — WhatsApp par register karein", "Below, a live demo of every software is running inside this website": "Neeche har software ka live demo isi website ke andar chal raha hai", "No account is created here, there is no sign-in, and your data is not saved. Whatever you type is only for trying it out — closing or refreshing the page resets everything. For the real software, register for a free trial on WhatsApp.": "Yahan koi account nahi banta, koi sign-in nahi hai, aur aap ka data save nahi hota. Jo kuch type karein wo sirf try karne ke liye hai — page band ya refresh karne par sab reset ho jata hai. Asal software ke liye WhatsApp par free trial register karein.", "PKR · USD · GBP — change with the button above": "PKR · USD · GBP — upar button se badlein", "A complete record of services, prices, barbers and customers": "Services, prices, barbers aur customers ka poora record", "▶ Run the Live Demo Here": "▶ Live Demo Yahan Chalayein", "Kitchen display — orders go straight to the kitchen, mistakes end": "Kitchen display — order seedha kitchen mein, galti khatam", "A complete system for members, attendance and fees — the gym owner's daily headache ends.": "Members, hazri aur fees ka poora nizam — gym owner ke liye roz ka sir-dard khatam.", "Students, attendance sheets, fees and results — the school's complete record in one software.": "Students, hazri sheets, fees aur results — school ka poora record ek software mein.", "Book an appointment by choosing a doctor, date and time slot — token number (e.g. A-04)": "Doctor, date aur time slot chun kar appointment — token number (maslan A-04)", "Pharmacy stock — low-stock alerts and a daily OPD report": "Pharmacy stock — low-stock alert aur daily OPD report", "Add a dish's picture, category, sizes and prices — the menu becomes professional automatically": "Dish ki picture, category, sizes aur prices add karein — menu khud professional ban jata hai", "Try creating a booking — you'll get a token number instantly and it will appear in the live queue. Change the status in the queue: Waiting → In Chair → Done.": "Booking bana kar dekhein — token number foran milega aur live queue mein nazar aayega. Queue mein status badlein: Waiting → In Chair → Done.", "➕ Add a New Booking / Listing — Click Here": "➕ Nayi Booking / Listing Add Karein — Yahan Click Karein", "starts with the status, then the flow: New → Preparing → Ready → Served (dine-in) / Delivered (takeaway · delivery). The bill automatically adds up Subtotal + Tax + Total — you can change the tax rate from the form below. Below there are also table reservations and today's daily sales report.": "status se shuru hota hai, phir flow: New → Preparing → Ready → Served (dine-in) / Delivered (takeaway · delivery). Bill mein Subtotal + Tax + Total khud ban jata hai — tax rate neeche form se badal sakte hain. Neeche table reservation aur aaj ki daily sales report bhi hai.", "Add a member — each member's own QR code (with their PIN) will be created in the list. Check-in works two ways: by scanning the member's QR code, or by entering their 4-digit PIN — attendance will be marked instantly and will appear in today's list.": "Member add karein — har member ka apna QR code (us ke PIN ke saath) list mein ban jayega. Check-in do tareeqon se hota hai: member ka QR code scan kar ke, ya us ka 4-digit PIN likh kar — hazri (attendance) foran lag jayegi aur aaj ki list mein nazar aayegi.", "The member shows their QR code (next to each member's name in the list below) at the counter — when staff scan the QR, their PIN is read automatically. Type / paste the code read by the scanner here, or the one next to the member's QR in the list": "Member apna QR code (neeche list mein har member ke naam ke saath) counter par dikhata hai — staff QR scan kare to us ka PIN khud parh jata hai. Scanner se parha hua code yahan likhein / paste karein, ya list mein member ke QR ke saath wala", "Add a student, mark attendance in one click (Present / Absent) and change fee status (Paid / Due) — the monthly record will build itself.": "Student add karein, ek click mein hazri lagayein (Present / Absent) aur fee status badlein (Paid / Due) — monthly record khud banta jayega.", "Marking daily attendance (P / A) keeps this monthly report updated automatically.": "Roz ki hazri (P / A) lagane se ye monthly report khud update hoti rehti hai.", "Try creating a patient appointment — you'll get a token number (e.g. A-04) instantly, the OPD queue will run live, and the bill for consultation + tests will be created automatically.": "Patient ki appointment bana kar dekhein — token number (maslan A-04) foran milega, OPD queue live chalegi, aur consultation + tests ka bill khud ban jayega.", "Add a test (optional)": "Test add karein (optional)", "Select a patient (token)": "Patient chunein (token)", "an alert appears — order the medicine before it runs out.": "alert aa jata hai — dawai khatam hone se pehle mangwa lein.", "32 original CKL dashboard themes for SaaS, finance, health, shops, travel and more — live interactive previews, one-time prices, free updates for 12 months. No theme is free — every design is premium.": "32 original CKL dashboard themes for SaaS, finance, health, shops, travel and more — live interactive previews, one-time prices, free updates for 12 months. Koi theme free nahi — har design premium hai.", "e.g.: my name is Ali and I live in Chakwal": "maslan: mera naam ali hai aur mein chakwal mein rehta hoon", "Free Tools — Always Free": "Free Tools — Hamesha Free", "Pakistan · United Kingdom · United States · China · Japan — every country has its own tools, in its own language": "Pakistan · United Kingdom · United States · China · Japan — har country ke apne tools, usi ki language mein", "40 original dark Shopify themes — a live preview of every theme on its own page.": "40 original dark Shopify themes — har theme ka live preview apne page par.", "View Shop →": "Shop Dekhein →", "View Themes →": "Themes Dekhein →", "Phone price (PKR)": "Phone ki qeemat (PKR)", "Phone C&F value (USD)": "Phone ki C&F value (USD)", "Reducing balance — bank loan / EMI (interest on the decreasing balance)": "Reducing balance — bank loan / EMI (interest ghat-te balance par)", "Registering on which document?": "Registration kis par?", "Withholding Tax (CNIC only)": "Withholding Tax (sirf CNIC)", "Pages (e.g. 1-3,5,8)": "Pages (maslan 1-3,5,8)", "(higher = more background removed)": "(zyada = zyada background katega)", "JPEG (smallest size)": "JPEG (sab se chhota)", "Keep the side ratio?": "Side ratio barqarar?", "Yes — ratio lock": "Haan — ratio lock", "Write 2–3 lines about yourself...": "Apne bare mein 2–3 lines...", "Experience — one job per line": "Experience — har line ek job", "Education — one degree per line": "Education — har line ek degree", "Features — one feature per line": "Features — har line mein ek feature", "Sales Tax — USA (rate below)": "Sales Tax — USA (rate neeche)", "Custom (rate below)": "Custom (rate neeche)", "Uppercase letters (A-Z)": "Bare haroof (A-Z)", "New Password": "Naya Password", "4x — four times the size": "4x — chaar guna size", "3 — fast viral": "3 — tez viral", "6 — relaxed": "6 — aaram se", "8 — long lines": "8 — lambi lines", "Privacy — mic captions:": "Privacy — mic wale captions:", "Caption position": "Caption ki jagah", "Bottom": "Neeche", "Middle": "Beech mein", "Top": "Upar", "🎬 Viral Subtitle Studio — Stylish Captions on Video": "🎬 Viral Subtitle Studio — Video Par Stylish Captions", "📣 View Video Editing & SMM Packages": "📣 Video Editing & SMM Packages Dekhein", "💬 WhatsApp — Get Dubbing & Subtitles Done": "💬 WhatsApp — Dubbing & Subtitles Karwayein", "🔍 View Live Weather": "🔍 Live Weather Dekhein", "14-day free trial": "14 din ka free trial", "14 Days": "14 Din", "Live queue: waiting · in chair · done — no more rush": "Live queue: waiting · in chair · done — rush khatam", "Daily attendance — QR / PIN check-in": "Rozana hazri (attendance) — QR / PIN check-in", "WhatsApp reminder to the member when a fee is due": "Fee due par member ko WhatsApp reminder", "Easy clinic OPD: patients book in advance, get a token number — no more waiting in line.": "Clinic ki OPD asaan: mareez advance booking kare, token number mile — intezar ki line khatam.", "🪑 Today’s Live Queue": "🪑 Aaj ki Live Queue", "Today’s earnings (done bookings)": "Aaj ki kamai (Done bookings)", "Tax rate (%) — on every bill": "Tax rate (%) — har bill par", "Send Order to Kitchen": "Order Kitchen Mein Bhejein", "📊 Daily Sales Report — Today": "📊 Daily Sales Report — Aaj", "Check-In with QR": "QR Se Check-In", "📋 Members & Today’s Attendance": "📋 Members & Aaj ki Hazri", "Fees Collected (in this demo)": "Fees Collected (is demo mein)", "Check-ins Today": "Aaj Check-In", "📒 Class Register — Attendance & Fees": "📒 Class Register — Hazri & Fees", "This Month": "Is Month", "📝 Marks Entry — Every Subject": "📝 Marks Entry — Har Subject", "English (out of 100)": "English (100 mein se)", "Urdu (out of 100)": "Urdu (100 mein se)", "Math (out of 100)": "Math (100 mein se)", "Science (out of 100)": "Science (100 mein se)", "Islamiyat (out of 100)": "Islamiyat (100 mein se)", "Present Today": "Present Aaj", "Absent Today": "Absent Aaj", "e.g. Sugar, BP — or None": "e.g. Sugar, BP — ya None", "Today’s OPD Collection (Done)": "Aaj ki OPD Collection (Done)", "💊 Pharmacy Stock — Add / Restock Medicine": "💊 Pharmacy Stock — Dawai Add / Restock", "e.g. Paracetamol 500mg — twice a day for 3 days. Drink plenty of water.": "e.g. Paracetamol 500mg — din mein 2 dafa, 3 din. Paani zyada piyen.", "⚠ This is only an": "⚠ Ye sirf", "— slabs: S.R.O. 1064(I)/2026 (Tax Year 2026-27). DIRBS determines the actual amount from the FBR valuation and the dollar rate on the day of payment (a ±5–10% difference is possible).": "is — slabs: S.R.O. 1064(I)/2026 (Tax Year 2026-27). DIRBS determines the actual amount from the FBR valuation and the dollar rate on the day of payment (a ±5–10% difference is possible).", "When stock falls to 10 or below, a": "Stock 10 ya us se kam ho jaye to", "alert appears — order the medicine before it runs out.": "an alert appears — order the medicine before it runs out.", "Need a dashboard / admin theme? See": "Dashboard / admin theme chahiye?", "— with a free COD profit calculator inside the theme.": "dekhein — COD profit calculator theme ke andar free."};
window.__I18N["ur-roman"] = {"dash.t3s": "12 currencies, foran hisaab", "dash.t4s": "Ek click mein chat link", "dash.t5s": "Video par viral style captions", "prop.admin.l2": "Products &amp; orders — apne store ka poora control", "prop.admin.l5": "Bookings &amp; enquiries — saari requests ek hi jagah"};
window.__UR_TEXT = {
"← Home": "← ہوم",
"Open →": "کھولیں →",
"🛍️ Shopify Themes": "🛍️ Shopify تھیمز",
"Shopify Themes — 40 Dark Themes": "Shopify تھیمز — 40 ڈارک تھیمز",
"Shopify Themes — NEW": "Shopify تھیمز — نیا",
"🧮 Profit Calculators": "🧮 منافع کیلکولیٹر",
"🗂️ File & Image Tools": "🗂️ فائل و امیج ٹولز",
"🎬 Video Tools — Subtitles & Dubbing": "🎬 ویڈیو ٹولز — سب ٹائٹلز و ڈبنگ",
"🌍 Country Tools": "🌍 ملکی ٹولز",
"💻 Business Software — Live Demos": "💻 کاروباری سافٹ ویئر — لائیو ڈیمو",
"📣 SMM Services": "📣 SMM خدمات",
"🌐 Website Building": "🌐 ویب سائٹ بنانا",
"📦 Digital Products": "📦 ڈیجیٹل مصنوعات",
"💻 Try Software Demos": "💻 سافٹ ویئر ڈیمو آزمائیں",
"Currency Converter": "کرنسی کنورٹر",
"EMI Calculator": "EMI کیلکولیٹر",
"Everything Inside — Ek Nazar Mein": "اندر کیا کیا ہے — ایک نظر میں",
"File & Image Tools": "فائل و امیج ٹولز",
"PDF Merge · Background Remover · Invoice · Compressor · CV Builder · 15 tools": "PDF مرج · بیک گراؤنڈ ریموور · انوائس · کمپریسر · CV بلڈر · 15 ٹولز",
"Video Tools — NEW": "ویڈیو ٹولز — نیا",
"Viral Subtitles · Dubbing (Device Voices) — video par stylish captions, SRT/VTT download, doosri zuban mein dub preview": "وائرل سب ٹائٹلز · ڈبنگ (Device Voices) — ویڈیو پر اسٹائلش کیپشنز، SRT/VTT ڈاؤن لوڈ، دوسری زبان میں ڈب پریویو",
"Country Tools": "ملکی ٹولز",
"Pakistan · UK · USA · China · Japan — har country apni language mein": "پاکستان · برطانیہ · امریکہ · چین · جاپان — ہر ملک اپنی زبان میں",
"Business Software — Live Demos Inside": "کاروباری سافٹ ویئر — اندر لائیو ڈیمو",
"SalonBook · RestoFlow · GymDesk · SchoolDesk · CareFlow — booking, orders, attendance, fees & tokens yahin chala kar dekhein": "SalonBook · RestoFlow · GymDesk · SchoolDesk · CareFlow — بکنگ، آرڈرز، حاضری، فیسیں اور ٹوکن یہیں چلا کر دیکھیں",
"Social Media Marketing": "سوشل میڈیا مارکیٹنگ",
"Monthly packages — Pakistan + UK / USA": "ماہانہ پیکجز — پاکستان + برطانیہ / امریکہ",
"Website Building": "ویب سائٹ بنانا",
"Landing page · Business website · Online store": "لینڈنگ پیج · کاروباری ویب سائٹ · آن لائن اسٹور",
"Digital Products": "ڈیجیٹل مصنوعات",
"Canva Templates · Shopify Checklist · Daraz Guide · Freelancing Pack": "Canva ٹیمپلیٹس · Shopify چیک لسٹ · Daraz گائیڈ · فری لانسنگ پیک",
"🏠 Home": "🏠 ہوم",
"🧮 Calculators": "🧮 کیلکولیٹر",
"🎬 Video Tools": "🎬 ویڈیو ٹولز",
"📣 Social Media Marketing": "📣 سوشل میڈیا مارکیٹنگ",
"💻 Software": "💻 سافٹ ویئر",
"Categories — Everything in Its Place": "زمرے — سب کچھ اپنی جگہ",
"No more endless scrolling — everything sits in its own category. Click a category to open its own page, and come back here with a single click.": "اب لمبا اسکرول نہیں — ہر چیز اپنے زمرے میں ہے۔ جس زمرے پر کلک کریں گے، سیدھا اسی کا صفحہ کھل جائے گا، اور وہاں سے ایک کلک میں واپس بھی آ سکتے ہیں۔",
"Calculators": "کیلکولیٹر",
"Shopify · Amazon FBA · eBay · Walmart · Etsy · AliExpress · Alibaba · Daraz · Currency Converter · EMI": "Shopify · Amazon FBA · eBay · Walmart · Etsy · AliExpress · Alibaba · Daraz · کرنسی کنورٹر · EMI",
"PDF Tools · Image Tools · Text Tools · Generators — Merge, Compress, Background Remover, Invoice, QR and much more": "PDF ٹولز · امیج ٹولز · ٹیکسٹ ٹولز · جنریٹرز — مرج، کمپریس، بیک گراؤنڈ ریموور، انوائس، QR اور بہت کچھ",
"Viral Subtitle Studio · Dubbing (Device Voices) — viral-style captions on your video, SRT / VTT download and dubbing previews in other languages, all in your browser": "وائرل سب ٹائٹل اسٹوڈیو · ڈبنگ (Device Voices) — ویڈیو پر وائرل اسٹائل کیپشنز، SRT / VTT ڈاؤن لوڈ اور دوسری زبانوں میں ڈبنگ پریویو، سب براؤزر میں",
"Pakistan · United Kingdom · United States · China · Japan — har country ke apne tools, usi ki language mein": "پاکستان · برطانیہ · امریکہ · چین · جاپان — ہر ملک کے اپنے ٹولز، اسی کی زبان میں",
"Landing page, business website, online store — one-time prices, Pakistan + UK / USA": "لینڈنگ پیج، کاروباری ویب سائٹ، آن لائن اسٹور — یک وقتی قیمتیں، پاکستان + برطانیہ / امریکہ",
"Monthly packages — posts, reels, ads and YouTube channel handling, Pakistan + UK / USA": "ماہانہ پیکجز — پوسٹس، ریلز، اشتہارات اور YouTube چینل ہینڈلنگ، پاکستان + برطانیہ / امریکہ",
"Business Software": "کاروباری سافٹ ویئر",
"Salon · Restaurant · Gym · School · Hospital — free registration, 14-day free trial, monthly plans": "سیلون · ریستوراں · جم · سکول · ہسپتال — مفت رجسٹریشن، 14 دن کا مفت ٹرائل، ماہانہ پلانز",
"Canva Templates · Shopify Checklist · Daraz Guide · Freelancing Pack · Shopify Themes": "Canva ٹیمپلیٹس · Shopify چیک لسٹ · Daraz گائیڈ · فری لانسنگ پیک · Shopify تھیمز",
"Currency Converter · EMI Calculator": "کرنسی کنورٹر · EMI کیلکولیٹر",
"WhatsApp Link Generator · QR Code Generator": "WhatsApp لنک جنریٹر · QR کوڈ جنریٹر",
"PDF Merge · Background Remover · Invoice Generator · Image Compressor · CV Builder · Password Generator — 15 everyday problem-solving tools": "PDF مرج · بیک گراؤنڈ ریموور · انوائس جنریٹر · امیج کمپریسر · CV بلڈر · پاس ورڈ جنریٹر — روزمرہ کے 15 مسائل حل کرنے والے ٹولز",
"Pakistan · UK · USA · China · Japan — har country ke apne tools, usi ki language mein": "پاکستان · برطانیہ · امریکہ · چین · جاپان — ہر ملک کے اپنے ٹولز، اسی کی زبان میں",
"Viral Subtitles · Dubbing (Device Voices) — Reels, Shorts aur TikTok ke liye captions aur dubbing": "وائرل سب ٹائٹلز · ڈبنگ (Device Voices) — ریلز، شارٹس اور TikTok کے لیے کیپشنز اور ڈبنگ",
"Is website mein sab kuchh hai — ek hi jagah: Profit Calculators (Shopify, Amazon, eBay, Walmart, Etsy, AliExpress, Alibaba, Daraz) · File & Image Tools · Country Tools (Pakistan, UK, USA, China, Japan) · 5 Business Software with live demos — Salon, Restaurant, Gym, School & Hospital · Social Media Marketing Packages · Website Building · Digital Products. No sign-up for tools — numbers likhein aur jawab foran dekhein; software ke live demo neeche isi website mein chala kar dekhein.": "اس ویب سائٹ میں سب کچھ ایک ہی جگہ ہے: منافع کیلکولیٹر (Shopify، Amazon، eBay، Walmart، Etsy، AliExpress، Alibaba، Daraz) · فائل و امیج ٹولز · ملکی ٹولز (پاکستان، برطانیہ، امریکہ، چین، جاپان) · لائیو ڈیمو کے ساتھ 5 کاروباری سافٹ ویئر — سیلون، ریستوراں، جم، سکول و ہسپتال · سوشل میڈیا مارکیٹنگ پیکجز · ویب سائٹ بنانا · ڈیجیٹل مصنوعات۔ ٹولز کے لیے سائن اپ نہیں — نمبر لکھیں اور جواب فوراً دیکھیں؛ سافٹ ویئر کا لائیو ڈیمو نیچے اسی ویب سائٹ میں چلا کر دیکھیں۔",
"File & Image Tools (PDF, Invoice, CV)": "فائل و امیج ٹولز (PDF، انوائس، CV)",
"Video Tools — Viral Subtitles & Dubbing (Device Voices)": "ویڈیو ٹولز — وائرل سب ٹائٹلز و ڈبنگ (Device Voices)",
"Country Tools — Pakistan · UK · USA · China · Japan": "ملکی ٹولز — پاکستان · برطانیہ · امریکہ · چین · جاپان",
"Social Media Marketing Services": "سوشل میڈیا مارکیٹنگ خدمات",
"Email:": "ای میل:",
"Usama Zahoor — daily reels, e-commerce tips and CKL updates": "Usama Zahoor — روزانہ ریلز، ای کامرس ٹپس اور CKL اپڈیٹس",
"CKL E-Com Solution channel — daily tips, offers and course updates on WhatsApp": "CKL E-Com Solution چینل — WhatsApp پر روزانہ ٹپس، آفرز اور کورس اپڈیٹس",
"PDF Tools": "PDF ٹولز",
"Image Tools": "امیج ٹولز",
"Text & Everyday Tools": "ٹیکسٹ و روزمرہ ٹولز",
"Generators": "جنریٹرز",
"File & Image Tools — Rozana Ke Kaam Ke Tools": "فائل و امیج ٹولز — روزانہ کے کام کے ٹولز",
"Duniya bhar mein sab se zyada use hone wale problem-solving tools, apni sub-categories mein tartib se: PDF Tools, Image Tools, Text & Everyday Tools aur Generators. Har tool aap ke browser mein hi chalta hai — file kahin upload nahi hoti, aur bhaari libraries sirf tab load hoti hain jab aap koi PDF ya invoice tool kholte hain, taake page fast rahe.": "دنیا بھر میں سب سے زیادہ استعمال ہونے والے مسائل حل کرنے والے ٹولز، اپنی ذیلی اقسام میں ترتیب سے: PDF ٹولز، امیج ٹولز، ٹیکسٹ و روزمرہ ٹولز اور جنریٹرز۔ ہر ٹول آپ کے براؤزر میں ہی چلتا ہے — فائل کہیں اپ لوڈ نہیں ہوتی، اور بھاری لائبریریاں صرف تب لوڈ ہوتی ہیں جب آپ کوئی PDF یا انوائس ٹول کھولتے ہیں، تاکہ صفحہ تیز رہے۔",
"PDF Tools — Merge · Compress · Split · Image to PDF · PDF to Image": "PDF ٹولز — مرج · کمپریس · اسپلٹ · امیج سے PDF · PDF سے امیج",
"📑 PDF Merge — Combine Multiple PDFs Into One": "📑 PDF مرج — کئی PDF ایک بنائیں",
"Merge two or more PDF files into one PDF — completely free, and your files never leave your browser.": "دو یا زیادہ PDF فائلوں کو ایک PDF میں جوڑیں — بالکل مفت، فائل براؤزر سے باہر نہیں جاتی۔",
"Select PDF files (2 or more)": "PDF فائلیں چنیں (2 یا زیادہ)",
"Merge & Download PDF": "مرج کریں و PDF ڈاؤن لوڈ کریں",
"🗜️ PDF Compressor": "🗜️ PDF کمپریسر",
"Reduce its size by re-saving the PDF — works best on scanned and heavy PDFs.": "PDF کو دوبارہ محفوظ کر کے اس کا سائز کم کریں — اسکین شدہ اور بھاری PDFs پر سب سے زیادہ اثر ہوتا ہے۔",
"Choose PDFs": "PDF چنیں",
"Compress & Download": "کمپریس کریں و ڈاؤن لوڈ کریں",
"✂️ PDF Split — Separate Pages": "✂️ PDF اسپلٹ — صفحات الگ کریں",
"Extract only the pages you need from a PDF — for example": "PDF میں سے صرف وہی صفحات نکالیں جو چاہئیں — مثلاً",
"write.": "لکھیں۔",
"Pages (maslan 1-3,5,8)": "صفحات (مثلاً 1-3,5,8)",
"Pages Nikalein & Download": "صفحات نکالیں و ڈاؤن لوڈ کریں",
"🖼️ Image to PDF": "🖼️ امیج سے PDF",
"Convert photos into a PDF — for documents, assignments and product catalogs.": "تصاویر کو ایک PDF میں بدلیں — دستاویزات، اسائنمنٹس اور پروڈکٹ کیٹلاگز کے لیے۔",
"Choose images (you can select several)": "امیجز چنیں (کئی ہو سکتی ہیں)",
"PDF Banayein & Download": "PDF بنائیں و ڈاؤن لوڈ کریں",
"🖨️ PDF to Image": "🖨️ PDF سے امیج",
"Turn every PDF page into a PNG image — for sending on WhatsApp or printing.": "PDF کے ہر صفحے کو PNG امیج بنائیں — WhatsApp پر بھیجنے یا پرنٹ کے لیے۔",
"Create Images": "امیجز بنائیں",
"Image Tools — Background Remover · Compressor · Resizer · JPG–PNG Converter": "امیج ٹولز — بیک گراؤنڈ ریموور · کمپریسر · ری سائزر · JPG–PNG کنورٹر",
"🪄 Image Background Remover": "🪄 امیج بیک گراؤنڈ ریموور",
"Product photo ka safed / halka background ek click mein hatayein — transparent PNG download karein. Daraz / Shopify photos ke liye behtareen.": "پروڈکٹ فوٹو کا سفید / ہلکا بیک گراؤنڈ ایک کلک میں ہٹائیں — شفاف PNG ڈاؤن لوڈ کریں۔ Daraz / Shopify تصاویر کے لیے بہترین۔",
"Image chunein (JPG / PNG)": "امیج چنیں (JPG / PNG)",
"Background saaf karne ki taqat:": "بیک گراؤنڈ صاف کرنے کی طاقت:",
"Remove Background": "بیک گراؤنڈ ہٹائیں",
"⬇ PNG Download": "⬇ PNG ڈاؤن لوڈ",
"🗜️ Image Compressor": "🗜️ امیج کمپریسر",
"Reduce a photo's size without spoiling quality — for websites, Daraz and WhatsApp.": "کوالٹی خراب کیے بغیر فوٹو کا سائز کم کریں — ویب سائٹ، Daraz اور WhatsApp کے لیے۔",
"Choose Image": "امیج چنیں",
"Quality:": "کوالٹی:",
"Format": "فارمیٹ",
"JPEG (sab se chhota)": "JPEG (سب سے چھوٹا)",
"📐 Image Resizer": "📐 امیج ری سائزر",
"Resize a photo to any size — 800×800 for Daraz / Shopify, 1080×1080 for Instagram.": "فوٹو کو کسی بھی سائز میں بدلیں — Daraz / Shopify کے لیے 800×800، Instagram کے لیے 1080×1080۔",
"Width (px)": "چوڑائی (px)",
"Height (px)": "اونچائی (px)",
"Side ratio barqarar?": "سائیڈ تناسب برقرار؟",
"Haan — ratio lock": "ہاں — تناسب لاک",
"No — exact size": "نہیں — بالکل یہی سائز",
"Resize & Download": "ری سائز کریں و ڈاؤن لوڈ کریں",
"🔄 JPG ↔ PNG Converter": "🔄 JPG ↔ PNG کنورٹر",
"Change image format — PNG to JPG (smaller size) or JPG to PNG.": "امیج کا فارمیٹ بدلیں — PNG سے JPG (چھوٹا سائز) یا JPG سے PNG۔",
"Convert to": "اس میں بدلیں",
"Convert & Download": "بدلیں و ڈاؤن لوڈ کریں",
"Text & Everyday Tools — Word Counter · Roman Urdu Converter · CV Builder · Age Calculator": "ٹیکسٹ و روزمرہ ٹولز — ورڈ کاؤنٹر · رومن اردو کنورٹر · CV بلڈر · عمر کیلکولیٹر",
"Text Tools": "ٹیکسٹ ٹولز",
"🔢 Word Counter": "🔢 ورڈ کاؤنٹر",
"Count the words in an essay, article or assignment — for students and writers.": "مضمون، آرٹیکل یا اسائنمنٹ کے الفاظ گنیں — طلبہ اور لکھاریوں کے لیے۔",
"Write / paste your text here": "اپنا متن یہاں لکھیں / پیسٹ کریں",
"Words": "الفاظ",
"Characters": "حروف",
"Characters (no spaces)": "حروف (خالی جگہ کے بغیر)",
"Sentences": "جملے",
"Reading time": "پڑھنے کا وقت",
"Paragraphs": "پیراگراف",
"🔤 Roman Urdu → اردو Script Converter": "🔤 رومن اردو → اردو اسکرپٹ کنورٹر",
"Type Roman Urdu and it will convert to Urdu script — for captions, posts and messages. Common words convert accurately.": "رومن اردو لکھیں، اردو اسکرپٹ میں بدل جائے گا — کیپشنز، پوسٹس اور پیغامات کے لیے۔ عام الفاظ بالکل درست بدلتے ہیں۔",
"Write Roman Urdu here": "رومن اردو یہاں لکھیں",
"Copy Urdu Text": "اردو متن کاپی کریں",
"Everyday · Jobs": "روزمرہ · ملازمتیں",
"📄 CV / Resume Builder": "📄 CV / ریزیومے بلڈر",
"Enter your details — get a clean, polished CV ready, download the PDF and apply for the job.": "اپنی معلومات لکھیں — صاف ستھرا CV تیار، PDF ڈاؤن لوڈ کریں اور ملازمت کے لیے اپلائی کریں۔",
"Full name": "پورا نام",
"Job title": "عہدہ",
"Contact (phone · email · city)": "رابطہ (فون · ای میل · شہر)",
"Short summary": "مختصر تعارف",
"Skills (comma separated)": "مہارتیں (کوما سے الگ)",
"Experience — har line ek job": "تجربہ — ہر لائن ایک ملازمت",
"Education — har line ek degree": "تعلیم — ہر لائن ایک ڈگری",
"Enter your details above — your CV will be built here as you type.": "اوپر معلومات لکھیں — CV یہاں بنتا جائے گا۔",
"⬇ CV PDF Download": "⬇ CV PDF ڈاؤن لوڈ",
"Everyday · Utility": "روزمرہ · افادیت",
"🎂 Age Calculator": "🎂 عمر کیلکولیٹر",
"Calculate exact age from date of birth — with years, months and days. For forms and ID.": "تاریخ پیدائش سے درست عمر نکالیں — سال، مہینے اور دن کے ساتھ۔ فارمز اور شناختی کارڈ کے لیے۔",
"Date of birth": "تاریخ پیدائش",
"Total days": "کل دن",
"Next birthday": "اگلی سالگرہ",
"— Invoice · Quotation · Password · QR Code · WhatsApp Link": "— انوائس · کوٹیشن · پاس ورڈ · QR کوڈ · WhatsApp لنک",
"Generators · Business": "جنریٹرز · کاروبار",
"🧾 Invoice Generator": "🧾 انوائس جنریٹر",
"Professional invoice banayein aur PDF download karein — freelancers aur dukandaron ke liye. Har line is tarah likhein:": "پروفیشنل انوائس بنائیں اور PDF ڈاؤن لوڈ کریں — فری لانسرز اور دکانداروں کے لیے۔ ہر لائن اس طرح لکھیں:",
"Item name | Quantity | Rate": "آئٹم کا نام | مقدار | ریٹ",
"Your / company name": "آپ کا / کمپنی کا نام",
"Client name": "کلائنٹ کا نام",
"Invoice number": "انوائس نمبر",
"Currency": "کرنسی",
"Tax (%)": "ٹیکس (%)",
"Discount (amount)": "رعایت (رقم)",
"Items — each line: Name | Qty | Rate": "آئٹمز — ہر لائن: نام | مقدار | ریٹ",
"⬇ Invoice PDF Download": "⬇ انوائس PDF ڈاؤن لوڈ",
"📋 Quotation Maker": "📋 کوٹیشن میکر",
"Create a professional quotation / estimate to send to your client and download the PDF. Each line:": "کلائنٹ کو بھیجنے کے لیے پروفیشنل کوٹیشن / تخمینہ بنائیں اور PDF ڈاؤن لوڈ کریں۔ ہر لائن:",
"Valid until": "اس تاریخ تک درست",
"⬇ Quotation PDF Download": "⬇ کوٹیشن PDF ڈاؤن لوڈ",
"Generators · Security": "جنریٹرز · سیکیورٹی",
"🔐 Password Generator": "🔐 پاس ورڈ جنریٹر",
"Create a strong, hard-to-guess password — to protect your accounts. The password is created in your browser and is never saved anywhere.": "مضبوط، مشکل پاس ورڈ بنائیں — اکاؤنٹس کی حفاظت کے لیے۔ پاس ورڈ براؤزر میں بنتا ہے، کہیں محفوظ نہیں ہوتا۔",
"Length:": "لمبائی:",
"Bare haroof (A-Z)": "بڑے حروف (A-Z)",
"On": "آن",
"Off": "آف",
"Numbers (0-9)": "نمبر (0-9)",
"Symbols (!@#)": "علامات (!@#)",
"Naya Password": "نیا پاس ورڈ",
"Copy": "کاپی",
"Viral Subtitle Studio": "وائرل سب ٹائٹل اسٹوڈیو",
"Dubbing (Device Voices)": "ڈبنگ (Device Voices)",
"Video Tools — Viral Subtitles & Dubbing (Device Voices)": "ویڈیو ٹولز — وائرل سب ٹائٹلز و ڈبنگ (Device Voices)",
"The same tool the big apps offer for Reels, Shorts and TikTok — now on CKL Tools, completely free. Open your video here, captions will be created automatically in viral style, the SRT / VTT file will download, and you can also dub the video into another language and listen to it.": "ریلز، شارٹس اور TikTok کے لیے وہی ٹول جو بڑی ایپس دیتی ہیں — اب CKL Tools پر، بالکل مفت۔ اپنی ویڈیو یہاں کھولیں، کیپشنز خود بخود وائرل اسٹائل میں بن جائیں گے، SRT / VTT فائل ڈاؤن لوڈ ہو جائے گی، اور ویڈیو کو دوسری زبان میں ڈب کر کے سن بھی سکتے ہیں۔",
"Video aap ke browser se bahar kahin upload nahi hoti": "ویڈیو آپ کے براؤزر سے باہر کہیں اپ لوڈ نہیں ہوتی",
"— sab kuchh aap ke phone / computer par hi hota hai.": "— سب کچھ آپ کے فون / کمپیوٹر پر ہی ہوتا ہے۔",
"Open Video": "ویڈیو کھولیں",
"Select your reel / short here — or try creating captions from a script alone, without a video.": "اپنی ریل / شارٹ یہاں منتخب کریں — یا بغیر ویڈیو کے صرف اسکرپٹ سے کیپشنز بنا کر آزمائیں۔",
"Write or Speak the Script": "اسکرپٹ لکھیں یا بولیں",
"Paste the video script, or speak into the mic to dictate live captions (Chrome / Edge). Then get timed captions ready in one click.": "ویڈیو کی اسکرپٹ پیسٹ کریں، یا مائیک سے بول کر لائیو کیپشنز لکھوائیں (Chrome / Edge)۔ پھر ایک کلک میں ٹائم شدہ کیپشنز تیار۔",
"Style · Download · Dub": "اسٹائل · ڈاؤن لوڈ · ڈب",
"Choose a viral style, see a live preview on the video, download SRT / VTT — and listen to a dub in another language.": "وائرل اسٹائل چنیں، ویڈیو پر لائیو پریویو دیکھیں، SRT / VTT ڈاؤن لوڈ کریں — اور دوسری زبان میں ڈب سنائیں۔",
"AI Video · Viral Subtitles": "ویڈیو · وائرل سب ٹائٹلز",
"🎬 Viral Subtitle Studio — Video Par Stylish Captions": "🎬 وائرل سب ٹائٹل اسٹوڈیو — ویڈیو پر اسٹائلش کیپشنز",
"Hormozi-style bold captions, karaoke word-highlight, Urdu Nastaliq — jo style viral videos mein chalta hai. Captions video ki lambai ke hisab se khud timing par baith jate hain; har caption ki timing aur text aap baad mein bhi badal sakte hain.": "Hormozi اسٹائل بولڈ کیپشنز، کراوکی ورڈ ہائی لائٹ، اردو نستعلیق — جو اسٹائل وائرل ویڈیوز میں چلتا ہے۔ کیپشنز ویڈیو کی لمبائی کے حساب سے خود ٹائمنگ پر بیٹھ جاتے ہیں؛ ہر کیپشن کی ٹائمنگ اور متن آپ بعد میں بھی بدل سکتے ہیں۔",
"1 · Choose your video / audio (MP4, MOV, MP3 — file stays in the browser)": "1 · اپنی ویڈیو / آڈیو چنیں (MP4، MOV، MP3 — فائل براؤزر میں ہی رہتی ہے)",
"Your video will play here — choose a file or drag and drop it here.": "ویڈیو یہاں چلے گی — فائل چنیں یا یہاں گھسیٹ کر چھوڑیں۔",
"Captions can be created even without a video.": "بغیر ویڈیو کے بھی کیپشنز بن سکتے ہیں۔",
"No video yet — create captions from the demo script below and try the style.": "ابھی کوئی ویڈیو نہیں — نیچے والی ڈیمو اسکرپٹ سے کیپشنز بنا کر اسٹائل آزما لیں۔",
"Captions": "کیپشنز",
"Total words": "کل الفاظ",
"Video / estimated length": "ویڈیو / اندازاً لمبائی",
"Style": "اسٹائل",
"2 · Video language": "2 · ویڈیو کی زبان",
"Urdu (Pakistan)": "اردو (پاکستان)",
"English (US)": "انگریزی (امریکہ)",
"English (UK)": "انگریزی (برطانیہ)",
"Hindi": "ہندی",
"Arabic (Saudi)": "عربی (سعودی)",
"Arabic (Egypt)": "عربی (مصر)",
"Bengali": "بنگالی",
"Punjabi": "پنجابی",
"Spanish": "ہسپانوی",
"French": "فرانسیسی",
"German": "جرمن",
"Turkish": "ترکی",
"Persian": "فارسی",
"Chinese": "چینی",
"Japanese": "جاپانی",
"Korean": "کوریائی",
"Indonesian": "انڈونیشیائی",
"Malay": "مالے",
"Words in one caption": "ایک کیپشن میں الفاظ",
"3 — tez viral": "3 — تیز وائرل",
"4 — viral (best)": "4 — وائرل (بہترین)",
"6 — aaram se": "6 — آرام سے",
"8 — lambi lines": "8 — لمبی لائنیں",
"3 · Write or paste the video script / spoken words here": "3 · ویڈیو کی اسکرپٹ / بولی ہوئی بات یہاں لکھیں یا پیسٹ کریں",
"🎤 Live Captions by Speaking": "🎤 بول کر لائیو کیپشنز",
"Clear Script": "اسکرپٹ صاف کریں",
"Caption style": "کیپشن اسٹائل",
"🔥 Hormozi — Bold Yellow": "🔥 Hormozi — بولڈ پیلا",
"🎤 Karaoke — Green Highlight": "🎤 کراوکی — سبز ہائی لائٹ",
"🚀 Beast — Red Highlight": "🚀 Beast — سرخ ہائی لائٹ",
"⬛ Minimal — Black Pill": "⬛ Minimal — کالا پل",
"🌙 Urdu Nastaliq": "🌙 اردو نستعلیق",
"Caption ki jagah": "کیپشن کی جگہ",
"Neeche": "نیچے",
"Beech mein": "درمیان میں",
"Upar": "اوپر",
"Font size:": "فونٹ سائز:",
"✨ Generate Captions — With Timing": "✨ کیپشنز بنائیں — ٹائمنگ کے ساتھ",
"Captions — you can change timing (seconds) and text, ▶ will play the video from there": "کیپشنز — ٹائمنگ (سیکنڈ) اور متن بدل سکتے ہیں، ▶ سے ویڈیو وہاں سے چلے گی",
"No captions have been created yet — press the button above.": "ابھی کیپشنز نہیں بنے — اوپر والا بٹن دبائیں۔",
"⬇ SRT Download": "⬇ SRT ڈاؤن لوڈ",
"⬇ VTT Download": "⬇ VTT ڈاؤن لوڈ",
"Copy Captions": "کیپشنز کاپی کریں",
"The SRT file uploads directly to YouTube, Facebook, TikTok and CapCut / Premiere — captions will appear stuck on the video. If you want captions burned permanently into the video or the whole video edited, contact us on WhatsApp in the Dubbing section below — the CKL team will do it.": "SRT فائل YouTube، Facebook، TikTok اور CapCut / Premiere میں سیدھی اپ لوڈ ہوتی ہے — کیپشنز ویڈیو پر چپکے ہوئے نظر آئیں گے۔ ویڈیو کے اندر کیپشنز ہمیشہ کے لیے برن کروانا ہو یا پوری ویڈیو ایڈٹ کروانی ہو، تو نیچے ڈبنگ والے حصے میں WhatsApp پر رابطہ کر لیں — CKL ٹیم کر دے گی۔",
"AI Video · Dubbing (Device Voices)": "ویڈیو · ڈبنگ (Device Voices)",
"🗣️ Dubbing (Device Voices) — Hear Your Video in Another Language": "🗣️ ڈبنگ (Device Voices) — اپنی ویڈیو دوسری زبان میں سنائیں",
"Ek hi video, kai zubanein — Urdu video ko English, Arabic, Hindi ya kisi aur zuban mein dub kar ke sunayein. Dubbing aap ke device ki apni awazon (voices) se hoti hai, is liye jo zubanein aap ke phone / computer mein mojood hain, wohi yahan nazar aayengi — zyada tar devices par 30–50+ zubanein mil jati hain. Script ka tarjuma Google Translate se ek click mein khul jata hai; tarjuma yahan paste karein aur dub chala dein.": "ایک ہی ویڈیو، کئی زبانیں — اردو ویڈیو کو انگریزی، عربی، ہندی یا کسی اور زبان میں ڈب کر کے سنائیں۔ ڈبنگ آپ کے آلے کی اپنی آوازوں سے ہوتی ہے، اس لیے جو زبانیں آپ کے فون / کمپیوٹر میں موجود ہیں، وہی یہاں نظر آئیں گی — زیادہ تر آلات پر 30–50+ زبانیں مل جاتی ہیں۔ اسکرپٹ کا ترجمہ Google Translate سے ایک کلک میں کھل جاتا ہے؛ ترجمہ یہاں پیسٹ کریں اور ڈب چلا دیں۔",
"Dubbing language (target language)": "ڈبنگ کی زبان (ہدف زبان)",
"Telugu": "تیلگو",
"Tamil": "تامل",
"Marathi": "مراٹھی",
"Gujarati": "گجراتی",
"Spanish (Spain)": "ہسپانوی (اسپین)",
"Spanish (Mexico)": "ہسپانوی (میکسیکو)",
"Italian": "اطالوی",
"Portuguese (Brazil)": "پرتگالی (برازیل)",
"Portuguese (Portugal)": "پرتگالی (پرتگال)",
"Russian": "روسی",
"Chinese (Simplified)": "چینی (آسان)",
"Chinese (Taiwan)": "چینی (تائیوان)",
"Thai": "تھائی",
"Vietnamese": "ویتنامی",
"Dutch": "ولندیزی",
"Polish": "پولش",
"Ukrainian": "یوکرینی",
"Swedish": "سویڈش",
"Danish": "ڈینش",
"Norwegian": "نارویجین",
"Finnish": "فننش",
"Greek": "یونانی",
"Hebrew": "عبرانی",
"Swahili": "سواحلی",
"Filipino": "فلپائنی",
"Nepali": "نیپالی",
"Sinhala": "سنہالی",
"Burmese": "برمی",
"Amharic": "امہاری",
"Hausa": "ہاؤسا",
"Voice — available voices for this language": "آواز (voice) — اس زبان کی دستیاب آوازیں",
"Voice speed:": "آواز کی رفتار:",
"Voice tone (pitch):": "آواز کا لہجہ (pitch):",
"Dubbing script — paste the translated text here": "ڈبنگ کی اسکرپٹ — ترجمہ شدہ متن یہاں پیسٹ کریں",
"⬆ Bring the Caption Text Here": "⬆ کیپشنز والا متن یہاں لائیں",
"🌐 Translate the Script — Open Google Translate ↗": "🌐 اسکرپٹ کا ترجمہ — Google Translate کھولیں ↗",
"▶ Play Dub — With Video": "▶ ڈب چلائیں — ویڈیو کے ساتھ",
"🔊 Play Voice Only": "🔊 صرف آواز سنائیں",
"⏹ Stop": "⏹ روکیں",
"In Dub Play, the original video's audio is muted and the new language's voice speaks at each caption's time — just like dubbing. This preview uses your device's voice; if you want a studio-quality dubbed video file (natural AI voice, with burned-in captions, ready-to-upload MP4), get it made by CKL:": "ڈب چلانے میں اصل ویڈیو کی آواز بند (mute) ہو جاتی ہے اور ہر کیپشن کے وقت پر نئی زبان کی آواز بولتی ہے — بالکل ڈبنگ کی طرح۔ یہ پریویو آپ کے آلے کی آواز ہے؛ اسٹوڈیو کوالٹی ڈب شدہ ویڈیو فائل (قدرتی AI آواز، کیپشنز برن کے ساتھ، اپ لوڈ کے لیے تیار MP4) چاہیے تو CKL سے بنوا لیں:",
"💬 WhatsApp — Dubbing & Subtitles Karwayein": "💬 WhatsApp — ڈبنگ و سب ٹائٹلز کروائیں",
"📣 Video Editing & SMM Packages Dekhein": "📣 ویڈیو ایڈیٹنگ و SMM پیکجز دیکھیں",
"🇵🇰 Pakistan": "🇵🇰 پاکستان",
"🇬🇧 United Kingdom": "🇬🇧 برطانیہ",
"🇺🇸 United States": "🇺🇸 امریکہ",
"🇨🇳 China": "🇨🇳 چین",
"🇯🇵 Japan": "🇯🇵 جاپان",
"Country Tools — Every Country, Its Own Language": "ملکی ٹولز — ہر ملک، اپنی زبان",
"Each country has its own separate section — that country's own popular tools, in that country's language: Pakistan (اردو), United Kingdom (English), United States (English), China (中文), Japan (日本語).": "ہر ملک کا اپنا الگ سیکشن — اس ملک کے اپنے مشہور ٹولز، اسی ملک کی زبان میں: پاکستان (اردو)، برطانیہ (انگریزی)، امریکہ (انگریزی)، چین (中文)، جاپان (日本語)۔",
"Pakistan — Urdu Tools": "پاکستان — اردو ٹولز",
"💡 Electricity Bill Calculator": "💡 بجلی بل کیلکولیٹر",
"Units likhein — NEPRA slabs ke mutabiq andaza bill nikal ayega (base tariff — NEPRA S.R.O. 279(I)/2026, effective 1 Jan 2026). Asal bill mein FPA, company ke charges aur late surcharge se farq ho sakta hai.": "یونٹس لکھیں — NEPRA سلیبز کے مطابق اندازاً بل نکل آئے گا (بنیادی ٹیرف — نیپرا S.R.O. 279(I)/2026، یکم جنوری 2026 سے نافذ)۔ اصل بل میں FPA، کمپنی کے چارجز اور لیٹ سرچارج سے فرق ہو سکتا ہے۔",
"Units (kWh) استعمال شدہ": "استعمال شدہ یونٹس (kWh)",
"Consumer type": "صارف کی قسم",
"Unprotected (عام صارف)": "غیر محفوظ (عام صارف)",
"Protected (200 units تک والے)": "محفوظ (200 یونٹ تک والے)",
"Fuel adjustment (Rs / unit)": "فیول ایڈجسٹمنٹ (روپے / یونٹ)",
"Slabs (unprotected): 1–100 units Rs 22.44 · 101–200 Rs 28.91 · 201–300 Rs 33.10 · 301–400 Rs 36.46 · 401–500 Rs 38.95 · 501–600 Rs 40.22 · 601–700 Rs 41.85 · 700+ Rs 47.20 per unit. Ye sirf andaza hai — apna asal bill apni bijli company (LESCO, IESCO, K-Electric waghera) se confirm karein.": "سلیبز (غیر محفوظ): 1–100 یونٹ 22.44 روپے · 101–200 : 28.91 روپے · 201–300 : 33.10 روپے · 301–400 : 36.46 روپے · 401–500 : 38.95 روپے · 501–600 : 40.22 روپے · 601–700 : 41.85 روپے · 700+ : 47.20 روپے فی یونٹ۔ یہ صرف اندازہ ہے — اپنا اصل بل اپنی بجلی کمپنی (LESCO، IESCO، K-Electric وغیرہ) سے تصدیق کریں۔",
"📱 PTA Mobile Tax Calculator": "📱 PTA موبائل ٹیکس کیلکولیٹر",
"Bahir se laya gaya mobile Pakistan mein register karne ka andaza PTA tax — Passport par kam, CNIC par zyada lagta hai.": "باہر سے لایا گیا موبائل پاکستان میں رجسٹر کرنے کا اندازاً PTA ٹیکس — پاسپورٹ پر کم، CNIC پر زیادہ لگتا ہے۔",
"Mashhoor phones": "مشہور فونز",
"Apni qeemat likhein (neeche)": "اپنی قیمت لکھیں (نیچے)",
"Phone ki qeemat (USD)": "فون کی قیمت (USD)",
"Dollar rate (PKR)": "ڈالر ریٹ (PKR)",
"Registration kis par?": "رجسٹریشن کس پر؟",
"Passport (kam tax)": "پاسپورٹ (کم ٹیکس)",
"CNIC (zyada tax)": "CNIC (زیادہ ٹیکس)",
"Phone ki qeemat (PKR)": "فون کی قیمت (PKR)",
"Tax slab": "ٹیکس سلیب",
"Ye PTA ke mashhoor published slabs par mabni andaza hai — asal tax hamesha PTA DIRBS (dirbs.pta.gov.pk) par apne IMEI se confirm karein, kyunke slabs waqt ke saath badal sakte hain.": "یہ PTA کے مشہور شائع شدہ سلیبز پر مبنی اندازہ ہے — اصل ٹیکس ہمیشہ PTA DIRBS (dirbs.pta.gov.pk) پر اپنے IMEI سے تصدیق کریں، کیونکہ سلیبز وقت کے ساتھ بدل سکتے ہیں۔",
"📸 Daraz / Shopify Product Photo Kit": "📸 Daraz / Shopify پروڈکٹ فوٹو کٹ",
"Ek click mein product photo tayyar: background saaf + 800×800 size + compress — Daraz aur Shopify listing ke liye perfect.": "ایک کلک میں پروڈکٹ فوٹو تیار: بیک گراؤنڈ صاف + 800×800 سائز + کمپریس — Daraz اور Shopify لسٹنگ کے لیے بہترین۔",
"Choose a product photo": "پروڈکٹ فوٹو چنیں",
"Prepare Photo": "فوٹو تیار کریں",
"⬇ 800×800 Download": "⬇ 800×800 ڈاؤن لوڈ",
"Works best on photos with white / light backgrounds.": "سفید / ہلکے بیک گراؤنڈ والی تصاویر پر سب سے بہتر کام کرتا ہے۔",
"Electricity duty (1.5%) + TV fee (Rs 35)": "بجلی ڈیوٹی (1.5%) + TV فیس (35 روپے)",
"$10/month": "$10/مہینہ",
"0 min": "0 منٹ",
"📣 Social Media Marketing Services": "📣 سوشل میڈیا مارکیٹنگ خدمات",
"Monthly packages for businesses in Pakistan and the UK / USA. We handle your social media — posts, reels and stories on every package, with ads management and YouTube channel handling in the Premium package — so you can focus on your business. Every engagement starts with a": "پاکستان اور برطانیہ / امریکہ کے کاروباروں کے لیے ماہانہ پیکجز۔ ہم آپ کا سوشل میڈیا سنبھالتے ہیں — ہر پیکج میں پوسٹس، ریلز اور اسٹوریز، اور Premium پیکج میں ایڈز مینجمنٹ اور YouTube چینل ہینڈلنگ — تاکہ آپ اپنے کاروبار پر توجہ دے سکیں۔ ہر معاہدہ شروع ہوتا ہے ایک",
"free audit & consultation": "مفت آڈٹ و مشاورت",
": we review your pages first and tell you honestly what needs fixing. Monthly contract — no long lock-in.": ": ہم پہلے آپ کے پیجز کا جائزہ لیتے ہیں اور ایمانداری سے بتاتے ہیں کہ کیا ٹھیک کرنا ہے۔ ماہانہ معاہدہ — کوئی لمبی پابندی نہیں۔",
"🇵🇰 Pakistan — Packages": "🇵🇰 پاکستان — پیکجز",
"Prices per month, in PKR": "قیمتیں فی مہینہ، PKR میں",
"Starter": "اسٹارٹر",
"Standard": "اسٹینڈرڈ",
"Premium": "پریمیم",
"Most Popular": "سب سے مقبول",
"For small businesses starting on social media": "سوشل میڈیا شروع کرنے والے چھوٹے کاروباروں کے لیے",
"For growing businesses that want regular sales enquiries": "بڑھتے کاروباروں کے لیے جو باقاعدہ فروخت کی پوچھ گچھ چاہتے ہیں",
"For brands that want daily presence on every platform": "ان برانڈز کے لیے جو ہر پلیٹ فارم پر روزانہ موجودگی چاہتے ہیں",
"Rs 15,000–20,000": "15,000–20,000 روپے",
"Rs 25,000–40,000": "25,000–40,000 روپے",
"Rs 50,000–75,000": "50,000–75,000 روپے",
"per month": "فی مہینہ",
"12 posts per month": "ماہانہ 12 پوسٹس",
"4 reels per month": "ماہانہ 4 ریلز",
"1 platform (Facebook or Instagram)": "1 پلیٹ فارم (Facebook یا Instagram)",
"Stories included": "اسٹوریز شامل",
"WhatsApp support": "WhatsApp سپورٹ",
"Start on WhatsApp": "WhatsApp پر شروع کریں",
"20 posts per month": "ماہانہ 20 پوسٹس",
"8 reels per month": "ماہانہ 8 ریلز",
"2–3 platforms handled": "2–3 پلیٹ فارم سنبھالے جاتے ہیں",
"Monthly performance report": "ماہانہ کارکردگی رپورٹ",
"Daily posts": "روزانہ پوسٹس",
"Reels included regularly": "ریلز باقاعدگی سے شامل",
"All platforms handled": "تمام پلیٹ فارم سنبھالے جاتے ہیں",
"Ads management included": "اشتہارات کا انتظام شامل",
"🇬🇧🇺🇸 UK / USA — Packages": "🇬🇧🇺🇸 برطانیہ / امریکہ — پیکجز",
"Prices per month, in USD — same inclusions as Pakistan": "قیمتیں فی مہینہ، USD میں — وہی سہولتیں جو پاکستان کے لیے ہیں",
"What we handle for you": "ہم آپ کے لیے کیا سنبھالتے ہیں",
"Posts, reels & stories — planned and published for you": "پوسٹس، ریلز و اسٹوریز — آپ کے لیے منصوبہ بندی کر کے شائع کی جاتی ہیں",
"Complete social media account handling — Facebook, Instagram, TikTok & LinkedIn (not just Facebook / Instagram)": "مکمل سوشل میڈیا اکاؤنٹ ہینڈلنگ — Facebook، Instagram، TikTok و LinkedIn (صرف Facebook / Instagram نہیں)",
"YouTube channel creation & handling — uploads, SEO and thumbnails": "YouTube چینل بنانا و سنبھالنا — اپ لوڈز، SEO اور تھمب نیلز",
"Ads management on Facebook, Instagram & YouTube": "Facebook، Instagram و YouTube پر اشتہارات کا انتظام",
"Monthly report — what was posted and what it achieved": "ماہانہ رپورٹ — کیا شائع ہوا اور اس سے کیا حاصل ہوا",
"WhatsApp support throughout the month": "پورے مہینے WhatsApp سپورٹ",
"Please note — ad spend is separate:": "نوٹ — اشتہارات کا خرچ الگ ہے:",
"the money spent on Facebook / Instagram / YouTube ads is paid by you directly to those platforms. It is": "Facebook / Instagram / YouTube اشتہارات پر خرچ ہونے والی رقم آپ براہ راست ان پلیٹ فارمز کو دیتے ہیں۔ یہ",
"not": "نہیں",
"included in our monthly fee above. Our fee covers the content, handling and management only.": "ہماری اوپر والی ماہانہ فیس میں شامل۔ ہماری فیس صرف مواد، سنبھال اور انتظام کی ہے۔",
"Get your free audit & consultation": "اپنا مفت آڈٹ و مشاورت حاصل کریں",
"Message us on WhatsApp — we will review your pages and suggest the right package. No lock-in, monthly contract.": "WhatsApp پر پیغام بھیجیں — ہم آپ کے پیجز کا جائزہ لے کر درست پیکج تجویز کریں گے۔ کوئی پابندی نہیں، ماہانہ معاہدہ۔",
"+92 310 4430089 (Normal WhatsApp)": "+92 310 4430089 (عام WhatsApp)",
"+92 306 5414419 (Business WhatsApp)": "+92 306 5414419 (کاروباری WhatsApp)",
"🌐 Website Building": "🌐 ویب سائٹ بنانا",
"We build every kind of website — business websites, online stores, services & booking websites, landing pages and portfolios. Prices below are": "ہم ہر قسم کی ویب سائٹ بناتے ہیں — کاروباری ویب سائٹس، آن لائن اسٹورز، خدمات و بکنگ ویب سائٹس، لینڈنگ پیجز اور پورٹ فولیوز۔ نیچے دی گئی قیمتیں",
"one-time": "یک وقتی",
"prices; they are not part of the monthly social media fee.": "قیمتیں ہیں؛ یہ ماہانہ سوشل میڈیا فیس کا حصہ نہیں۔",
"🇵🇰 Pakistan": "🇵🇰 پاکستان",
"One-time prices in PKR": "PKR میں یک وقتی قیمتیں",
"🇬🇧🇺🇸 UK / USA": "🇬🇧🇺🇸 برطانیہ / امریکہ",
"One-time prices in USD": "USD میں یک وقتی قیمتیں",
"Landing Page": "لینڈنگ پیج",
"One-page website for a product, offer or campaign": "کسی پروڈکٹ، آفر یا مہم کے لیے ایک صفحے کی ویب سائٹ",
"Rs 15,000–25,000": "15,000–25,000 روپے",
"Business Website": "کاروباری ویب سائٹ",
"5–10 pages — company profile, services, contact": "5–10 صفحات — کمپنی پروفائل، خدمات، رابطہ",
"Rs 35,000–60,000": "35,000–60,000 روپے",
"Online Store": "آن لائن اسٹور",
"Shopify / WooCommerce — products, payments, orders": "Shopify / WooCommerce — پروڈکٹس، ادائیگیاں، آرڈرز",
"Rs 60,000–120,000": "60,000–120,000 روپے",
"Custom Web App": "کسٹم ویب ایپ",
"Built to your exact requirement — price on quotation": "آپ کی عین ضرورت کے مطابق — قیمت کوٹیشن پر",
"Rs 150,000+": "150,000+ روپے",
"Services / Booking Website": "خدمات / بکنگ ویب سائٹ",
"Portfolio": "پورٹ فولیو",
"Domain & hosting:": "ڈومین و ہوسٹنگ:",
"domain is separate and charged at cost. Hosting starts from": "ڈومین الگ ہے اور اصل لاگت پر لی جاتی ہے۔ ہوسٹنگ شروع ہوتی ہے",
"Rs 499/month": "499 روپے/مہینہ",
"(Pakistan) or": "(پاکستان) یا",
"(UK / USA). Custom Web App prices are given after a quotation, based on your requirements.": "(برطانیہ / امریکہ)۔ کسٹم ویب ایپ کی قیمتیں آپ کی ضروریات کے مطابق کوٹیشن کے بعد دی جاتی ہیں۔",
"Order your website on WhatsApp": "اپنی ویب سائٹ WhatsApp پر آرڈر کریں",
"Tell us what kind of website you need — we will confirm the exact price and timeline first.": "بتائیں آپ کو کس قسم کی ویب سائٹ چاہیے — ہم پہلے درست قیمت اور وقت کی تصدیق کریں گے۔",
"💻 Business Software": "💻 کاروباری سافٹ ویئر",
"SalonBook — Live Demo": "SalonBook — لائیو ڈیمو",
"RestoFlow — Live Demo": "RestoFlow — لائیو ڈیمو",
"GymDesk — Live Demo": "GymDesk — لائیو ڈیمو",
"SchoolDesk — Live Demo": "SchoolDesk — لائیو ڈیمو",
"CareFlow — Live Demo": "CareFlow — لائیو ڈیمو",
"Business Software — Salon, Restaurant, Gym, School & Hospital": "کاروباری سافٹ ویئر — سیلون، ریستوراں، جم، سکول و ہسپتال",
"Ready-made software for everyday businesses —": "روزانہ کے کاروباروں کے لیے تیار سافٹ ویئر —",
"registration bilkul free": "رجسٹریشن بالکل مفت",
", first": "، پہلے",
"14 din ka free trial": "14 دن کا مفت ٹرائل",
", then a small monthly plan. Every software runs on both phone and laptop.": "، پھر چھوٹا سا ماہانہ پلان۔ ہر سافٹ ویئر فون اور لیپ ٹاپ دونوں پر چلتا ہے۔",
"Below, a live demo of every software is running inside this website": "نیچے ہر سافٹ ویئر کا لائیو ڈیمو اسی ویب سائٹ کے اندر چل رہا ہے",
"— try booking, queue, orders, kitchen display, check-in, attendance, fees and billing yourself. Plans:": "— بکنگ، قطار، آرڈرز، کچن ڈسپلے، چیک ان، حاضری، فیسیں اور بلنگ خود آزما کر دیکھیں۔ پلانز:",
"Starter Rs 2,000/month": "اسٹارٹر 2,000 روپے/مہینہ",
"Standard Rs 2,999/month": "اسٹینڈرڈ 2,999 روپے/مہینہ",
"· UK / USA": "· برطانیہ / امریکہ",
"· Multi-branch": "· ملٹی برانچ",
"Demo prices currency:": "ڈیمو قیمتوں کی کرنسی:",
"Neeche saare demos ki prices isi currency mein badal jayengi — rates wahi jo Currency Converter ke hain: 1 USD = PKR 276.27 · 1 GBP = PKR 359.88.": "نیچے سارے ڈیموز کی قیمتیں اسی کرنسی میں بدل جائیں گی — ریٹس وہی جو کرنسی کنورٹر کے ہیں: 1 USD = PKR 276.27 · 1 GBP = PKR 359.88۔",
"SalonBook — Salon Booking": "SalonBook — سیلون بکنگ",
"Salon Booking Software — SalonBook": "سیلون بکنگ سافٹ ویئر — SalonBook",
"Solution to salon rush: customers book online in advance — whose turn comes at what time is decided beforehand.": "سیلون کے رش کا حل: گاہک پیشگی آن لائن بکنگ کریں — کس وقت کس کا نمبر آئے گا، پہلے سے طے ہو جاتا ہے۔",
"Book by choosing a service, barber, date and time slot — get your token number instantly": "سروس، حجام، تاریخ اور وقت کا سلاٹ چن کر بکنگ — ٹوکن نمبر فوراً ملتا ہے",
"Live queue: waiting · in chair · done — rush khatam": "لائیو قطار: انتظار · کرسی پر · مکمل — رش ختم",
"A complete record of services, prices, barbers and customers": "سروسز، قیمتوں، حجاموں اور گاہکوں کا پورا ریکارڈ",
"Clear dashboard of daily bookings and earnings": "روز کی بکنگز اور کمائی کا صاف ڈیش بورڈ",
"RestoFlow — Restaurant Automation": "RestoFlow — ریستوراں آٹومیشن",
"Restaurant Automation Software — RestoFlow": "ریستوراں آٹومیشن سافٹ ویئر — RestoFlow",
"Entire restaurant on automation: from table booking to kitchen orders and billing — everything in one place.": "پورا ریستوراں آٹومیشن پر: ٹیبل بکنگ سے لے کر کچن آرڈر اور بلنگ تک — سب ایک ہی جگہ۔",
"Table booking and order management on one screen": "ٹیبل بکنگ اور آرڈر مینجمنٹ ایک اسکرین پر",
"Kitchen display — orders go straight to the kitchen, mistakes end": "کچن ڈسپلے — آرڈر سیدھا کچن میں، غلطی ختم",
"Billing and receipts — daily sales account prepared automatically": "بلنگ اور رسیدیں — روز کی فروخت کا حساب خود تیار",
"Change the menu, items and rates anytime": "مینیو، آئٹمز اور ریٹس کبھی بھی بدلیں",
"GymDesk — Gym Management": "GymDesk — جم مینجمنٹ",
"Gym Management Software — GymDesk": "جم مینجمنٹ سافٹ ویئر — GymDesk",
"A complete system for members, attendance and fees — the gym owner's daily headache ends.": "ممبرز، حاضری اور فیسوں کا پورا نظام — جم مالک کے لیے روز کا دردِ سر ختم۔",
"Record of members and membership plans": "ممبرز اور ممبرشپ پلانز کا ریکارڈ",
"Rozana hazri (attendance) — QR / PIN check-in": "روزانہ حاضری — QR / PIN چیک ان",
"Fee due par member ko WhatsApp reminder": "فیس واجب ہونے پر ممبر کو WhatsApp یاد دہانی",
"Trainers, batches and income reports": "ٹرینرز، بیچز اور آمدنی رپورٹس",
"SchoolDesk — School Management": "SchoolDesk — سکول مینجمنٹ",
"School Management Software — SchoolDesk": "سکول مینجمنٹ سافٹ ویئر — SchoolDesk",
"Students, attendance sheets, fees and results — the school's complete record in one software.": "طلبہ، حاضری شیٹس، فیسیں اور نتائج — سکول کا پورا ریکارڈ ایک سافٹ ویئر میں۔",
"Daily attendance sheets (Present / Absent) and monthly attendance report": "روزانہ حاضری شیٹس (حاضر / غیر حاضر) اور ماہانہ حاضری رپورٹ",
"Students ka record — class, roll number, parent ka phone": "طلبہ کا ریکارڈ — کلاس، رول نمبر، والدین کا فون",
"Fee management — Paid / Due / Overdue, parent ko WhatsApp reminder": "فیس مینجمنٹ — ادا / واجب / زائد المیعاد، والدین کو WhatsApp یاد دہانی",
"Exams, results and downloadable report cards · timetable · notices": "امتحانات، نتائج اور ڈاؤن لوڈ کے قابل رپورٹ کارڈز · ٹائم ٹیبل · نوٹس",
"CareFlow — Hospital & Clinic": "CareFlow — ہسپتال و کلینک",
"Hospital / Clinic Software — CareFlow": "ہسپتال / کلینک سافٹ ویئر — CareFlow",
"Clinic ki OPD asaan: mareez advance booking kare, token number mile — intezar ki line khatam.": "کلینک کی OPD آسان: مریض پیشگی بکنگ کرے، ٹوکن نمبر ملے — انتظار کی لائن ختم۔",
"Book an appointment by choosing a doctor, date and time slot — token number (e.g. A-04)": "ڈاکٹر، تاریخ اور وقت کا سلاٹ چن کر اپائنٹمنٹ — ٹوکن نمبر (مثلاً A-04)",
"Live OPD queue and patient records": "لائیو OPD قطار اور مریضوں کے ریکارڈ",
"Writing prescriptions and billing (consultation + tests, auto total)": "نسخہ لکھنا اور بلنگ (مشورہ + ٹیسٹ، خودکار کل)",
"Pharmacy stock — low-stock alerts and a daily OPD report": "فارمیسی اسٹاک — کم اسٹاک الرٹ اور روزانہ OPD رپورٹ",
"Free Registration": "مفت رجسٹریشن",
"Free Trial — register on WhatsApp": "مفت ٹرائل — WhatsApp پر رجسٹر کریں",
"⚠ These are LIVE DEMOs — with sample data": "⚠ یہ لائیو ڈیمو ہیں — نمونہ ڈیٹا کے ساتھ",
"No account is created here, there is no sign-in, and your data is not saved. Whatever you type is only for trying it out — closing or refreshing the page resets everything. For the real software, register for a free trial on WhatsApp.": "یہاں کوئی اکاؤنٹ نہیں بنتا، کوئی سائن ان نہیں ہے، اور آپ کا ڈیٹا محفوظ نہیں ہوتا۔ جو کچھ لکھیں وہ صرف آزمانے کے لیے ہے — صفحہ بند یا ریفریش کرنے پر سب ری سیٹ ہو جاتا ہے۔ اصل سافٹ ویئر کے لیے WhatsApp پر مفت ٹرائل رجسٹر کریں۔",
"LIVE DEMO — Sample Data": "لائیو ڈیمو — نمونہ ڈیٹا",
"This is a LIVE DEMO — with sample data.": "یہ لائیو ڈیمو ہے — نمونہ ڈیٹا کے ساتھ۔",
"No account is created here, there is no sign-in, and your data is not saved. Anything you type is only for trying it out — do not enter real data here.": "یہاں کوئی اکاؤنٹ نہیں بنتا، کوئی سائن ان نہیں ہے اور آپ کا ڈیٹا محفوظ نہیں ہوتا۔ جو کچھ لکھیں وہ صرف آزمانے کے لیے ہے — اصل ڈیٹا یہاں مت لکھیں۔",
"↺ Reset demo": "↺ ڈیمو ری سیٹ کریں",
"Try the live demo of each software above, right here on this website. This is only a demo with sample data — no account is created here and no data is saved. If you like it, message us on WhatsApp and we will activate your 14-day free trial. If you don't like it, there are no charges.": "اوپر ہر سافٹ ویئر کا لائیو ڈیمو اسی ویب سائٹ میں چلا کر دیکھیں۔ یہ صرف نمونہ ڈیٹا کے ساتھ ڈیمو ہے — یہاں کوئی اکاؤنٹ نہیں بنتا اور ڈیٹا محفوظ نہیں ہوتا۔ پسند آئے تو WhatsApp پر پیغام کریں، ہم آپ کا 14 دن کا مفت ٹرائل فعال کر دیں گے۔ پسند نہ آئے تو کوئی چارجز نہیں۔",
"14-Day Free Trial": "14 دن کا مفت ٹرائل",
"Free Demo on WhatsApp": "WhatsApp پر مفت ڈیمو",
"▶ Run the Live Demo Here": "▶ لائیو ڈیمو یہاں چلائیں",
"Live Demo": "لائیو ڈیمو",
"Try creating a booking — you'll get a token number instantly and it will appear in the live queue. Change the status in the queue: Waiting → In Chair → Done.": "بکنگ بنا کر دیکھیں — ٹوکن نمبر فوراً ملے گا اور لائیو قطار میں نظر آئے گا۔ قطار میں حالت بدلیں: انتظار → کرسی پر → مکمل۔",
"✂️ New Booking": "✂️ نئی بکنگ",
"Customer name": "گاہک کا نام",
"Customer phone (WhatsApp number)": "گاہک کا فون (WhatsApp نمبر)",
"Service": "سروس",
"Barber": "حجام",
"Any": "کوئی بھی",
"Date": "تاریخ",
"Time slot": "وقت کا سلاٹ",
"Book — Get a Token": "بکنگ کریں — ٹوکن لیں",
"🪑 Aaj ki Live Queue": "🪑 آج کی لائیو قطار",
"Aaj ki kamai (Done bookings)": "آج کی کمائی (مکمل بکنگز)",
"Total Bookings": "کل بکنگز",
"Waiting": "انتظار میں",
"In Chair": "کرسی پر",
"Done": "مکمل",
"SalonBook ka 14-Day Free Trial — WhatsApp": "SalonBook کا 14 دن کا مفت ٹرائل — WhatsApp",
"Place an order for the table — the order will go straight to the Kitchen Display. Every order": "ٹیبل کے لیے آرڈر لگائیں — آرڈر سیدھا کچن ڈسپلے پر جائے گا۔ ہر آرڈر",
"New": "نیا",
"starts with the status, then the flow: New → Preparing → Ready → Served (dine-in) / Delivered (takeaway · delivery). The bill automatically adds up Subtotal + Tax + Total — you can change the tax rate from the form below. Below there are also table reservations and today's daily sales report.": "حالت سے شروع ہوتا ہے، پھر بہاؤ: نیا → تیاری جاری → تیار → پیش (ڈائن ان) / ڈیلیور (ٹیک اوے · ڈیلیوری)۔ بل میں ذیلی کل + ٹیکس + کل خود بن جاتا ہے — ٹیکس شرح نیچے فارم سے بدل سکتے ہیں۔ نیچے ٹیبل ریزرویشن اور آج کی روزانہ فروخت رپورٹ بھی ہے۔",
"🧾 New Order": "🧾 نیا آرڈر",
"Table / Order type": "ٹیبل / آرڈر کی قسم",
"Takeaway": "ٹیک اوے",
"Delivery": "ڈیلیوری",
"Menu item": "مینیو آئٹم",
"Quantity": "مقدار",
"Tax rate (%) — har bill par": "ٹیکس شرح (%) — ہر بل پر",
"Order Kitchen Mein Bhejein": "آرڈر کچن میں بھیجیں",
"👨‍🍳 Kitchen Display — Live Orders": "👨‍🍳 کچن ڈسپلے — لائیو آرڈرز",
"Subtotal (Served / Delivered orders)": "ذیلی کل (پیش / ڈیلیور شدہ آرڈرز)",
"Tax (": "ٹیکس (",
"Total Bill": "کل بل",
"Total Orders": "کل آرڈرز",
"Preparing": "تیاری جاری",
"Ready": "تیار",
"Served / Delivered": "پیش / ڈیلیور شدہ",
"📅 Table Reservation": "📅 ٹیبل ریزرویشن",
"Time": "وقت",
"Table": "ٹیبل",
"Save Reservation": "ریزرویشن محفوظ کریں",
"📋 Reservations": "📋 ریزرویشنز",
"📊 Daily Sales Report — Aaj": "📊 روزانہ فروخت رپورٹ — آج",
"RestoFlow ka 14-Day Free Trial — WhatsApp": "RestoFlow کا 14 دن کا مفت ٹرائل — WhatsApp",
"Add a member — each member's own QR code (with their PIN) will be created in the list. Check-in works two ways: by scanning the member's QR code, or by entering their 4-digit PIN — attendance will be marked instantly and will appear in today's list.": "ممبر شامل کریں — ہر ممبر کا اپنا QR کوڈ (اس کے PIN کے ساتھ) فہرست میں بن جائے گا۔ چیک ان دو طریقوں سے ہوتا ہے: ممبر کا QR کوڈ اسکین کر کے، یا اس کا 4 ہندسوں والا PIN لکھ کر — حاضری فوراً لگ جائے گی اور آج کی فہرست میں نظر آئے گی۔",
"➕ New Member": "➕ نیا ممبر",
"Member name": "ممبر کا نام",
"Phone (WhatsApp)": "فون (WhatsApp)",
"Join date": "شمولیت کی تاریخ",
"Plan": "پلان",
"Check-in PIN (4 digit)": "چیک ان PIN (4 ہندسے)",
"Add Member": "ممبر شامل کریں",
"📷 QR Check-In": "📷 QR چیک ان",
"The member shows their QR code (next to each member's name in the list below) at the counter — when staff scan the QR, their PIN is read automatically. Type / paste the code read by the scanner here, or the one next to the member's QR in the list": "ممبر اپنا QR کوڈ (نیچے فہرست میں ہر ممبر کے نام کے ساتھ) کاؤنٹر پر دکھاتا ہے — عملہ QR اسکین کرے تو اس کا PIN خود پڑھ جاتا ہے۔ اسکینر سے پڑھا ہوا کوڈ یہاں لکھیں / پیسٹ کریں، یا فہرست میں ممبر کے QR کے ساتھ والا",
"QR Check-In": "QR چیک ان",
"press the button:": "بٹن دبائیں:",
"Scanned QR code": "اسکین شدہ QR کوڈ",
"QR Se Check-In": "QR سے چیک ان",
"✅ PIN Check-In": "✅ PIN چیک ان",
"Enter PIN": "PIN لکھیں",
"Check-In": "چیک ان",
"📋 Members & Aaj ki Hazri": "📋 ممبرز و آج کی حاضری",
"Fees Collected (is demo mein)": "وصول شدہ فیسیں (اس ڈیمو میں)",
"Total Members": "کل ممبرز",
"Aaj Check-In": "آج چیک ان",
"Fee Paid": "فیس ادا",
"Fee Due": "فیس واجب",
"GymDesk ka 14-Day Free Trial — WhatsApp": "GymDesk کا 14 دن کا مفت ٹرائل — WhatsApp",
"Add a student, mark attendance in one click (Present / Absent) and change fee status (Paid / Due) — the monthly record will build itself.": "طالب علم شامل کریں، ایک کلک میں حاضری لگائیں (حاضر / غیر حاضر) اور فیس کی حالت بدلیں (ادا / واجب) — ماہانہ ریکارڈ خود بنتا جائے گا۔",
"➕ New Student": "➕ نیا طالب علم",
"Student name": "طالب علم کا نام",
"Class": "کلاس",
"Roll No.": "رول نمبر",
"Monthly fee (Rs)": "ماہانہ فیس (روپے)",
"Parent WhatsApp": "والدین کا WhatsApp",
"Add Student": "طالب علم شامل کریں",
"📒 Class Register — Hazri & Fees": "📒 کلاس رجسٹر — حاضری و فیسیں",
"Fees Collected": "وصول شدہ فیسیں",
"📅 Monthly Attendance Report —": "📅 ماہانہ حاضری رپورٹ —",
"Is Month": "اس مہینہ",
"Marking daily attendance (P / A) keeps this monthly report updated automatically.": "روز کی حاضری (حاضر / غیر حاضر) لگانے سے یہ ماہانہ رپورٹ خود اپ ڈیٹ ہوتی رہتی ہے۔",
"📝 Marks Entry — Har Subject": "📝 نمبرات کا اندراج — ہر مضمون",
"Choose Student": "طالب علم چنیں",
"English (100 mein se)": "انگریزی (100 میں سے)",
"Urdu (100 mein se)": "اردو (100 میں سے)",
"Math (100 mein se)": "ریاضی (100 میں سے)",
"Science (100 mein se)": "سائنس (100 میں سے)",
"Islamiyat (100 mein se)": "اسلامیات (100 میں سے)",
"Save Marks": "نمبرات محفوظ کریں",
"🏆 Report Card": "🏆 رپورٹ کارڈ",
"Students": "طلبہ",
"Present Aaj": "آج حاضر",
"Absent Aaj": "آج غیر حاضر",
"SchoolDesk ka 14-Day Free Trial — WhatsApp": "SchoolDesk کا 14 دن کا مفت ٹرائل — WhatsApp",
"Try creating a patient appointment — you'll get a token number (e.g. A-04) instantly, the OPD queue will run live, and the bill for consultation + tests will be created automatically.": "مریض کی اپائنٹمنٹ بنا کر دیکھیں — ٹوکن نمبر (مثلاً A-04) فوراً ملے گا، OPD قطار لائیو چلے گی، اور مشورے + ٹیسٹوں کا بل خود بن جائے گا۔",
"🩺 New Patient / Appointment": "🩺 نیا مریض / اپائنٹمنٹ",
"Patient name": "مریض کا نام",
"Age (years)": "عمر (سال)",
"Medical history": "طبی تاریخ",
"Doctor": "ڈاکٹر",
"Appointment date": "اپائنٹمنٹ کی تاریخ",
"Add a test (optional)": "ٹیسٹ شامل کریں (اختیاری)",
"No test": "کوئی ٹیسٹ نہیں",
"Get a Token — Join the Queue": "ٹوکن لیں — قطار میں شامل ہوں",
"💊 Write Prescription": "💊 نسخہ لکھیں",
"Select a patient (token)": "مریض چنیں (ٹوکن)",
"Prescription": "نسخہ",
"Save Prescription": "نسخہ محفوظ کریں",
"🎟️ Live OPD Queue & Billing": "🎟️ لائیو OPD قطار و بلنگ",
"Aaj ki OPD Collection (Done)": "آج کی OPD وصولی (مکمل)",
"💊 Pharmacy Stock — Dawai Add / Restock": "💊 فارمیسی اسٹاک — دوائی شامل / دوبارہ بھریں",
"Medicine name": "دوائی کا نام",
"Quantity (tablets / units)": "مقدار (گولیاں / یونٹس)",
"Add Stock": "اسٹاک شامل کریں",
"Stock 10 ya us se kam ho jaye to": "اسٹاک 10 یا اس سے کم ہو جائے تو",
"Low Stock": "کم اسٹاک",
"an alert appears — order the medicine before it runs out.": "الرٹ آ جاتا ہے — دوائی ختم ہونے سے پہلے منگوا لیں۔",
"🏪 Pharmacy Stock": "🏪 فارمیسی اسٹاک",
"Total Tokens": "کل ٹوکن",
"Doctor ke Paas": "ڈاکٹر کے پاس",
"CareFlow ka 14-Day Free Trial — WhatsApp": "CareFlow کا 14 دن کا مفت ٹرائل — WhatsApp",
"How to start?": "شروع کیسے کریں؟",
"Upar har software ka live demo isi website mein chala kar dekhein. Pasand aaye to registration bilkul free hai — WhatsApp par message karein, hum aap ka 14-day free trial activate kar denge. Pasand na aaye to koi charges nahi.": "اوپر ہر سافٹ ویئر کا لائیو ڈیمو اسی ویب سائٹ میں چلا کر دیکھیں۔ پسند آئے تو رجسٹریشن بالکل مفت ہے — WhatsApp پر پیغام کریں، ہم آپ کا 14 دن کا مفت ٹرائل فعال کر دیں گے۔ پسند نہ آئے تو کوئی چارجز نہیں۔",
"Free Tools — Always Free": "مفت ٹولز — ہمیشہ مفت",
"Pakistan · United Kingdom · United States · China · Japan — every country has its own tools, in its own language": "پاکستان · برطانیہ · امریکہ · چین · جاپان — ہر ملک کے اپنے ٹولز، اسی کی زبان میں",
"40 original dark Shopify themes — a live preview of every theme on its own page.": "40 اوریجنل ڈارک Shopify تھیمز — ہر تھیم کا لائیو پری ویو اس کے اپنے پیج پر۔",
"View Shop →": "شاپ دیکھیں →",
"View Themes →": "تھیمز دیکھیں →",
"Phone price (PKR)": "فون کی قیمت (PKR)",
"Phone C&F value (USD)": "فون کی C&F ویلیو (USD)",
"Reducing balance — bank loan / EMI (interest on the decreasing balance)": "ریڈیوسنگ بیلنس — بینک قرض / EMI (سود گھٹتے بیلنس پر)",
"Registering on which document?": "رجسٹریشن کس پر؟",
"Withholding Tax (CNIC only)": "ودہولڈنگ ٹیکس (صرف CNIC)",
"Pages (e.g. 1-3,5,8)": "پیجز (مثلاً 1-3,5,8)",
"(higher = more background removed)": "(زیادہ = زیادہ بیک گراؤنڈ کٹے گا)",
"JPEG (smallest size)": "JPEG (سب سے چھوٹا)",
"Keep the side ratio?": "سائیڈ ریشو برقرار؟",
"Yes — ratio lock": "ہاں — ریشو لاک",
"Write 2–3 lines about yourself...": "اپنے بارے میں 2–3 لائنیں...",
"Experience — one job per line": "تجربہ — ہر لائن ایک نوکری",
"Education — one degree per line": "تعلیم — ہر لائن ایک ڈگری",
"Features — one feature per line": "فیچرز — ہر لائن میں ایک فیچر",
"Sales Tax — USA (rate below)": "سیلز ٹیکس — USA (ریٹ نیچے)",
"Custom (rate below)": "کسٹم (ریٹ نیچے)",
"Uppercase letters (A-Z)": "بڑے حروف (A-Z)",
"New Password": "نیا پاس ورڈ",
"4x — four times the size": "4x — چار گنا سائز",
"3 — fast viral": "3 — تیز وائرل",
"6 — relaxed": "6 — آرام سے",
"8 — long lines": "8 — لمبی لائنیں",
"Privacy — mic captions:": "پرائیویسی — مائک والے کیپشنز:",
"Caption position": "کیپشن کی جگہ",
"Bottom": "نیچے",
"Middle": "بیچ میں",
"Top": "اوپر",
"🎬 Viral Subtitle Studio — Stylish Captions on Video": "🎬 وائرل سب ٹائٹل اسٹوڈیو — ویڈیو پر اسٹائلش کیپشنز",
"📣 View Video Editing & SMM Packages": "📣 ویڈیو ایڈیٹنگ اور SMM پیکیجز دیکھیں",
"💬 WhatsApp — Get Dubbing & Subtitles Done": "💬 WhatsApp — ڈبنگ اور سب ٹائٹلز کروائیں",
"🔍 View Live Weather": "🔍 لائیو موسم دیکھیں",
"14-day free trial": "14 دن کا مفت ٹرائل",
"14 Days": "14 دن",
"Live queue: waiting · in chair · done — no more rush": "لائیو قطار: انتظار · کرسی پر · مکمل — رش ختم",
"Daily attendance — QR / PIN check-in": "روزانہ حاضری — QR / PIN چیک ان",
"WhatsApp reminder to the member when a fee is due": "فیس واجب ہونے پر ممبر کو WhatsApp یاد دہانی",
"Easy clinic OPD: patients book in advance, get a token number — no more waiting in line.": "کلینک کی OPD آسان: مریض ایڈوانس بکنگ کرے، ٹوکن نمبر ملے — انتظار کی لائن ختم۔",
"🪑 Today’s Live Queue": "🪑 آج کی لائیو قطار",
"Today’s earnings (done bookings)": "آج کی کمائی (مکمل بکنگز)",
"Tax rate (%) — on every bill": "ٹیکس ریٹ (%) — ہر بل پر",
"Send Order to Kitchen": "آرڈر کچن میں بھیجیں",
"📊 Daily Sales Report — Today": "📊 روزانہ سیلز رپورٹ — آج",
"Check-In with QR": "QR سے چیک ان",
"📋 Members & Today’s Attendance": "📋 ممبرز و آج کی حاضری",
"Fees Collected (in this demo)": "فیس وصولی (اس ڈیمو میں)",
"Check-ins Today": "آج چیک ان",
"📒 Class Register — Attendance & Fees": "📒 کلاس رجسٹر — حاضری و فیس",
"This Month": "اس مہینہ",
"📝 Marks Entry — Every Subject": "📝 نمبرات کا اندراج — ہر مضمون",
"English (out of 100)": "انگریزی (100 میں سے)",
"Urdu (out of 100)": "اردو (100 میں سے)",
"Math (out of 100)": "ریاضی (100 میں سے)",
"Science (out of 100)": "سائنس (100 میں سے)",
"Islamiyat (out of 100)": "اسلامیات (100 میں سے)",
"Present Today": "آج حاضر",
"Absent Today": "آج غیر حاضر",
"e.g. Sugar, BP — or None": "مثلاً شوگر، BP — یا کوئی نہیں",
"Today’s OPD Collection (Done)": "آج کی OPD وصولی (مکمل)",
"💊 Pharmacy Stock — Add / Restock Medicine": "💊 فارمیسی اسٹاک — دوائی شامل / دوبارہ بھریں",
"e.g. Paracetamol 500mg — twice a day for 3 days. Drink plenty of water.": "مثلاً پیراسیٹامول 500mg — دن میں 2 دفعہ، 3 دن۔ پانی زیادہ پئیں۔",
"⚠ This is only an": "⚠ یہ صرف",
"— slabs: S.R.O. 1064(I)/2026 (Tax Year 2026-27). DIRBS determines the actual amount from the FBR valuation and the dollar rate on the day of payment (a ±5–10% difference is possible).": "ہے — سلیبز: S.R.O. 1064(I)/2026 (ٹیکس سال 2026-27)۔ اصل رقم DIRBS، FBR ویلیوایشن اور ادائیگی کے دن کے ڈالر ریٹ سے طے کرتا ہے (±5–10% فرق ممکن ہے)۔",
"When stock falls to 10 or below, a": "اسٹاک 10 یا اس سے کم ہو جائے تو",
"alert appears — order the medicine before it runs out.": "الرٹ آ جاتا ہے — دوائی ختم ہونے سے پہلے منگوا لیں۔",
"Need a dashboard / admin theme? See": "ڈیش بورڈ / ایڈمن تھیم چاہیے؟",
"— with a free COD profit calculator inside the theme.": "دیکھیں — COD منافع کیلکولیٹر تھیم کے اندر مفت۔"
};

;

window.__I18N.ar = {
"doc.title":"حاسبات ربح التجارة الإلكترونية المجانية حول العالم — Amazon FBA وShopify وeBay وWalmart وEtsy وAliExpress وAlibaba وDaraz | CKL Tools",
"js.profit":"الربح","js.perOrder":" لكل طلب","js.perUnit":" لكل وحدة","js.afterReturns":" (بعد المرتجعات)","js.perMonth":" / شهر","js.copied":"✔ تم نسخ الرابط!",
"lang.label":"اللغة",
"hero.h1a":"CKL Tools —","hero.h1b":"كل أداة يحتاجها البائع.","hero.h1c":"كل ذلك في مكان واحد.","hero.h1d":"","hero.h1e":"",
"hero.lead":"حاسبات ربح مجانية لـ Shopify وAmazon وDaraz وeBay وEtsy والمزيد — بالإضافة إلى أدوات العملات والقروض وQR وWhatsApp، وأدوات الملفات والصور، وبرامج الأعمال، وخدمات التسويق عبر التواصل الاجتماعي وبناء المواقع. كل ما يحتاجه البائع، مجاناً، في مكان واحد.",
"hero.cta1":"حاسبة Shopify","hero.cta2":"حاسبات جميع المنصات","hero.cta3":"تواصل معنا عبر واتساب",
"hero.card.title":"كيف تربح هذه المنصة؟",
"earn1.t":"أدوات مجانية ← زيارات يومية","earn1.d":"يأتي البائعون من كل أنحاء العالم يوميًا لاستخدام الحاسبات — وهذه الزيارات تتحول لاحقًا إلى إعلانات ومبيعات.",
"earn2.t":"منتجات رقمية ← مبيعات مباشرة","earn2.d":"الدليل أو القالب الذي يُصنع مرة واحدة يُباع مرارًا — بدون مخزون وبدون تكلفة توصيل.",
"earn3.t":"إعلانات ← أرباح يومية","earn3.d":"عندما يزور الناس الموقع يوميًا، تعمل إعلانات Google على الصفحة — وكل مشاهدة ونقرة تدرّ المال.",
"nav.currency":"محول العملات","nav.shopify":"Shopify / التجارة الإلكترونية","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"حاسبة الأقساط","nav.walink":"رابط واتساب","nav.products":"المنتجات","nav.about":"من نحن","nav.links":"روابطنا","nav.community":"المجتمع","nav.courses":"الدورات",
"tools.h":"أدوات تجارة إلكترونية مجانية — حول العالم","tools.sub":"تعمل كل هذه الأدوات هنا على هذه الصفحة — أدخل رقمًا وستظهر الإجابة فورًا في الأسفل. لا حاجة لتنزيل أو تثبيت أي شيء. صُممت للبائعين في المملكة المتحدة وأمريكا وباكستان والإمارات والسعودية وجميع أنحاء العالم.",
"cur.tag":"عالمي · 12 عملة","cur.h":"محول العملات — حول العالم","cur.desc":"حوّل بين PKR وUSD وGBP وEUR وAED وSAR وINR وBDT وCAD وAUD وCNY وTRY — للعمل الحر والتوريد الدولي (Alibaba / AliExpress) والتسوق عبر الإنترنت.",
"cur.amount":"المبلغ","cur.from":"من","cur.to":"إلى","cur.rate":"السعر",
"cur.note":"الأسعار مباشرة — تُجلب من open.er-api.com عند فتح هذه الصفحة ويظهر وقت آخر تحديث في الأعلى. إذا تعذّر تحميل الأسعار المباشرة تُستخدم أسعار احتياطية إرشادية. تأكد دائمًا من السعر الحقيقي لدى البنك أو مكتب الصرافة قبل أي معاملة.",
"curname.USD":"USD — الدولار الأمريكي","curname.PKR":"PKR — الروبية الباكستانية","curname.GBP":"GBP — الجنيه الإسترليني","curname.EUR":"EUR — اليورو","curname.AED":"AED — الدرهم الإماراتي","curname.SAR":"SAR — الريال السعودي","curname.INR":"INR — الروبية الهندية","curname.BDT":"BDT — التاكا البنغلاديشية","curname.CAD":"CAD — الدولار الكندي","curname.AUD":"AUD — الدولار الأسترالي","curname.CNY":"CNY — اليوان الصيني","curname.TRY":"TRY — الليرة التركية",
"emi.tag":"قرض / أقساط","emi.h":"حاسبة القرض / الأقساط","emi.desc":"قبل أخذ قرض أو الشراء بالتقسيط، احسب القسط الشهري وإجمالي ما ستدفعه.",
"emi.amount":"مبلغ القرض (PKR)","emi.rate":"الفائدة / الربح السنوي (%)","emi.months":"المدة (أشهر)","emi.total":"إجمالي الدفع","emi.interest":"إجمالي الفائدة / الربح",
"wa.tag":"للأعمال","wa.h":"منشئ رابط واتساب","wa.desc":"أنشئ رابط محادثة واتساب الخاص بك — يبدأ العملاء المحادثة بنقرة واحدة دون حفظ رقمك. ضع الرابط في سيرتك على Facebook وInstagram وTikTok.",
"wa.num":"رقم واتساب (مع رمز الدولة)","wa.msg":"الرسالة الأولى (يُرسلها العميل)","wa.out":"رابطك","wa.copy":"نسخ الرابط","wa.test":"اختبار الرابط","nav.qr":"رمز QR","qr.tag":"أداة مجانية · منتجات رقمية","qr.h":"مولّد رمز QR — لأي شيء","qr.desc":"أنشئ رمز QR لأي شيء — رابط موقع أو متجر، رقم واتساب، فيديو يوتيوب، صفحة فيسبوك / إنستغرام، موقع المتجر، تفاصيل الدفع أو أي نص. اكتب أدناه وسيُنشأ الرمز فورًا — نزّله بصيغة PNG واطبعه أو شاركه في أي مكان.","qr.text":"نص أو رابط أو رقم — ماذا يفتح رمز QR؟","qr.size":"حجم التنزيل","qr.dark":"لون الرمز","qr.light":"لون الخلفية","qr.download":"⬇ تنزيل PNG","qr.caption":"امسحه بكاميرا الهاتف لاختباره","qr.note":"يُنشأ رمز QR داخل متصفحك — لا يُرفع أي شيء تكتبه إلى أي مكان. لطاولات المتجر والقوائم والمنشورات والتغليف، نزّل حجم 1024 لطباعة حادة.","p7.thumb":"رموز QR — لأي شيء","p7.h":"إنشاء رموز QR — رموز مخصصة","p7.desc":"لا تريد رمزًا عاديًا؟ اطلب رمز QR مخصصًا لعملك — بألوانك، جاهز للطباعة، للقوائم والمنشورات والتغليف وطاولات المتجر. أو أنشئ رمزًا عاديًا مجانًا بالمُولّد أعلاه.","p7.l1":"رمز للروابط وواتساب ويوتيوب وفيسبوك والخرائط","p7.l2":"رمز ملوّن يناسب متجرك / علامتك","p7.l3":"PNG عالي الدقة — جاهز للطباعة","p7.l4":"للقوائم والمنشورات والتغليف والطاولات","p7.m1":"الصيغة: PNG (جاهز للطباعة)","p7.try":"جرّب المولّد المجاني",
"shop.h":"حاسبة ربح Shopify — حاسبة تجارة إلكترونية كاملة","shop.sub":"ليست Shopify فقط — هذه حاسبة ربح تجارة إلكترونية كاملة. تكلفة المنتج بالجملة والشحن والتغليف والإعلانات ورسوم المنصة ونسبة المرتجعات — أدرج كل تكلفة لتحصل على ربحك الحقيقي وهامش الربح % وسعر التعادل. يوجد أيضًا خيار تكلفة العلامة التجارية لبائعي العلامة البيضاء / الخاصة.",
"shop.tag":"Shopify · WooCommerce · موقعك الخاص","shop.h3":"حاسبة ربح Shopify / التجارة الإلكترونية","shop.desc":"احسب ربحك الحقيقي قبل بيع أي منتج — بما في ذلك خسارة المرتجعات. جميع القيم بالروبية الباكستانية؛ غيّر الأرقام إلى عملة بلدك، وتبقى الحسابات كما هي.",
"shop.price":"سعر البيع (PKR)","shop.cost":"تكلفة المنتج — سعر الجملة (PKR)","shop.del":"تكلفة الشحن (PKR)","shop.pack":"تكلفة التغليف (PKR)","shop.ad":"إنفاق الإعلانات لكل طلب (PKR)","shop.fee":"رسوم المنصة / الدفع (%)","shop.ret":"نسبة المرتجعات (%)","shop.model":"نموذج البيع","shop.model.standard":"قياسي / إعادة بيع","shop.model.white":"علامة بيضاء","shop.model.private":"علامة خاصة (علامتك التجارية)","shop.label":"تكلفة الملصق / العلامة لكل وحدة (PKR)","shop.setup":"تكلفة الإعداد / التصميم لمرة واحدة (PKR)","shop.batch":"الدفعة الأولى — كم وحدة؟ (تُقسّم تكلفة الإعداد على الوحدات)",
"shop.totalcost":"إجمالي التكلفة لكل طلب (باستثناء السعر)","shop.be":"سعر التعادل (مع المرتجعات)","shop.retloss":"الخسارة في كل طلب مرتجع (شحن + تغليف + إعلان)","shop.p100":"الربح المتوقع — على 100 طلب","res.margin":"هامش الربح","res.net":"المبلغ الذي تستلمه (بعد الرسوم)",
"shop.note":"كيف تعمل نسبة المرتجعات: في الطلب المرتجع يعود المنتج (ويمكن بيعه مرة أخرى)، لكن أموال الشحن والتغليف والإعلان تضيع — لذا الربح المتوقع = ربح الطلبات الناجحة − التكلفة الغارقة للمرتجعات. الشحن افتراضيًا PKR 275 (النطاق المعتاد 250–300) والتغليف PKR 100 — غيّرهما إلى تكاليفك الحقيقية. مع العلامة البيضاء / الخاصة تُضاف تكلفة الملصق والإعداد (مقسّمة على الوحدات) إلى تكاليفك.",
"plat.h":"حاسبات ربح المنصات — Amazon وeBay وWalmart وEtsy وAliExpress وAlibaba وDaraz","plat.sub":"لكل منصة هيكل رسوم خاص بها — رسوم إحالة وتنفيذ (FBA / WFS) وشحن ومعالجة. تتضمن كل حاسبة أدناه رسوم تلك المنصة المعتادة؛ تتغير الرسوم حسب الفئة، لذا يمكنك تعديل حقول % بنفسك. حاسبات USD مخصصة للبيع في أمريكا / بريطانيا / دوليًا؛ Daraz بالروبية الباكستانية.",
"am.tag":"أمريكا · بريطانيا · عالمي","am.h":"حاسبة ربح Amazon FBA","am.desc":"ربحك الحقيقي بعد رسوم الإحالة + رسوم تنفيذ FBA — تحقق دائمًا قبل البيع على Amazon.",
"am.ref":"رسوم الإحالة (%)","am.fba":"رسوم تنفيذ FBA (USD)","am.shipin":"الشحن الوارد إلى Amazon (USD / وحدة)","am.other":"إعلانات + تخزين + أخرى (USD)","am.fees":"إجمالي رسوم Amazon (إحالة + FBA)",
"am.note":"رسوم الإحالة تتراوح بين 8–15% في معظم الفئات؛ تعتمد رسوم FBA على الحجم والوزن — تأكد من رسوم فئتك الحقيقية في Seller Central.",
"f.priceUSD":"سعر البيع (USD)","f.costUSD":"تكلفة المنتج (USD)",
"eb.h":"حاسبة ربح eBay","eb.desc":"اعرف مسبقًا كم يتبقى بعد رسوم القيمة النهائية لـ eBay والشحن.",
"eb.price":"سعر البيع + شحن المشتري (USD)","eb.fee":"رسوم القيمة النهائية (%)","eb.fixed":"رسوم ثابتة لكل طلب (USD)","eb.ship":"تكلفة الشحن الخاصة بك (USD)","eb.other":"إعلانات (Promoted Listings) + أخرى (USD)","eb.fees":"إجمالي رسوم eBay",
"eb.note":"رسوم القيمة النهائية حوالي 13.25% + ‏0.30–0.40 دولار ثابت في معظم الفئات وتنطبق على سعر المنتج + الشحن — راجع جدول رسوم eBay لفئتك.",
"wm.tag":"سوق أمريكا","wm.h":"حاسبة ربح Walmart","wm.desc":"حساب الربح مع رسوم إحالة Walmart Marketplace وخدمة WFS (خدمات تنفيذ Walmart).",
"wm.wfs":"تنفيذ WFS / الشحن (USD)","wm.shipin":"الشحن الوارد (USD / وحدة)","wm.other":"إعلانات + أخرى (USD)","wm.fees":"إجمالي رسوم Walmart (إحالة + WFS)",
"wm.note":"تتراوح رسوم الإحالة بين 6–15% حسب الفئة؛ تعتمد رسوم WFS على الحجم/الوزن. إذا كنت تشحن بنفسك، أدخل تكلفة الشحن الخاصة بك بدلاً من WFS.",
"et.tag":"صناعة يدوية · رقمي · عالمي","et.h":"حاسبة رسوم وربح Etsy","et.desc":"ربحك الحقيقي بعد رسوم معاملة Etsy ومعالجة الدفع ورسوم الإدراج.",
"et.cost":"تكلفة المنتج / المواد (USD)","et.shipcharged":"الشحن المفروض على المشتري (USD)","et.shipcost":"تكلفة الشحن الفعلية الخاصة بك (USD)","et.other":"التغليف + أخرى (USD)","et.ads":"إعلانات Etsy لكل طلب (USD)","et.fees":"إجمالي رسوم Etsy (6.5% معاملة + 3% + ‏0.25 دولار معالجة + ‏0.20 دولار إدراج)",
"et.note":"تنطبق رسوم Etsy على السعر + شحن المشتري. تفرض بعض البلدان أيضًا رسومًا تنظيمية منفصلة — تأكد في حساب Etsy Payments الخاص بك.",
"ae.tag":"دروبشيبينغ · عالمي","ae.h":"حاسبة ربح AliExpress","ae.desc":"للبائعين الذين يستوردون / يدربشيبون من AliExpress — تحقق من هامشك مع عمولة المنصة والشحن.",
"ae.price":"سعر البيع الخاص بك (USD)","ae.cost":"تكلفة منتج AliExpress (USD)","ae.ship":"تكلفة الشحن (USD)","ae.comm":"عمولة المنصة (%)","ae.pay":"رسوم الدفع (%)","ae.other":"إعلانات + أخرى لكل طلب (USD)","ae.fees":"إجمالي الرسوم (عمولة + دفع)",
"ae.note":"عمولة بائع AliExpress عادة 5–10% حسب الفئة. في الدروبشيبينغ، استبدل العمولة برسوم متجرك الخاص (مثل Shopify) — الطريقة نفسها.",
"ab.tag":"B2B · توريد بالجملة","ab.h":"حاسبة ربح Alibaba (لكل وحدة)","ab.desc":"للبائعين الذين يشترون بالجملة من Alibaba — تكلفة الوصول لكل وحدة والهامش، بما في ذلك الشحن والجمارك.",
"ab.resale":"سعر إعادة البيع لكل وحدة (USD)","ab.unit":"سعر وحدة Alibaba (USD)","ab.freight":"الشحن الدولي لكل وحدة (USD)","ab.customs":"الجمارك / الرسوم (%)","ab.fee":"رسوم المنصة / ضمان التجارة (%)","ab.local":"التوصيل المحلي + التغليف لكل وحدة (USD)","ab.qty":"كمية الطلب (وحدات) — للربح الإجمالي","ab.landed":"تكلفة الوصول لكل وحدة (شاملة كل التكاليف)","ab.total":"إجمالي الربح — على الكمية كاملة",
"ab.note":"على Alibaba التكلفة الحقيقية هي سعر الوحدة + الشحن + الجمارك؛ تختلف رسوم المورّد ورسوم ضمان التجارة حسب الطلب — تأكد من كامل تكلفة الوصول مع مورّدك قبل إنهاء عرض السعر. الحد الأدنى لكمية الطلب (MOQ) يختلف لكل مورّد.",
"dz.tag":"باكستان · جنوب آسيا","dz.h":"حاسبة رسوم وربح Daraz","dz.desc":"اعرف مسبقًا كم يصلك بعد عمولة Daraz ورسومها، وكم يتبقى من الربح.",
"dz.price":"سعر المنتج (PKR)","dz.cost":"تكلفتك (PKR)","dz.comm":"عمولة Daraz (%)","dz.ship":"الشحن الذي تدفعه (PKR)","dz.pack":"التغليف (PKR)","dz.fees":"إجمالي رسوم Daraz",
"dz.note":"تتغير العمولة حسب الفئة — راجع النسبة الحقيقية لفئتك في Daraz Seller Center وأدخلها هنا.",
"prod.h":"المنتجات الرقمية","prod.sub":"أدلة وقوالب جاهزة — اشترِ مرة واستخدمها للأبد. الطلب عبر واتساب: بمجرد تأكيد الدفع، يُرسل الملف إلى واتسابك — في باكستان أو في أي مكان في العالم. السعر مكتوب على بطاقة المنتج — ويتضمن كل منتج أيضًا إرشاد CKL.",
"order.btn":"اطلب عبر واتساب","price.note":"السعر عبر واتساب","pill.delivery":"التسليم: واتساب",
"p1.thumb":"حزمة قوالب Canva","p1.h":"حزمة قوالب Canva — وسائل التواصل الاجتماعي","p1.desc":"قوالب جاهزة لمنشورات الأعمال ولافتات التخفيضات والبطاقات — غيّر النص والصورة فقط، ويصبح المنشور جاهزًا.",
"p1.l1":"قوالب منشورات Facebook / Instagram","p1.l2":"تصاميم لافتات التخفيضات والعروض","p1.l3":"تخطيطات بطاقات الأعمال وقوائم الأسعار","p1.l4":"حرّر مباشرة في Canva — لا حاجة لبرامج","p1.m1":"الصيغة: روابط Canva","p1.m3":"نص بالأردية + الإنجليزية",
"p2.thumb":"قائمة تحقق متجر Shopify","p2.h":"قائمة تحقق متجر Shopify — خطوة بخطوة","p2.desc":"قائمة التحقق الكاملة من الصفر إلى متجر مباشر — الحساب والثيم والمنتجات والدفع والتوصيل؛ لن تفوت أي خطوة.",
"p2.l1":"جميع خطوات إعداد المتجر بالترتيب","p2.l2":"إرشادات إعدادات الدفع والدفع عند الاستلام","p2.l3":"صيغة كتابة صفحة المنتج","p2.l4":"خطة الإطلاق حتى أول طلب","p2.m1":"الصيغة: دليل PDF","p2.m3":"مناسب للمبتدئين",
"p3.thumb":"دليل بائع Daraz","p3.h":"دليل بائع Daraz — كتاب إلكتروني","p3.desc":"من أن تصبح بائعًا على Daraz إلى أولى مبيعاتك — الطريقة الكاملة للحساب والإدراج والرسوم والحملات والترتيب.",
"p3.l1":"الطريقة الكاملة لإنشاء حساب بائع","p3.l2":"كتابة قوائم تظهر في البحث","p3.l3":"شرح واضح للرسوم والربح","p3.l4":"دليل الانضمام إلى حملات التخفيضات","p3.m1":"الصيغة: كتاب إلكتروني PDF","p3.m3":"أردية رومانية",
"p4.thumb":"حزمة بداية العمل الحر","p4.h":"حزمة بداية العمل الحر","p4.desc":"ملفات جاهزة للبدء على Fiverr وUpwork — عروض وأوصاف خدمات ورسائل للعملاء؛ انسخ والصق واستخدم.",
"p4.l1":"قوالب عروض رابحة","p4.l2":"نماذج عناوين وأوصاف الخدمات","p4.l3":"ردود جاهزة لمحادثات العملاء","p4.l4":"دليل كتابة الملف الشخصي خطوة بخطوة","p4.m1":"الصيغة: Docs + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFTs — مقتنيات رقمية","p5.h":"NFTs — فن رقمي ومقتنيات","p5.desc":"مجموعة CKL الخاصة من NFTs — فن رقمي فريد وقطع قابلة للجمع. ستُعلن الأسعار عند إطلاق المجموعة.",
"p5.l1":"قطع فن رقمي فريدة","p5.l2":"إصدارات محدودة قابلة للجمع","p5.l3":"ستُعلن الأسعار عند الإطلاق","p5.m1":"الفئة: NFTs / فن رقمي","p5.m2":"الحالة: قريبًا",
"p6.thumb":"ثيمات Shopify — 40 قالبًا داكنًا أصليًا","p6.h":"ثيمات Shopify — 40 قالبًا داكنًا أصليًا","p6.desc":"ثيمات متجر Shopify الأصلية من CKL — 40 تصميمًا داكنًا حديثًا مع معاينات مباشرة على هذه الصفحة. اطلب مسبقًا الآن؛ تُسلَّم ملفات Liquid القابلة للتثبيت بعد اختبار المتجر الحي (11 ديسمبر 2026).",
"p6.l1":"40 تصميم متجر داكن أصلي","p6.l2":"متوافقة مع الجوال وسريعة التحميل","p6.l3":"سهلة التثبيت على أي متجر Shopify","p6.l4":"طلب مسبق: $39–$59 للقالب · $199 للحزمة الكاملة","p6.m1":"الصيغة: ملفات ثيم Shopify","p6.m2":"الحالة: طلب مسبق — $39–$59 للقالب، $199 للحزمة",
"soon.note":"قريبًا",
"prod.note":"جميع المنتجات أدناه تنزيلات رقمية — اشترِ مرة واحدة، ونزّل فورًا، واستخدمها للأبد.",
"earn.h":"كيف يربح هذا الموقع المال؟","earn.sub":"يقدم هذا الموقع أدوات مجانية تمامًا — ويربح بهذه الطرق الثلاث:",
"e1.h":"1. الأدوات المجانية تجذب الناس","e1.p":"أدوات مثل محول العملات وحاسبات الربح ضروريات يومية — يزور البائعون حول العالم هذه الصفحة يوميًا لاستخدامها، وهذه الزيارات هي أساس هذا الموقع.",
"e2.h":"2. الربح من الإعلانات","e2.p":"عندما يزور الناس الموقع يوميًا، تعمل إعلانات Google على الصفحة — كلما زاد الزوار زادت أرباح الإعلانات. لا يضطر الزوار لدفع أي شيء.",
"e3.h":"3. مبيعات المنتجات الرقمية","e3.p":"تُطلب الأدلة والقوالب أعلاه عبر واتساب — المنتج المصنوع مرة واحدة يُباع مرارًا، بدون تكلفة مخزون وبدون توصيل. هذه أرباح مبيعات مباشرة.",
"comm.h":"انضم إلى مجتمع CKL للتجارة الإلكترونية","comm.p":"مجتمع التجارة الإلكترونية في باكستان — مجموعة من الأشخاص الذين يتعلمون وينمون في Shopify وDaraz وAmazon وTikTok Shop والعمل الحر. يشارك البائعون تجاربهم والمنتجات الرابحة والمشكلات — وفريق CKL يرشدهم. الانضمام مجاني تمامًا: راسلنا عبر واتساب وستتم إضافتك إلى المجتمع.",
"comm.k1t":"نصائح وتحديثات يومية","comm.k1d":"رسوم المنصات والسياسات والأساليب الجديدة — كن أول من يعرف.","comm.k2t":"تعلّم من البائعين","comm.k2d":"تجارب بائعين حقيقيين — ما الذي يُباع وما لا يُباع ولماذا.","comm.k3t":"اطرح الأسئلة","comm.k3d":"مشكلة في متجرك أو إعلاناتك أو منتجك — يجيب المجتمع وفريق CKL.","comm.btn1":"انضم عبر واتساب — +92 310 4430089 (Normal WhatsApp)",
"about.h":"حول CKL E-Com Solution","about.sub":"من نحن وماذا نفعل وأين تجدنا.",
"about.who.h":"من نحن","about.p1":"CKL E-Com Solution هي وكالة تجارة إلكترونية ومعهد تدريبي مقره تشاكوال، باكستان. نساعد الناس على بدء أعمالهم عبر الإنترنت وتنميتها — من إنشاء متجر إلى تسويقه وإدارة الحسابات — ونعلّم المهارات نفسها في دورات عملية تطبيقية.",
"about.p2":"إلى جانب خدمات الوكالة، يقدم معهدنا دورات في التسويق الرقمي والتسويق عبر وسائل التواصل الاجتماعي وShopify وDaraz وتصميم Canva والعمل الحر، حتى يتمكن الطلاب من الكسب عبر الإنترنت بمهارات حقيقية جاهزة للعمل. حاسبات هذا الموقع المجانية ومنتجاته الرقمية جزء من الرسالة نفسها: جعل التجارة الإلكترونية سهلة للجميع، في باكستان وحول العالم.",
"about.courses.h":"دوراتنا","course.dm":"التسويق الرقمي","course.smm":"التسويق عبر وسائل التواصل الاجتماعي","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"تصميم Canva","course.freelancing":"العمل الحر",
"about.plat.h":"المنصات الرئيسية التي نعمل عليها","about.loc.h":"موقعنا","about.loc.name":"CKL E-Com Solution — المكتب","about.loc.addr":"طريق تالاغانغ، بالقرب من مخابز كناف، تشاكوال، باكستان","about.loc.maps":"📍 موقع خرائط Google المباشر قريبًا.",
"links.h":"روابطنا — تابع CKL في كل مكان","links.sub":"قنواتنا على YouTube وTikTok وLinkedIn وصفحة Facebook ومدوناتنا — تابعنا في كل مكان لنصائح التجارة الإلكترونية اليومية ومقاطع الفيديو والمقالات.",
"lk.linkedin.d":"أسامة زهور — CKL E-Com Solution، ملف مهني","lk.ytckl.d":"فيديوهات الدورات وقصص الطلاب ودروس التجارة الإلكترونية","lk.ytdl.d":"دروس مالية في 60 ثانية — نصائح مالية لجمهور أمريكي","lk.tiktok.d":"فيديوهات قصيرة يومية — نصائح التسويق الرقمي والتجارة الإلكترونية","lk.fb.d":"صفحتنا الرسمية على Facebook — منشورات وفيديوهات وتحديثات الدورات","lk.blog1.d":"مقالات عن المال والتمويل من قناة Dollar Lab","lk.blog2.d":"تصميم دبي الداخلي والأثاث والساعات — مقالات ومختارات",
"courses.h":"دوراتنا — التسجيل مفتوح","courses.p":"دوراتنا قائمة الآن — التسويق الرقمي، التسويق عبر وسائل التواصل الاجتماعي، Shopify، Daraz، تصميم Canva والعمل الحر. للتسجيل تواصل معنا عبر واتساب: +92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"من تشاكوال، باكستان، للبائعين في جميع أنحاء العالم — ابدأ عملك عبر الإنترنت بتدريب عملي في التجارة الإلكترونية وأدوات مجانية.",
"f.quick.h":"روابط سريعة","f.tools.h":"الأدوات","f.services.h":"الخدمات","f.shopify":"حاسبة ربح Shopify","f.community":"انضم إلى مجتمع CKL للتجارة الإلكترونية","f.contact.h":"تواصل","f.addr":"طريق تالاغانغ، بالقرب من مخابز كناف، تشاكوال، باكستان","f.timing":"الأوقات: 1:00 – 3:00 مساءً (الاثنين – السبت، الأحد مغلق)"
};

;

window.__I18N.ja = {
"doc.title":"世界向け無料EC利益計算ツール — Amazon FBA、Shopify、eBay、Walmart、Etsy、AliExpress、Alibaba、Daraz | CKL Tools",
"js.profit":"利益","js.perOrder":" / 注文","js.perUnit":" / 個","js.afterReturns":"（返品後）","js.perMonth":" / 月","js.copied":"✔ リンクをコピーしました！",
"lang.label":"言語",
"hero.h1a":"CKL Tools —","hero.h1b":"販売者に必要なすべてのツール。","hero.h1c":"すべて1か所に。","hero.h1d":"","hero.h1e":"",
"hero.lead":"Shopify、Amazon、Daraz、eBay、Etsyなどの無料利益計算ツール — さらに通貨、EMI、QR、WhatsAppツール、ファイル＆画像ツール、ビジネスソフト、SNSマーケティング、ウェブサイト制作。販売者に必要なすべてが無料で1か所に。",
"hero.cta1":"Shopify計算ツール","hero.cta2":"全プラットフォーム計算ツール","hero.cta3":"WhatsAppで問い合わせ",
"hero.card.title":"このウェブサイトの収益の仕組みは？",
"earn1.t":"無料ツール → 毎日のアクセス","earn1.d":"世界中の販売者が毎日計算ツールを使いに来ます — そのアクセスが後に広告や販売につながります。",
"earn2.t":"デジタル商品 → 直接販売","earn2.d":"一度作ったガイドやテンプレートは何度でも売れます — 在庫も配送コストも不要です。",
"earn3.t":"広告 → 毎日の収益","earn3.d":"毎日人が訪れるとページにGoogle広告が表示され — 広告の表示やクリックごとに収益が発生します。",
"nav.currency":"通貨換算","nav.shopify":"Shopify / EC","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"EMI計算ツール","nav.walink":"WhatsAppリンク","nav.products":"商品","nav.about":"私たちについて","nav.links":"リンク集","nav.community":"コミュニティ","nav.courses":"コース",
"tools.h":"無料ECツール — 世界対応","tools.sub":"これらのツールはすべてこのページ上で動作します — 数字を入力すれば答えがすぐに下に表示されます。ダウンロードやインストールは不要です。イギリス、アメリカ、パキスタン、UAE、サウジアラビア、そして世界中の販売者のために作られました。",
"cur.tag":"世界対応 · 12通貨","cur.h":"通貨換算ツール — 世界対応","cur.desc":"PKR、USD、GBP、EUR、AED、SAR、INR、BDT、CAD、AUD、CNY、TRYの間で換算 — フリーランス、海外仕入れ（Alibaba / AliExpress）、オンラインショッピングに。",
"cur.amount":"金額","cur.from":"変換元","cur.to":"変換先","cur.rate":"レート",
"cur.note":"レートはライブです — このページを開くと open.er-api.com から取得され、上部に最終更新時刻が表示されます。ライブレートを読み込めない場合は目安のフォールバックレートが使われます。取引の前に必ず銀行や両替所で実際のレートをご確認ください。",
"curname.USD":"USD — 米ドル","curname.PKR":"PKR — パキスタン・ルピー","curname.GBP":"GBP — 英ポンド","curname.EUR":"EUR — ユーロ","curname.AED":"AED — UAEディルハム","curname.SAR":"SAR — サウジ・リヤル","curname.INR":"INR — インド・ルピー","curname.BDT":"BDT — バングラデシュ・タカ","curname.CAD":"CAD — カナダドル","curname.AUD":"AUD — オーストラリアドル","curname.CNY":"CNY — 中国人民元","curname.TRY":"TRY — トルコリラ",
"emi.tag":"ローン / 分割払い","emi.h":"ローン / EMI計算ツール","emi.desc":"ローンを組む前や分割払いで購入する前に、月々の支払額と総支払額を計算しましょう。",
"emi.amount":"ローン金額 (PKR)","emi.rate":"年利 / 利益率 (%)","emi.months":"期間（月）","emi.total":"総支払額","emi.interest":"利息 / 利益の合計",
"wa.tag":"ビジネス向け","wa.h":"WhatsAppリンク作成ツール","wa.desc":"WhatsAppチャットリンクを作成 — お客様は番号を保存しなくてもワンクリックでチャットを開始できます。Facebook、Instagram、TikTokのプロフィールにリンクを貼りましょう。",
"wa.num":"WhatsApp番号（国番号付き）","wa.msg":"最初のメッセージ（お客様が送信）","wa.out":"あなたのリンク","wa.copy":"リンクをコピー","wa.test":"リンクをテスト","nav.qr":"QRコード","qr.tag":"無料ツール · デジタル商品","qr.h":"QRコード生成 — 何にでも","qr.desc":"ウェブサイトや店舗のリンク、WhatsApp番号、YouTube動画、Facebook / Instagramページ、店舗の場所、支払い情報、どんなテキストでもQRコードを作成できます。以下に入力するとQRが即座に作成されます — PNGでダウンロードして印刷や共有ができます。","qr.text":"テキスト・リンク・番号 — QRで何を開きますか？","qr.size":"ダウンロードサイズ","qr.dark":"QRの色","qr.light":"背景色","qr.download":"⬇ PNGをダウンロード","qr.caption":"スマホのカメラでスキャンしてテスト","qr.note":"QRコードはブラウザ内で作成されます — 入力内容がどこかにアップロードされることはありません。店舗カウンター、メニュー、チラシ、パッケージには1024サイズが鮮明に印刷できます。","p7.thumb":"QRコード — 何にでも","p7.h":"QRコード生成 — カスタムQRコード","p7.desc":"シンプルなQRではなく、ビジネス向けのカスタムQRコードを注文できます — あなたの色で、印刷対応、メニュー・チラシ・パッケージ・店舗カウンター用。または上のジェネレーターで標準QRを無料で作成できます。","p7.l1":"リンク、WhatsApp、YouTube、Facebook、地図用QR","p7.l2":"店舗・ブランドに合わせたカラーQR","p7.l3":"高解像度PNG — 印刷対応","p7.l4":"メニュー、チラシ、パッケージ、カウンター用","p7.m1":"形式：PNG（印刷対応）","p7.try":"無料ジェネレーターを試す",
"shop.h":"Shopify利益計算ツール — フルEC計算ツール","shop.sub":"Shopifyだけではありません — これは完全なEC利益計算ツールです。卸価格の商品コスト、配送、梱包、広告、プラットフォーム手数料、返品率 — すべてのコストを含めて本当の利益、利益率%、損益分岐価格を計算します。ホワイトラベル / プライベートラベル販売者向けのブランディングコストオプションもあります。",
"shop.tag":"Shopify · WooCommerce · 自社サイト","shop.h3":"Shopify / EC利益計算ツール","shop.desc":"商品を売る前に、返品による損失も含めた本当の利益を計算しましょう。すべての値はPKRです。自国の通貨に合わせて数字を変更しても、計算方法は同じです。",
"shop.price":"販売価格 (PKR)","shop.cost":"商品コスト — 卸価格 (PKR)","shop.del":"配送コスト (PKR)","shop.pack":"梱包コスト (PKR)","shop.ad":"注文あたりの広告費 (PKR)","shop.fee":"プラットフォーム / 決済手数料 (%)","shop.ret":"返品率 (%)","shop.model":"販売モデル","shop.model.standard":"標準 / 再販","shop.model.white":"ホワイトラベル","shop.model.private":"プライベートラベル（自社ブランド）","shop.label":"1個あたりのラベル / ブランディングコスト (PKR)","shop.setup":"初回セットアップ / デザインコスト (PKR)","shop.batch":"最初のロット — 何個？（セットアップコストは1個あたりに按分されます）",
"shop.totalcost":"注文あたりの総コスト（価格を除く）","shop.be":"損益分岐価格（返品込み）","shop.retloss":"返品1件あたりの損失（配送 + 梱包 + 広告）","shop.p100":"予想利益 — 100注文あたり","res.margin":"利益率","res.net":"受け取る金額（手数料差引後）",
"shop.note":"返品率の仕組み：返品された注文では商品は戻ってきます（再販可能）が、配送・梱包・広告のお金は無駄になります — つまり予想利益 = 成功した注文の利益 − 返品の埋没コスト。配送のデフォルトはPKR 275（通常250〜300の範囲）、梱包はPKR 100です — 実際のコストに合わせて変更してください。ホワイト / プライベートラベルの場合、ラベルコストとセットアップコスト（1個あたり按分）がコストに加算されます。",
"plat.h":"プラットフォーム利益計算ツール — Amazon、eBay、Walmart、Etsy、AliExpress、Alibaba、Daraz","plat.sub":"プラットフォームごとに手数料体系が異なります — 紹介手数料、フルフィルメント（FBA / WFS）、配送、処理手数料。下の各計算ツールにはそのプラットフォームの一般的な手数料があらかじめ含まれています。手数料はカテゴリによって変わるため、%欄は自分で編集できます。USDの計算ツールはアメリカ / イギリス / 海外販売向け、DarazはPKRです。",
"am.tag":"アメリカ · イギリス · 世界対応","am.h":"Amazon FBA利益計算ツール","am.desc":"紹介手数料 + FBAフルフィルメント手数料を差し引いた本当の利益 — Amazonで売る前に必ず確認しましょう。",
"am.ref":"紹介手数料 (%)","am.fba":"FBAフルフィルメント手数料 (USD)","am.shipin":"Amazonへの入荷配送 (USD / 個)","am.other":"広告 + 保管 + その他 (USD)","am.fees":"Amazon手数料合計（紹介 + FBA）",
"am.note":"紹介手数料はほとんどのカテゴリで8〜15%です。FBA手数料はサイズと重量によります — Seller Centralでカテゴリの実際の手数料をご確認ください。",
"f.priceUSD":"販売価格 (USD)","f.costUSD":"商品コスト (USD)",
"eb.h":"eBay利益計算ツール","eb.desc":"eBayの落札手数料と配送を差し引いた後、いくら残るかを事前に計算しましょう。",
"eb.price":"販売価格 + 購入者負担の送料 (USD)","eb.fee":"落札手数料 (%)","eb.fixed":"注文あたりの固定手数料 (USD)","eb.ship":"あなたの配送コスト (USD)","eb.other":"広告（Promoted Listings）+ その他 (USD)","eb.fees":"eBay手数料合計",
"eb.note":"落札手数料はほとんどのカテゴリで約13.25% + 固定$0.30〜0.40で、商品価格 + 送料の両方にかかります — カテゴリの手数料表をeBayでご確認ください。",
"wm.tag":"アメリカのマーケットプレイス","wm.h":"Walmart利益計算ツール","wm.desc":"Walmart Marketplaceの紹介手数料とWFS（Walmart Fulfillment Services）を使った利益計算。",
"wm.wfs":"WFSフルフィルメント / 配送 (USD)","wm.shipin":"入荷配送 (USD / 個)","wm.other":"広告 + その他 (USD)","wm.fees":"Walmart手数料合計（紹介 + WFS）",
"wm.note":"紹介手数料はカテゴリにより6〜15%です。WFS手数料はサイズ/重量によります。自分で発送する場合は、WFSの代わりに自分の配送コストを入力してください。",
"et.tag":"ハンドメイド · デジタル · 世界対応","et.h":"Etsy手数料・利益計算ツール","et.desc":"Etsyの取引手数料、決済処理手数料、出品手数料を差し引いた本当の利益。",
"et.cost":"商品 / 材料コスト (USD)","et.shipcharged":"購入者に請求する送料 (USD)","et.shipcost":"実際の配送コスト (USD)","et.other":"梱包 + その他 (USD)","et.ads":"注文あたりのEtsy広告 (USD)","et.fees":"Etsy手数料合計（取引6.5% + 3% + 処理$0.25 + 出品$0.20）",
"et.note":"Etsyの手数料は価格 + 購入者送料の両方にかかります。一部の国では別途規制手数料がかかります — Etsy Paymentsアカウントでご確認ください。",
"ae.tag":"ドロップシッピング · 世界対応","ae.h":"AliExpress利益計算ツール","ae.desc":"AliExpressから仕入れ / ドロップシッピングする販売者向け — プラットフォーム手数料と送料を含めてマージンを確認しましょう。",
"ae.price":"あなたの販売価格 (USD)","ae.cost":"AliExpress商品コスト (USD)","ae.ship":"配送コスト (USD)","ae.comm":"プラットフォーム手数料 (%)","ae.pay":"決済手数料 (%)","ae.other":"注文あたりの広告 + その他 (USD)","ae.fees":"手数料合計（手数料 + 決済）",
"ae.note":"AliExpressの販売者手数料はカテゴリにより通常5〜10%です。ドロップシッピングの場合は、手数料を自分のストア（Shopifyなど）の手数料に置き換えてください — 方法は同じです。",
"ab.tag":"B2B · 大量仕入れ","ab.h":"Alibaba利益計算ツール（1個あたり）","ab.desc":"Alibabaから大量 / 卸で購入して販売する方向け — 運賃と関税を含む1個あたりの着地コストとマージン。",
"ab.resale":"1個あたりの再販価格 (USD)","ab.unit":"Alibaba単価 (USD)","ab.freight":"1個あたりの国際運賃 (USD)","ab.customs":"関税 / 税金 (%)","ab.fee":"プラットフォーム / Trade Assurance手数料 (%)","ab.local":"1個あたりの国内配送 + 梱包 (USD)","ab.qty":"注文数量（個）— 総利益用","ab.landed":"1個あたりの着地コスト（全コスト込み）","ab.total":"総利益 — 全数量あたり",
"ab.note":"Alibabaでの実際のコストは単価 + 運賃 + 関税です。サプライヤーの手数料やTrade Assurance料金は注文により異なります — 見積もりを確定する前に、サプライヤーと着地コスト全体をご確認ください。MOQ（最小注文数量）はサプライヤーごとに異なります。",
"dz.tag":"パキスタン · 南アジア","dz.h":"Daraz手数料・利益計算ツール","dz.desc":"Darazの手数料と手数料を差し引いた後、手元にいくら届き、利益がいくら残るかを事前に知りましょう。",
"dz.price":"商品価格 (PKR)","dz.cost":"あなたのコスト (PKR)","dz.comm":"Daraz手数料 (%)","dz.ship":"あなたが払う送料 (PKR)","dz.pack":"梱包 (PKR)","dz.fees":"Daraz手数料合計",
"dz.note":"手数料はカテゴリによって変わります — Daraz Seller Centerでカテゴリの実際の%を確認してここに入力してください。",
"prod.h":"デジタル商品","prod.sub":"すぐに使えるガイドとテンプレート — 一度買えばずっと使えます。注文はWhatsAppで：支払いが確認され次第、ファイルがあなたのWhatsAppに送られます — パキスタンでも世界のどこでも。価格は商品カードに記載されています — すべての商品にCKLのガイダンスが付いています。",
"order.btn":"WhatsAppで注文","price.note":"価格はWhatsAppで","pill.delivery":"配送：WhatsApp",
"p1.thumb":"Canvaテンプレートパック","p1.h":"Canvaテンプレートパック — ソーシャルメディア","p1.desc":"ビジネス投稿、セールバナー、カード用の既製テンプレート — テキストと写真を変えるだけで投稿が完成します。",
"p1.l1":"Facebook / Instagram投稿テンプレート","p1.l2":"セール・オファーバナーのデザイン","p1.l3":"名刺と価格表のレイアウト","p1.l4":"Canvaで直接編集 — ソフトウェア不要","p1.m1":"形式：Canvaリンク","p1.m3":"ウルドゥー語 + 英語テキスト",
"p2.thumb":"Shopifyストアチェックリスト","p2.h":"Shopifyストアチェックリスト — ステップバイステップ","p2.desc":"ゼロからストア公開までの完全なチェックリスト — アカウント、テーマ、商品、決済、配送。一つのステップも漏れません。",
"p2.l1":"ストア設定の全ステップを順番に","p2.l2":"決済と代金引換設定のガイダンス","p2.l3":"商品ページの書き方フォーミュラ","p2.l4":"最初の注文までのローンチ計画","p2.m1":"形式：PDFガイド","p2.m3":"初心者向け",
"p3.thumb":"Daraz販売者ガイド","p3.h":"Daraz販売者ガイド — 電子書籍","p3.desc":"Daraz販売者になってから最初の売上まで — アカウント、出品、手数料、キャンペーン、ランキングの完全な方法。",
"p3.l1":"販売者アカウント作成の完全な方法","p3.l2":"検索に表示される出品の書き方","p3.l3":"手数料と利益をわかりやすく解説","p3.l4":"セールキャンペーン参加ガイド","p3.m1":"形式：PDF電子書籍","p3.m3":"ローマ字ウルドゥー語",
"p4.thumb":"フリーランススターターパック","p4.h":"フリーランススターターパック","p4.desc":"FiverrとUpworkを始めるための既製ファイル — 提案書、ギグ説明、クライアント向けメッセージ。コピペして使えます。",
"p4.l1":"勝てる提案書テンプレート","p4.l2":"ギグのタイトルと説明のサンプル","p4.l3":"クライアントとの会話用既製返信","p4.l4":"プロフィール作成のステップバイステップガイド","p4.m1":"形式：Docs + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFT — デジタルコレクティブル","p5.h":"NFT — デジタルアート＆コレクティブル","p5.desc":"CKL独自のNFTコレクション — ユニークなデジタルアートとコレクティブル作品。価格はコレクション開始時に発表します。",
"p5.l1":"ユニークなデジタルアート作品","p5.l2":"限定コレクティブルエディション","p5.l3":"価格は開始時に発表","p5.m1":"カテゴリ：NFT / デジタルアート","p5.m2":"ステータス：近日公開",
"p6.thumb":"Shopifyテーマ — オリジナル・ダークテーマ40点","p6.h":"Shopifyテーマ — オリジナル・ダークテーマ40点","p6.desc":"CKLオリジナルのShopifyストアテーマ — ダークでモダンなデザイン40点、このページでライブプレビュー付き。今すぐ予約注文を；インストール可能なLiquidファイルはライブストアのテスト（2026年12月11日）後に届きます。",
"p6.l1":"オリジナル・ダークストアデザイン40点","p6.l2":"モバイル対応、高速読み込み","p6.l3":"どのShopifyストアにも簡単インストール","p6.l4":"予約注文：テーマ1点 $39–$59 · フルバンドル $199","p6.m1":"形式：Shopifyテーマファイル","p6.m2":"ステータス：予約注文 — テーマ1点 $39–$59、バンドル $199",
"soon.note":"近日公開",
"prod.note":"以下の商品はすべてデジタルダウンロードです — 一度買えば、すぐにダウンロードして、ずっと使えます。",
"earn.h":"このウェブサイトはどうやってお金を稼ぐの？","earn.sub":"このウェブサイトは完全無料のツールを提供し — 次の3つの方法で収益を得ます：",
"e1.h":"1. 無料ツールが人を集める","e1.p":"通貨換算や利益計算ツールのようなツールは日常の必需品です — 世界中の販売者が毎日このページを訪れて使うため、そのアクセスがこのウェブサイトの基盤となります。",
"e2.h":"2. 広告からの収益","e2.p":"毎日人が訪れるとページにGoogle広告が表示されます — 訪問者が多いほど広告収益も増えます。訪問者が何かを支払う必要はありません。",
"e3.h":"3. デジタル商品の販売","e3.p":"上記のガイドとテンプレートはWhatsAppで注文されます — 一度作った商品は、在庫コストも配送もなく何度でも売れます。これが直接販売の収益です。",
"comm.h":"CKL ECコミュニティに参加しよう","comm.p":"パキスタンのECコミュニティ — Shopify、Daraz、Amazon、TikTok Shop、フリーランスを学び成長する人々のグループ。販売者は経験や売れる商品、問題を共有し — CKLチームがガイドします。参加は完全無料：WhatsAppでメッセージを送ればコミュニティに追加されます。",
"comm.k1t":"毎日のヒントと最新情報","comm.k1d":"プラットフォーム手数料、ポリシー、新しい方法 — いち早く知ることができます。","comm.k2t":"販売者から学ぶ","comm.k2d":"実際の販売者の経験 — 何が売れて、何が売れないか、そしてその理由。","comm.k3t":"質問する","comm.k3d":"ストア、広告、商品の問題 — コミュニティとCKLチームが答えます。","comm.btn1":"WhatsAppで参加 — +92 310 4430089 (Normal WhatsApp)",
"about.h":"CKL E-Com Solutionについて","about.sub":"私たちが何者で、何をしていて、どこで見つけられるか。",
"about.who.h":"私たちについて","about.p1":"CKL E-Com Solutionは、パキスタンのチャクワールに拠点を置くECエージェンシー兼トレーニング機関です。ストアの開設からマーケティング、アカウント管理まで、人々がオンラインビジネスを始めて成長させるお手伝いをし — 同じスキルを実践的で実地中心のコースで教えています。",
"about.p2":"エージェンシーサービスに加えて、当機関ではデジタルマーケティング、ソーシャルメディアマーケティング、Shopify、Daraz、Canvaデザイン、フリーランスのコースを開講し、学生が本物の仕事に役立つスキルでオンライン収入を得られるようにしています。このウェブサイトの無料計算ツールとデジタル商品も同じ使命の一部です：パキスタンでも世界中でも、ECを誰にとっても簡単なものにすること。",
"about.courses.h":"私たちのコース","course.dm":"デジタルマーケティング","course.smm":"ソーシャルメディアマーケティング","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Canvaデザイン","course.freelancing":"フリーランス",
"about.plat.h":"対応する主要プラットフォーム","about.loc.h":"所在地","about.loc.name":"CKL E-Com Solution — オフィス","about.loc.addr":"パキスタン、チャクワール、タラガン通り、カナーフ・ベイカーズ近く","about.loc.maps":"📍 Googleマップのライブ位置情報は近日公開。",
"links.h":"リンク集 — CKLをあらゆる場所でフォロー","links.sub":"YouTubeチャンネル、TikTok、LinkedIn、Facebookページ、ブログ — 毎日のECヒント、動画、記事のためにあらゆる場所でフォローしてください。",
"lk.linkedin.d":"Usama Zahoor — CKL E-Com Solution、プロフェッショナルプロフィール","lk.ytckl.d":"コース動画、学生のストーリー、ECレッスン","lk.ytdl.d":"60秒のファイナンスレッスン — アメリカの視聴者向けお金のヒント","lk.tiktok.d":"毎日のショート動画 — デジタルマーケティングとECのヒント","lk.fb.d":"公式Facebookページ — 投稿、動画、コース情報","lk.blog1.d":"Dollar Labチャンネルのお金とファイナンスの記事","lk.blog2.d":"ドバイのインテリア、家具、時計 — 記事とセレクト",
"courses.h":"コース — 受講受付中","courses.p":"コースは開講中です — デジタルマーケティング、SNSマーケティング、Shopify、Daraz、Canvaデザイン、フリーランス。受講申し込みはWhatsAppでご連絡ください：+92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"パキスタンのチャクワールから、世界中の販売者のために — 実践的なECトレーニングと無料ツールでオンラインビジネスを始めましょう。",
"f.quick.h":"クイックリンク","f.tools.h":"ツール","f.services.h":"サービス","f.shopify":"Shopify利益計算ツール","f.community":"CKL ECコミュニティに参加","f.contact.h":"お問い合わせ","f.addr":"パキスタン、チャクワール、タラガン通り、カナーフ・ベイカーズ近く","f.timing":"営業時間：13:00〜15:00（月〜土、日曜休み）"
};

;

window.__I18N.zh = {
"doc.title":"全球免费电商利润计算器 — Amazon FBA、Shopify、eBay、Walmart、Etsy、AliExpress、Alibaba 和 Daraz | CKL Tools",
"js.profit":"利润","js.perOrder":" / 单","js.perUnit":" / 件","js.afterReturns":"（退货后）","js.perMonth":" / 月","js.copied":"✔ 链接已复制！",
"lang.label":"语言",
"hero.h1a":"CKL Tools —","hero.h1b":"卖家需要的每一个工具。","hero.h1c":"全部集中在一处。","hero.h1d":"","hero.h1e":"",
"hero.lead":"适用于 Shopify、Amazon、Daraz、eBay、Etsy 等平台的免费利润计算器 — 还有货币、EMI、QR 和 WhatsApp 工具、文件与图片工具、商业软件、社交媒体营销服务和网站建设。卖家需要的一切，免费，集中在一处。",
"hero.cta1":"Shopify 计算器","hero.cta2":"所有平台计算器","hero.cta3":"通过 WhatsApp 联系我们",
"hero.card.title":"这个网站如何赚钱？",
"earn1.t":"免费工具 → 每日流量","earn1.d":"来自世界各地的卖家每天都来使用这些计算器 — 这些流量随后会转化为广告和销售。",
"earn2.t":"数字产品 → 直接销售","earn2.d":"制作一次的指南或模板可以反复出售 — 无库存、无配送成本。",
"earn3.t":"广告 → 每日收入","earn3.d":"当人们每天访问时，页面上会运行 Google 广告 — 每一次广告浏览和点击都能带来收入。",
"nav.currency":"货币换算","nav.shopify":"Shopify / 电商","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"EMI 计算器","nav.walink":"WhatsApp 链接","nav.products":"产品","nav.about":"关于我们","nav.links":"我们的链接","nav.community":"社区","nav.courses":"课程",
"tools.h":"免费电商工具 — 全球适用","tools.sub":"所有这些工具都在本页面上运行 — 输入数字，答案立即显示在下方。无需下载或安装任何东西。为英国、美国、巴基斯坦、阿联酋、沙特阿拉伯和世界各地的卖家打造。",
"cur.tag":"全球 · 12 种货币","cur.h":"货币换算器 — 全球","cur.desc":"在 PKR、USD、GBP、EUR、AED、SAR、INR、BDT、CAD、AUD、CNY 和 TRY 之间换算 — 适用于自由职业、国际采购（Alibaba / AliExpress）和网上购物。",
"cur.amount":"金额","cur.from":"从","cur.to":"到","cur.rate":"汇率",
"cur.note":"汇率为实时汇率 — 打开本页时从 open.er-api.com 获取，上方显示最后更新时间。如果无法加载实时汇率，将使用参考性的备用汇率。交易前请务必向银行或兑换处确认真实汇率。",
"curname.USD":"USD — 美元","curname.PKR":"PKR — 巴基斯坦卢比","curname.GBP":"GBP — 英镑","curname.EUR":"EUR — 欧元","curname.AED":"AED — 阿联酋迪拉姆","curname.SAR":"SAR — 沙特里亚尔","curname.INR":"INR — 印度卢比","curname.BDT":"BDT — 孟加拉塔卡","curname.CAD":"CAD — 加拿大元","curname.AUD":"AUD — 澳大利亚元","curname.CNY":"CNY — 人民币","curname.TRY":"TRY — 土耳其里拉",
"emi.tag":"贷款 / 分期","emi.h":"贷款 / EMI 计算器","emi.desc":"在贷款或分期购买之前，先算出每月还款额和总还款额。",
"emi.amount":"贷款金额 (PKR)","emi.rate":"年利率 / 收益率 (%)","emi.months":"期限（月）","emi.total":"总还款额","emi.interest":"总利息 / 收益",
"wa.tag":"商务用途","wa.h":"WhatsApp 链接生成器","wa.desc":"创建您的 WhatsApp 聊天链接 — 客户无需保存您的号码，一键即可开始聊天。将链接放在 Facebook、Instagram 和 TikTok 的个人简介中。",
"wa.num":"WhatsApp 号码（含国家代码）","wa.msg":"第一条消息（由客户发送）","wa.out":"您的链接","wa.copy":"复制链接","wa.test":"测试链接","nav.qr":"二维码","qr.tag":"免费工具 · 数字产品","qr.h":"二维码生成器 — 适用于任何内容","qr.desc":"为任何内容生成二维码 — 网站或店铺链接、WhatsApp号码、YouTube视频、Facebook / Instagram页面、店铺位置、付款信息或任意文字。在下方输入即可立即生成 — 下载PNG后可打印或分享到任何地方。","qr.text":"文字、链接或号码 — 扫码后打开什么？","qr.size":"下载尺寸","qr.dark":"二维码颜色","qr.light":"背景颜色","qr.download":"⬇ 下载 PNG","qr.caption":"用手机相机扫码测试","qr.note":"二维码在您的浏览器中生成 — 输入的内容不会上传到任何地方。用于店面柜台、菜单、传单和包装时，请下载1024尺寸以获得清晰打印。","p7.thumb":"二维码 — 适用于任何内容","p7.h":"二维码生成 — 定制二维码","p7.desc":"不想要普通二维码？为您的生意定制二维码 — 您的配色、打印就绪，适用于菜单、传单、包装和店面柜台。也可以用上方的生成器免费制作标准二维码。","p7.l1":"适用于链接、WhatsApp、YouTube、Facebook和地图的二维码","p7.l2":"与您的店铺/品牌匹配的彩色二维码","p7.l3":"高清PNG — 打印就绪","p7.l4":"适用于菜单、传单、包装和柜台","p7.m1":"格式：PNG（打印就绪）","p7.try":"试用免费生成器",
"shop.h":"Shopify 利润计算器 — 完整电商计算器","shop.sub":"不只是 Shopify — 这是一个完整的电商利润计算器。批发产品成本、配送、包装、广告、平台费用和退货率 — 把每一项成本都算进去，得到真实利润、利润率 % 和保本价格。还为白牌 / 自有品牌卖家提供了品牌成本选项。",
"shop.tag":"Shopify · WooCommerce · 您自己的网站","shop.h3":"Shopify / 电商利润计算器","shop.desc":"在销售产品之前算出真实利润 — 包括退货造成的损失。所有数值均为 PKR；您可以按自己国家的货币更改数字，计算方法不变。",
"shop.price":"售价 (PKR)","shop.cost":"产品成本 — 批发价 (PKR)","shop.del":"配送成本 (PKR)","shop.pack":"包装成本 (PKR)","shop.ad":"每单广告支出 (PKR)","shop.fee":"平台 / 支付费用 (%)","shop.ret":"退货率 (%)","shop.model":"销售模式","shop.model.standard":"标准 / 转售","shop.model.white":"白牌","shop.model.private":"自有品牌（您自己的品牌）","shop.label":"每件标签 / 品牌成本 (PKR)","shop.setup":"一次性设置 / 设计成本 (PKR)","shop.batch":"第一批 — 多少件？（设置成本按件分摊）",
"shop.totalcost":"每单总成本（不含售价）","shop.be":"保本价格（含退货）","shop.retloss":"每个退货订单的损失（配送 + 包装 + 广告）","shop.p100":"预计利润 — 100 单","res.margin":"利润率","res.net":"您收到的金额（扣除费用后）",
"shop.note":"退货率如何计算：退货订单中产品会退回（可再次出售），但配送、包装和广告的钱就浪费了 — 因此预计利润 = 成功订单的利润 − 退货的沉没成本。配送默认 PKR 275（通常范围 250–300），包装默认 PKR 100 — 请按您的实际成本更改。选择白牌 / 自有品牌时，标签成本和设置成本（按件分摊）会加入您的成本。",
"plat.h":"平台利润计算器 — Amazon、eBay、Walmart、Etsy、AliExpress、Alibaba、Daraz","plat.sub":"每个平台都有自己的费用结构 — 推荐费、履约费（FBA / WFS）、运费和处理费。下面的每个计算器都已包含该平台的典型费用；费用因类目而异，因此您可以自行编辑 % 字段。USD 计算器适用于美国 / 英国 / 国际销售；Daraz 使用 PKR。",
"am.tag":"美国 · 英国 · 全球","am.h":"Amazon FBA 利润计算器","am.desc":"扣除推荐费 + FBA 履约费后的真实利润 — 在 Amazon 销售前务必先核对。",
"am.ref":"推荐费 (%)","am.fba":"FBA 履约费 (USD)","am.shipin":"发往 Amazon 的入库运费 (USD / 件)","am.other":"广告 + 仓储 + 其他 (USD)","am.fees":"Amazon 总费用（推荐费 + FBA）",
"am.note":"大多数类目的推荐费为 8–15%；FBA 费用取决于尺寸和重量 — 请在 Seller Central 确认您类目的真实费用。",
"f.priceUSD":"售价 (USD)","f.costUSD":"产品成本 (USD)",
"eb.h":"eBay 利润计算器","eb.desc":"提前算出扣除 eBay 成交费和运费后还剩多少。",
"eb.price":"售价 + 买家运费 (USD)","eb.fee":"成交费 (%)","eb.fixed":"每单固定费用 (USD)","eb.ship":"您的运费成本 (USD)","eb.other":"广告（Promoted Listings）+ 其他 (USD)","eb.fees":"eBay 总费用",
"eb.note":"大多数类目的成交费约为 13.25% + 固定 $0.30–0.40，并同时按商品价格 + 运费收取 — 请查看 eBay 您类目的费用表。",
"wm.tag":"美国市场","wm.h":"Walmart 利润计算器","wm.desc":"使用 Walmart Marketplace 推荐费和 WFS（Walmart 履约服务）计算利润。",
"wm.wfs":"WFS 履约 / 运费 (USD)","wm.shipin":"入库运费 (USD / 件)","wm.other":"广告 + 其他 (USD)","wm.fees":"Walmart 总费用（推荐费 + WFS）",
"wm.note":"推荐费因类目在 6–15% 之间；WFS 费用取决于尺寸/重量。如果您自己发货，请用自己的运费成本代替 WFS。",
"et.tag":"手工 · 数字产品 · 全球","et.h":"Etsy 费用与利润计算器","et.desc":"扣除 Etsy 交易费、支付处理费和上架费后的真实利润。",
"et.cost":"产品 / 材料成本 (USD)","et.shipcharged":"向买家收取的运费 (USD)","et.shipcost":"您的实际运费成本 (USD)","et.other":"包装 + 其他 (USD)","et.ads":"每单 Etsy 广告 (USD)","et.fees":"Etsy 总费用（交易费 6.5% + 3% + 处理费 $0.25 + 上架费 $0.20）",
"et.note":"Etsy 费用同时按售价 + 买家运费收取。某些国家还会单独收取监管费 — 请在您的 Etsy Payments 账户中确认。",
"ae.tag":"一件代发 · 全球","ae.h":"AliExpress 利润计算器","ae.desc":"为从 AliExpress 采购 / 一件代发的卖家而设 — 包含平台佣金和运费，检查您的利润空间。",
"ae.price":"您的售价 (USD)","ae.cost":"AliExpress 产品成本 (USD)","ae.ship":"运费成本 (USD)","ae.comm":"平台佣金 (%)","ae.pay":"支付费用 (%)","ae.other":"每单广告 + 其他 (USD)","ae.fees":"总费用（佣金 + 支付）",
"ae.note":"AliExpress 卖家佣金通常按类目为 5–10%。做一件代发时，可将佣金替换为您自己店铺（如 Shopify）的费用 — 方法相同。",
"ab.tag":"B2B · 批量采购","ab.h":"Alibaba 利润计算器（每件）","ab.desc":"为从 Alibaba 批量 / 批发采购再销售的卖家而设 — 包含运费和关税的每件到岸成本与利润率。",
"ab.resale":"每件转售价格 (USD)","ab.unit":"Alibaba 单价 (USD)","ab.freight":"每件国际运费 (USD)","ab.customs":"关税 (%)","ab.fee":"平台 / 信保费用 (%)","ab.local":"每件本地配送 + 包装 (USD)","ab.qty":"订单数量（件）— 用于总利润","ab.landed":"每件到岸成本（含所有成本）","ab.total":"总利润 — 全部数量",
"ab.note":"在 Alibaba 上，真实成本是单价 + 运费 + 关税；供应商费用和信保收费因订单而异 — 在确定报价前，请向供应商确认完整的到岸成本。每个供应商的 MOQ（最小起订量）都不同。",
"dz.tag":"巴基斯坦 · 南亚","dz.h":"Daraz 费用与利润计算器","dz.desc":"提前了解扣除 Daraz 佣金和费用后，您能收到多少钱，还剩多少利润。",
"dz.price":"产品价格 (PKR)","dz.cost":"您的成本 (PKR)","dz.comm":"Daraz 佣金 (%)","dz.ship":"您支付的运费 (PKR)","dz.pack":"包装 (PKR)","dz.fees":"Daraz 总费用",
"dz.note":"佣金因类目而异 — 请在 Daraz 卖家中心查看您类目的真实 % 并在此输入。",
"prod.h":"数字产品","prod.sub":"现成的指南和模板 — 买一次，用永久。通过 WhatsApp 下单：付款确认后，文件会发送到您的 WhatsApp — 无论在巴基斯坦还是世界任何地方。价格显示在产品卡片上 — 每个产品还包含 CKL 的指导。",
"order.btn":"通过 WhatsApp 下单","price.note":"价格请咨询 WhatsApp","pill.delivery":"交付：WhatsApp",
"p1.thumb":"Canva 模板包","p1.h":"Canva 模板包 — 社交媒体","p1.desc":"为商业帖子、促销横幅和卡片准备的现成模板 — 只需更换文字和图片，帖子就完成了。",
"p1.l1":"Facebook / Instagram 帖子模板","p1.l2":"促销和优惠横幅设计","p1.l3":"名片和价目表版式","p1.l4":"直接在 Canva 中编辑 — 无需软件","p1.m1":"格式：Canva 链接","p1.m3":"乌尔都语 + 英语文字",
"p2.thumb":"Shopify 店铺清单","p2.h":"Shopify 店铺清单 — 分步指南","p2.desc":"从零到店铺上线的完整清单 — 账户、主题、产品、支付和配送；一个步骤都不会漏。",
"p2.l1":"所有店铺设置步骤，按顺序排列","p2.l2":"支付和货到付款设置指南","p2.l3":"产品页面写作公式","p2.l4":"直到第一笔订单的上线计划","p2.m1":"格式：PDF 指南","p2.m3":"适合初学者",
"p3.thumb":"Daraz 卖家指南","p3.h":"Daraz 卖家指南 — 电子书","p3.desc":"从成为 Daraz 卖家到第一笔销售 — 账户、上架、费用、活动和排名的完整方法。",
"p3.l1":"创建卖家账户的完整方法","p3.l2":"写出能在搜索中出现的商品信息","p3.l3":"费用和利润讲解清晰","p3.l4":"参加促销活动指南","p3.m1":"格式：PDF 电子书","p3.m3":"罗马乌尔都语",
"p4.thumb":"自由职业入门包","p4.h":"自由职业入门包","p4.desc":"在 Fiverr 和 Upwork 起步的现成文件 — 提案、服务描述和客户消息；复制粘贴即可使用。",
"p4.l1":"制胜提案模板","p4.l2":"服务标题和描述示例","p4.l3":"与客户沟通的现成回复","p4.l4":"个人资料写作分步指南","p4.m1":"格式：文档 + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFT — 数字收藏品","p5.h":"NFT — 数字艺术与收藏品","p5.desc":"CKL 自己的 NFT 系列 — 独特的数字艺术和收藏品。价格将在系列发布时公布。",
"p5.l1":"独特的数字艺术作品","p5.l2":"限量收藏版","p5.l3":"价格将在发布时公布","p5.m1":"类别：NFT / 数字艺术","p5.m2":"状态：即将推出",
"p6.thumb":"Shopify 主题 — 40 款原创深色主题","p6.h":"Shopify 主题 — 40 款原创深色主题","p6.desc":"CKL 原创 Shopify 店铺主题——40 款深色现代设计，本页提供实时预览。立即预订；可安装的 Liquid 文件将在实体店铺测试（2026年12月11日）后交付。",
"p6.l1":"40 款原创深色店铺设计","p6.l2":"适配移动设备，加载速度快","p6.l3":"可轻松安装到任何 Shopify 店铺","p6.l4":"预订：每个主题 $39–$59 · 完整套装 $199","p6.m1":"格式：Shopify 主题文件","p6.m2":"状态：预订中 — 每个主题 $39–$59，套装 $199",
"soon.note":"即将推出",
"prod.note":"以下所有产品均为数字下载——一次购买，立即下载，永久使用。",
"earn.h":"这个网站如何赚钱？","earn.sub":"这个网站提供完全免费的工具 — 并通过以下三种方式赚钱：",
"e1.h":"1. 免费工具带来人流","e1.p":"货币换算器和利润计算器等工具是日常必需品 — 世界各地的卖家每天都来本页面使用它们，这些流量就是本网站的基础。",
"e2.h":"2. 广告收入","e2.p":"当人们每天访问时，页面上会运行 Google 广告 — 访问者越多，广告收入就越高。访问者无需支付任何费用。",
"e3.h":"3. 数字产品销售","e3.p":"上面的指南和模板通过 WhatsApp 下单 — 制作一次的产品可以反复出售，无库存成本、无配送。这是直接销售收入。",
"comm.h":"加入 CKL 电商社区","comm.p":"巴基斯坦的电商社区 — 一个学习和成长于 Shopify、Daraz、Amazon、TikTok Shop 和自由职业的人群。卖家分享他们的经验、畅销产品和问题 — CKL 团队为他们提供指导。加入完全免费：通过 WhatsApp 给我们发消息，您就会被加入社区。",
"comm.k1t":"每日贴士与更新","comm.k1d":"平台费用、政策和新方法 — 第一时间了解。","comm.k2t":"向卖家学习","comm.k2d":"真实卖家的经验 — 什么好卖，什么不好卖，以及原因。","comm.k3t":"提问","comm.k3d":"店铺、广告或产品有问题 — 社区和 CKL 团队都会回答。","comm.btn1":"通过 WhatsApp 加入 — +92 310 4430089 (Normal WhatsApp)",
"about.h":"关于 CKL E-Com Solution","about.sub":"我们是谁、做什么、在哪里可以找到我们。",
"about.who.h":"我们是谁","about.p1":"CKL E-Com Solution 是一家位于巴基斯坦恰克瓦尔的电商代理和培训机构。我们帮助人们启动和发展自己的在线业务 — 从搭建店铺到营销推广和账户管理 — 并在实践性强的课程中教授同样的技能。",
"about.p2":"除代理服务外，我们的机构还开设数字营销、社交媒体营销、Shopify、Daraz、Canva 设计和自由职业课程，让学生凭借真实、可就业的技能在线赚钱。本网站的免费计算器和数字产品也是同一使命的一部分：让电商对每个人都变得简单 — 在巴基斯坦，也在全世界。",
"about.courses.h":"我们的课程","course.dm":"数字营销","course.smm":"社交媒体营销","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Canva 设计","course.freelancing":"自由职业",
"about.plat.h":"我们运营的主要平台","about.loc.h":"我们的位置","about.loc.name":"CKL E-Com Solution — 办公室","about.loc.addr":"巴基斯坦恰克瓦尔，塔拉冈路，Kanaaf Bakers 附近","about.loc.maps":"📍 Google 地图实时位置即将推出。",
"links.h":"我们的链接 — 在各处关注 CKL","links.sub":"我们的 YouTube 频道、TikTok、LinkedIn、Facebook 主页和博客 — 在各处关注我们，获取每日电商贴士、视频和文章。",
"lk.linkedin.d":"Usama Zahoor — CKL E-Com Solution，职业档案","lk.ytckl.d":"课程视频、学生故事和电商课程","lk.ytdl.d":"60 秒金融课程 — 面向美国观众的理财贴士","lk.tiktok.d":"每日短视频 — 数字营销和电商贴士","lk.fb.d":"我们的官方 Facebook 主页 — 帖子、视频和课程动态","lk.blog1.d":"来自 Dollar Lab 频道的金钱与金融文章","lk.blog2.d":"迪拜室内设计、家具和手表 — 文章与精选",
"courses.h":"我们的课程 — 正在招生","courses.p":"我们的课程正在进行 — 数字营销、社交媒体营销、Shopify、Daraz、Canva 设计和自由职业。如需报名，请通过 WhatsApp 联系我们：+92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"来自巴基斯坦恰克瓦尔，服务全球卖家 — 通过实用的电商培训和免费工具开启您的在线业务。",
"f.quick.h":"快速链接","f.tools.h":"工具","f.services.h":"服务","f.shopify":"Shopify 利润计算器","f.community":"加入 CKL 电商社区","f.contact.h":"联系方式","f.addr":"巴基斯坦恰克瓦尔，塔拉冈路，Kanaaf Bakers 附近","f.timing":"时间：下午 1:00 – 3:00（周一至周六，周日休息）"
};

;

window.__I18N.es = {
"doc.title":"Calculadoras de ganancias de comercio electrónico gratuitas para todo el mundo — Amazon FBA, Shopify, eBay, Walmart, Etsy, AliExpress, Alibaba y Daraz | CKL Tools",
"js.profit":"Ganancia","js.perOrder":" por pedido","js.perUnit":" por unidad","js.afterReturns":" (después de devoluciones)","js.perMonth":" / mes","js.copied":"✔ ¡Enlace copiado!",
"lang.label":"Idioma",
"hero.h1a":"CKL Tools —","hero.h1b":"Cada herramienta que un vendedor necesita.","hero.h1c":"Todo en un solo lugar.","hero.h1d":"","hero.h1e":"",
"hero.lead":"Calculadoras de ganancias gratuitas para Shopify, Amazon, Daraz, eBay, Etsy y más — además de herramientas de moneda, EMI, QR y WhatsApp, herramientas de archivos e imágenes, software empresarial, servicios de marketing en redes sociales y creación de sitios web. Todo lo que un vendedor necesita, gratis, en un solo lugar.",
"hero.cta1":"Calculadora Shopify","hero.cta2":"Todas las calculadoras","hero.cta3":"Contáctanos por WhatsApp",
"hero.card.title":"¿Cómo gana dinero este sitio web?",
"earn1.t":"Herramientas gratuitas → tráfico diario","earn1.d":"Vendedores de todo el mundo vienen cada día a usar las calculadoras, y ese tráfico luego se convierte en anuncios y ventas.",
"earn2.t":"Productos digitales → ventas directas","earn2.d":"Una guía o plantilla creada una vez se vende una y otra vez, sin stock ni coste de envío.",
"earn3.t":"Anuncios → ingresos diarios","earn3.d":"Cuando la gente visita cada día, los anuncios de Google se muestran en la página: cada vista y clic genera ingresos.",
"nav.currency":"Conversor de divisas","nav.shopify":"Shopify / Comercio electrónico","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"Calculadora EMI","nav.walink":"Enlace de WhatsApp","nav.products":"Productos","nav.about":"Nosotros","nav.links":"Nuestros enlaces","nav.community":"Comunidad","nav.courses":"Cursos",
"tools.h":"Herramientas gratuitas de comercio electrónico — Para todo el mundo","tools.sub":"Todas estas herramientas funcionan aquí mismo, en esta página: introduce un número y la respuesta aparece al instante debajo. Nada que descargar ni instalar. Creadas para vendedores del Reino Unido, EE. UU., Pakistán, EAU, Arabia Saudita y todo el mundo.",
"cur.tag":"Mundial · 12 divisas","cur.h":"Conversor de divisas — Mundial","cur.desc":"Convierte entre PKR, USD, GBP, EUR, AED, SAR, INR, BDT, CAD, AUD, CNY y TRY — para trabajo freelance, compras internacionales (Alibaba / AliExpress) y compras en línea.",
"cur.amount":"Cantidad","cur.from":"De","cur.to":"A","cur.rate":"Tipo de cambio",
"cur.note":"Los tipos son en vivo — se obtienen de open.er-api.com al abrir esta página y arriba se muestra la hora de la última actualización. Si no se pueden cargar, se usan tipos de respaldo indicativos. Confirma siempre el tipo real con tu banco o casa de cambio antes de una transacción.",
"curname.USD":"USD — Dólar estadounidense","curname.PKR":"PKR — Rupia pakistaní","curname.GBP":"GBP — Libra esterlina","curname.EUR":"EUR — Euro","curname.AED":"AED — Dírham de los EAU","curname.SAR":"SAR — Riyal saudí","curname.INR":"INR — Rupia india","curname.BDT":"BDT — Taka bangladesí","curname.CAD":"CAD — Dólar canadiense","curname.AUD":"AUD — Dólar australiano","curname.CNY":"CNY — Yuan chino","curname.TRY":"TRY — Lira turca",
"emi.tag":"Préstamo / Cuotas","emi.h":"Calculadora de préstamo / EMI","emi.desc":"Antes de pedir un préstamo o comprar a plazos, calcula la cuota mensual y el total que pagarás.",
"emi.amount":"Importe del préstamo (PKR)","emi.rate":"Interés / beneficio anual (%)","emi.months":"Plazo (meses)","emi.total":"Pago total","emi.interest":"Interés / beneficio total",
"wa.tag":"Para negocios","wa.h":"Generador de enlaces de WhatsApp","wa.desc":"Crea tu enlace de chat de WhatsApp: los clientes inician una conversación con un clic, sin guardar tu número. Pon el enlace en tu biografía de Facebook, Instagram y TikTok.",
"wa.num":"Número de WhatsApp (con código de país)","wa.msg":"Primer mensaje (lo envía el cliente)","wa.out":"Tu enlace","wa.copy":"Copiar enlace","wa.test":"Probar el enlace","nav.qr":"Código QR","qr.tag":"Herramienta gratuita · Productos digitales","qr.h":"Generador de códigos QR — para cualquier cosa","qr.desc":"Crea un código QR para cualquier cosa: un enlace de web o tienda, número de WhatsApp, vídeo de YouTube, página de Facebook / Instagram, ubicación de la tienda, datos de pago o cualquier texto. Escríbelo abajo y el QR se crea al instante: descárgalo como PNG e imprímelo o compártelo donde quieras.","qr.text":"Texto, enlace o número — ¿qué debe abrir el QR?","qr.size":"Tamaño de descarga","qr.dark":"Color del QR","qr.light":"Color de fondo","qr.download":"⬇ Descargar PNG","qr.caption":"Escanéalo con la cámara del móvil para probarlo","qr.note":"El código QR se crea en tu navegador: nada de lo que escribes se sube a ningún sitio. Para mostradores, menús, folletos y embalajes, descarga el tamaño 1024 para una impresión nítida.","p7.thumb":"Códigos QR — para cualquier cosa","p7.h":"Generación de códigos QR — QR personalizados","p7.desc":"¿No quieres un QR simple? Pide un código QR personalizado para tu negocio: tus colores, listo para imprimir, para menús, folletos, embalajes y mostradores. O crea uno estándar gratis con el generador de arriba.","p7.l1":"QR para enlaces, WhatsApp, YouTube, Facebook y mapas","p7.l2":"QR en color a juego con tu tienda / marca","p7.l3":"PNG de alta resolución — listo para imprimir","p7.l4":"Para menús, folletos, embalajes y mostradores","p7.m1":"Formato: PNG (listo para imprimir)","p7.try":"Probar el generador gratuito",
"shop.h":"Calculadora de ganancias de Shopify — Calculadora completa de comercio electrónico","shop.sub":"No es solo Shopify: es una calculadora completa de ganancias de comercio electrónico. Coste mayorista del producto, envío, embalaje, anuncios, comisión de la plataforma y porcentaje de devoluciones: incluye cada coste para obtener tu ganancia real, margen de ganancia % y precio de equilibrio. También hay una opción de coste de marca para vendedores de marca blanca / marca propia.",
"shop.tag":"Shopify · WooCommerce · Tu propio sitio web","shop.h3":"Calculadora de ganancias Shopify / Comercio electrónico","shop.desc":"Calcula tu ganancia real antes de vender un producto, incluida la pérdida por devoluciones. Todos los valores están en PKR; cambia los números a la moneda de tu país, el cálculo sigue igual.",
"shop.price":"Precio de venta (PKR)","shop.cost":"Coste del producto — precio mayorista (PKR)","shop.del":"Coste de envío (PKR)","shop.pack":"Coste de embalaje (PKR)","shop.ad":"Gasto en anuncios por pedido (PKR)","shop.fee":"Comisión de plataforma / pago (%)","shop.ret":"Porcentaje de devoluciones (%)","shop.model":"Modelo de venta","shop.model.standard":"Estándar / Reventa","shop.model.white":"Marca blanca","shop.model.private":"Marca propia (tu propia marca)","shop.label":"Coste de etiqueta / marca por unidad (PKR)","shop.setup":"Coste único de instalación / diseño (PKR)","shop.batch":"Primer lote: ¿cuántas unidades? (el coste de instalación se reparte por unidad)",
"shop.totalcost":"Coste total por pedido (sin contar el precio)","shop.be":"Precio de equilibrio (con devoluciones)","shop.retloss":"Pérdida por cada pedido devuelto (envío + embalaje + anuncio)","shop.p100":"Ganancia esperada — en 100 pedidos","res.margin":"Margen de ganancia","res.net":"Cantidad que recibes (después de comisiones)",
"shop.note":"Cómo funciona el porcentaje de devoluciones: en un pedido devuelto el producto regresa (y puede venderse de nuevo), pero el dinero del envío, el embalaje y el anuncio se pierde; así que la ganancia esperada = ganancia de los pedidos exitosos − el coste hundido de las devoluciones. El envío por defecto es PKR 275 (el rango habitual es 250–300) y el embalaje PKR 100: cámbialos por tus costes reales. Con marca blanca / propia, el coste de etiqueta y el coste de instalación (repartido por unidad) se suman a tus costes.",
"plat.h":"Calculadoras de ganancias por plataforma — Amazon, eBay, Walmart, Etsy, AliExpress, Alibaba, Daraz","plat.sub":"Cada plataforma tiene su propia estructura de comisiones: comisión por referencia, logística (FBA / WFS), envío y procesamiento. Cada calculadora siguiente ya incluye las comisiones típicas de esa plataforma; las comisiones cambian según la categoría, así que puedes editar tú mismo los campos %. Las calculadoras en USD son para ventas en EE. UU. / Reino Unido / internacionales; Daraz está en PKR.",
"am.tag":"EE. UU. · Reino Unido · Mundial","am.h":"Calculadora de ganancias Amazon FBA","am.desc":"Tu ganancia real después de la comisión por referencia + la tarifa de logística FBA: compruébalo siempre antes de vender en Amazon.",
"am.ref":"Comisión por referencia (%)","am.fba":"Tarifa de logística FBA (USD)","am.shipin":"Envío entrante a Amazon (USD / unidad)","am.other":"Anuncios + almacenamiento + otros (USD)","am.fees":"Comisiones totales de Amazon (referencia + FBA)",
"am.note":"La comisión por referencia es del 8–15% en la mayoría de las categorías; la tarifa FBA depende del tamaño y el peso: confirma las comisiones reales de tu categoría en Seller Central.",
"f.priceUSD":"Precio de venta (USD)","f.costUSD":"Coste del producto (USD)",
"eb.h":"Calculadora de ganancias de eBay","eb.desc":"Calcula de antemano cuánto queda después de la comisión sobre el valor final de eBay y el envío.",
"eb.price":"Precio de venta + envío del comprador (USD)","eb.fee":"Comisión sobre el valor final (%)","eb.fixed":"Comisión fija por pedido (USD)","eb.ship":"Tu coste de envío (USD)","eb.other":"Anuncios (Promoted Listings) + otros (USD)","eb.fees":"Comisiones totales de eBay",
"eb.note":"La comisión sobre el valor final es de aproximadamente 13.25% + $0.30–0.40 fijos en la mayoría de las categorías y se aplica al precio del artículo + el envío: consulta la tabla de comisiones de eBay para tu categoría.",
"wm.tag":"Marketplace de EE. UU.","wm.h":"Calculadora de ganancias de Walmart","wm.desc":"Cálculo de ganancias con la comisión por referencia de Walmart Marketplace y WFS (Walmart Fulfillment Services).",
"wm.wfs":"Logística WFS / envío (USD)","wm.shipin":"Envío entrante (USD / unidad)","wm.other":"Anuncios + otros (USD)","wm.fees":"Comisiones totales de Walmart (referencia + WFS)",
"wm.note":"La comisión por referencia oscila entre el 6 y el 15% según la categoría; la tarifa WFS depende del tamaño/peso. Si envías tú mismo, introduce tu propio coste de envío en lugar de WFS.",
"et.tag":"Hecho a mano · Digital · Mundial","et.h":"Calculadora de comisiones y ganancias de Etsy","et.desc":"Tu ganancia real después de la comisión por transacción, el procesamiento de pagos y la tarifa de publicación de Etsy.",
"et.cost":"Coste del producto / material (USD)","et.shipcharged":"Envío cobrado al comprador (USD)","et.shipcost":"Tu coste real de envío (USD)","et.other":"Embalaje + otros (USD)","et.ads":"Anuncios de Etsy por pedido (USD)","et.fees":"Comisiones totales de Etsy (6.5% transacción + 3% + $0.25 procesamiento + $0.20 publicación)",
"et.note":"Las comisiones de Etsy se aplican al precio + el envío del comprador. Algunos países también cobran una tarifa regulatoria aparte: confírmalo en tu cuenta de Etsy Payments.",
"ae.tag":"Dropshipping · Mundial","ae.h":"Calculadora de ganancias de AliExpress","ae.desc":"Para vendedores que compran / hacen dropshipping desde AliExpress: comprueba tu margen con la comisión de la plataforma y el envío incluidos.",
"ae.price":"Tu precio de venta (USD)","ae.cost":"Coste del producto en AliExpress (USD)","ae.ship":"Coste de envío (USD)","ae.comm":"Comisión de la plataforma (%)","ae.pay":"Comisión de pago (%)","ae.other":"Anuncios + otros por pedido (USD)","ae.fees":"Comisiones totales (comisión + pago)",
"ae.note":"La comisión del vendedor de AliExpress suele ser del 5–10% según la categoría. En dropshipping, sustituye la comisión por la de tu propia tienda (p. ej., Shopify): el método es el mismo.",
"ab.tag":"B2B · Compras al por mayor","ab.h":"Calculadora de ganancias de Alibaba (por unidad)","ab.desc":"Para vendedores que compran al por mayor en Alibaba: coste total por unidad y margen, incluidos flete y aduanas.",
"ab.resale":"Precio de reventa por unidad (USD)","ab.unit":"Precio unitario de Alibaba (USD)","ab.freight":"Flete internacional por unidad (USD)","ab.customs":"Aduanas / aranceles (%)","ab.fee":"Comisión de plataforma / Trade Assurance (%)","ab.local":"Entrega local + embalaje por unidad (USD)","ab.qty":"Cantidad del pedido (unidades) — para la ganancia total","ab.landed":"Coste total por unidad (todos los costes incluidos)","ab.total":"Ganancia total — en toda la cantidad",
"ab.note":"En Alibaba el coste real es precio unitario + flete + aduanas; las comisiones del proveedor y los cargos de Trade Assurance varían según el pedido: confirma el coste total completo con tu proveedor antes de cerrar un presupuesto. El MOQ (cantidad mínima de pedido) es distinto para cada proveedor.",
"dz.tag":"Pakistán · Asia del Sur","dz.h":"Calculadora de comisiones y ganancias de Daraz","dz.desc":"Conoce de antemano cuánto te llega tras la comisión y las tarifas de Daraz, y cuánta ganancia queda.",
"dz.price":"Precio del producto (PKR)","dz.cost":"Tu coste (PKR)","dz.comm":"Comisión de Daraz (%)","dz.ship":"Envío que pagas tú (PKR)","dz.pack":"Embalaje (PKR)","dz.fees":"Comisiones totales de Daraz",
"dz.note":"La comisión cambia según la categoría: consulta el % real de tu categoría en Daraz Seller Center e introdúcelo aquí.",
"prod.h":"Productos digitales","prod.sub":"Guías y plantillas listas para usar: compra una vez y úsalas para siempre. Los pedidos se hacen por WhatsApp: en cuanto se confirma el pago, el archivo se envía a tu WhatsApp, estés en Pakistán o en cualquier parte del mundo. El precio aparece en la tarjeta del producto: cada producto incluye también la orientación de CKL.",
"order.btn":"Pedir por WhatsApp","price.note":"Precio por WhatsApp","pill.delivery":"Entrega: WhatsApp",
"p1.thumb":"Pack de plantillas Canva","p1.h":"Pack de plantillas Canva — Redes sociales","p1.desc":"Plantillas listas para publicaciones de negocios, banners de ofertas y tarjetas: solo cambia el texto y la foto, y la publicación está lista.",
"p1.l1":"Plantillas de publicaciones para Facebook / Instagram","p1.l2":"Diseños de banners de rebajas y ofertas","p1.l3":"Diseños de tarjetas de visita y listas de precios","p1.l4":"Edita directamente en Canva, sin necesidad de software","p1.m1":"Formato: Enlaces de Canva","p1.m3":"Texto en urdu + inglés",
"p2.thumb":"Lista de verificación de tienda Shopify","p2.h":"Lista de verificación de tienda Shopify — Paso a paso","p2.desc":"La lista completa desde cero hasta una tienda en vivo: cuenta, tema, productos, pagos y envíos; no te saltarás ningún paso.",
"p2.l1":"Todos los pasos de configuración de la tienda, en orden","p2.l2":"Guía de configuración de pagos y contra reembolso","p2.l3":"La fórmula para redactar una página de producto","p2.l4":"Plan de lanzamiento hasta tu primer pedido","p2.m1":"Formato: Guía PDF","p2.m3":"Apto para principiantes",
"p3.thumb":"Guía del vendedor de Daraz","p3.h":"Guía del vendedor de Daraz — Libro electrónico","p3.desc":"Desde convertirte en vendedor de Daraz hasta tus primeras ventas: el método completo de cuenta, anuncios, comisiones, campañas y posicionamiento.",
"p3.l1":"El método completo para crear una cuenta de vendedor","p3.l2":"Escribir anuncios que aparecen en las búsquedas","p3.l3":"Comisiones y ganancias explicadas con claridad","p3.l4":"Guía para participar en campañas de rebajas","p3.m1":"Formato: Libro electrónico PDF","p3.m3":"Urdu romanizado",
"p4.thumb":"Pack de inicio freelance","p4.h":"Pack de inicio freelance","p4.desc":"Archivos listos para empezar en Fiverr y Upwork: propuestas, descripciones de servicios y mensajes para clientes; copia, pega y usa.",
"p4.l1":"Plantillas de propuestas ganadoras","p4.l2":"Ejemplos de títulos y descripciones de servicios","p4.l3":"Respuestas listas para conversaciones con clientes","p4.l4":"Guía paso a paso para redactar tu perfil","p4.m1":"Formato: Docs + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFT — Coleccionables digitales","p5.h":"NFT — Arte digital y coleccionables","p5.desc":"La propia colección NFT de CKL: arte digital único y piezas coleccionables. Los precios se anunciarán cuando se lance la colección.",
"p5.l1":"Piezas únicas de arte digital","p5.l2":"Ediciones coleccionables limitadas","p5.l3":"Precios por anunciar en el lanzamiento","p5.m1":"Categoría: NFT / Arte digital","p5.m2":"Estado: Próximamente",
"p6.thumb":"Temas Shopify — 40 temas oscuros originales","p6.h":"Temas Shopify — 40 temas oscuros originales","p6.desc":"Temas originales de CKL para tiendas Shopify: 40 diseños oscuros y modernos con vista previa en vivo en esta página. Reserva ahora; los archivos Liquid instalables se entregan después de la prueba en tienda real (11 dic 2026).",
"p6.l1":"40 diseños de tienda oscuros originales","p6.l2":"Adaptados a móvil y de carga rápida","p6.l3":"Fáciles de instalar en cualquier tienda Shopify","p6.l4":"Reserva: $39–$59 por tema · $199 el paquete completo","p6.m1":"Formato: Archivos de tema Shopify","p6.m2":"Estado: Reserva — $39–$59 por tema, $199 el paquete",
"soon.note":"Próximamente",
"prod.note":"Todos los productos de abajo son descargas digitales: compra una vez, descarga al instante y úsalos para siempre.",
"earn.h":"¿Cómo gana dinero este sitio web?","earn.sub":"Este sitio web ofrece herramientas totalmente gratuitas, y gana de estas tres maneras:",
"e1.h":"1. Las herramientas gratuitas atraen gente","e1.p":"Herramientas como el conversor de divisas y las calculadoras de ganancias son necesidades diarias: vendedores de todo el mundo visitan esta página cada día para usarlas, y ese tráfico es la base de este sitio web.",
"e2.h":"2. Ingresos por anuncios","e2.p":"Cuando la gente visita cada día, los anuncios de Google se muestran en la página: cuantos más visitantes, más ingresos publicitarios. Los visitantes nunca tienen que pagar nada.",
"e3.h":"3. Ventas de productos digitales","e3.p":"Las guías y plantillas anteriores se piden por WhatsApp: un producto creado una vez se vende una y otra vez, sin coste de stock ni de envío. Son ingresos por ventas directas.",
"comm.h":"Únete a la comunidad de comercio electrónico de CKL","comm.p":"La comunidad de comercio electrónico de Pakistán: un grupo de personas que aprenden y crecen en Shopify, Daraz, Amazon, TikTok Shop y el trabajo freelance. Los vendedores comparten sus experiencias, productos ganadores y problemas, y el equipo de CKL los guía. Unirse es totalmente gratis: envíanos un mensaje por WhatsApp y te añadiremos a la comunidad.",
"comm.k1t":"Consejos y novedades diarias","comm.k1d":"Comisiones de plataformas, políticas y métodos nuevos: entérate el primero.","comm.k2t":"Aprende de los vendedores","comm.k2d":"La experiencia de vendedores reales: qué se vende, qué no, y por qué.","comm.k3t":"Haz preguntas","comm.k3d":"Un problema con tu tienda, anuncios o producto: la comunidad y el equipo de CKL responden.","comm.btn1":"Unirse por WhatsApp — +92 310 4430089 (Normal WhatsApp)",
"about.h":"Sobre CKL E-Com Solution","about.sub":"Quiénes somos, qué hacemos y dónde encontrarnos.",
"about.who.h":"Quiénes somos","about.p1":"CKL E-Com Solution es una agencia de comercio electrónico e instituto de formación con sede en Chakwal, Pakistán. Ayudamos a las personas a iniciar y hacer crecer sus negocios en línea — desde montar una tienda hasta promocionarla y gestionar cuentas — y enseñamos esas mismas habilidades en cursos prácticos y aplicados.",
"about.p2":"Además de los servicios de agencia, nuestro instituto ofrece cursos de Marketing Digital, Marketing en Redes Sociales, Shopify, Daraz, Diseño en Canva y Trabajo Freelance, para que los estudiantes puedan ganar en línea con habilidades reales y listas para trabajar. Las calculadoras gratuitas y los productos digitales de este sitio web forman parte de la misma misión: hacer el comercio electrónico fácil para todos, en Pakistán y en todo el mundo.",
"about.courses.h":"Nuestros cursos","course.dm":"Marketing Digital","course.smm":"Marketing en Redes Sociales","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Diseño en Canva","course.freelancing":"Trabajo Freelance",
"about.plat.h":"Principales plataformas en las que trabajamos","about.loc.h":"Nuestra ubicación","about.loc.name":"CKL E-Com Solution — Oficina","about.loc.addr":"Talagang Road, cerca de Kanaaf Bakers, Chakwal, Pakistán","about.loc.maps":"📍 Ubicación en vivo en Google Maps próximamente.",
"links.h":"Nuestros enlaces — Sigue a CKL en todas partes","links.sub":"Nuestros canales de YouTube, TikTok, LinkedIn, página de Facebook y blogs: síguenos en todas partes para consejos diarios de comercio electrónico, vídeos y artículos.",
"lk.linkedin.d":"Usama Zahoor — CKL E-Com Solution, perfil profesional","lk.ytckl.d":"Vídeos de cursos, historias de estudiantes y lecciones de comercio electrónico","lk.ytdl.d":"Lecciones de finanzas en 60 segundos: consejos de dinero para el público de EE. UU.","lk.tiktok.d":"Vídeos cortos diarios: consejos de marketing digital y comercio electrónico","lk.fb.d":"Nuestra página oficial de Facebook: publicaciones, vídeos y novedades de cursos","lk.blog1.d":"Artículos sobre dinero y finanzas del canal Dollar Lab","lk.blog2.d":"Interiorismo, muebles y relojes de Dubái: artículos y selecciones",
"courses.h":"Nuestros cursos — inscripciones abiertas","courses.p":"Nuestros cursos están en marcha: Marketing Digital, Marketing en Redes Sociales, Shopify, Daraz, Diseño en Canva y Trabajo Freelance. Para inscribirte, contáctanos por WhatsApp: +92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"Desde Chakwal, Pakistán, para vendedores de todo el mundo: inicia tu negocio en línea con formación práctica en comercio electrónico y herramientas gratuitas.",
"f.quick.h":"Enlaces rápidos","f.tools.h":"Herramientas","f.services.h":"Servicios","f.shopify":"Calculadora de ganancias de Shopify","f.community":"Únete a la comunidad de comercio electrónico de CKL","f.contact.h":"Contacto","f.addr":"Talagang Road, cerca de Kanaaf Bakers, Chakwal, Pakistán","f.timing":"Horario: 13:00 – 15:00 (lun. – sáb., domingo cerrado)"
};

;

window.__I18N.fr = {
"doc.title":"Calculateurs de profit e-commerce gratuits pour le monde entier — Amazon FBA, Shopify, eBay, Walmart, Etsy, AliExpress, Alibaba et Daraz | CKL Tools",
"js.profit":"Profit","js.perOrder":" par commande","js.perUnit":" par unité","js.afterReturns":" (après retours)","js.perMonth":" / mois","js.copied":"✔ Lien copié !",
"lang.label":"Langue",
"hero.h1a":"CKL Tools —","hero.h1b":"Chaque outil dont un vendeur a besoin.","hero.h1c":"Tout au même endroit.","hero.h1d":"","hero.h1e":"",
"hero.lead":"Calculateurs de profit gratuits pour Shopify, Amazon, Daraz, eBay, Etsy et plus — plus des outils de devises, EMI, QR et WhatsApp, des outils fichiers et images, des logiciels métier, des services marketing réseaux sociaux et la création de sites web. Tout ce dont un vendeur a besoin, gratuitement, au même endroit.",
"hero.cta1":"Calculateur Shopify","hero.cta2":"Tous les calculateurs","hero.cta3":"Contactez-nous sur WhatsApp",
"hero.card.title":"Comment ce site gagne-t-il de l'argent ?",
"earn1.t":"Outils gratuits → trafic quotidien","earn1.d":"Des vendeurs du monde entier viennent chaque jour utiliser les calculateurs — et ce trafic se transforme ensuite en publicités et en ventes.",
"earn2.t":"Produits numériques → ventes directes","earn2.d":"Un guide ou un modèle créé une fois se vend encore et encore — sans stock, sans frais de livraison.",
"earn3.t":"Publicités → revenus quotidiens","earn3.d":"Quand les gens visitent chaque jour, les publicités Google s'affichent sur la page — chaque vue et chaque clic rapportent de l'argent.",
"nav.currency":"Convertisseur de devises","nav.shopify":"Shopify / E-commerce","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"Calculateur EMI","nav.walink":"Lien WhatsApp","nav.products":"Produits","nav.about":"À propos","nav.links":"Nos liens","nav.community":"Communauté","nav.courses":"Cours",
"tools.h":"Outils e-commerce gratuits — Pour le monde entier","tools.sub":"Tous ces outils fonctionnent ici même, sur cette page — entrez un nombre et la réponse apparaît instantanément ci-dessous. Rien à télécharger ni à installer. Conçus pour les vendeurs du Royaume-Uni, des États-Unis, du Pakistan, des Émirats arabes unis, d'Arabie saoudite et du monde entier.",
"cur.tag":"Mondial · 12 devises","cur.h":"Convertisseur de devises — Mondial","cur.desc":"Convertissez entre PKR, USD, GBP, EUR, AED, SAR, INR, BDT, CAD, AUD, CNY et TRY — pour le freelancing, l'approvisionnement international (Alibaba / AliExpress) et les achats en ligne.",
"cur.amount":"Montant","cur.from":"De","cur.to":"Vers","cur.rate":"Taux",
"cur.note":"Les taux sont en direct — récupérés depuis open.er-api.com à l'ouverture de cette page, avec l'heure de dernière mise à jour affichée ci-dessus. Si les taux en direct ne se chargent pas, des taux de secours indicatifs sont utilisés. Confirmez toujours le taux réel auprès de votre banque ou bureau de change avant une transaction.",
"curname.USD":"USD — Dollar américain","curname.PKR":"PKR — Roupie pakistanaise","curname.GBP":"GBP — Livre sterling","curname.EUR":"EUR — Euro","curname.AED":"AED — Dirham des Émirats","curname.SAR":"SAR — Riyal saoudien","curname.INR":"INR — Roupie indienne","curname.BDT":"BDT — Taka bangladais","curname.CAD":"CAD — Dollar canadien","curname.AUD":"AUD — Dollar australien","curname.CNY":"CNY — Yuan chinois","curname.TRY":"TRY — Livre turque",
"emi.tag":"Prêt / Mensualités","emi.h":"Calculateur de prêt / EMI","emi.desc":"Avant de contracter un prêt ou d'acheter à crédit, calculez la mensualité et le total que vous paierez.",
"emi.amount":"Montant du prêt (PKR)","emi.rate":"Intérêt / profit annuel (%)","emi.months":"Durée (mois)","emi.total":"Paiement total","emi.interest":"Intérêt / profit total",
"wa.tag":"Pour les entreprises","wa.h":"Générateur de lien WhatsApp","wa.desc":"Créez votre lien de discussion WhatsApp — les clients démarrent une conversation en un clic, sans enregistrer votre numéro. Mettez le lien dans votre bio Facebook, Instagram et TikTok.",
"wa.num":"Numéro WhatsApp (avec indicatif du pays)","wa.msg":"Premier message (envoyé par le client)","wa.out":"Votre lien","wa.copy":"Copier le lien","wa.test":"Tester le lien","nav.qr":"Code QR","qr.tag":"Outil gratuit · Produits numériques","qr.h":"Générateur de code QR — pour tout","qr.desc":"Créez un code QR pour n'importe quoi : lien de site ou de boutique, numéro WhatsApp, vidéo YouTube, page Facebook / Instagram, adresse de la boutique, coordonnées de paiement ou tout texte. Saisissez-le ci-dessous, le QR est créé instantanément — téléchargez-le en PNG et imprimez-le ou partagez-le partout.","qr.text":"Texte, lien ou numéro — que doit ouvrir le QR ?","qr.size":"Taille de téléchargement","qr.dark":"Couleur du QR","qr.light":"Couleur de fond","qr.download":"⬇ Télécharger le PNG","qr.caption":"Scannez-le avec l'appareil photo du téléphone pour le tester","qr.note":"Le code QR est créé dans votre navigateur — rien de ce que vous saisissez n'est envoyé nulle part. Pour les comptoirs, menus, flyers et emballages, téléchargez la taille 1024 pour une impression nette.","p7.thumb":"Codes QR — pour tout","p7.h":"Génération de codes QR — QR personnalisés","p7.desc":"Vous ne voulez pas d'un QR ordinaire ? Commandez un code QR personnalisé pour votre entreprise — vos couleurs, prêt à imprimer, pour menus, flyers, emballages et comptoirs. Ou créez-en un standard gratuitement avec le générateur ci-dessus.","p7.l1":"QR pour liens, WhatsApp, YouTube, Facebook et cartes","p7.l2":"QR en couleur assorti à votre boutique / marque","p7.l3":"PNG haute résolution — prêt à imprimer","p7.l4":"Pour menus, flyers, emballages et comptoirs","p7.m1":"Format : PNG (prêt à imprimer)","p7.try":"Essayer le générateur gratuit",
"shop.h":"Calculateur de profit Shopify — Calculateur e-commerce complet","shop.sub":"Pas seulement Shopify — c'est un calculateur de profit e-commerce complet. Coût de gros du produit, livraison, emballage, publicités, frais de plateforme et taux de retour — incluez chaque coût pour obtenir votre vrai profit, votre marge % et votre prix d'équilibre. Une option de coût de marque existe aussi pour les vendeurs en marque blanche / marque propre.",
"shop.tag":"Shopify · WooCommerce · Votre propre site","shop.h3":"Calculateur de profit Shopify / E-commerce","shop.desc":"Calculez votre vrai profit avant de vendre un produit — y compris la perte due aux retours. Toutes les valeurs sont en PKR ; adaptez les chiffres à la devise de votre pays, le calcul reste le même.",
"shop.price":"Prix de vente (PKR)","shop.cost":"Coût du produit — prix de gros (PKR)","shop.del":"Coût de livraison (PKR)","shop.pack":"Coût d'emballage (PKR)","shop.ad":"Dépenses pub par commande (PKR)","shop.fee":"Frais de plateforme / paiement (%)","shop.ret":"Taux de retour (%)","shop.model":"Modèle de vente","shop.model.standard":"Standard / Revente","shop.model.white":"Marque blanche","shop.model.private":"Marque propre (votre marque)","shop.label":"Coût d'étiquette / marque par unité (PKR)","shop.setup":"Coût unique d'installation / design (PKR)","shop.batch":"Premier lot — combien d'unités ? (le coût d'installation est réparti par unité)",
"shop.totalcost":"Coût total par commande (hors prix)","shop.be":"Prix d'équilibre (avec retours)","shop.retloss":"Perte sur chaque commande retournée (livraison + emballage + pub)","shop.p100":"Profit attendu — sur 100 commandes","res.margin":"Marge bénéficiaire","res.net":"Montant que vous recevez (après frais)",
"shop.note":"Comment fonctionne le taux de retour : sur une commande retournée, le produit revient (et peut être revendu), mais l'argent de la livraison, de l'emballage et de la publicité est perdu — donc profit attendu = profit des commandes réussies − coût irrécupérable des retours. La livraison est par défaut de PKR 275 (fourchette habituelle 250–300) et l'emballage de PKR 100 — adaptez-les à vos coûts réels. En marque blanche / propre, le coût d'étiquette et le coût d'installation (réparti par unité) s'ajoutent à vos coûts.",
"plat.h":"Calculateurs de profit par plateforme — Amazon, eBay, Walmart, Etsy, AliExpress, Alibaba, Daraz","plat.sub":"Chaque plateforme a sa propre structure de frais — frais de recommandation, traitement (FBA / WFS), expédition et traitement des paiements. Chaque calculateur ci-dessous inclut déjà les frais typiques de cette plateforme ; les frais varient selon la catégorie, vous pouvez donc modifier vous-même les champs %. Les calculateurs en USD sont pour les ventes aux États-Unis / au Royaume-Uni / à l'international ; Daraz est en PKR.",
"am.tag":"États-Unis · Royaume-Uni · Mondial","am.h":"Calculateur de profit Amazon FBA","am.desc":"Votre vrai profit après les frais de recommandation + les frais de traitement FBA — à vérifier toujours avant de vendre sur Amazon.",
"am.ref":"Frais de recommandation (%)","am.fba":"Frais de traitement FBA (USD)","am.shipin":"Expédition entrante vers Amazon (USD / unité)","am.other":"Publicités + stockage + autres (USD)","am.fees":"Frais Amazon totaux (recommandation + FBA)",
"am.note":"Les frais de recommandation sont de 8 à 15 % dans la plupart des catégories ; les frais FBA dépendent de la taille et du poids — confirmez les frais réels de votre catégorie dans Seller Central.",
"f.priceUSD":"Prix de vente (USD)","f.costUSD":"Coût du produit (USD)",
"eb.h":"Calculateur de profit eBay","eb.desc":"Calculez à l'avance ce qu'il reste après les frais sur la valeur finale d'eBay et l'expédition.",
"eb.price":"Prix de vente + livraison de l'acheteur (USD)","eb.fee":"Frais sur la valeur finale (%)","eb.fixed":"Frais fixes par commande (USD)","eb.ship":"Votre coût d'expédition (USD)","eb.other":"Publicités (Promoted Listings) + autres (USD)","eb.fees":"Frais eBay totaux",
"eb.note":"Les frais sur la valeur finale sont d'environ 13.25 % + 0.30–0.40 $ fixes dans la plupart des catégories et s'appliquent au prix de l'article + la livraison — consultez le tableau des frais eBay pour votre catégorie.",
"wm.tag":"Marketplace des États-Unis","wm.h":"Calculateur de profit Walmart","wm.desc":"Calcul de profit avec les frais de recommandation de Walmart Marketplace et WFS (Walmart Fulfillment Services).",
"wm.wfs":"Traitement WFS / expédition (USD)","wm.shipin":"Expédition entrante (USD / unité)","wm.other":"Publicités + autres (USD)","wm.fees":"Frais Walmart totaux (recommandation + WFS)",
"wm.note":"Les frais de recommandation vont de 6 à 15 % selon la catégorie ; les frais WFS dépendent de la taille/du poids. Si vous expédiez vous-même, saisissez votre propre coût d'expédition à la place de WFS.",
"et.tag":"Fait main · Numérique · Mondial","et.h":"Calculateur de frais et profit Etsy","et.desc":"Votre vrai profit après les frais de transaction, de traitement des paiements et de mise en vente d'Etsy.",
"et.cost":"Coût du produit / des matériaux (USD)","et.shipcharged":"Livraison facturée à l'acheteur (USD)","et.shipcost":"Votre coût réel d'expédition (USD)","et.other":"Emballage + autres (USD)","et.ads":"Publicités Etsy par commande (USD)","et.fees":"Frais Etsy totaux (6.5 % transaction + 3 % + 0.25 $ traitement + 0.20 $ mise en vente)",
"et.note":"Les frais Etsy s'appliquent au prix + à la livraison de l'acheteur. Certains pays facturent aussi des frais réglementaires distincts — vérifiez dans votre compte Etsy Payments.",
"ae.tag":"Dropshipping · Mondial","ae.h":"Calculateur de profit AliExpress","ae.desc":"Pour les vendeurs qui s'approvisionnent / font du dropshipping depuis AliExpress — vérifiez votre marge avec la commission de la plateforme et l'expédition incluses.",
"ae.price":"Votre prix de vente (USD)","ae.cost":"Coût du produit AliExpress (USD)","ae.ship":"Coût d'expédition (USD)","ae.comm":"Commission de la plateforme (%)","ae.pay":"Frais de paiement (%)","ae.other":"Publicités + autres par commande (USD)","ae.fees":"Frais totaux (commission + paiement)",
"ae.note":"La commission vendeur d'AliExpress est généralement de 5 à 10 % selon la catégorie. En dropshipping, remplacez la commission par celle de votre propre boutique (p. ex. Shopify) — la méthode est la même.",
"ab.tag":"B2B · Approvisionnement en gros","ab.h":"Calculateur de profit Alibaba (par unité)","ab.desc":"Pour les vendeurs qui achètent en gros sur Alibaba — coût rendu par unité et marge, fret et douane inclus.",
"ab.resale":"Prix de revente par unité (USD)","ab.unit":"Prix unitaire Alibaba (USD)","ab.freight":"Fret international par unité (USD)","ab.customs":"Douane / droits (%)","ab.fee":"Frais de plateforme / Trade Assurance (%)","ab.local":"Livraison locale + emballage par unité (USD)","ab.qty":"Quantité commandée (unités) — pour le profit total","ab.landed":"Coût rendu par unité (tous coûts inclus)","ab.total":"Profit total — sur toute la quantité",
"ab.note":"Sur Alibaba, le coût réel est prix unitaire + fret + douane ; les frais du fournisseur et les frais Trade Assurance varient selon la commande — confirmez le coût rendu complet avec votre fournisseur avant de finaliser un devis. Le MOQ (quantité minimale de commande) diffère pour chaque fournisseur.",
"dz.tag":"Pakistan · Asie du Sud","dz.h":"Calculateur de frais et profit Daraz","dz.desc":"Sachez à l'avance combien vous recevrez après la commission et les frais de Daraz, et combien de profit il reste.",
"dz.price":"Prix du produit (PKR)","dz.cost":"Votre coût (PKR)","dz.comm":"Commission Daraz (%)","dz.ship":"Livraison que vous payez (PKR)","dz.pack":"Emballage (PKR)","dz.fees":"Frais Daraz totaux",
"dz.note":"La commission varie selon la catégorie — vérifiez le % réel de votre catégorie dans Daraz Seller Center et saisissez-le ici.",
"prod.h":"Produits numériques","prod.sub":"Guides et modèles prêts à l'emploi — achetez une fois, utilisez pour toujours. La commande se fait sur WhatsApp : dès que le paiement est confirmé, le fichier est envoyé sur votre WhatsApp — au Pakistan ou n'importe où dans le monde. Le prix est indiqué sur la carte du produit — chaque produit inclut aussi l'accompagnement de CKL.",
"order.btn":"Commander sur WhatsApp","price.note":"Prix sur WhatsApp","pill.delivery":"Livraison : WhatsApp",
"p1.thumb":"Pack de modèles Canva","p1.h":"Pack de modèles Canva — Réseaux sociaux","p1.desc":"Des modèles prêts pour les publications d'entreprise, les bannières de soldes et les cartes — changez simplement le texte et la photo, et la publication est prête.",
"p1.l1":"Modèles de publications Facebook / Instagram","p1.l2":"Designs de bannières de soldes et d'offres","p1.l3":"Mises en page de cartes de visite et de listes de prix","p1.l4":"Modifiez directement dans Canva — aucun logiciel requis","p1.m1":"Format : Liens Canva","p1.m3":"Texte en ourdou + anglais",
"p2.thumb":"Checklist boutique Shopify","p2.h":"Checklist boutique Shopify — Étape par étape","p2.desc":"La checklist complète, de zéro à une boutique en ligne — compte, thème, produits, paiement et livraison ; aucune étape ne sera manquée.",
"p2.l1":"Toutes les étapes de configuration de la boutique, dans l'ordre","p2.l2":"Guide des paramètres de paiement et de paiement à la livraison","p2.l3":"La formule pour rédiger une page produit","p2.l4":"Plan de lancement jusqu'à votre première commande","p2.m1":"Format : Guide PDF","p2.m3":"Adapté aux débutants",
"p3.thumb":"Guide vendeur Daraz","p3.h":"Guide vendeur Daraz — E-book","p3.desc":"De l'inscription comme vendeur Daraz à vos premières ventes — la méthode complète pour le compte, les annonces, les frais, les campagnes et le classement.",
"p3.l1":"La méthode complète pour créer un compte vendeur","p3.l2":"Rédiger des annonces qui apparaissent dans la recherche","p3.l3":"Frais et profit expliqués clairement","p3.l4":"Guide pour participer aux campagnes de soldes","p3.m1":"Format : E-book PDF","p3.m3":"Ourdou romanisé",
"p4.thumb":"Pack de démarrage freelance","p4.h":"Pack de démarrage freelance","p4.desc":"Des fichiers prêts pour débuter sur Fiverr et Upwork — propositions, descriptions de services et messages clients ; copiez-collez et utilisez.",
"p4.l1":"Modèles de propositions gagnantes","p4.l2":"Exemples de titres et descriptions de services","p4.l3":"Réponses prêtes pour les conversations clients","p4.l4":"Guide étape par étape pour rédiger votre profil","p4.m1":"Format : Docs + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFT — Objets de collection numériques","p5.h":"NFT — Art numérique et objets de collection","p5.desc":"La collection NFT de CKL — art numérique unique et pièces de collection. Les prix seront annoncés au lancement de la collection.",
"p5.l1":"Pièces d'art numérique uniques","p5.l2":"Éditions limitées de collection","p5.l3":"Prix annoncés au lancement","p5.m1":"Catégorie : NFT / Art numérique","p5.m2":"Statut : Bientôt",
"p6.thumb":"Thèmes Shopify — 40 thèmes sombres originaux","p6.h":"Thèmes Shopify — 40 thèmes sombres originaux","p6.desc":"Les thèmes originaux CKL pour boutiques Shopify — 40 designs sombres et modernes avec aperçu en direct sur cette page. Précommandez maintenant ; les fichiers Liquid installables sont livrés après le test en boutique réelle (11 déc. 2026).",
"p6.l1":"40 designs de boutique sombres originaux","p6.l2":"Adaptés au mobile, chargement rapide","p6.l3":"Installation facile sur n'importe quelle boutique Shopify","p6.l4":"Précommande : $39–$59 par thème · $199 le pack complet","p6.m1":"Format : Fichiers de thème Shopify","p6.m2":"Statut : Précommande — $39–$59 par thème, $199 le pack",
"soon.note":"Bientôt",
"prod.note":"Tous les produits ci-dessous sont des téléchargements numériques : achetez une fois, téléchargez instantanément et utilisez-les pour toujours.",
"earn.h":"Comment ce site web gagne-t-il de l'argent ?","earn.sub":"Ce site web offre des outils entièrement gratuits — et gagne de ces trois façons :",
"e1.h":"1. Les outils gratuits attirent les gens","e1.p":"Des outils comme le convertisseur de devises et les calculateurs de profit sont des besoins quotidiens — des vendeurs du monde entier visitent cette page chaque jour pour les utiliser, et ce trafic est la base de ce site web.",
"e2.h":"2. Revenus publicitaires","e2.p":"Quand les gens visitent chaque jour, les publicités Google s'affichent sur la page — plus il y a de visiteurs, plus les revenus publicitaires sont élevés. Les visiteurs n'ont jamais rien à payer.",
"e3.h":"3. Ventes de produits numériques","e3.p":"Les guides et modèles ci-dessus se commandent sur WhatsApp — un produit créé une fois se vend encore et encore, sans coût de stock ni de livraison. Ce sont des revenus de ventes directes.",
"comm.h":"Rejoignez la communauté e-commerce CKL","comm.p":"La communauté e-commerce du Pakistan — un groupe de personnes qui apprennent et progressent sur Shopify, Daraz, Amazon, TikTok Shop et le freelancing. Les vendeurs partagent leurs expériences, leurs produits gagnants et leurs problèmes — et l'équipe CKL les guide. L'inscription est entièrement gratuite : envoyez-nous un message sur WhatsApp et vous serez ajouté à la communauté.",
"comm.k1t":"Conseils et nouveautés quotidiens","comm.k1d":"Frais des plateformes, politiques et nouvelles méthodes — soyez le premier informé.","comm.k2t":"Apprenez des vendeurs","comm.k2d":"L'expérience de vrais vendeurs — ce qui se vend, ce qui ne se vend pas, et pourquoi.","comm.k3t":"Posez vos questions","comm.k3d":"Un problème avec votre boutique, vos publicités ou votre produit — la communauté et l'équipe CKL répondent.","comm.btn1":"Rejoindre sur WhatsApp — +92 310 4430089 (Normal WhatsApp)",
"about.h":"À propos de CKL E-Com Solution","about.sub":"Qui nous sommes, ce que nous faisons et où nous trouver.",
"about.who.h":"Qui nous sommes","about.p1":"CKL E-Com Solution est une agence e-commerce et un institut de formation basé à Chakwal, au Pakistan. Nous aidons les gens à lancer et à développer leur entreprise en ligne — de la création d'une boutique à son marketing et à la gestion des comptes — et nous enseignons ces mêmes compétences dans des cours pratiques et concrets.",
"about.p2":"En plus des services d'agence, notre institut propose des cours de Marketing Digital, Marketing sur les Réseaux Sociaux, Shopify, Daraz, Design Canva et Freelancing, afin que les étudiants puissent gagner en ligne avec de vraies compétences prêtes pour l'emploi. Les calculateurs gratuits et les produits numériques de ce site font partie de la même mission : rendre l'e-commerce facile pour tous, au Pakistan et dans le monde entier.",
"about.courses.h":"Nos cours","course.dm":"Marketing Digital","course.smm":"Marketing sur les Réseaux Sociaux","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Design Canva","course.freelancing":"Freelancing",
"about.plat.h":"Les grandes plateformes sur lesquelles nous travaillons","about.loc.h":"Notre adresse","about.loc.name":"CKL E-Com Solution — Bureau","about.loc.addr":"Talagang Road, près de Kanaaf Bakers, Chakwal, Pakistan","about.loc.maps":"📍 Localisation en direct sur Google Maps bientôt disponible.",
"links.h":"Nos liens — Suivez CKL partout","links.sub":"Nos chaînes YouTube, TikTok, LinkedIn, notre page Facebook et nos blogs — suivez-nous partout pour des conseils e-commerce quotidiens, des vidéos et des articles.",
"lk.linkedin.d":"Usama Zahoor — CKL E-Com Solution, profil professionnel","lk.ytckl.d":"Vidéos de cours, histoires d'étudiants et leçons e-commerce","lk.ytdl.d":"Des leçons de finance en 60 secondes — conseils argent pour un public américain","lk.tiktok.d":"Vidéos courtes quotidiennes — conseils marketing digital et e-commerce","lk.fb.d":"Notre page Facebook officielle — publications, vidéos et actualités des cours","lk.blog1.d":"Articles sur l'argent et la finance de la chaîne Dollar Lab","lk.blog2.d":"Intérieur, meubles et montres de Dubaï — articles et sélection",
"courses.h":"Nos cours — inscriptions ouvertes","courses.p":"Nos cours sont en cours — Marketing Digital, Marketing sur les Réseaux Sociaux, Shopify, Daraz, Design Canva et Freelancing. Pour vous inscrire, contactez-nous sur WhatsApp : +92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"Depuis Chakwal, au Pakistan, pour les vendeurs du monde entier — lancez votre entreprise en ligne avec une formation e-commerce pratique et des outils gratuits.",
"f.quick.h":"Liens rapides","f.tools.h":"Outils","f.services.h":"Services","f.shopify":"Calculateur de profit Shopify","f.community":"Rejoindre la communauté e-commerce CKL","f.contact.h":"Contact","f.addr":"Talagang Road, près de Kanaaf Bakers, Chakwal, Pakistan","f.timing":"Horaires : 13h00 – 15h00 (lun. – sam., dimanche fermé)"
};

;

window.__I18N.de = {
"doc.title":"Kostenlose E-Commerce-Gewinnrechner weltweit — Amazon FBA, Shopify, eBay, Walmart, Etsy, AliExpress, Alibaba & Daraz | CKL Tools",
"js.profit":"Gewinn","js.perOrder":" pro Bestellung","js.perUnit":" pro Stück","js.afterReturns":" (nach Retouren)","js.perMonth":" / Monat","js.copied":"✔ Link kopiert!",
"lang.label":"Sprache",
"hero.h1a":"CKL Tools —","hero.h1b":"Jedes Tool, das ein Verkäufer braucht.","hero.h1c":"Alles an einem Ort.","hero.h1d":"","hero.h1e":"",
"hero.lead":"Kostenlose Gewinnrechner für Shopify, Amazon, Daraz, eBay, Etsy und mehr — plus Währungs-, EMI-, QR- und WhatsApp-Tools, Datei- & Bild-Tools, Business-Software, Social-Media-Marketing und Website-Erstellung. Alles, was ein Verkäufer braucht, kostenlos, an einem Ort.",
"hero.cta1":"Shopify-Rechner","hero.cta2":"Alle Plattform-Rechner","hero.cta3":"Per WhatsApp kontaktieren",
"hero.card.title":"Wie verdient diese Website Geld?",
"earn1.t":"Kostenlose Tools → täglicher Traffic","earn1.d":"Verkäufer aus aller Welt kommen jeden Tag, um die Rechner zu nutzen — und dieser Traffic wird später zu Werbung und Verkäufen.",
"earn2.t":"Digitale Produkte → Direktverkäufe","earn2.d":"Ein einmal erstellter Leitfaden oder eine Vorlage verkauft sich immer wieder — kein Lager, keine Versandkosten.",
"earn3.t":"Werbung → tägliche Einnahmen","earn3.d":"Wenn Menschen jeden Tag vorbeikommen, laufen Google-Anzeigen auf der Seite — jede Anzeige und jeder Klick bringt Einnahmen.",
"nav.currency":"Währungsrechner","nav.shopify":"Shopify / E-Commerce","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"EMI-Rechner","nav.walink":"WhatsApp-Link","nav.products":"Produkte","nav.about":"Über uns","nav.links":"Unsere Links","nav.community":"Community","nav.courses":"Kurse",
"tools.h":"Kostenlose E-Commerce-Tools — Weltweit","tools.sub":"Alle diese Tools laufen direkt hier auf dieser Seite — Zahl eingeben, und die Antwort erscheint sofort darunter. Nichts herunterladen oder installieren. Gebaut für Verkäufer in Großbritannien, den USA, Pakistan, den VAE, Saudi-Arabien und auf der ganzen Welt.",
"cur.tag":"Weltweit · 12 Währungen","cur.h":"Währungsrechner — Weltweit","cur.desc":"Rechnen Sie zwischen PKR, USD, GBP, EUR, AED, SAR, INR, BDT, CAD, AUD, CNY und TRY um — für Freelancing, internationale Beschaffung (Alibaba / AliExpress) und Online-Shopping.",
"cur.amount":"Betrag","cur.from":"Von","cur.to":"Nach","cur.rate":"Kurs",
"cur.note":"Die Kurse sind live — sie werden beim Öffnen dieser Seite von open.er-api.com geladen, die letzte Aktualisierung steht oben. Falls Live-Kurse nicht laden, werden indikative Ersatzkurse verwendet. Bestätigen Sie den echten Kurs vor einer Transaktion immer bei Ihrer Bank oder Wechselstube.",
"curname.USD":"USD — US-Dollar","curname.PKR":"PKR — Pakistanische Rupie","curname.GBP":"GBP — Britisches Pfund","curname.EUR":"EUR — Euro","curname.AED":"AED — VAE-Dirham","curname.SAR":"SAR — Saudi-Riyal","curname.INR":"INR — Indische Rupie","curname.BDT":"BDT — Bangladeschischer Taka","curname.CAD":"CAD — Kanadischer Dollar","curname.AUD":"AUD — Australischer Dollar","curname.CNY":"CNY — Chinesischer Yuan","curname.TRY":"TRY — Türkische Lira",
"emi.tag":"Kredit / Raten","emi.h":"Kredit- / EMI-Rechner","emi.desc":"Berechnen Sie vor einem Kredit oder Ratenkauf die monatliche Rate und die Gesamtsumme, die Sie zahlen werden.",
"emi.amount":"Kreditbetrag (PKR)","emi.rate":"Jährlicher Zins / Gewinn (%)","emi.months":"Laufzeit (Monate)","emi.total":"Gesamtzahlung","emi.interest":"Gesamtzins / Gewinn",
"wa.tag":"Für Unternehmen","wa.h":"WhatsApp-Link-Generator","wa.desc":"Erstellen Sie Ihren WhatsApp-Chat-Link — Kunden starten mit einem Klick einen Chat, ohne Ihre Nummer zu speichern. Setzen Sie den Link in Ihre Facebook-, Instagram- und TikTok-Bio.",
"wa.num":"WhatsApp-Nummer (mit Ländervorwahl)","wa.msg":"Erste Nachricht (wird vom Kunden gesendet)","wa.out":"Ihr Link","wa.copy":"Link kopieren","wa.test":"Link testen","nav.qr":"QR-Code","qr.tag":"Kostenloses Tool · Digitale Produkte","qr.h":"QR-Code-Generator — für alles","qr.desc":"Erstellen Sie einen QR-Code für alles — Website- oder Shop-Link, WhatsApp-Nummer, YouTube-Video, Facebook-/Instagram-Seite, Shop-Standort, Zahlungsdaten oder beliebigen Text. Unten eingeben, der QR wird sofort erstellt — als PNG herunterladen und ausdrucken oder überall teilen.","qr.text":"Text, Link oder Nummer — was soll der QR öffnen?","qr.size":"Download-Größe","qr.dark":"QR-Farbe","qr.light":"Hintergrundfarbe","qr.download":"⬇ PNG herunterladen","qr.caption":"Zum Testen mit der Handykamera scannen","qr.note":"Der QR-Code wird in Ihrem Browser erstellt — nichts, was Sie eingeben, wird irgendwo hochgeladen. Für Ladentheken, Menüs, Flyer und Verpackungen laden Sie die Größe 1024 für scharfen Druck herunter.","p7.thumb":"QR-Codes — für alles","p7.h":"QR-Code-Erstellung — Individuelle QR-Codes","p7.desc":"Kein einfacher QR gewünscht? Bestellen Sie einen individuellen QR-Code für Ihr Geschäft — Ihre Farben, druckfertig, für Menüs, Flyer, Verpackungen und Ladentheken. Oder erstellen Sie oben kostenlos einen Standard-QR.","p7.l1":"QR für Links, WhatsApp, YouTube, Facebook & Karten","p7.l2":"Farbiger QR passend zu Shop / Marke","p7.l3":"Hochauflösendes PNG — druckfertig","p7.l4":"Für Menüs, Flyer, Verpackungen & Theken","p7.m1":"Format: PNG (druckfertig)","p7.try":"Kostenlosen Generator testen",
"shop.h":"Shopify-Gewinnrechner — Kompletter E-Commerce-Rechner","shop.sub":"Nicht nur Shopify — das ist ein kompletter E-Commerce-Gewinnrechner. Großhandels-Produktkosten, Versand, Verpackung, Werbung, Plattformgebühr und Retourenquote — beziehen Sie jeden Kostenpunkt ein, um Ihren echten Gewinn, Ihre Gewinnmarge in % und Ihren Break-even-Preis zu erhalten. Für White-Label- / Private-Label-Verkäufer gibt es auch eine Branding-Kosten-Option.",
"shop.tag":"Shopify · WooCommerce · Ihre eigene Website","shop.h3":"Shopify- / E-Commerce-Gewinnrechner","shop.desc":"Berechnen Sie Ihren echten Gewinn, bevor Sie ein Produkt verkaufen — einschließlich des Verlusts durch Retouren. Alle Werte sind in PKR; passen Sie die Zahlen an die Währung Ihres Landes an, die Rechnung bleibt gleich.",
"shop.price":"Verkaufspreis (PKR)","shop.cost":"Produktkosten — Großhandelspreis (PKR)","shop.del":"Versandkosten (PKR)","shop.pack":"Verpackungskosten (PKR)","shop.ad":"Werbeausgaben pro Bestellung (PKR)","shop.fee":"Plattform- / Zahlungsgebühr (%)","shop.ret":"Retourenquote (%)","shop.model":"Verkaufsmodell","shop.model.standard":"Standard / Wiederverkauf","shop.model.white":"White Label","shop.model.private":"Private Label (eigene Marke)","shop.label":"Etikett- / Branding-Kosten pro Stück (PKR)","shop.setup":"Einmalige Einrichtungs- / Designkosten (PKR)","shop.batch":"Erste Charge — wie viele Stück? (Einrichtungskosten werden pro Stück aufgeteilt)",
"shop.totalcost":"Gesamtkosten pro Bestellung (ohne Preis)","shop.be":"Break-even-Preis (mit Retouren)","shop.retloss":"Verlust pro retournierter Bestellung (Versand + Verpackung + Werbung)","shop.p100":"Erwarteter Gewinn — bei 100 Bestellungen","res.margin":"Gewinnmarge","res.net":"Betrag, den Sie erhalten (nach Gebühren)",
"shop.note":"So funktioniert die Retourenquote: Bei einer retournierten Bestellung kommt das Produkt zurück (und kann erneut verkauft werden), aber das Geld für Versand, Verpackung und Werbung ist verloren — erwarteter Gewinn = Gewinn aus erfolgreichen Bestellungen − versunkene Kosten der Retouren. Versand ist standardmäßig PKR 275 (üblicher Bereich 250–300) und Verpackung PKR 100 — passen Sie beides an Ihre echten Kosten an. Bei White- / Private Label kommen Etikettkosten und Einrichtungskosten (pro Stück aufgeteilt) zu Ihren Kosten hinzu.",
"plat.h":"Plattform-Gewinnrechner — Amazon, eBay, Walmart, Etsy, AliExpress, Alibaba, Daraz","plat.sub":"Jede Plattform hat ihre eigene Gebührenstruktur — Empfehlungsgebühr, Fulfillment (FBA / WFS), Versand und Bearbeitung. Jeder Rechner unten enthält bereits die typischen Gebühren dieser Plattform; Gebühren ändern sich je nach Kategorie, daher können Sie die %-Felder selbst bearbeiten. Die USD-Rechner sind für Verkäufe in den USA / Großbritannien / international; Daraz ist in PKR.",
"am.tag":"USA · Großbritannien · Weltweit","am.h":"Amazon FBA-Gewinnrechner","am.desc":"Ihr echter Gewinn nach Empfehlungsgebühr + FBA-Fulfillment-Gebühr — prüfen Sie das immer, bevor Sie auf Amazon verkaufen.",
"am.ref":"Empfehlungsgebühr (%)","am.fba":"FBA-Fulfillment-Gebühr (USD)","am.shipin":"Eingehender Versand zu Amazon (USD / Stück)","am.other":"Werbung + Lagerung + Sonstiges (USD)","am.fees":"Amazon-Gebühren gesamt (Empfehlung + FBA)",
"am.note":"Die Empfehlungsgebühr beträgt in den meisten Kategorien 8–15 %; die FBA-Gebühr hängt von Größe und Gewicht ab — bestätigen Sie die echten Gebühren Ihrer Kategorie in Seller Central.",
"f.priceUSD":"Verkaufspreis (USD)","f.costUSD":"Produktkosten (USD)",
"eb.h":"eBay-Gewinnrechner","eb.desc":"Berechnen Sie im Voraus, wie viel nach eBays Verkaufsgebühr und Versand übrig bleibt.",
"eb.price":"Verkaufspreis + Käuferversand (USD)","eb.fee":"Verkaufsgebühr (%)","eb.fixed":"Fixgebühr pro Bestellung (USD)","eb.ship":"Ihre Versandkosten (USD)","eb.other":"Werbung (Promoted Listings) + Sonstiges (USD)","eb.fees":"eBay-Gebühren gesamt",
"eb.note":"Die Verkaufsgebühr beträgt in den meisten Kategorien ca. 13.25 % + $0.30–0.40 fix und gilt für Artikelpreis + Versand — prüfen Sie eBays Gebührentabelle für Ihre Kategorie.",
"wm.tag":"USA-Marktplatz","wm.h":"Walmart-Gewinnrechner","wm.desc":"Gewinnberechnung mit der Empfehlungsgebühr des Walmart Marketplace und WFS (Walmart Fulfillment Services).",
"wm.wfs":"WFS-Fulfillment / Versand (USD)","wm.shipin":"Eingehender Versand (USD / Stück)","wm.other":"Werbung + Sonstiges (USD)","wm.fees":"Walmart-Gebühren gesamt (Empfehlung + WFS)",
"wm.note":"Die Empfehlungsgebühr reicht je nach Kategorie von 6–15 %; die WFS-Gebühr hängt von Größe/Gewicht ab. Wenn Sie selbst versenden, tragen Sie statt WFS Ihre eigenen Versandkosten ein.",
"et.tag":"Handgemacht · Digital · Weltweit","et.h":"Etsy-Gebühren- & Gewinnrechner","et.desc":"Ihr echter Gewinn nach Etsys Transaktionsgebühr, Zahlungsabwicklung und Einstellgebühr.",
"et.cost":"Produkt- / Materialkosten (USD)","et.shipcharged":"Dem Käufer berechneter Versand (USD)","et.shipcost":"Ihre tatsächlichen Versandkosten (USD)","et.other":"Verpackung + Sonstiges (USD)","et.ads":"Etsy-Werbung pro Bestellung (USD)","et.fees":"Etsy-Gebühren gesamt (6.5 % Transaktion + 3 % + $0.25 Bearbeitung + $0.20 Einstellen)",
"et.note":"Etsy-Gebühren gelten für Preis + Käuferversand. Einige Länder erheben zusätzlich eine separate Regulierungsgebühr — prüfen Sie das in Ihrem Etsy-Payments-Konto.",
"ae.tag":"Dropshipping · Weltweit","ae.h":"AliExpress-Gewinnrechner","ae.desc":"Für Verkäufer, die über AliExpress beschaffen / Dropshipping betreiben — prüfen Sie Ihre Marge inklusive Plattformprovision und Versand.",
"ae.price":"Ihr Verkaufspreis (USD)","ae.cost":"AliExpress-Produktkosten (USD)","ae.ship":"Versandkosten (USD)","ae.comm":"Plattformprovision (%)","ae.pay":"Zahlungsgebühr (%)","ae.other":"Werbung + Sonstiges pro Bestellung (USD)","ae.fees":"Gebühren gesamt (Provision + Zahlung)",
"ae.note":"Die AliExpress-Verkäuferprovision beträgt je nach Kategorie üblicherweise 5–10 %. Ersetzen Sie beim Dropshipping die Provision durch die Gebühr Ihres eigenen Shops (z. B. Shopify) — die Methode ist dieselbe.",
"ab.tag":"B2B · Großeinkauf","ab.h":"Alibaba-Gewinnrechner (pro Stück)","ab.desc":"Für Verkäufer, die in großen Mengen / im Großhandel bei Alibaba kaufen — Landekosten pro Stück und Marge, inklusive Fracht und Zoll.",
"ab.resale":"Wiederverkaufspreis pro Stück (USD)","ab.unit":"Alibaba-Stückpreis (USD)","ab.freight":"Internationale Fracht pro Stück (USD)","ab.customs":"Zoll / Abgaben (%)","ab.fee":"Plattform- / Trade-Assurance-Gebühr (%)","ab.local":"Lokale Lieferung + Verpackung pro Stück (USD)","ab.qty":"Bestellmenge (Stück) — für den Gesamtgewinn","ab.landed":"Landekosten pro Stück (alle Kosten enthalten)","ab.total":"Gesamtgewinn — auf die volle Menge",
"ab.note":"Bei Alibaba sind die echten Kosten Stückpreis + Fracht + Zoll; Lieferantengebühren und Trade-Assurance-Kosten variieren je nach Bestellung — bestätigen Sie die vollen Landekosten mit Ihrem Lieferanten, bevor Sie ein Angebot finalisieren. Die MOQ (Mindestbestellmenge) ist bei jedem Lieferanten anders.",
"dz.tag":"Pakistan · Südasien","dz.h":"Daraz-Gebühren- & Gewinnrechner","dz.desc":"Erfahren Sie im Voraus, wie viel nach Daraz-Provision und Gebühren bei Ihnen ankommt und wie viel Gewinn bleibt.",
"dz.price":"Produktpreis (PKR)","dz.cost":"Ihre Kosten (PKR)","dz.comm":"Daraz-Provision (%)","dz.ship":"Versand, den Sie zahlen (PKR)","dz.pack":"Verpackung (PKR)","dz.fees":"Daraz-Gebühren gesamt",
"dz.note":"Die Provision ändert sich je nach Kategorie — sehen Sie sich den echten %-Wert Ihrer Kategorie im Daraz Seller Center an und tragen Sie ihn hier ein.",
"prod.h":"Digitale Produkte","prod.sub":"Fertige Leitfäden und Vorlagen — einmal kaufen, für immer nutzen. Bestellt wird per WhatsApp: Sobald die Zahlung bestätigt ist, wird die Datei an Ihr WhatsApp gesendet — in Pakistan oder irgendwo auf der Welt. Der Preis steht auf der Produktkarte — jedes Produkt enthält auch CKLs Anleitung.",
"order.btn":"Per WhatsApp bestellen","price.note":"Preis per WhatsApp","pill.delivery":"Lieferung: WhatsApp",
"p1.thumb":"Canva-Vorlagenpaket","p1.h":"Canva-Vorlagenpaket — Social Media","p1.desc":"Fertige Vorlagen für Unternehmensbeiträge, Sale-Banner und Karten — einfach Text und Foto austauschen, und der Beitrag ist fertig.",
"p1.l1":"Facebook- / Instagram-Beitragsvorlagen","p1.l2":"Sale- und Angebots-Bannerdesigns","p1.l3":"Visitenkarten- und Preislisten-Layouts","p1.l4":"Direkt in Canva bearbeiten — keine Software nötig","p1.m1":"Format: Canva-Links","p1.m3":"Urdu- + englischer Text",
"p2.thumb":"Shopify-Shop-Checkliste","p2.h":"Shopify-Shop-Checkliste — Schritt für Schritt","p2.desc":"Die komplette Checkliste von null bis zum Live-Shop — Konto, Theme, Produkte, Zahlung und Versand; kein einziger Schritt wird vergessen.",
"p2.l1":"Alle Schritte der Shop-Einrichtung, in Reihenfolge","p2.l2":"Anleitung zu Zahlungs- und COD-Einstellungen","p2.l3":"Die Formel für eine Produktseite","p2.l4":"Launch-Plan bis zu Ihrer ersten Bestellung","p2.m1":"Format: PDF-Leitfaden","p2.m3":"Anfängerfreundlich",
"p3.thumb":"Daraz-Verkäuferleitfaden","p3.h":"Daraz-Verkäuferleitfaden — E-Book","p3.desc":"Vom Daraz-Verkäufer bis zu Ihren ersten Verkäufen — die komplette Methode für Konto, Listings, Gebühren, Kampagnen und Ranking.",
"p3.l1":"Die komplette Methode zur Erstellung eines Verkäuferkontos","p3.l2":"Listings schreiben, die in der Suche erscheinen","p3.l3":"Gebühren und Gewinn klar erklärt","p3.l4":"Anleitung zur Teilnahme an Sale-Kampagnen","p3.m1":"Format: PDF-E-Book","p3.m3":"Romanisiertes Urdu",
"p4.thumb":"Freelancing-Starterpaket","p4.h":"Freelancing-Starterpaket","p4.desc":"Fertige Dateien für den Start auf Fiverr und Upwork — Angebote, Gig-Beschreibungen und Kundennachrichten; kopieren, einfügen, nutzen.",
"p4.l1":"Gewinnende Angebotsvorlagen","p4.l2":"Beispiele für Gig-Titel und -Beschreibungen","p4.l3":"Fertige Antworten für Kundengespräche","p4.l4":"Schritt-für-Schritt-Anleitung für Ihr Profil","p4.m1":"Format: Docs + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFTs — Digitale Sammlerstücke","p5.h":"NFTs — Digitale Kunst & Sammlerstücke","p5.desc":"CKLs eigene NFT-Kollektion — einzigartige digitale Kunst und Sammlerstücke. Die Preise werden beim Start der Kollektion bekannt gegeben.",
"p5.l1":"Einzigartige digitale Kunstwerke","p5.l2":"Limitierte Sammlereditionen","p5.l3":"Preise werden beim Start bekannt gegeben","p5.m1":"Kategorie: NFTs / Digitale Kunst","p5.m2":"Status: Bald verfügbar",
"p6.thumb":"Shopify-Themes — 40 originale dunkle Themes","p6.h":"Shopify-Themes — 40 originale dunkle Themes","p6.desc":"CKLs eigene Original-Themes für Shopify-Shops — 40 dunkle, moderne Designs mit Live-Vorschau auf dieser Seite. Jetzt vorbestellen; die installierbaren Liquid-Dateien werden nach dem Live-Store-Test (11. Dez. 2026) geliefert.",
"p6.l1":"40 originale dunkle Shop-Designs","p6.l2":"Mobilfreundlich, schnell ladend","p6.l3":"Einfach auf jedem Shopify-Shop zu installieren","p6.l4":"Vorbestellung: $39–$59 pro Theme · $199 das Komplettpaket","p6.m1":"Format: Shopify-Theme-Dateien","p6.m2":"Status: Vorbestellung — $39–$59 pro Theme, $199 Paket",
"soon.note":"Bald verfügbar",
"prod.note":"Alle Produkte unten sind digitale Downloads — einmal kaufen, sofort herunterladen und für immer nutzen.",
"earn.h":"Wie verdient diese Website Geld?","earn.sub":"Diese Website bietet komplett kostenlose Tools — und verdient auf diese drei Arten:",
"e1.h":"1. Kostenlose Tools bringen Menschen","e1.p":"Tools wie der Währungsrechner und die Gewinnrechner sind Alltagsnotwendigkeiten — Verkäufer weltweit besuchen diese Seite jeden Tag, um sie zu nutzen, und dieser Traffic ist die Grundlage dieser Website.",
"e2.h":"2. Einnahmen durch Werbung","e2.p":"Wenn Menschen jeden Tag vorbeikommen, laufen Google-Anzeigen auf der Seite — je mehr Besucher, desto mehr Werbeeinnahmen. Besucher müssen nie etwas bezahlen.",
"e3.h":"3. Verkäufe digitaler Produkte","e3.p":"Die Leitfäden und Vorlagen oben werden per WhatsApp bestellt — ein einmal erstelltes Produkt verkauft sich immer wieder, ohne Lagerkosten und ohne Versand. Das sind direkte Verkaufseinnahmen.",
"comm.h":"Treten Sie der CKL E-Commerce-Community bei","comm.p":"Pakistans E-Commerce-Community — eine Gruppe von Menschen, die auf Shopify, Daraz, Amazon, TikTok Shop und im Freelancing lernen und wachsen. Verkäufer teilen ihre Erfahrungen, Gewinnerprodukte und Probleme — und das CKL-Team leitet sie an. Der Beitritt ist komplett kostenlos: Schreiben Sie uns per WhatsApp, und Sie werden zur Community hinzugefügt.",
"comm.k1t":"Tägliche Tipps & Updates","comm.k1d":"Plattformgebühren, Richtlinien und neue Methoden — erfahren Sie es als Erste.","comm.k2t":"Von Verkäufern lernen","comm.k2d":"Erfahrungen echter Verkäufer — was sich verkauft, was nicht, und warum.","comm.k3t":"Fragen stellen","comm.k3d":"Ein Problem mit Ihrem Shop, Ihren Anzeigen oder Ihrem Produkt — Community und CKL-Team antworten.","comm.btn1":"Per WhatsApp beitreten — +92 310 4430089 (Normal WhatsApp)",
"about.h":"Über CKL E-Com Solution","about.sub":"Wer wir sind, was wir tun und wo Sie uns finden.",
"about.who.h":"Wer wir sind","about.p1":"CKL E-Com Solution ist eine E-Commerce-Agentur und ein Trainingsinstitut mit Sitz in Chakwal, Pakistan. Wir helfen Menschen, ihr eigenes Online-Geschäft zu starten und auszubauen — von der Einrichtung eines Shops über dessen Marketing bis zur Kontoverwaltung — und vermitteln dieselben Fähigkeiten in praktischen, praxisnahen Kursen.",
"about.p2":"Neben den Agenturleistungen bietet unser Institut Kurse in Digitalem Marketing, Social-Media-Marketing, Shopify, Daraz, Canva-Design und Freelancing an, damit Studierende mit echten, jobtauglichen Fähigkeiten online Geld verdienen können. Die kostenlosen Rechner und digitalen Produkte dieser Website sind Teil derselben Mission: E-Commerce für alle einfach zu machen, in Pakistan und weltweit.",
"about.courses.h":"Unsere Kurse","course.dm":"Digitales Marketing","course.smm":"Social-Media-Marketing","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Canva-Design","course.freelancing":"Freelancing",
"about.plat.h":"Große Plattformen, auf denen wir arbeiten","about.loc.h":"Unser Standort","about.loc.name":"CKL E-Com Solution — Büro","about.loc.addr":"Talagang Road, nahe Kanaaf Bakers, Chakwal, Pakistan","about.loc.maps":"📍 Live-Standort auf Google Maps folgt bald.",
"links.h":"Unsere Links — Folgen Sie CKL überall","links.sub":"Unsere YouTube-Kanäle, TikTok, LinkedIn, Facebook-Seite und Blogs — folgen Sie uns überall für tägliche E-Commerce-Tipps, Videos und Artikel.",
"lk.linkedin.d":"Usama Zahoor — CKL E-Com Solution, berufliches Profil","lk.ytckl.d":"Kursvideos, Studierendengeschichten und E-Commerce-Lektionen","lk.ytdl.d":"Finanzlektionen in 60 Sekunden — Geldtipps für ein US-Publikum","lk.tiktok.d":"Tägliche Kurzvideos — Tipps zu digitalem Marketing und E-Commerce","lk.fb.d":"Unsere offizielle Facebook-Seite — Beiträge, Videos und Kurs-Updates","lk.blog1.d":"Artikel über Geld und Finanzen vom Dollar-Lab-Kanal","lk.blog2.d":"Dubai Interieur, Möbel und Uhren — Artikel und Auswahl",
"courses.h":"Unsere Kurse — Anmeldung offen","courses.p":"Unsere Kurse laufen — Digitales Marketing, Social-Media-Marketing, Shopify, Daraz, Canva-Design und Freelancing. Zur Anmeldung kontaktieren Sie uns per WhatsApp: +92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"Aus Chakwal, Pakistan, für Verkäufer auf der ganzen Welt — starten Sie Ihr Online-Geschäft mit praktischem E-Commerce-Training und kostenlosen Tools.",
"f.quick.h":"Schnellzugriff","f.tools.h":"Tools","f.services.h":"Leistungen","f.shopify":"Shopify-Gewinnrechner","f.community":"Der CKL E-Commerce-Community beitreten","f.contact.h":"Kontakt","f.addr":"Talagang Road, nahe Kanaaf Bakers, Chakwal, Pakistan","f.timing":"Zeiten: 13:00 – 15:00 Uhr (Mo – Sa, So geschlossen)"
};

;

window.__I18N.tr = {
"doc.title":"Dünya Çapında Ücretsiz E-Ticaret Kâr Hesaplayıcıları — Amazon FBA, Shopify, eBay, Walmart, Etsy, AliExpress, Alibaba ve Daraz | CKL Tools",
"js.profit":"Kâr","js.perOrder":" / sipariş","js.perUnit":" / adet","js.afterReturns":" (iadelerden sonra)","js.perMonth":" / ay","js.copied":"✔ Bağlantı kopyalandı!",
"lang.label":"Dil",
"hero.h1a":"CKL Tools —","hero.h1b":"Bir satıcının ihtiyacı olan her araç.","hero.h1c":"Hepsi tek yerde.","hero.h1d":"","hero.h1e":"",
"hero.lead":"Shopify, Amazon, Daraz, eBay, Etsy ve daha fazlası için ücretsiz kâr hesaplayıcıları — ayrıca döviz, EMI, QR ve WhatsApp araçları, dosya ve görsel araçları, iş yazılımı, sosyal medya pazarlama hizmetleri ve web sitesi yapımı. Bir satıcının ihtiyacı olan her şey, ücretsiz, tek yerde.",
"hero.cta1":"Shopify Hesaplayıcı","hero.cta2":"Tüm Platform Hesaplayıcıları","hero.cta3":"WhatsApp'tan bize ulaşın",
"hero.card.title":"Bu web sitesi nasıl para kazanıyor?",
"earn1.t":"Ücretsiz araçlar → günlük trafik","earn1.d":"Dünyanın her yerinden satıcılar her gün hesaplayıcıları kullanmaya geliyor — ve bu trafik daha sonra reklamlara ve satışlara dönüşüyor.",
"earn2.t":"Dijital ürünler → doğrudan satış","earn2.d":"Bir kez yapılan bir rehber veya şablon tekrar tekrar satılır — stok yok, teslimat maliyeti yok.",
"earn3.t":"Reklamlar → günlük kazanç","earn3.d":"İnsanlar her gün ziyaret ettiğinde sayfada Google reklamları yayınlanır — her reklam görüntüleme ve tıklama para kazandırır.",
"nav.currency":"Döviz Çevirici","nav.shopify":"Shopify / E-Ticaret","nav.amazon":"Amazon FBA","nav.ebay":"eBay","nav.walmart":"Walmart","nav.etsy":"Etsy","nav.aliexpress":"AliExpress","nav.alibaba":"Alibaba","nav.daraz":"Daraz","nav.emi":"EMI Hesaplayıcı","nav.walink":"WhatsApp Bağlantısı","nav.products":"Ürünler","nav.about":"Hakkımızda","nav.links":"Bağlantılarımız","nav.community":"Topluluk","nav.courses":"Kurslar",
"tools.h":"Ücretsiz E-Ticaret Araçları — Dünya Çapında","tools.sub":"Bu araçların hepsi bu sayfada çalışır — bir sayı girin, cevap hemen aşağıda belirir. İndirilecek veya kurulacak hiçbir şey yok. İngiltere, ABD, Pakistan, BAE, Suudi Arabistan ve dünyanın her yerindeki satıcılar için yapıldı.",
"cur.tag":"Dünya Çapında · 12 Para Birimi","cur.h":"Döviz Çevirici — Dünya Çapında","cur.desc":"PKR, USD, GBP, EUR, AED, SAR, INR, BDT, CAD, AUD, CNY ve TRY arasında çevirin — serbest çalışma, uluslararası tedarik (Alibaba / AliExpress) ve çevrimiçi alışveriş için.",
"cur.amount":"Tutar","cur.from":"Bundan","cur.to":"Buna","cur.rate":"Kur",
"cur.note":"Kurlar canlıdır — bu sayfa açıldığında open.er-api.com adresinden alınır ve son güncelleme zamanı yukarıda gösterilir. Canlı kurlar yüklenemezse gösterge niteliğinde yedek kurlar kullanılır. Bir işlemden önce gerçek kuru her zaman bankanızdan veya döviz bürosundan teyit edin.",
"curname.USD":"USD — Amerikan Doları","curname.PKR":"PKR — Pakistan Rupisi","curname.GBP":"GBP — İngiliz Sterlini","curname.EUR":"EUR — Euro","curname.AED":"AED — BAE Dirhemi","curname.SAR":"SAR — Suudi Riyali","curname.INR":"INR — Hint Rupisi","curname.BDT":"BDT — Bangladeş Takası","curname.CAD":"CAD — Kanada Doları","curname.AUD":"AUD — Avustralya Doları","curname.CNY":"CNY — Çin Yuanı","curname.TRY":"TRY — Türk Lirası",
"emi.tag":"Kredi / Taksit","emi.h":"Kredi / EMI Hesaplayıcı","emi.desc":"Kredi almadan veya taksitle bir şey satın almadan önce aylık taksiti ve ödeyeceğiniz toplamı hesaplayın.",
"emi.amount":"Kredi tutarı (PKR)","emi.rate":"Yıllık faiz / kâr (%)","emi.months":"Süre (ay)","emi.total":"Toplam ödeme","emi.interest":"Toplam faiz / kâr",
"wa.tag":"İşletmeler için","wa.h":"WhatsApp Bağlantı Oluşturucu","wa.desc":"WhatsApp sohbet bağlantınızı oluşturun — müşteriler numaranızı kaydetmeden tek tıklamayla sohbet başlatır. Bağlantıyı Facebook, Instagram ve TikTok biyografinize koyun.",
"wa.num":"WhatsApp numarası (ülke koduyla)","wa.msg":"İlk mesaj (müşteri tarafından gönderilir)","wa.out":"Bağlantınız","wa.copy":"Bağlantıyı kopyala","wa.test":"Bağlantıyı test et","nav.qr":"QR Kod","qr.tag":"Ücretsiz Araç · Dijital Ürünler","qr.h":"QR Kod Oluşturucu — Her Şey İçin","qr.desc":"Her şey için QR kod oluşturun — web sitesi veya mağaza bağlantısı, WhatsApp numarası, YouTube videosu, Facebook / Instagram sayfası, mağaza konumu, ödeme bilgileri veya herhangi bir metin. Aşağıya yazın, QR anında oluşsun — PNG olarak indirin, yazdırın veya her yerde paylaşın.","qr.text":"Metin, bağlantı veya numara — QR neyi açmalı?","qr.size":"İndirme boyutu","qr.dark":"QR rengi","qr.light":"Arka plan rengi","qr.download":"⬇ PNG İndir","qr.caption":"Test etmek için telefon kamerasıyla tarayın","qr.note":"QR kod tarayıcınızda oluşturulur — yazdıklarınız hiçbir yere yüklenmez. Mağaza tezgâhı, menü, broşür ve ambalaj için keskin baskı adına 1024 boyutunu indirin.","p7.thumb":"QR Kodlar — Her Şey İçin","p7.h":"QR Kod Oluşturma — Özel QR Kodlar","p7.desc":"Sade bir QR istemiyor musunuz? İşletmeniz için özel QR kod sipariş edin — renklerinizle, baskıya hazır, menüler, broşürler, ambalajlar ve mağaza tezgâhları için. Ya da yukarıdaki oluşturucuyla ücretsiz standart QR yapın.","p7.l1":"Bağlantılar, WhatsApp, YouTube, Facebook ve haritalar için QR","p7.l2":"Mağazanıza / markanıza uygun renkli QR","p7.l3":"Yüksek çözünürlüklü PNG — baskıya hazır","p7.l4":"Menüler, broşürler, ambalajlar ve tezgâhlar için","p7.m1":"Format: PNG (baskıya hazır)","p7.try":"Ücretsiz oluşturucuyu deneyin",
"shop.h":"Shopify Kâr Hesaplayıcı — Tam E-Ticaret Hesaplayıcı","shop.sub":"Sadece Shopify değil — bu tam bir e-ticaret kâr hesaplayıcıdır. Toptan ürün maliyeti, teslimat, paketleme, reklamlar, platform ücreti ve iade oranı — gerçek kârınızı, kâr marjınızın %'sini ve başabaş fiyatınızı elde etmek için her maliyeti ekleyin. Beyaz etiket / özel etiket satıcıları için marka maliyeti seçeneği de vardır.",
"shop.tag":"Shopify · WooCommerce · Kendi Web Siteniz","shop.h3":"Shopify / E-Ticaret Kâr Hesaplayıcı","shop.desc":"Bir ürünü satmadan önce gerçek kârınızı hesaplayın — iadelerden kaynaklanan kayıp dahil. Tüm değerler PKR cinsindendir; sayıları ülkenizin para birimine göre değiştirin, hesap aynı kalır.",
"shop.price":"Satış fiyatı (PKR)","shop.cost":"Ürün maliyeti — toptan fiyat (PKR)","shop.del":"Teslimat maliyeti (PKR)","shop.pack":"Paketleme maliyeti (PKR)","shop.ad":"Sipariş başına reklam harcaması (PKR)","shop.fee":"Platform / ödeme ücreti (%)","shop.ret":"İade oranı (%)","shop.model":"Satış modeli","shop.model.standard":"Standart / Yeniden satış","shop.model.white":"Beyaz Etiket","shop.model.private":"Özel Etiket (kendi markanız)","shop.label":"Adet başına etiket / marka maliyeti (PKR)","shop.setup":"Tek seferlik kurulum / tasarım maliyeti (PKR)","shop.batch":"İlk parti — kaç adet? (kurulum maliyeti adet başına bölünür)",
"shop.totalcost":"Sipariş başına toplam maliyet (fiyat hariç)","shop.be":"Başabaş fiyatı (iadelerle)","shop.retloss":"İade edilen her siparişteki kayıp (teslimat + paketleme + reklam)","shop.p100":"Beklenen kâr — 100 siparişte","res.margin":"Kâr marjı","res.net":"Aldığınız tutar (ücretlerden sonra)",
"shop.note":"İade oranı nasıl çalışır: iade edilen bir siparişte ürün geri gelir (ve tekrar satılabilir), ancak teslimat, paketleme ve reklam parası boşa gider — bu yüzden beklenen kâr = başarılı siparişlerin kârı − iadelerin batık maliyeti. Teslimat varsayılan olarak PKR 275 (olağan aralık 250–300) ve paketleme PKR 100'dür — bunları gerçek maliyetlerinize göre değiştirin. Beyaz / özel etikette etiket maliyeti ve kurulum maliyeti (adet başına bölünmüş) maliyetlerinize eklenir.",
"plat.h":"Platform Kâr Hesaplayıcıları — Amazon, eBay, Walmart, Etsy, AliExpress, Alibaba, Daraz","plat.sub":"Her platformun kendi ücret yapısı vardır — yönlendirme ücreti, yerine getirme (FBA / WFS), kargo ve işlem. Aşağıdaki her hesaplayıcı, o platformun tipik ücretlerini zaten içerir; ücretler kategoriye göre değişir, bu nedenle % alanlarını kendiniz düzenleyebilirsiniz. USD hesaplayıcıları ABD / İngiltere / uluslararası satışlar içindir; Daraz PKR cinsindendir.",
"am.tag":"ABD · İngiltere · Dünya Çapında","am.h":"Amazon FBA Kâr Hesaplayıcı","am.desc":"Yönlendirme ücreti + FBA yerine getirme ücretinden sonraki gerçek kârınız — Amazon'da satış yapmadan önce her zaman kontrol edin.",
"am.ref":"Yönlendirme ücreti (%)","am.fba":"FBA yerine getirme ücreti (USD)","am.shipin":"Amazon'a gelen kargo (USD / adet)","am.other":"Reklamlar + depolama + diğer (USD)","am.fees":"Toplam Amazon ücretleri (yönlendirme + FBA)",
"am.note":"Yönlendirme ücreti çoğu kategoride %8–15'tir; FBA ücreti boyuta ve ağırlığa bağlıdır — kategorinizin gerçek ücretlerini Seller Central'dan teyit edin.",
"f.priceUSD":"Satış fiyatı (USD)","f.costUSD":"Ürün maliyeti (USD)",
"eb.h":"eBay Kâr Hesaplayıcı","eb.desc":"eBay'in nihai değer ücreti ve kargodan sonra ne kadar kaldığını önceden hesaplayın.",
"eb.price":"Satış fiyatı + alıcı kargosu (USD)","eb.fee":"Nihai değer ücreti (%)","eb.fixed":"Sipariş başına sabit ücret (USD)","eb.ship":"Sizin kargo maliyetiniz (USD)","eb.other":"Reklamlar (Promoted Listings) + diğer (USD)","eb.fees":"Toplam eBay ücretleri",
"eb.note":"Nihai değer ücreti çoğu kategoride yaklaşık %13.25 + sabit $0.30–0.40'tır ve ürün fiyatı + kargonun her ikisine de uygulanır — kategoriniz için eBay ücret tablosunu kontrol edin.",
"wm.tag":"ABD Pazaryeri","wm.h":"Walmart Kâr Hesaplayıcı","wm.desc":"Walmart Marketplace yönlendirme ücreti ve WFS (Walmart Fulfillment Services) ile kâr hesabı.",
"wm.wfs":"WFS yerine getirme / kargo (USD)","wm.shipin":"Gelen kargo (USD / adet)","wm.other":"Reklamlar + diğer (USD)","wm.fees":"Toplam Walmart ücretleri (yönlendirme + WFS)",
"wm.note":"Yönlendirme ücreti kategoriye göre %6–15 arasında değişir; WFS ücreti boyut/ağırlığa bağlıdır. Kendiniz kargoluyorsanız, WFS yerine kendi kargo maliyetinizi girin.",
"et.tag":"El Yapımı · Dijital · Dünya Çapında","et.h":"Etsy Ücret ve Kâr Hesaplayıcı","et.desc":"Etsy'nin işlem ücreti, ödeme işlemi ve listeleme ücretinden sonraki gerçek kârınız.",
"et.cost":"Ürün / malzeme maliyeti (USD)","et.shipcharged":"Alıcıya yansıtılan kargo (USD)","et.shipcost":"Gerçek kargo maliyetiniz (USD)","et.other":"Paketleme + diğer (USD)","et.ads":"Sipariş başına Etsy reklamları (USD)","et.fees":"Toplam Etsy ücretleri (%6.5 işlem + %3 + $0.25 işlem + $0.20 listeleme)",
"et.note":"Etsy ücretleri fiyat + alıcı kargosunun her ikisine de uygulanır. Bazı ülkeler ayrıca ayrı bir düzenleyici ücret alır — Etsy Payments hesabınızdan teyit edin.",
"ae.tag":"Dropshipping · Dünya Çapında","ae.h":"AliExpress Kâr Hesaplayıcı","ae.desc":"AliExpress'ten tedarik / dropshipping yapan satıcılar için — platform komisyonu ve kargo dahil marjınızı kontrol edin.",
"ae.price":"Satış fiyatınız (USD)","ae.cost":"AliExpress ürün maliyeti (USD)","ae.ship":"Kargo maliyeti (USD)","ae.comm":"Platform komisyonu (%)","ae.pay":"Ödeme ücreti (%)","ae.other":"Sipariş başına reklamlar + diğer (USD)","ae.fees":"Toplam ücretler (komisyon + ödeme)",
"ae.note":"AliExpress satıcı komisyonu kategoriye göre genellikle %5–10'dur. Dropshipping'de komisyonu kendi mağazanızın (ör. Shopify) ücretiyle değiştirin — yöntem aynıdır.",
"ab.tag":"B2B · Toplu Tedarik","ab.h":"Alibaba Kâr Hesaplayıcı (Adet Başına)","ab.desc":"Alibaba'dan toplu / toptan alıp satanlar için — navlun ve gümrük dahil adet başına varış maliyeti ve marj.",
"ab.resale":"Adet başına yeniden satış fiyatı (USD)","ab.unit":"Alibaba birim fiyatı (USD)","ab.freight":"Adet başına uluslararası navlun (USD)","ab.customs":"Gümrük / vergi (%)","ab.fee":"Platform / Trade Assurance ücreti (%)","ab.local":"Adet başına yerel teslimat + paketleme (USD)","ab.qty":"Sipariş miktarı (adet) — toplam kâr için","ab.landed":"Adet başına varış maliyeti (tüm maliyetler dahil)","ab.total":"Toplam kâr — tüm miktar üzerinden",
"ab.note":"Alibaba'da gerçek maliyet birim fiyat + navlun + gümrüktür; tedarikçi ücretleri ve Trade Assurance ücretleri siparişe göre değişir — bir teklifi kesinleştirmeden önce tam varış maliyetini tedarikçinizle teyit edin. MOQ (minimum sipariş miktarı) her tedarikçi için farklıdır.",
"dz.tag":"Pakistan · Güney Asya","dz.h":"Daraz Ücret ve Kâr Hesaplayıcı","dz.desc":"Daraz komisyonu ve ücretlerinden sonra elinize ne kadar geçeceğini ve ne kadar kâr kaldığını önceden öğrenin.",
"dz.price":"Ürün fiyatı (PKR)","dz.cost":"Maliyetiniz (PKR)","dz.comm":"Daraz komisyonu (%)","dz.ship":"Ödediğiniz kargo (PKR)","dz.pack":"Paketleme (PKR)","dz.fees":"Toplam Daraz ücretleri",
"dz.note":"Komisyon kategoriye göre değişir — kategorinizin gerçek %'sini Daraz Seller Center'da görüp buraya girin.",
"prod.h":"Dijital Ürünler","prod.sub":"Hazır rehberler ve şablonlar — bir kez alın, sonsuza kadar kullanın. Sipariş WhatsApp üzerinden olur: ödeme onaylanır onaylanmaz dosya WhatsApp'ınıza gönderilir — Pakistan'da veya dünyanın herhangi bir yerinde. Fiyat ürün kartında yazılıdır — her ürün CKL'nin rehberliğini de içerir.",
"order.btn":"WhatsApp'tan sipariş ver","price.note":"Fiyat WhatsApp'ta","pill.delivery":"Teslimat: WhatsApp",
"p1.thumb":"Canva Şablon Paketi","p1.h":"Canva Şablon Paketi — Sosyal Medya","p1.desc":"İş gönderileri, indirim afişleri ve kartlar için hazır şablonlar — sadece metni ve fotoğrafı değiştirin, gönderi hazır.",
"p1.l1":"Facebook / Instagram gönderi şablonları","p1.l2":"İndirim ve teklif afiş tasarımları","p1.l3":"Kartvizit ve fiyat listesi düzenleri","p1.l4":"Doğrudan Canva'da düzenleyin — yazılım gerekmez","p1.m1":"Biçim: Canva Bağlantıları","p1.m3":"Urduca + İngilizce metin",
"p2.thumb":"Shopify Mağaza Kontrol Listesi","p2.h":"Shopify Mağaza Kontrol Listesi — Adım Adım","p2.desc":"Sıfırdan canlı bir mağazaya kadar eksiksiz kontrol listesi — hesap, tema, ürünler, ödeme ve teslimat; tek bir adım bile atlanmayacak.",
"p2.l1":"Tüm mağaza kurulum adımları, sırayla","p2.l2":"Ödeme ve kapıda ödeme ayarları rehberliği","p2.l3":"Ürün sayfası yazma formülü","p2.l4":"İlk siparişinize kadar lansman planı","p2.m1":"Biçim: PDF Rehber","p2.m3":"Yeni başlayanlara uygun",
"p3.thumb":"Daraz Satıcı Rehberi","p3.h":"Daraz Satıcı Rehberi — E-Kitap","p3.desc":"Daraz satıcısı olmaktan ilk satışlarınıza kadar — hesap, listeleme, ücretler, kampanyalar ve sıralama için eksiksiz yöntem.",
"p3.l1":"Satıcı hesabı oluşturmanın tam yöntemi","p3.l2":"Aramada çıkan listelemeler yazmak","p3.l3":"Ücretler ve kâr açıkça anlatıldı","p3.l4":"İndirim kampanyalarına katılma rehberi","p3.m1":"Biçim: PDF E-Kitap","p3.m3":"Latin harfli Urduca",
"p4.thumb":"Freelance Başlangıç Paketi","p4.h":"Freelance Başlangıç Paketi","p4.desc":"Fiverr ve Upwork'te başlamak için hazır dosyalar — teklifler, hizmet açıklamaları ve müşteri mesajları; kopyala-yapıştır yapıp kullanın.",
"p4.l1":"Kazandıran teklif şablonları","p4.l2":"Hizmet başlığı ve açıklama örnekleri","p4.l3":"Müşteri konuşmaları için hazır yanıtlar","p4.l4":"Adım adım profil yazma rehberi","p4.m1":"Biçim: Belgeler + PDF","p4.m3":"Fiverr + Upwork",
"p5.thumb":"NFT'ler — Dijital Koleksiyonluklar","p5.h":"NFT'ler — Dijital Sanat ve Koleksiyonluklar","p5.desc":"CKL'nin kendi NFT koleksiyonu — benzersiz dijital sanat ve koleksiyonluk parçalar. Fiyatlar koleksiyon başlatıldığında duyurulacak.",
"p5.l1":"Benzersiz dijital sanat eserleri","p5.l2":"Sınırlı koleksiyon baskıları","p5.l3":"Fiyatlar lansmanda duyurulacak","p5.m1":"Kategori: NFT'ler / Dijital Sanat","p5.m2":"Durum: Yakında",
"p6.thumb":"Shopify Temaları — 40 Orijinal Koyu Tema","p6.h":"Shopify Temaları — 40 Orijinal Koyu Tema","p6.desc":"CKL'nin kendi orijinal Shopify mağaza temaları — 40 koyu, modern tasarım, bu sayfada canlı önizlemeyle. Şimdi ön sipariş verin; kurulabilir Liquid dosyaları canlı mağaza testinden (11 Aralık 2026) sonra teslim edilir.",
"p6.l1":"40 orijinal koyu mağaza tasarımı","p6.l2":"Mobil uyumlu, hızlı yüklenir","p6.l3":"Herhangi bir Shopify mağazasına kolay kurulum","p6.l4":"Ön sipariş: tema başına $39–$59 · tam paket $199","p6.m1":"Biçim: Shopify Tema Dosyaları","p6.m2":"Durum: Ön sipariş — tema başına $39–$59, paket $199",
"soon.note":"Yakında",
"prod.note":"Aşağıdaki tüm ürünler dijital indirmedir — bir kez alın, anında indirin ve sonsuza dek kullanın.",
"earn.h":"Bu web sitesi nasıl para kazanıyor?","earn.sub":"Bu web sitesi tamamen ücretsiz araçlar sunar — ve şu üç yolla kazanır:",
"e1.h":"1. Ücretsiz araçlar insanları getirir","e1.p":"Döviz çevirici ve kâr hesaplayıcıları gibi araçlar günlük ihtiyaçlardır — dünyanın her yerinden satıcılar bunları kullanmak için her gün bu sayfayı ziyaret eder ve bu trafik bu web sitesinin temelidir.",
"e2.h":"2. Reklamlardan kazanç","e2.p":"İnsanlar her gün ziyaret ettiğinde sayfada Google reklamları yayınlanır — ne kadar çok ziyaretçi, o kadar çok reklam kazancı. Ziyaretçilerin hiçbir şey ödemesi gerekmez.",
"e3.h":"3. Dijital ürün satışları","e3.p":"Yukarıdaki rehberler ve şablonlar WhatsApp üzerinden sipariş edilir — bir kez yapılan bir ürün, stok maliyeti ve teslimat olmadan tekrar tekrar satılır. Bu doğrudan satış kazancıdır.",
"comm.h":"CKL E-Ticaret Topluluğuna Katılın","comm.p":"Pakistan'ın e-ticaret topluluğu — Shopify, Daraz, Amazon, TikTok Shop ve serbest çalışmada öğrenen ve büyüyen insanların grubu. Satıcılar deneyimlerini, kazandıran ürünlerini ve sorunlarını paylaşır — CKL ekibi onlara rehberlik eder. Katılmak tamamen ücretsizdir: WhatsApp'tan bize mesaj atın, topluluğa eklenirsiniz.",
"comm.k1t":"Günlük ipuçları ve güncellemeler","comm.k1d":"Platform ücretleri, politikalar ve yeni yöntemler — ilk siz öğrenin.","comm.k2t":"Satıcılardan öğrenin","comm.k2d":"Gerçek satıcıların deneyimi — ne satılır, ne satılmaz ve neden.","comm.k3t":"Soru sorun","comm.k3d":"Mağazanız, reklamlarınız veya ürününüzle ilgili bir sorun — topluluk ve CKL ekibi yanıtlar.","comm.btn1":"WhatsApp'tan katılın — +92 310 4430089 (Normal WhatsApp)",
"about.h":"CKL E-Com Solution Hakkında","about.sub":"Biz kimiz, ne yapıyoruz ve bizi nerede bulabilirsiniz.",
"about.who.h":"Biz kimiz","about.p1":"CKL E-Com Solution, Pakistan'ın Chakwal şehrinde bulunan bir e-ticaret ajansı ve eğitim kurumudur. İnsanların çevrimiçi işlerini kurmalarına ve büyütmelerine yardımcı oluyoruz — mağaza kurmaktan pazarlamaya ve hesap yönetimine kadar — ve aynı becerileri uygulamalı, pratik kurslarda öğretiyoruz.",
"about.p2":"Ajans hizmetlerinin yanı sıra kurumumuz Dijital Pazarlama, Sosyal Medya Pazarlaması, Shopify, Daraz, Canva Tasarımı ve Serbest Çalışma alanlarında kurslar düzenler, böylece öğrenciler gerçek, işe hazır becerilerle çevrimiçi kazanç elde edebilir. Bu web sitesinin ücretsiz hesaplayıcıları ve dijital ürünleri de aynı misyonun bir parçasıdır: e-ticareti Pakistan'da ve dünya çapında herkes için kolaylaştırmak.",
"about.courses.h":"Kurslarımız","course.dm":"Dijital Pazarlama","course.smm":"Sosyal Medya Pazarlaması","course.shopify":"Shopify","course.daraz":"Daraz","course.canva":"Canva Tasarımı","course.freelancing":"Serbest Çalışma",
"about.plat.h":"Çalıştığımız başlıca platformlar","about.loc.h":"Konumumuz","about.loc.name":"CKL E-Com Solution — Ofis","about.loc.addr":"Talagang Road, Kanaaf Bakers yakınında, Chakwal, Pakistan","about.loc.maps":"📍 Google Haritalar canlı konumu yakında geliyor.",
"links.h":"Bağlantılarımız — CKL'yi Her Yerde Takip Edin","links.sub":"YouTube kanallarımız, TikTok, LinkedIn, Facebook Sayfamız ve bloglarımız — günlük e-ticaret ipuçları, videolar ve makaleler için bizi her yerde takip edin.",
"lk.linkedin.d":"Usama Zahoor — CKL E-Com Solution, profesyonel profil","lk.ytckl.d":"Kurs videoları, öğrenci hikayeleri ve e-ticaret dersleri","lk.ytdl.d":"60 saniyede finans dersleri — ABD kitlesi için para ipuçları","lk.tiktok.d":"Günlük kısa videolar — dijital pazarlama ve e-ticaret ipuçları","lk.fb.d":"Resmi Facebook Sayfamız — gönderiler, videolar ve kurs güncellemeleri","lk.blog1.d":"Dollar Lab kanalından para ve finans makaleleri","lk.blog2.d":"Dubai iç mekân, mobilya ve saatler — makaleler ve seçimler",
"courses.h":"Kurslarımız — Kayıtlar Açık","courses.p":"Kurslarımız devam ediyor — Dijital Pazarlama, Sosyal Medya Pazarlaması, Shopify, Daraz, Canva Tasarımı ve Serbest Çalışma. Kayıt için WhatsApp ile bize ulaşın: +92 310 4430089 (Normal WhatsApp) | +92 306 5414419 (Business WhatsApp)",
"f.about.p":"Pakistan, Chakwal'dan, dünyanın her yerindeki satıcılar için — pratik e-ticaret eğitimi ve ücretsiz araçlarla çevrimiçi işinizi başlatın.",
"f.quick.h":"Hızlı Bağlantılar","f.tools.h":"Araçlar","f.services.h":"Hizmetler","f.shopify":"Shopify Kâr Hesaplayıcı","f.community":"CKL E-Ticaret Topluluğuna Katılın","f.contact.h":"İletişim","f.addr":"Talagang Road, Kanaaf Bakers yakınında, Chakwal, Pakistan","f.timing":"Saatler: 13:00 – 15:00 (Pzt – Cmt, Pazar kapalı)"
};

;

/* Themes Shop ke naye alfaaz — baqi 8 zubanon ke liye tarjume.
   Jo key kisi dictionary mein na mile, wahan English hi rehta hai (site ka apna fallback). */
(function(){
  if (!window.__I18N) return;
  var TR = {
  "ur": {
    "nav.themes":"تھیمز شاپ","nav.shopifythemes":"Shopify تھیمز","themes.h":"ڈیش بورڈ تھیمز — CKL اوریجنل","themes.sub":"پریمیم ڈیش بورڈ اور UI تھیمز، 100٪ CKL کے اپنے ڈیزائن — آج کے UI ٹرینڈز سے متاثر، کسی کی کاپی نہیں۔ ہر تھیم کا لائیو انٹرایکٹو پری ویو نیچے چل رہا ہے: منی سائیڈ بار پر کلک کر کے خود آزمائیں۔ ایک بار خریدیں، 12 ماہ تک مفت اپڈیٹس۔ PKR قیمت پاکستان کے لیے خصوصی رعایت ہے — بین الاقوامی قیمت وہ USD قیمت ہے جو پہلے لکھی ہے۔",
    "themes.live":"● لائیو پری ویو — سائیڈ بار پر کلک کریں","themes.inc1":"React + HTML/CSS/JS ورژنز","themes.inc2":"تمام پیجز اور کمپوننٹس شامل","themes.inc3":"12 ماہ تک مفت اپڈیٹس","themes.inc4":"100٪ اوریجنل CKL ڈیزائن",
    "themes.buy":"WhatsApp پر آرڈر کریں","themes.onetime":"ایک بار ادائیگی · کوئی سبسکرپشن نہیں",
    "themes.bundle.h":"آل تھیمز بنڈل","themes.bundle.p":"دکان کی ہر تھیم حاصل کریں — تمام 32 ڈیزائن، اور 12 ماہ تک مفت اپڈیٹس۔ ایک ادائیگی۔",
    "themes.custom.h":"کسٹم تھیم کی درخواست","themes.custom.p":"اپنے کاروبار کے لیے خاص ڈیش بورڈ چاہیے — آپ کے رنگ، آپ کا لوگو، آپ کے پیجز؟ ہم آرڈر پر کسٹم تھیم بناتے ہیں۔ قیمت کوٹ پر۔","themes.custom.btn":"WhatsApp پر درخواست کریں",
    "themes.note":"کارڈ چیک آؤٹ (Gumroad) جلد آ رہا ہے — فی الحال WhatsApp پر آرڈر کریں۔",
    "themes.pay":"پاکستان: JazzCash / EasyPaisa سے آسان ادائیگی۔ UK / USA: WhatsApp پر آرڈر کریں، ہم رہنمائی کریں گے۔ ادائیگی کے بعد فائلز WhatsApp پر بھیجی جاتی ہیں۔",
    "themes.viewall":"تمام تھیمز دیکھیں","themes.promo.h":"نیا — ڈیش بورڈ تھیمز شاپ","themes.promo.sub":"SaaS، فنانس، صحت، دکانوں، سفر اور مزید کے لیے 32 اوریجنل CKL ڈیش بورڈ تھیمز — لائیو انٹرایکٹو پری ویو، ایک بار قیمت، 12 ماہ تک مفت اپڈیٹس۔"
  },
  "ar": {
    "nav.themes":"متجر القوالب","themes.h":"قوالب لوحات التحكم — أصلية من CKL","themes.sub":"قوالب مميزة للوحات التحكم وواجهات الاستخدام، مصممة 100٪ من CKL — مستوحاة من أحدث اتجاهات التصميم، دون أي نسخ. كل قالب له معاينة تفاعلية مباشرة أدناه: انقر على الشريط الجانبي المصغر وجرّبه بنفسك. اشترِ مرة واحدة واحصل على تحديثات مجانية لمدة 12 شهرًا. سعر الروبية الباكستانية خصم خاص للمشترين في باكستان — السعر الدولي هو سعر الدولار الأمريكي الظاهر أولاً.",
    "themes.live":"● معاينة مباشرة — انقر الشريط الجانبي","themes.inc1":"إصدارات React + HTML/CSS/JS","themes.inc2":"جميع الصفحات والمكونات مشمولة","themes.inc3":"تحديثات مجانية لمدة 12 شهرًا","themes.inc4":"تصميم أصلي 100٪ من CKL",
    "themes.buy":"اطلب عبر واتساب","themes.onetime":"دفعة واحدة · بدون اشتراك",
    "themes.bundle.h":"حزمة كل القوالب","themes.bundle.p":"احصل على كل قالب في المتجر — جميع التصاميم الـ32، وتحديثات مجانية لمدة 12 شهرًا. دفعة واحدة.",
    "themes.custom.h":"اطلب قالباً مخصصاً","themes.custom.p":"تحتاج لوحة تحكم مصممة خصيصاً لعملك — ألوانك وشعارك وصفحاتك؟ نبني قوالب مخصصة حسب الطلب. السعر حسب العرض.","themes.custom.btn":"اطلب عبر واتساب",
    "themes.note":"الدفع بالبطاقة (Gumroad) قادم قريباً — اطلب عبر واتساب الآن.",
    "themes.pay":"باكستان: ادفع بسهولة عبر JazzCash / EasyPaisa. المملكة المتحدة / أمريكا: اطلب عبر واتساب وسنرشدك. تُرسل الملفات عبر واتساب بعد الدفع.",
    "themes.viewall":"عرض كل القوالب","themes.promo.h":"جديد — متجر قوالب لوحات التحكم","themes.promo.sub":"32 قالب لوحة تحكم أصلياً من CKL للبرمجيات والتمويل والصحة والمتاجر والسفر والمزيد — معاينات تفاعلية مباشرة، أسعار لمرة واحدة، تحديثات مجانية لمدة 12 شهرًا."
  },
  "ja": {
    "nav.themes":"テーマショップ","themes.h":"ダッシュボードテーマ — CKLオリジナル","themes.sub":"CKLが100%自社デザインしたプレミアムなダッシュボード＆UIテーマ。今のUIトレンドにインスパイアされ、コピーは一切なし。各テーマにはライブプレビュー付き：ミニサイドバーをクリックして実際に試せます。一度買えば、12か月間の無料アップデート。PKR価格はパキスタンの購入者向け特別割引です — 国際価格は最初に表示される米ドル価格です。",
    "themes.live":"● ライブプレビュー — サイドバーをクリック","themes.inc1":"React + HTML/CSS/JS 両バージョン","themes.inc2":"全ページ・全コンポーネント収録","themes.inc3":"12か月間の無料アップデート","themes.inc4":"100% CKLオリジナルデザイン",
    "themes.buy":"WhatsAppで注文","themes.onetime":"買い切り · サブスクなし",
    "themes.bundle.h":"全テーマバンドル","themes.bundle.p":"ショップの全テーマを入手 — 全32デザイン、12か月間の無料アップデート。一度の支払い。",
    "themes.custom.h":"カスタムテーマを依頼","themes.custom.p":"あなたのビジネス専用のダッシュボードが必要ですか — あなたの色、ロゴ、ページで？オーダーメイドで制作します。価格はお見積もり。","themes.custom.btn":"WhatsAppで依頼",
    "themes.note":"カード決済（Gumroad）は近日対応 — 今はWhatsAppでご注文ください。",
    "themes.pay":"パキスタン：JazzCash / EasyPaisaで簡単にお支払い。UK / USA：WhatsAppで注文いただければご案内します。ファイルは支払い後WhatsAppでお届けします。",
    "themes.viewall":"全テーマを見る","themes.promo.h":"新着 — ダッシュボードテーマショップ","themes.promo.sub":"SaaS、金融、医療、店舗、旅行などのためのCKLオリジナルダッシュボードテーマ32点 — ライブプレビュー、買い切り価格、12か月間の無料アップデート。"
  },
  "zh": {
    "nav.themes":"主题商店","themes.h":"仪表盘主题 — CKL 原创","themes.sub":"由 CKL 100% 原创设计的高级仪表盘与 UI 主题——灵感来自当今 UI 趋势，绝不抄袭。每个主题下方都有实时交互预览：点击迷你侧边栏亲自试用。一次购买，12个月免费更新。巴基斯坦卢比价格是针对巴基斯坦买家的特别折扣——国际价格为首先显示的美元价格。",
    "themes.live":"● 实时预览 — 点击侧边栏","themes.inc1":"React + HTML/CSS/JS 双版本","themes.inc2":"包含全部页面与组件","themes.inc3":"12个月免费更新","themes.inc4":"100% CKL 原创设计",
    "themes.buy":"通过 WhatsApp 订购","themes.onetime":"一次性付款 · 无订阅",
    "themes.bundle.h":"全部主题套装","themes.bundle.p":"获得商店中的每一个主题——全部 32 款设计，以及12个月免费更新。一次付款。",
    "themes.custom.h":"定制主题申请","themes.custom.p":"需要只为您业务设计的仪表盘——您的颜色、您的标志、您的页面？我们按订单定制主题。价格按报价。","themes.custom.btn":"通过 WhatsApp 申请",
    "themes.note":"银行卡结账（Gumroad）即将推出 — 目前请通过 WhatsApp 下单。",
    "themes.pay":"巴基斯坦：可通过 JazzCash / EasyPaisa 轻松付款。英国 / 美国：通过 WhatsApp 下单，我们会为您指引。付款后文件通过 WhatsApp 发送。",
    "themes.viewall":"查看全部主题","themes.promo.h":"新品 — 仪表盘主题商店","themes.promo.sub":"32 款 CKL 原创仪表盘主题，涵盖 SaaS、金融、健康、商店、旅行等领域——实时交互预览、一次性价格、12个月免费更新。"
  },
  "es": {
    "nav.themes":"Tienda de Temas","themes.h":"Temas de Panel — Originales CKL","themes.sub":"Temas premium de paneles e interfaz, diseñados 100% por CKL — inspirados en las tendencias actuales de UI, nunca copiados. Cada tema tiene una vista previa interactiva en vivo abajo: haz clic en la barra lateral mini y pruébalo. Compra una vez y recibe actualizaciones gratis durante 12 meses. El precio en PKR es un descuento especial para compradores en Pakistán — el precio internacional es el precio en USD que se muestra primero.",
    "themes.live":"● Vista previa en vivo — clic en la barra lateral","themes.inc1":"Versiones React + HTML/CSS/JS","themes.inc2":"Todas las páginas y componentes incluidos","themes.inc3":"Actualizaciones gratis durante 12 meses","themes.inc4":"Diseño 100% original de CKL",
    "themes.buy":"Pedir por WhatsApp","themes.onetime":"Pago único · Sin suscripción",
    "themes.bundle.h":"Paquete de Todos los Temas","themes.bundle.p":"Llévate todos los temas de la tienda: los 32 diseños, y actualizaciones gratis durante 12 meses. Un solo pago.",
    "themes.custom.h":"Solicitar un Tema Personalizado","themes.custom.p":"¿Necesitas un panel diseñado solo para tu negocio: tus colores, tu logo, tus páginas? Creamos temas personalizados por encargo. Precio según cotización.","themes.custom.btn":"Solicitar por WhatsApp",
    "themes.note":"Pago con tarjeta (Gumroad) muy pronto — por ahora pide por WhatsApp.",
    "themes.pay":"Pakistán: paga fácilmente con JazzCash / EasyPaisa. Reino Unido / EE. UU.: pide por WhatsApp y te guiaremos. Los archivos se entregan por WhatsApp tras el pago.",
    "themes.viewall":"Ver Todos los Temas","themes.promo.h":"Nuevo — Tienda de Temas de Panel","themes.promo.sub":"32 temas de panel originales de CKL para SaaS, finanzas, salud, tiendas, viajes y más: vistas previas interactivas, precios únicos y actualizaciones gratis durante 12 meses."
  },
  "fr": {
    "nav.themes":"Boutique de Thèmes","themes.h":"Thèmes de Tableau de Bord — Originaux CKL","themes.sub":"Des thèmes premium de tableaux de bord et d'UI, conçus à 100% par CKL — inspirés des tendances UI actuelles, jamais copiés. Chaque thème ci-dessous a un aperçu interactif en direct : cliquez sur la mini barre latérale et essayez-le. Achetez une fois, mises à jour gratuites pendant 12 mois. Le prix en PKR est une remise spéciale pour les acheteurs au Pakistan — le prix international est le prix en USD affiché en premier.",
    "themes.live":"● Aperçu en direct — cliquez la barre latérale","themes.inc1":"Versions React + HTML/CSS/JS","themes.inc2":"Toutes les pages et composants inclus","themes.inc3":"Mises à jour gratuites pendant 12 mois","themes.inc4":"Design 100% original CKL",
    "themes.buy":"Commander sur WhatsApp","themes.onetime":"Paiement unique · Sans abonnement",
    "themes.bundle.h":"Pack Tous les Thèmes","themes.bundle.p":"Obtenez tous les thèmes de la boutique — les 32 designs, et des mises à jour gratuites pendant 12 mois. Un seul paiement.",
    "themes.custom.h":"Demander un Thème Sur Mesure","themes.custom.p":"Besoin d'un tableau de bord conçu uniquement pour votre entreprise — vos couleurs, votre logo, vos pages ? Nous créons des thèmes sur commande. Prix sur devis.","themes.custom.btn":"Demander sur WhatsApp",
    "themes.note":"Paiement par carte (Gumroad) bientôt disponible — commandez sur WhatsApp pour le moment.",
    "themes.pay":"Pakistan : payez facilement avec JazzCash / EasyPaisa. Royaume-Uni / USA : commandez sur WhatsApp et nous vous guiderons. Les fichiers sont livrés sur WhatsApp après paiement.",
    "themes.viewall":"Voir Tous les Thèmes","themes.promo.h":"Nouveau — Boutique de Thèmes de Tableau de Bord","themes.promo.sub":"32 thèmes de tableau de bord originaux CKL pour SaaS, finance, santé, boutiques, voyages et plus — aperçus interactifs en direct, prix uniques, mises à jour gratuites pendant 12 mois."
  },
  "de": {
    "nav.themes":"Theme-Shop","themes.h":"Dashboard-Themes — CKL Originale","themes.sub":"Premium Dashboard- und UI-Themes, 100% von CKL entworfen — inspiriert von aktuellen UI-Trends, niemals kopiert. Jedes Theme unten hat eine interaktive Live-Vorschau: Klicken Sie auf die Mini-Seitenleiste und probieren Sie es aus. Einmal kaufen, kostenlose Updates für 12 Monate. Der PKR-Preis ist ein Sonderrabatt für Käufer in Pakistan — der internationale Preis ist der zuerst angezeigte USD-Preis.",
    "themes.live":"● Live-Vorschau — Seitenleiste anklicken","themes.inc1":"React + HTML/CSS/JS Versionen","themes.inc2":"Alle Seiten & Komponenten enthalten","themes.inc3":"Kostenlose Updates für 12 Monate","themes.inc4":"100% originales CKL Design",
    "themes.buy":"Per WhatsApp bestellen","themes.onetime":"Einmalzahlung · Kein Abo",
    "themes.bundle.h":"Alle-Themes-Bundle","themes.bundle.p":"Alle Themes im Shop — alle 32 Designs und kostenlose Updates für 12 Monate. Eine Zahlung.",
    "themes.custom.h":"Custom Theme Anfragen","themes.custom.p":"Brauchen Sie ein Dashboard nur für Ihr Unternehmen — Ihre Farben, Ihr Logo, Ihre Seiten? Wir bauen Custom Themes auf Bestellung. Preis auf Anfrage.","themes.custom.btn":"Per WhatsApp Anfragen",
    "themes.note":"Kartenzahlung (Gumroad) kommt bald — vorerst per WhatsApp bestellen.",
    "themes.pay":"Pakistan: einfach mit JazzCash / EasyPaisa zahlen. UK / USA: per WhatsApp bestellen, wir führen Sie durch. Dateien werden nach Zahlung per WhatsApp geliefert.",
    "themes.viewall":"Alle Themes Ansehen","themes.promo.h":"Neu — Dashboard Theme Shop","themes.promo.sub":"32 originale CKL Dashboard-Themes für SaaS, Finanzen, Gesundheit, Shops, Reisen und mehr — interaktive Live-Vorschauen, Einmalpreise, kostenlose Updates für 12 Monate."
  },
  "tr": {
    "nav.themes":"Tema Mağazası","themes.h":"Panel Temaları — CKL Orijinalleri","themes.sub":"CKL tarafından %100 tasarlanan premium panel ve arayüz temaları — günümüz UI trendlerinden ilhamla, asla kopya değil. Aşağıdaki her temanın canlı etkileşimli önizlemesi var: mini kenar çubuğuna tıklayın ve kendiniz deneyin. Bir kez alın, 12 ay boyunca ücretsiz güncellemeler. PKR fiyatı Pakistan'daki alıcılara özel bir indirimdir — uluslararası fiyat, ilk gösterilen USD fiyatıdır.",
    "themes.live":"● Canlı önizleme — kenar çubuğuna tıklayın","themes.inc1":"React + HTML/CSS/JS sürümleri","themes.inc2":"Tüm sayfalar ve bileşenler dahil","themes.inc3":"12 ay boyunca ücretsiz güncellemeler","themes.inc4":"%100 orijinal CKL tasarımı",
    "themes.buy":"WhatsApp ile sipariş ver","themes.onetime":"Tek seferlik ödeme · Abonelik yok",
    "themes.bundle.h":"Tüm Temalar Paketi","themes.bundle.p":"Mağazadaki her temayı alın — 32 tasarımın tamamı ve 12 ay boyunca ücretsiz güncellemeler. Tek ödeme.",
    "themes.custom.h":"Özel Tema İste","themes.custom.p":"Sadece işletmeniz için tasarlanmış bir panel mi lazım — sizin renkleriniz, logonuz, sayfalarınız? Siparişle özel tema yapıyoruz. Fiyat teklife göre.","themes.custom.btn":"WhatsApp'tan İste",
    "themes.note":"Kartla ödeme (Gumroad) yakında — şimdilik WhatsApp'tan sipariş verin.",
    "themes.pay":"Pakistan: JazzCash / EasyPaisa ile kolayca ödeyin. İngiltere / ABD: WhatsApp'tan sipariş verin, size yol gösterelim. Dosyalar ödeme sonrası WhatsApp ile gönderilir.",
    "themes.viewall":"Tüm Temaları Gör","themes.promo.h":"Yeni — Panel Tema Mağazası","themes.promo.sub":"SaaS, finans, sağlık, mağazalar, seyahat ve daha fazlası için 32 orijinal CKL panel teması — canlı etkileşimli önizlemeler, tek seferlik fiyatlar, 12 ay boyunca ücretsiz güncellemeler."
  }
  };
  for (var lang in TR){
    if (!window.__I18N[lang]) window.__I18N[lang] = {};
    for (var k in TR[lang]) window.__I18N[lang][k] = TR[lang][k];
  }
})();

;

(function(){
"use strict";
function el(id){ return document.getElementById(id); }
function num(id){ var n = el(id); var v = n ? parseFloat(n.value) : NaN; return isNaN(v) ? 0 : v; }
function on(id, ev, fn){ var n = el(id); if (n) n.addEventListener(ev, fn); }
function saveBlob(blob, name){ var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function humanSize(b){ if (b < 1024) return b + " B"; if (b < 1048576) return (b/1024).toFixed(1) + " KB"; return (b/1048576).toFixed(2) + " MB"; }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function loadScript(src){ window.__ls = window.__ls || {}; if (window.__ls[src]) return window.__ls[src]; var p = new Promise(function(res, rej){ var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); window.__ls[src] = p; return p; }
function loadPdfLib(){ return loadScript("https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js").then(function(){ return window.PDFLib; }); }
function loadJsPdf(){ return loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js").then(function(){ return window.jspdf; }); }
function loadImageFile(file){ return new Promise(function(res, rej){ var url = URL.createObjectURL(file); var img = new Image(); img.onload = function(){ res({ img: img, url: url }); }; img.onerror = rej; img.src = url; }); }
function both(id, fn){ on(id, "input", fn); on(id, "change", fn); }

/* ---------- shared: background removal (light/white bg) ---------- */
function removeBgCanvas(img, tol){
  var w = img.naturalWidth, h = img.naturalHeight, max = 1600;
  var sc = Math.min(1, max / Math.max(w, h));
  var cw = Math.max(2, Math.round(w * sc)), ch = Math.max(2, Math.round(h * sc));
  var c = document.createElement("canvas"); c.width = cw; c.height = ch;
  var ctx = c.getContext("2d"); ctx.drawImage(img, 0, 0, cw, ch);
  var imgd = ctx.getImageData(0, 0, cw, ch), px = imgd.data;
  function pxAt(x, y){ var i = (y * cw + x) * 4; return [px[i], px[i+1], px[i+2]]; }
  var cs = [pxAt(0,0), pxAt(cw-1,0), pxAt(0,ch-1), pxAt(cw-1,ch-1)], br = 0, bg = 0, bb = 0;
  cs.forEach(function(cc){ br += cc[0]/4; bg += cc[1]/4; bb += cc[2]/4; });
  var feather = 20;
  for (var i = 0; i < px.length; i += 4){
    var dr = px[i]-br, dg = px[i+1]-bg, db = px[i+2]-bb;
    var d = Math.sqrt(dr*dr + dg*dg + db*db);
    if (d < tol) px[i+3] = 0;
    else if (d < tol + feather) px[i+3] = Math.round(255 * (d - tol) / feather);
  }
  ctx.putImageData(imgd, 0, 0);
  return c;
}

/* ---------- Batch 1: PDF Merge ---------- */
on("pmBtn", "click", function(){
  var st = el("pmStatus"), files = el("pmFiles").files;
  if (!files || files.length < 2){ st.textContent = "Please select 2 or more PDF files first."; return; }
  st.textContent = "PDF library is loading…";
  loadPdfLib().then(function(P){
    st.textContent = "Merging…";
    var out;
    return P.PDFDocument.create().then(function(doc){
      out = doc;
      var chain = Promise.resolve();
      Array.prototype.forEach.call(files, function(f){
        chain = chain.then(function(){ return f.arrayBuffer(); })
          .then(function(buf){ return P.PDFDocument.load(buf); })
          .then(function(src){ return out.copyPages(src, src.getPageIndices()); })
          .then(function(pages){ pages.forEach(function(pg){ out.addPage(pg); }); });
      });
      return chain;
    }).then(function(){ return out.save(); });
  }).then(function(bytes){
    saveBlob(new Blob([bytes], { type: "application/pdf" }), "merged.pdf");
    st.textContent = "✔ Done — merged.pdf has been downloaded (" + files.length + " files mili).";
  }).catch(function(){ st.textContent = "Something went wrong — check your internet connection and try again."; });
});


/* ---------- Batch 1 + 3: Invoice & Quotation ---------- */
function parseItems(text){
  return text.split("\n").map(function(l){ return l.trim(); }).filter(Boolean).map(function(l){
    var p = l.split("|").map(function(s){ return s.trim(); });
    var qty = parseFloat(p[1]) || 1, rate = parseFloat(p[2]) || 0;
    return { name: p[0] || "Item", qty: qty, rate: rate, amt: qty * rate };
  });
}
/* Invoice tax types — EU VAT ka koi aik rate nahi: mulk ke hisaab se alag (17% Luxembourg – 27% Hungary).
   Pakistan GST standard 18% hai. Currency values "CNY¥" / "JPY¥": dono ka symbol ¥ hai, JPY mein decimals nahi. */
var INVTAXR = {"VAT (UK) 20%":20,"VAT — Germany 19%":19,"VAT — France 20%":20,"VAT — Ireland 23%":23,"VAT — Luxembourg 17%":17,"VAT — Hungary 27%":27,"VAT (UAE) 5%":5,"VAT (KSA) 15%":15,"GST (PK) 18%":18};
function billCur(raw){ if (raw === "JPY¥") return { sym: "¥", dec: 0 }; if (raw === "CNY¥") return { sym: "¥", dec: 2 }; return { sym: raw, dec: 2 }; }
function fmtAmt(v, dec){ return dec === 0 ? Math.round(v).toLocaleString() : v.toLocaleString(); }
function billCalc(prefix){
  var items = parseItems(el(prefix + "Items").value);
  var sub = items.reduce(function(s, i){ return s + i.amt; }, 0);
  var taxPct = num(prefix + "Tax"), taxName = "";
  if (prefix === "inv" && el("invTaxType")){
    var tt = el("invTaxType").value;
    if (tt === "none") taxPct = 0;
    else if (INVTAXR[tt] != null){ taxPct = INVTAXR[tt]; taxName = tt; }
    else taxPct = num("invTaxRate");
  }
  var tax = sub * taxPct / 100;
  var disc = prefix === "inv" ? num("invDiscount") : 0;
  var ci = billCur(el(prefix + "Currency").value);
  return { items: items, sub: sub, taxPct: taxPct, taxName: taxName, tax: tax, disc: disc, total: sub + tax - disc, cur: ci.sym, dec: ci.dec };
}
function renderBill(prefix){
  var b = billCalc(prefix);
  var rows = b.items.map(function(i){
    return "<tr><td>" + escapeHtml(i.name) + "</td><td class='n'>" + i.qty + "</td><td class='n'>" + b.cur + fmtAmt(i.rate, b.dec) + "</td><td class='n'>" + b.cur + fmtAmt(i.amt, b.dec) + "</td></tr>";
  }).join("");
  var h = "<table class='inv'><tr><th>Item</th><th class='n'>Qty</th><th class='n'>Rate</th><th class='n'>Amount</th></tr>" + rows
    + "<tr><td colspan='3'>Subtotal</td><td class='n'>" + b.cur + fmtAmt(b.sub, b.dec) + "</td></tr>"
    + (b.tax ? "<tr><td colspan='3'>" + (b.taxName ? escapeHtml(b.taxName) : "Tax (" + b.taxPct + "%)") + "</td><td class='n'>" + b.cur + fmtAmt(b.tax, b.dec) + "</td></tr>" : "")
    + (b.disc ? "<tr><td colspan='3'>Discount</td><td class='n'>−" + b.cur + fmtAmt(b.disc, b.dec) + "</td></tr>" : "")
    + "<tr><td colspan='3'><b>Total</b></td><td class='n'><b>" + b.cur + fmtAmt(b.total, b.dec) + "</b></td></tr></table>";
  el(prefix + "Preview").innerHTML = h;
}
["inv", "q"].forEach(function(p){
  if (!el(p + "Items")) return;
  ["Items", "Tax", "Currency"].concat(p === "inv" ? ["Discount"] : []).forEach(function(f){ both(p + f, function(){ renderBill(p); }); });
  renderBill(p);
});
["invTaxType", "invTaxRate"].forEach(function(id){ both(id, function(){ renderBill("inv"); }); });
function billPdf(prefix, title){
  var st = el(prefix + "Status");
  st.textContent = "PDF library is loading…";
  loadJsPdf().then(function(jspdf){
    var b = billCalc(prefix);
    var doc = new jspdf.jsPDF(), y = 20;
    doc.setFontSize(20); doc.text(title, 14, y); y += 10;
    doc.setFontSize(11);
    doc.text(el(prefix + "Seller").value || "Seller", 14, y); y += 6;
    if (prefix === "inv"){ doc.text("Invoice No: " + (el("invNum").value || ""), 14, y); y += 6; }
    if (prefix === "q" && el("qValid").value){ doc.text("Valid until: " + el("qValid").value, 14, y); y += 6; }
    doc.text("Date: " + new Date().toISOString().slice(0, 10), 14, y); y += 8;
    doc.text("Bill To: " + (el(prefix + "Client").value || "Client"), 14, y); y += 10;
    doc.setFontSize(10);
    b.items.forEach(function(i){
      if (y > 280){ doc.addPage(); y = 20; }
      doc.text(i.name.slice(0, 42), 14, y);
      doc.text(String(i.qty), 118, y);
      doc.text(b.cur + fmtAmt(i.rate, b.dec), 140, y);
      doc.text(b.cur + fmtAmt(i.amt, b.dec), 172, y);
      y += 6;
    });
    y += 4; doc.setFontSize(11);
    doc.text("Subtotal: " + b.cur + fmtAmt(b.sub, b.dec), 140, y); y += 6;
    if (b.tax){ doc.text((b.taxName ? b.taxName : "Tax (" + b.taxPct + "%)") + ": " + b.cur + fmtAmt(b.tax, b.dec), 140, y); y += 6; }
    if (b.disc){ doc.text("Discount: -" + b.cur + fmtAmt(b.disc, b.dec), 140, y); y += 6; }
    doc.setFontSize(13); doc.text("Total: " + b.cur + fmtAmt(b.total, b.dec), 140, y);
    doc.save(prefix === "inv" ? "invoice.pdf" : "quotation.pdf");
    st.textContent = "✔ PDF has been downloaded.";
  }).catch(function(){ st.textContent = "The PDF library could not load — check your internet connection."; });
}
on("invPdf", "click", function(){ billPdf("inv", "INVOICE"); });
on("qPdf", "click", function(){ billPdf("q", "QUOTATION"); });

/* ---------- Batch 1: Image Compressor ---------- */
on("icQuality", "input", function(){ el("icQualityVal").textContent = this.value; });
on("icBtn", "click", function(){
  var st = el("icStatus"), f = el("icFile").files[0];
  if (!f){ st.textContent = "Please select an image first."; return; }
  loadImageFile(f).then(function(r){
    var img = r.img, c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    var ctx = c.getContext("2d"), format = el("icFormat").value;
    if (format === "image/jpeg"){ ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(img, 0, 0);
    c.toBlob(function(b){
      var pv = el("icPreview"); pv.src = URL.createObjectURL(b); pv.style.display = "block";
      saveBlob(b, format === "image/webp" ? "compressed.webp" : "compressed.jpg");
      st.textContent = "✔ Before: " + humanSize(f.size) + " → " + ((window.__curLang==="ur-roman") ? "Ab: " : "After: ") + humanSize(b.size) + " (" + Math.max(0, Math.round((1 - b.size / f.size) * 100)) + ((window.__curLang==="ur-roman") ? "% kam)" : "% smaller)");
    }, format, num("icQuality") / 100);
  }).catch(function(){ st.textContent = "The image could not be loaded."; });
});

/* ---------- Batch 1: PDF Compressor ---------- */
on("pcBtn", "click", function(){
  var st = el("pcStatus"), f = el("pcFile").files[0];
  if (!f){ st.textContent = "Please select a PDF first."; return; }
  st.textContent = "PDF library is loading…";
  loadPdfLib().then(function(P){
    return f.arrayBuffer()
      .then(function(buf){ return P.PDFDocument.load(buf, { ignoreEncryption: true }); })
      .then(function(doc){ return doc.save({ useObjectStreams: true }); })
      .then(function(bytes){
        saveBlob(new Blob([bytes], { type: "application/pdf" }), "compressed.pdf");
        var diff = Math.round((1 - bytes.length / f.size) * 100);
        st.textContent = "✔ Before: " + humanSize(f.size) + " → " + ((window.__curLang==="ur-roman") ? "Ab: " : "After: ") + humanSize(bytes.length) + (diff > 0 ? " (" + diff + ((window.__curLang==="ur-roman") ? "% kam)" : "% smaller)") : ((window.__curLang==="ur-roman") ? " — is PDF mein mazeed compression ki gunjaish nahi thi." : " — this PDF had no room for further compression."));
      });
  }).catch(function(){ st.textContent = "This PDF could not be processed (it may be password-protected)."; });
});

/* ---------- Batch 2: Image Resizer ---------- */
var irNat = null;
on("irFile", "change", function(){
  var f = this.files[0]; if (!f) return;
  loadImageFile(f).then(function(r){
    irNat = { w: r.img.naturalWidth, h: r.img.naturalHeight };
    el("irWidth").value = irNat.w; el("irHeight").value = irNat.h;
    el("irStatus").textContent = "Original size: " + irNat.w + " × " + irNat.h;
  });
});
on("irWidth", "input", function(){ if (irNat && el("irLock").value === "on") el("irHeight").value = Math.max(1, Math.round(num("irWidth") * irNat.h / irNat.w)); });
on("irHeight", "input", function(){ if (irNat && el("irLock").value === "on") el("irWidth").value = Math.max(1, Math.round(num("irHeight") * irNat.w / irNat.h)); });
on("irBtn", "click", function(){
  var st = el("irStatus"), f = el("irFile").files[0];
  if (!f){ st.textContent = "Please select an image first."; return; }
  loadImageFile(f).then(function(r){
    var w = Math.max(1, Math.round(num("irWidth"))), h = Math.max(1, Math.round(num("irHeight")));
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    var ctx = c.getContext("2d"), format = el("irFormat").value;
    if (format === "image/jpeg"){ ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); }
    ctx.drawImage(r.img, 0, 0, w, h);
    c.toBlob(function(b){
      var pv = el("irPreview"); pv.src = URL.createObjectURL(b); pv.style.display = "block";
      saveBlob(b, "resized-" + w + "x" + h + "." + (format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg"));
      st.textContent = "✔ Resized — " + w + " × " + h + ", size " + humanSize(b.size);
    }, format, 0.92);
  }).catch(function(){ st.textContent = "The image could not be loaded."; });
});

/* ---------- Batch 2: CV Builder ---------- */
function cvRender(){
  var name = el("cvName").value.trim(), title = el("cvTitle").value.trim(), contact = el("cvContact").value.trim(),
      sum = el("cvSummary").value.trim(), skills = el("cvSkills").value.trim(),
      exp = el("cvExp").value.trim(), edu = el("cvEdu").value.trim();
  if (!name && !title && !sum && !skills && !exp && !edu){ el("cvPreview").innerHTML = "<p>Enter your details above — your CV will be built here.</p>"; return; }
  function lines(t){ return t.split("\n").map(function(s){ return s.trim(); }).filter(Boolean).map(function(s){ return "<p>" + escapeHtml(s) + "</p>"; }).join(""); }
  var h = "<h4>" + escapeHtml(name || "Your Name") + "</h4>";
  if (title) h += "<p><b>" + escapeHtml(title) + "</b></p>";
  if (contact) h += "<p>" + escapeHtml(contact) + "</p>";
  if (sum) h += "<h5>Summary</h5><p>" + escapeHtml(sum) + "</p>";
  if (skills) h += "<h5>Skills</h5><p>" + escapeHtml(skills) + "</p>";
  if (exp) h += "<h5>Experience</h5>" + lines(exp);
  if (edu) h += "<h5>Education</h5>" + lines(edu);
  el("cvPreview").innerHTML = h;
}
["cvName","cvTitle","cvContact","cvSummary","cvSkills","cvExp","cvEdu"].forEach(function(id){ on(id, "input", cvRender); });
on("cvPdf", "click", function(){
  var st = el("cvStatus"); st.textContent = "PDF library is loading…";
  loadJsPdf().then(function(jspdf){
    var doc = new jspdf.jsPDF(), y = 20;
    function line(txt, size, bold){
      doc.setFontSize(size || 11); doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.splitTextToSize(txt, 180).forEach(function(w){ if (y > 285){ doc.addPage(); y = 20; } doc.text(w, 14, y); y += (size > 14 ? 8 : 6); });
    }
    line(el("cvName").value || "Your Name", 20, true);
    if (el("cvTitle").value.trim()) line(el("cvTitle").value, 12, true);
    if (el("cvContact").value.trim()) line(el("cvContact").value, 10);
    y += 4;
    [["Summary","cvSummary"],["Skills","cvSkills"],["Experience","cvExp"],["Education","cvEdu"]].forEach(function(sec){
      var v = el(sec[1]).value.trim(); if (!v) return;
      line(sec[0], 13, true);
      v.split("\n").forEach(function(l){ if (l.trim()) line(l.trim(), 11); });
      y += 3;
    });
    doc.save("cv.pdf");
    st.textContent = "✔ CV PDF has been downloaded.";
  }).catch(function(){ st.textContent = "The PDF library could not load — check your internet connection."; });
});

/* ---------- Batch 2: Word Counter ---------- */
function wc(){
  var t = el("wcText").value;
  var words = t.trim() ? t.trim().split(/\s+/).length : 0;
  el("wcWords").textContent = words;
  el("wcChars").textContent = t.length;
  el("wcCharsNS").textContent = t.replace(/\s/g, "").length;
  var sent = (t.match(/[.!?]+/g) || []).length;
  el("wcSent").textContent = words ? Math.max(sent, 1) : 0;
  el("wcPara").textContent = t.trim() ? t.split(/\n\s*\n/).filter(function(s){ return s.trim(); }).length : 0;
  el("wcRead").textContent = words ? (words / 200).toFixed(1) + " min" : "0 min";
}
on("wcText", "input", wc);

/* ---------- Batch 2: PDF Split ---------- */
var psBuf = null;
on("psFile", "change", function(){
  var f = this.files[0]; if (!f) return;
  el("psInfo").textContent = "PDF is loading…";
  f.arrayBuffer().then(function(buf){
    psBuf = buf;
    return loadPdfLib().then(function(P){ return P.PDFDocument.load(buf); });
  }).then(function(doc){
    el("psInfo").textContent = "Is PDF mein " + doc.getPageCount() + " pages hain.";
    el("psPages").value = "1-" + doc.getPageCount();
  }).catch(function(){ el("psInfo").textContent = "The PDF could not be loaded."; });
});
function parsePages(str, count){
  var set = {};
  str.split(",").forEach(function(part){
    part = part.trim(); if (!part) return;
    var m = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m){ var a = +m[1], b = +m[2]; for (var i = Math.min(a, b); i <= Math.max(a, b); i++) if (i >= 1 && i <= count) set[i] = true; }
    else { var n = parseInt(part, 10); if (n >= 1 && n <= count) set[n] = true; }
  });
  return Object.keys(set).map(Number).sort(function(a, b){ return a - b; });
}
on("psBtn", "click", function(){
  var st = el("psStatus");
  if (!psBuf){ st.textContent = "Please select a PDF first."; return; }
  st.textContent = (window.__curLang==="ur-roman") ? "Pages nikal rahe hain…" : "Extracting pages…";
  loadPdfLib().then(function(P){
    return P.PDFDocument.load(psBuf).then(function(src){
      var pages = parsePages(el("psPages").value, src.getPageCount());
      if (!pages.length){ st.textContent = "Enter valid page numbers (e.g. 1-3,5)."; return; }
      return P.PDFDocument.create().then(function(out){
        return out.copyPages(src, pages.map(function(p){ return p - 1; })).then(function(cps){
          cps.forEach(function(pg){ out.addPage(pg); });
          return out.save();
        });
      }).then(function(bytes){
        saveBlob(new Blob([bytes], { type: "application/pdf" }), "selected-pages.pdf");
        st.textContent = (window.__curLang==="ur-roman") ? "✔ " + pages.length + " pages ki PDF download ho gayi." : "✔ PDF with " + pages.length + " pages downloaded.";
      });
    });
  }).catch(function(){ st.textContent = "Something went wrong — please try again."; });
});

/* ---------- Batch 2: Image to PDF ---------- */
on("i2pBtn", "click", function(){
  var st = el("i2pStatus"), files = el("i2pFiles").files;
  if (!files || !files.length){ st.textContent = "Please select images first."; return; }
  st.textContent = "PDF library is loading…";
  loadPdfLib().then(function(P){
    return P.PDFDocument.create().then(function(doc){
      var chain = Promise.resolve();
      Array.prototype.forEach.call(files, function(f){
        chain = chain.then(function(){ return f.arrayBuffer(); }).then(function(buf){
          var embed = f.type === "image/png" ? doc.embedPng(buf) : doc.embedJpg(buf);
          return embed.then(function(emb){
            var page = doc.addPage([emb.width, emb.height]);
            page.drawImage(emb, { x: 0, y: 0, width: emb.width, height: emb.height });
          }).catch(function(){
            return loadImageFile(f).then(function(r){
              var c = document.createElement("canvas");
              c.width = r.img.naturalWidth; c.height = r.img.naturalHeight;
              var ctx = c.getContext("2d"); ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(r.img, 0, 0);
              return new Promise(function(res){
                c.toBlob(function(b){ b.arrayBuffer().then(function(ab){
                  doc.embedJpg(ab).then(function(emb){
                    var page = doc.addPage([emb.width, emb.height]);
                    page.drawImage(emb, { x: 0, y: 0, width: emb.width, height: emb.height });
                    res();
                  });
                }); }, "image/jpeg", 0.92);
              });
            });
          });
        });
      });
      return chain.then(function(){ return doc.save(); });
    });
  }).then(function(bytes){
    saveBlob(new Blob([bytes], { type: "application/pdf" }), "images.pdf");
    st.textContent = (window.__curLang==="ur-roman") ? "✔ PDF ready — " + files.length + " images shamil hain." : "✔ PDF ready — " + files.length + " images included.";
  }).catch(function(){ st.textContent = "Something went wrong — please try again."; });
});

/* ---------- Batch 3: Password Generator ---------- */
function genPw(){
  var len = Math.max(8, Math.min(40, Math.round(num("pwLen")) || 16));
  var sets = "abcdefghjkmnpqrstuvwxyz";
  if (el("pwUpper").value === "on") sets += "ABCDEFGHJKMNPQRSTUVWXYZ";
  if (el("pwNum").value === "on") sets += "23456789";
  if (el("pwSym").value === "on") sets += "!@#$%^&*()-_=+";
  var arr = new Uint32Array(len); crypto.getRandomValues(arr);
  var pw = ""; for (var i = 0; i < len; i++) pw += sets[arr[i] % sets.length];
  el("pwOut").textContent = pw;
  var score = 0;
  if (len >= 12) score++; if (len >= 16) score++;
  if (el("pwUpper").value === "on") score++;
  if (el("pwNum").value === "on") score++;
  if (el("pwSym").value === "on") score++;
  el("pwStrength").textContent = (window.__curLang==="ur-roman") ? "Mazbooti: " + (score >= 5 ? "Bohat mazboot" : score >= 3 ? "Mazboot" : "OK") : "Strength: " + (score >= 5 ? "Very strong" : score >= 3 ? "Strong" : "OK");
}
on("pwLen", "input", function(){ el("pwLenVal").textContent = this.value; genPw(); });
["pwUpper", "pwNum", "pwSym"].forEach(function(id){ on(id, "change", genPw); });
on("pwBtn", "click", genPw);
on("pwCopy", "click", function(){ if (navigator.clipboard) navigator.clipboard.writeText(el("pwOut").textContent); el("pwStrength").textContent = "✔ Copied!"; });
if (el("pwOut")) genPw();

/* ---------- Batch 3: JPG/PNG Converter ---------- */
on("jcBtn", "click", function(){
  var st = el("jcStatus"), f = el("jcFile").files[0];
  if (!f){ st.textContent = "Please select an image first."; return; }
  loadImageFile(f).then(function(r){
    var img = r.img, c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    var ctx = c.getContext("2d"), format = el("jcFormat").value;
    if (format === "image/jpeg"){ ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(img, 0, 0);
    c.toBlob(function(b){
      var pv = el("jcPreview"); pv.src = URL.createObjectURL(b); pv.style.display = "block";
      saveBlob(b, "converted." + (format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg"));
      st.textContent = "✔ Converted — size " + humanSize(b.size);
    }, format, 0.95);
  }).catch(function(){ st.textContent = "The image could not be loaded."; });
});

/* ---------- Batch 3: Age Calculator ---------- */
function calcAge(){
  var v = el("ageDob").value; if (!v) return;
  var dob = new Date(v + "T00:00:00"), now = new Date();
  if (dob > now){ el("ageOut").textContent = "This date is in the future"; return; }
  var y = now.getFullYear() - dob.getFullYear(), m = now.getMonth() - dob.getMonth(), d = now.getDate() - dob.getDate();
  if (d < 0){ m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (m < 0){ y--; m += 12; }
  el("ageOut").textContent = y + " years, " + m + " months, " + d + " din";
  el("ageDays").textContent = Math.floor((now - dob) / 864e5).toLocaleString() + " din";
  var next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  el("ageNext").textContent = next.toLocaleDateString("en-GB") + " (" + Math.ceil((next - now) / 864e5) + " din baad)";
}
both("ageDob", calcAge);

/* ---------- Batch 3: PDF to Image ---------- */
on("p2iBtn", "click", function(){
  var st = el("p2iStatus"), f = el("p2iFile").files[0], list = el("p2iList");
  list.innerHTML = "";
  if (!f){ st.textContent = "Please select a PDF first."; return; }
  st.textContent = "PDF engine is loading…";
  loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js").then(function(){
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    return f.arrayBuffer();
  }).then(function(buf){
    return window.pdfjsLib.getDocument({ data: buf }).promise;
  }).then(function(pdf){
    st.textContent = pdf.numPages + " pages found — images are being created…";
    var chain = Promise.resolve();
    for (var p = 1; p <= pdf.numPages; p++){ (function(p){
      chain = chain.then(function(){ return pdf.getPage(p); }).then(function(page){
        var vp = page.getViewport({ scale: 2 });
        var c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height;
        return page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise.then(function(){
          return new Promise(function(res){
            c.toBlob(function(b){
              var a = document.createElement("a");
              a.href = URL.createObjectURL(b); a.download = "page-" + p + ".png";
              a.textContent = "⬇ Page " + p + " PNG download";
              list.appendChild(a); res();
            }, "image/png");
          });
        });
      });
    })(p); }
    return chain;
  }).then(function(){
    st.textContent = "✔ Done — download each page image above.";
  }).catch(function(){ st.textContent = "The PDF engine could not be loaded — check your internet connection and try again."; });
});
})();

;

(function(){
"use strict";
function el(id){ return document.getElementById(id); }
function num(id){ var n = el(id); var v = n ? parseFloat(n.value) : NaN; return isNaN(v) ? 0 : v; }
function on(id, ev, fn){ var n = el(id); if (n) n.addEventListener(ev, fn); }
function both(id, fn){ on(id, "input", fn); on(id, "change", fn); }
function saveBlob(blob, name){ var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function humanSize(b){ if (b < 1024) return b + " B"; if (b < 1048576) return (b/1024).toFixed(1) + " KB"; return (b/1048576).toFixed(2) + " MB"; }
function loadImageFile(file){ return new Promise(function(res, rej){ var url = URL.createObjectURL(file); var img = new Image(); img.onload = function(){ res({ img: img, url: url }); }; img.onerror = rej; img.src = url; }); }
function removeBgCanvas(img, tol){
  var w = img.naturalWidth, h = img.naturalHeight, max = 1600;
  var sc = Math.min(1, max / Math.max(w, h));
  var cw = Math.max(2, Math.round(w * sc)), ch = Math.max(2, Math.round(h * sc));
  var c = document.createElement("canvas"); c.width = cw; c.height = ch;
  var ctx = c.getContext("2d"); ctx.drawImage(img, 0, 0, cw, ch);
  var imgd = ctx.getImageData(0, 0, cw, ch), px = imgd.data;
  function pxAt(x, y){ var i = (y * cw + x) * 4; return [px[i], px[i+1], px[i+2]]; }
  var cs = [pxAt(0,0), pxAt(cw-1,0), pxAt(0,ch-1), pxAt(cw-1,ch-1)], br = 0, bg = 0, bb = 0;
  cs.forEach(function(cc){ br += cc[0]/4; bg += cc[1]/4; bb += cc[2]/4; });
  var feather = 20;
  for (var i = 0; i < px.length; i += 4){
    var dr = px[i]-br, dg = px[i+1]-bg, db = px[i+2]-bb;
    var d = Math.sqrt(dr*dr + dg*dg + db*db);
    if (d < tol) px[i+3] = 0;
    else if (d < tol + feather) px[i+3] = Math.round(255 * (d - tol) / feather);
  }
  ctx.putImageData(imgd, 0, 0);
  return c;
}

/* ---------- Pakistan: Bijli Bill — NEPRA tariff S.R.O. 279(I)/2026, effective 1 Jan 2026 ----------
   Non-protected: jis slab mein kul units aate hain, us slab ka rate POORE units par lagta hai.
   Protected: "benefit of one previous slab" — pehle 100 units Rs 10.54 par, baqi 101–200 Rs 13.01 par
   (S.R.O. 279(I)/2026, Annex A-1). Lifeline: 50 tak Rs 3.95, 51–100 Rs 7.74 (flat, koi previous-slab benefit nahi).
   GST 18% sirf non-protected par (energy + fixed + duty par); protected / lifeline exempt.
   FPA aur QTA variable hain — hardcode nahi kiye, total mein shamil nahi. */
var BJ_NONPROT = [[100,22.44,275],[200,28.91,300],[300,33.10,350],[400,36.46,400],[500,38.95,500],[600,40.22,675],[700,41.85,675],[Infinity,47.20,675]];
function bjNonProt(units){
  for (var i = 0; i < BJ_NONPROT.length; i++){ if (units <= BJ_NONPROT[i][0]) return { rate: BJ_NONPROT[i][1], fixed: BJ_NONPROT[i][2] }; }
  return { rate: 47.20, fixed: 675 };
}
function bijli(){
  var units = Math.max(0, num("bjUnits")), load = Math.max(0, num("bjLoad"));
  var type = el("bjType").value, rate = 0, fixedPerKw = 0, catLabel = "", gstApplies = false, shifted = "", energy = 0, energySplit = "";
  if (type === "lifeline" && units <= 100){
    rate = units <= 50 ? 3.95 : 7.74; catLabel = "Lifeline";
    energy = units * rate;
  } else if ((type === "protected" || type === "lifeline") && units <= 200){
    if (type === "lifeline") shifted = "Over 100 units, Lifeline ends — the Protected rate has been applied. ";
    fixedPerKw = units <= 100 ? 200 : 300; catLabel = "Protected";
    if (units <= 100){ rate = 10.54; energy = units * 10.54; }
    else { rate = 13.01; energy = 100 * 10.54 + (units - 100) * 13.01; energySplit = "100 × Rs 10.54 + " + (units - 100) + " × Rs 13.01"; }
  } else {
    if (type !== "unprotected") shifted = "Above 200 units, Protected/Lifeline status ends — the Non-protected rate has been applied. ";
    var np = bjNonProt(units); rate = np.rate; fixedPerKw = np.fixed; catLabel = "Non-protected"; gstApplies = true;
    energy = units * rate;
  }
  var fixed = fixedPerKw * load;
  var duty = energy * 0.015;
  var gst = gstApplies ? (energy + fixed + duty) * 0.18 : 0;
    var total = energy + fixed + duty + gst;
  el("bjBreak").innerHTML =
      (energySplit
        ? "<div class='line'><span>Energy charges — " + energySplit + " (" + catLabel + ")</span><b>Rs " + Math.round(energy).toLocaleString() + "</b></div>"
        : "<div class='line'><span>Energy charges — " + units + " units × Rs " + rate + " (" + catLabel + ")</span><b>Rs " + Math.round(energy).toLocaleString() + "</b></div>")
    + "<div class='line'><span>Fixed charges — Rs " + fixedPerKw + "/kW × " + load + " kW</span><b>Rs " + Math.round(fixed).toLocaleString() + "</b></div>"
    + (shifted ? "<div class='line'><span>" + shifted + "</span><b></b></div>" : "");
  el("bjGst").textContent = gstApplies ? "Rs " + Math.round(gst).toLocaleString() : "Rs 0 (protected / lifeline exempt)";
  el("bjDuty").textContent = "Rs " + Math.round(duty).toLocaleString();
  el("bjOut").textContent = "Andaza Bill: Rs " + Math.round(total).toLocaleString() + " (FPA / QTA ke baghair — variable)";
}
["bjUnits", "bjType", "bjLoad"].forEach(function(id){ both(id, bijli); });
try { bijli(); } catch (e) {}

/* ---------- Pakistan: PTA Mobile Tax — value-based DIRBS slabs, S.R.O. 1064(I)/2026 ----------
   Tax = Regulatory Duty (fixed, C&F slab) + Sales Tax (18% up to $500, 25% above)
       + Mobile Handset Levy (fixed) + Withholding Tax (sirf CNIC; non-filer 2x).
   Sales Tax ki base = C&F value (PKR) + Regulatory Duty (Sales Tax Act 1990, Ninth Schedule —
   import par sales tax customs value + duties par lagta hai; smartphones par customs duty 0 hai).
   Sab figures estimates hain — DIRBS PSID is final. */
var PTA_SLABS = [
  { max: 30,       label: "$30 tak",        rd: 240,   levy: 100,   wht: 100 },
  { max: 100,      label: "$30 – $100",     rd: 2400,  levy: 200,   wht: 100 },
  { max: 200,      label: "$100 – $200",    rd: 6000,  levy: 200,   wht: 100 },
  { max: 350,      label: "$200 – $350",    rd: 8800,  levy: 1800,  wht: 970 },
  { max: 500,      label: "$350 – $500",    rd: 12000, levy: 4000,  wht: 5000 },
  { max: 700,      label: "$500 – $700",    rd: 17600, levy: 8000,  wht: 11500 },
  { max: Infinity, label: "Over $700",  rd: 17600, levy: 16000, wht: 11500 }
];
function pta(){
  var usd = Math.max(1, num("ptaPrice")), rate = num("ptaRate") || 276.27, pkr = usd * rate;
  var slab = PTA_SLABS.filter(function(s){ return usd <= s.max; })[0];
  var mode = el("ptaId").value;
  var stPct = usd <= 500 ? 18 : 25;
  var st = (pkr + slab.rd) * stPct / 100;
  var wht = mode === "passport" ? 0 : (mode === "cnic-nonfiler" ? slab.wht * 2 : slab.wht);
  var tax = slab.rd + st + slab.levy + wht;
  function rs(v){ return "Rs " + Math.round(v).toLocaleString(); }
  el("ptaOut").textContent = "Andaza Tax (estimate): " + rs(tax);
  el("ptaPkr").textContent = rs(pkr);
  el("ptaSlab").textContent = slab.label + (mode === "passport" ? " · Passport" : mode === "cnic-nonfiler" ? " · CNIC Non-filer" : " · CNIC Filer");
  el("ptaRd").textContent = rs(slab.rd);
  el("ptaSt").textContent = rs(st) + " (" + stPct + "% of value + duty)";
  el("ptaLevy").textContent = rs(slab.levy);
  el("ptaWht").textContent = mode === "passport" ? "Rs 0 (does not apply to a passport)" : rs(wht);
}
["ptaPrice", "ptaRate", "ptaId"].forEach(function(id){ both(id, pta); });
try { pta(); } catch (e) {}

/* ---------- Pakistan: Product Photo Kit ---------- */
var pkBlob = null;
on("pkBtn", "click", function(){
  var st = el("pkStatus"), f = el("pkFile").files[0];
  if (!f){ st.textContent = "Please select a product photo first."; return; }
  st.textContent = "Your photo is being prepared…";
  loadImageFile(f).then(function(r){
    var cleaned = removeBgCanvas(r.img, 60);
    var out = document.createElement("canvas"); out.width = 800; out.height = 800;
    var ctx = out.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 800, 800);
    var sc = Math.min(760 / cleaned.width, 760 / cleaned.height);
    var w = cleaned.width * sc, h = cleaned.height * sc;
    ctx.drawImage(cleaned, (800 - w) / 2, (800 - h) / 2, w, h);
    out.toBlob(function(b){
      pkBlob = b;
      var pv = el("pkPreview"); pv.src = URL.createObjectURL(b); pv.style.display = "block";
      el("pkDownload").style.display = "";
      st.textContent = "✔ Photo is ready — 800×800, size " + humanSize(b.size) + ".";
    }, "image/jpeg", 0.88);
  }).catch(function(){ st.textContent = "The photo could not be loaded."; });
});
on("pkDownload", "click", function(){ if (pkBlob) saveBlob(pkBlob, "product-800x800.jpg"); });

/* ---------- Pakistan: Roman Urdu -> Urdu Script ---------- */
var RU_DICT = {"mera":"میرا","meri":"میری","mere":"میرے","mein":"میں","mai":"میں","main":"میں","is":"ہے","hain":"ہیں","tha":"تھا","thi":"تھی","ka":"کا","ki":"کی","ke":"کے","ko":"کو","se":"سے","ne":"نے","par":"پر","pe":"پر","and":"اور","ya":"یا","you":"آپ","tum":"تم","hum":"ہم","ye":"یہ","yeh":"یہ","wo":"وہ","woh":"وہ","kya":"کیا","not":"نہیں","nahin":"نہیں","also":"بھی","hi":"ہی","to":"تو","toh":"تو","kab":"کب","kyun":"کیوں","kahan":"کہاں","kaise":"کیسے","kon":"کون","kaun":"کون","name":"نام","usama":"اسامہ","chakwal":"چکوال","rehta":"رہتا","rehti":"رہتی","hoon":"ہوں","hun":"ہوں","ho":"ہو","home":"گھر","work":"کام","kar":"کر","was":"رہا","was":"رہی","rahe":"رہے","karo":"کرو","bahut":"بہت","bohat":"بہت","acha":"اچھا","achha":"اچھا","fine":"ٹھیک","shukriya":"شکریہ","aaj":"آج","kal":"کل","ab":"اب","then":"پھر","agar":"اگر","lekin":"لیکن","magar":"مگر","is":"اس","us":"اس","in":"ان","un":"ان","ek":"ایک","do":"دو","teen":"تین","log":"لوگ","paise":"پیسے","paisa":"پیسہ","shop":"دکان","school":"اسکول","mohabbat":"محبت","zindagi":"زندگی","duniya":"دنیا","time":"وقت","din":"دن","raat":"رات","morning":"صبح","evening":"شام","khana":"کھانا","pani":"پانی","sheher":"شہر","shahar":"شہر","country":"ملک","pakistan":"پاکستان","allah":"اللہ","namaz":"نماز","kitab":"کتاب","kitaab":"کتاب","dost":"دوست","bhai":"بھائی","behen":"بہن","maa":"ماں","baap":"باپ","beta":"بیٹا","beti":"بیٹی","aadmi":"آدمی","aurat":"عورت","larka":"لڑکا","larki":"لڑکی","mobile":"موبائل","phone":"فون","course":"کورس","video":"ویڈیو","jana":"جانا","aana":"آنا","dekho":"دیکھو","suno":"سنو","bolo":"بولو","likho":"لکھو","samajh":"سمجھ","batao":"بتاؤ","chahiye":"چاہیے","hoga":"ہوگا","hogi":"ہوگی","gaya":"گیا","went":"گئی","aya":"آیا","ayi":"آئی","diya":"دیا","liya":"لیا","kiya":"کیا","hua":"ہوا","hui":"ہوئی","karna":"کرنا","karne":"کرنے","hona":"ہونا","wala":"والا","wali":"والی","wale":"والے","bahir":"باہر","andar":"اندر","upar":"اوپر","neeche":"نیچے","saamne":"سامنے","peeche":"پیچھے","aage":"آگے","paas":"پاس","door":"دور","with":"ساتھ","baad":"بعد","before":"پہلے","jab":"جب","tab":"تب","jahan":"جہاں","wahan":"وہاں","here":"یہاں","idhar":"ادھر","udhar":"ادھر","aisa":"ایسا","aisi":"ایسی","jaisa":"جیسا","kaisa":"کیسا","kitna":"کتنا","kitne":"کتنے","sab":"سب","kuch":"کچھ","koi":"کوئی","har":"ہر","your":"اپنا","your":"اپنی","apne":"اپنے","uska":"اس کا","uski":"اس کی","iska":"اس کا","iski":"اس کی","unka":"ان کا","acha":"اچھا","bura":"برا","naya":"نیا","purana":"پرانا","bara":"بڑا","chota":"چھوٹا","garam":"گرم","thanda":"ٹھنڈا","tez":"تیز","aaram":"آرام","mushkil":"مشکل","aasan":"آسان","more":"زیادہ","kam":"کم","the":"تھے","hain":"ہیں","karna":"کرنا","rahe":"رہے","was":"رہا","tha":"تھا","home":"گھر","bazaar":"بازار","gaon":"گاؤں","eid":"عید","ramzan":"رمضان","khel":"کھیل","film":"فلم","seekhna":"سیکھنا","jao":"جاؤ","ao":"آؤ","parho":"پڑھو","milega":"ملے گا","hone":"ہونے","karne":"کرنے"};
function ruWord(w){
  var lw = w.toLowerCase();
  if (RU_DICT[lw]) return RU_DICT[lw];
  var map2 = {"kh":"کھ","gh":"گھ","ch":"چ","sh":"ش","th":"تھ","dh":"دھ","bh":"بھ","ph":"پھ","jh":"جھ","zh":"ژ","aa":"ا","ee":"ی","oo":"و","ai":"ے","au":"و"};
  var map1 = {"a":"ا","b":"ب","p":"پ","t":"ت","j":"ج","h":"ہ","d":"د","r":"ر","z":"ز","s":"س","f":"ف","q":"ق","k":"ک","g":"گ","l":"ل","m":"م","n":"ن","w":"و","o":"و","u":"و","i":"ی","e":"ے","y":"ی","x":"کس","v":"و","c":"ک"};
  var out = "", i = 0;
  while (i < lw.length){
    var two = lw.substr(i, 2);
    if (map2[two]){ out += map2[two]; i += 2; continue; }
    out += map1[lw[i]] || lw[i]; i++;
  }
  return out;
}
function ruConvert(){
  var txt = el("ruIn").value;
  var out = txt.split(/(\s+)/).map(function(tok){
    if (!tok || /^\s+$/.test(tok)) return tok;
    var m = tok.match(/^([A-Za-z]+)([^A-Za-z]*)$/);
    if (!m) return tok;
    return ruWord(m[1]) + m[2];
  }).join("");
  el("ruOut").textContent = out;
}
on("ruIn", "input", ruConvert);
try { ruConvert(); } catch (e) {}
on("ruCopy", "click", function(){ if (navigator.clipboard) navigator.clipboard.writeText(el("ruOut").textContent); el("ruStatus").textContent = "✔ Copied!"; });

/* ---------- UK: VAT ---------- */
function vat(){
  var amt = num("vatAmt"), rate = num("vatRate"), mode = el("vatMode").value;
  var net, tax, gross;
  if (mode === "add"){ net = amt; tax = amt * rate / 100; gross = net + tax; }
  else { gross = amt; net = rate > 0 ? amt / (1 + rate / 100) : amt; tax = gross - net; }
  el("vatNet").textContent = "£" + net.toFixed(2);
  el("vatTax").textContent = "£" + tax.toFixed(2);
  el("vatGross").textContent = "Total (inc VAT): £" + gross.toFixed(2);
}
["vatAmt", "vatRate", "vatMode"].forEach(function(id){ both(id, vat); });
try { vat(); } catch (e) {}

/* ---------- UK: Take-home pay (2026/27 bands — PA £12,570; 20% to £50,270; 40% to £125,140; 45% above; gov.uk) ---------- */
function ukPay(){
  var s = num("ukSalary");
  var pa = 12570;
  if (s > 100000) pa = Math.max(0, 12570 - (s - 100000) / 2);
  var taxable = Math.max(0, s - pa), tax = 0, prev = 0;
  [[37700, 0.20], [112570, 0.40], [Infinity, 0.45]].forEach(function(b){
    if (taxable > prev){ tax += (Math.min(taxable, b[0]) - prev) * b[1]; prev = b[0]; }
  });
  var ni = Math.max(0, Math.min(s, 50270) - 12570) * 0.08 + (s > 50270 ? (s - 50270) * 0.02 : 0);
  var net = s - tax - ni;
  el("ukTax").textContent = "£" + Math.round(tax).toLocaleString();
  el("ukNI").textContent = "£" + Math.round(ni).toLocaleString();
  el("ukNet").textContent = "£" + Math.round(net).toLocaleString();
  el("ukMonthly").textContent = "£" + Math.round(net / 12).toLocaleString() + " / month";
}
both("ukSalary", ukPay);
try { ukPay(); } catch (e) {}

/* ---------- USA: Sales tax ---------- */
function usTax(){
  var p = num("usPrice"), r = num("usRate"), t = p * r / 100;
  el("usTax").textContent = "$" + t.toFixed(2);
  el("usTotal").textContent = "Total: $" + (p + t).toFixed(2);
}
on("usState", "change", function(){ if (this.value !== "custom") el("usRate").value = this.value; usTax(); });
["usPrice", "usRate"].forEach(function(id){ both(id, usTax); });
try { usTax(); } catch (e) {}

/* ---------- USA: Tip ---------- */
function tip(){
  var b = num("tipBill"), pct = num("tipPct"), ppl = Math.max(1, num("tipPeople"));
  var t = b * pct / 100;
  el("tipAmt").textContent = "$" + t.toFixed(2);
  el("tipTotal").textContent = "$" + (b + t).toFixed(2);
  el("tipPer").textContent = "$" + ((b + t) / ppl).toFixed(2) + " per person";
}
["tipBill", "tipPct", "tipPeople"].forEach(function(id){ both(id, tip); });
try { tip(); } catch (e) {}

/* ---------- China: 个人所得税 ---------- */
function cnTaxCalc(){
  var sal = num("cnSalary"), ins = num("cnIns");
  var annualTaxable = Math.max(0, (sal - ins - 5000) * 12);
  var brackets = [[36000,0.03,0],[144000,0.10,2520],[300000,0.20,16920],[420000,0.25,31920],[660000,0.30,52920],[960000,0.35,85920],[Infinity,0.45,181920]];
  var annualTax = 0;
  for (var i = 0; i < brackets.length; i++){ if (annualTaxable <= brackets[i][0]){ annualTax = annualTaxable * brackets[i][1] - brackets[i][2]; break; } }
  var monthlyTax = annualTax / 12;
  el("cnTax").textContent = "¥" + monthlyTax.toFixed(2) + " /月";
  el("cnNet").textContent = "税后月收入：¥" + (sal - ins - monthlyTax).toFixed(2);
}
["cnSalary", "cnIns"].forEach(function(id){ both(id, cnTaxCalc); });
try { cnTaxCalc(); } catch (e) {}

/* ---------- China: 房贷 ---------- */
function cnMort(){
  var P = num("cnLoan") * 10000, years = Math.max(1, num("cnYears")), rate = num("cnRate") / 100;
  var n = years * 12, r = rate / 12, m;
  if (r === 0) m = P / n; else { var f = Math.pow(1 + r, n); m = P * r * f / (f - 1); }
  el("cnMonthly").textContent = "每月还款：¥" + m.toFixed(2);
  el("cnInterest").textContent = "¥" + Math.round(m * n - P).toLocaleString() + " 元";
  el("cnTotal").textContent = "¥" + Math.round(m * n).toLocaleString() + " 元";
}
["cnLoan", "cnYears", "cnRate"].forEach(function(id){ both(id, cnMort); });
try { cnMort(); } catch (e) {}

/* ---------- Japan: 消費税 ---------- */
function jpTax(){
  var amt = num("jpAmt"), rate = num("jpRate"), mode = el("jpMode").value;
  var ex, tax, inc;
  if (mode === "ex"){ ex = amt; tax = Math.floor(amt * rate / 100); inc = ex + tax; }
  else { inc = amt; ex = Math.round(amt / (1 + rate / 100)); tax = inc - ex; }
  el("jpEx").textContent = "¥" + ex.toLocaleString();
  el("jpTaxAmt").textContent = "¥" + tax.toLocaleString();
  el("jpInc").textContent = "税込価格：¥" + inc.toLocaleString();
}
["jpAmt", "jpRate", "jpMode"].forEach(function(id){ both(id, jpTax); });
try { jpTax(); } catch (e) {}

/* ---------- Japan: 手取り給与 (estimate) ---------- */
function jpSal(){
  var g = num("jpSalary");
  var health = g * 0.05, pension = g * 0.0915, emp = g * 0.006;
  var annual = g * 12;
  function empDed(a){ if (a <= 1625000) return 550000; if (a <= 1800000) return a * 0.4 - 100000; if (a <= 3600000) return a * 0.3 + 80000; if (a <= 6600000) return a * 0.2 + 440000; if (a <= 8500000) return a * 0.1 + 1100000; return 1950000; }
  var taxable = Math.max(0, annual - empDed(annual) - 480000 - (health + pension + emp) * 12);
  var brackets = [[1950000,0.05,0],[3300000,0.10,97500],[6950000,0.20,427500],[9000000,0.23,636000],[18000000,0.33,1536000],[40000000,0.40,2796000],[Infinity,0.45,4796000]];
  var itax = 0;
  for (var i = 0; i < brackets.length; i++){ if (taxable <= brackets[i][0]){ itax = taxable * brackets[i][1] - brackets[i][2]; break; } }
  var ded = health + pension + emp + itax / 12 + taxable * 0.10 / 12;
  el("jpDed").textContent = "¥" + Math.round(ded).toLocaleString() + " /月";
  el("jpNet").textContent = "手取り：¥" + Math.round(g - ded).toLocaleString() + " /月";
}
both("jpSalary", jpSal);
try { jpSal(); } catch (e) {}
})();

;

(function(){
  "use strict";
  var lang = window.__detectLang ? window.__detectLang() : "en";
  try {
    var qLang = new URLSearchParams(location.search).get("lang");
    if (["en","ur","ur-roman","ar","ja","zh","es","fr","de","tr"].indexOf(qLang) > -1) lang = qLang;
  } catch (e) {}
  if (window.__applyLang) window.__applyLang(lang);
})();

;

/* ===== Business Software — Live Demos (sab state sirf is session ki memory mein) ===== */
(function(){
  "use strict";
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  /* Software demos ki currency — PKR · USD · GBP toggle (F18).
     Rates wahi fixed jo site ke Currency Converter ke hain (PKRper):
     1 USD = PKR 276.27 · 1 GBP = PKR 359.88 (interbank, 10 Dec 2026). Saari demo prices isi rs() se banti hain. */
  var SW_CUR = "PKR";
  var SW_RATES = { PKR:1, USD:276.27, GBP:359.88 };
  var SW_SYM = { PKR:"Rs ", USD:"$", GBP:"£" };
  function rs(n){
    var v = Number(n || 0) / SW_RATES[SW_CUR];
    if (SW_CUR === "PKR") return "Rs " + Math.round(v).toLocaleString("en-US");
    return SW_SYM[SW_CUR] + v.toLocaleString("en-US", { minimumFractionDigits:2, maximumFractionDigits:2 });
  }
  function applyPkrLabels(){
    var els = document.querySelectorAll("[data-pkr]");
    for (var i = 0; i < els.length; i++){
      var e = els[i];
      e.textContent = (e.getAttribute("data-before") || "") + rs(parseFloat(e.getAttribute("data-pkr")) || 0) + (e.getAttribute("data-after") || "");
    }
  }
  function todayStr(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
  function splitVal(v){ var p = String(v || "").split("|"); return { name: p[0], price: parseFloat(p[1]) || 0 }; }

  /* ---------- SalonBook ---------- */
  var sb = [
    { token:"S-01", name:"Imran Shahid", service:"Haircut", price:500, barber:"Ali", time:"10:00 AM", phone:"0300 1112233", status:"done" },
    { token:"S-02", name:"Danish Ali", service:"Haircut + Beard", price:700, barber:"Usman", time:"11:00 AM", phone:"0321 4455667", status:"chair" },
    { token:"S-03", name:"Fahad Mehmood", service:"Beard Trim", price:300, barber:"Bilal", time:"12:00 PM", phone:"0333 7788990", status:"waiting" }
  ];
  var sbNext = 4;
  function sbRender(){
    var list = $("sbList"); if (!list) return;
    if (!sb.length) list.innerHTML = '<p class="demo-empty">No bookings yet — create your first booking using the form on the left to try it out.</p>';
    else list.innerHTML = sb.map(function(b, i){
      var st = b.status === "waiting" ? '<span class="st st-wait">Waiting</span>' : b.status === "chair" ? '<span class="st st-live">In Chair</span>' : '<span class="st st-done">Done</span>';
      var btn = b.status === "waiting" ? '<button type="button" class="mini" data-sb="' + i + '" data-to="chair">Chair Par Bithayein</button>' : b.status === "chair" ? '<button type="button" class="mini" data-sb="' + i + '" data-to="done">Mark as Done</button>' : "";
      return '<div class="demo-item"><span class="tok">' + esc(b.token) + '</span><div class="grow"><b>' + esc(b.name) + '</b><small>' + esc(b.service) + ' · ' + esc(b.barber) + ' · ' + esc(b.time) + ' · ' + rs(b.price) + (b.phone ? ' · ' + esc(b.phone) : '') + '</small></div>' + st + btn + '</div>';
    }).join("");
    var done = sb.filter(function(b){ return b.status === "done"; });
    $("sbTotal").textContent = rs(done.reduce(function(a,b){ return a + b.price; }, 0));
    $("sbStatTotal").textContent = sb.length;
    $("sbStatWait").textContent = sb.filter(function(b){ return b.status === "waiting"; }).length;
    $("sbStatChair").textContent = sb.filter(function(b){ return b.status === "chair"; }).length;
    $("sbStatDone").textContent = done.length;
  }
  if ($("sbDate")) $("sbDate").value = todayStr();
  if ($("sbAdd")) $("sbAdd").addEventListener("click", function(){
    var name = ($("sbName").value || "").trim() || "Walk-in Customer";
    var sv = splitVal($("sbService").value);
    var phone = ($("sbPhone").value || "").trim();
    var b = { token:"S-" + String(sbNext++).padStart(2,"0"), name:name, service:sv.name, price:sv.price, barber:$("sbBarber").value, time:$("sbTime").value, phone:phone, status:"waiting" };
    sb.push(b); sbRender();
    $("sbMsg").textContent = "✓ Booking confirmed! " + name + " token is " + b.token +  + ((window.__curLang==="ur-roman") ? " — " + b.time + " par number aayega." : " — your turn comes at " + b.time + ".") + (phone ? " Phone " + phone + " saved with the booking." : "");
  });
  if ($("sbList")) $("sbList").addEventListener("click", function(e){
    var btn = e.target.closest ? e.target.closest("[data-sb]") : null; if (!btn) return;
    var b = sb[parseInt(btn.getAttribute("data-sb"), 10)]; if (b) b.status = btn.getAttribute("data-to");
    sbRender();
  });
  sbRender();

  /* ---------- RestoFlow ---------- */
  var rf = [
    { id:"ORD-01", table:"Table 2", item:"Chicken Karahi (Half)", qty:1, price:1450, status:"new" },
    { id:"ORD-02", table:"Table 1", item:"Chicken Biryani", qty:2, price:350, status:"ready" }
  ];
  var rfNext = 3;
  function rfTaxRate(){
    var r = parseFloat($("rfTax") ? $("rfTax").value : 5);
    return isNaN(r) || r < 0 ? 5 : r;
  }
  function rfIsOut(o){ return o.table === "Takeaway" || o.table === "Delivery"; }
  function rfFinal(o){ return rfIsOut(o) ? "delivered" : "served"; }
  function rfBill(o){
    var sub = o.price * o.qty;
    var tax = Math.round(sub * rfTaxRate() / 100);
    return { sub:sub, tax:tax, total:sub + tax };
  }
  function rfRender(){
    var list = $("rfList"); if (!list) return;
    var rate = rfTaxRate();
    if ($("rfTaxLabel")) $("rfTaxLabel").textContent = rate;
    if (!rf.length) list.innerHTML = '<p class="demo-empty">No orders yet — send an order to the kitchen using the form on the left.</p>';
    else list.innerHTML = rf.map(function(o, i){
      var st = o.status === "new" ? '<span class="st st-wait">New</span>' : o.status === "preparing" ? '<span class="st st-live">Preparing</span>' : o.status === "ready" ? '<span class="st st-live">Ready</span>' : o.status === "delivered" ? '<span class="st st-done">Delivered</span>' : '<span class="st st-done">Served</span>';
      var btn = "";
      if (o.status === "new") btn = '<button type="button" class="mini" data-rf="' + i + '" data-to="preparing">Start Preparing</button>';
      else if (o.status === "preparing") btn = '<button type="button" class="mini" data-rf="' + i + '" data-to="ready">Ready</button>';
      else if (o.status === "ready") btn = '<button type="button" class="mini" data-rf="' + i + '" data-to="' + rfFinal(o) + '">' + ((window.__curLang==="ur-roman") ? (rfIsOut(o) ? "Deliver Karein" : "Serve Karein") : (rfIsOut(o) ? "Deliver" : "Serve")) + '</button>';
      var b = rfBill(o);
      return '<div class="demo-item"><span class="tok">' + esc(o.id) + '</span><div class="grow"><b>' + esc(o.table) + ' — ' + esc(o.item) + ' × ' + o.qty + '</b><small>Subtotal ' + rs(b.sub) + ' · Tax (' + rate + '%) ' + rs(b.tax) + ' · Total Bill: <b>' + rs(b.total) + '</b></small></div>' + st + btn + '</div>';
    }).join("");
    var closed = rf.filter(function(o){ return o.status === "served" || o.status === "delivered"; });
    var subT = closed.reduce(function(a,o){ return a + rfBill(o).sub; }, 0);
    var taxT = closed.reduce(function(a,o){ return a + rfBill(o).tax; }, 0);
    $("rfSubtotal").textContent = rs(subT);
    $("rfTaxAmt").textContent = rs(taxT);
    $("rfTotal").textContent = rs(subT + taxT);
    $("rfStatTotal").textContent = rf.length;
    $("rfStatNew").textContent = rf.filter(function(o){ return o.status === "new"; }).length;
    $("rfStatPrep").textContent = rf.filter(function(o){ return o.status === "preparing"; }).length;
    $("rfStatReady").textContent = rf.filter(function(o){ return o.status === "ready"; }).length;
    $("rfStatServed").textContent = closed.length;
    /* Daily sales report — aaj ke served / delivered orders aur un ka total */
    var rep = $("rfReport");
    if (rep) {
      var servedN = rf.filter(function(o){ return o.status === "served"; }).length;
      var delivN = rf.filter(function(o){ return o.status === "delivered"; }).length;
      rep.innerHTML =
        '<div class="rep-line"><span>Served orders (dine-in) — ' + ((window.__curLang==="ur-roman") ? 'aaj' : 'today') + '</span><b>' + servedN + '</b></div>' +
        '<div class="rep-line"><span>Delivered orders (takeaway / delivery) — ' + ((window.__curLang==="ur-roman") ? 'aaj' : 'today') + '</span><b>' + delivN + '</b></div>' +
        '<div class="rep-line"><span>Total completed orders</span><b>' + closed.length + '</b></div>' +
        '<div class="rep-line"><span>Sales — Subtotal</span><b>' + rs(subT) + '</b></div>' +
        '<div class="rep-line"><span>Sales — Tax (' + rate + '%)</span><b>' + rs(taxT) + '</b></div>' +
        '<div class="rep-line"><span><b>Total Sales — ' + ((window.__curLang==="ur-roman") ? 'aaj' : 'today') + '</b></span><b>' + rs(subT + taxT) + '</b></div>' +
        (closed.length ? '' : ((window.__curLang==="ur-roman") ? '<p class="demo-note">Abhi koi order Served / Delivered nahi hua — order ko Ready ke baad Serve / Deliver karein, report yahin bhar jayegi.</p>' : '<p class="demo-note">No order has been Served / Delivered yet — after Ready, Serve / Deliver the order and this report will fill in here.</p>'));
    }
  }
  if ($("rfAdd")) $("rfAdd").addEventListener("click", function(){
    var it = splitVal($("rfItem").value);
    var qty = Math.max(1, parseInt($("rfQty").value, 10) || 1);
    var o = { id:"ORD-" + String(rfNext++).padStart(2,"0"), table:$("rfTable").value, item:it.name, qty:qty, price:it.price, status:"new" };
    rf.push(o); rfRender();
    var b = rfBill(o);
    $("rfMsg").textContent = "✓ " + o.id + ((window.__curLang==="ur-roman") ? " kitchen display par chala gaya (status: New) — " : " sent to the kitchen display (status: New) — ") + o.table + ": " + o.item + " × " + qty + ". Bill: Subtotal " + rs(b.sub) + " + Tax " + rs(b.tax) + " = " + rs(b.total) + ".";
  });
  if ($("rfTax")) $("rfTax").addEventListener("input", rfRender);
  if ($("rfList")) $("rfList").addEventListener("click", function(e){
    var btn = e.target.closest ? e.target.closest("[data-rf]") : null; if (!btn) return;
    var o = rf[parseInt(btn.getAttribute("data-rf"), 10)]; if (o) o.status = btn.getAttribute("data-to");
    rfRender();
  });
  rfRender();

  /* ---------- RestoFlow — Table Reservations ---------- */
  var rfRes = [
    { id:"RES-01", name:"Ahmed Raza", date:todayStr(), time:"8:00 PM", table:"Table 3" }
  ];
  var rfResNext = 2;
  function rfResRender(){
    var list = $("rfResList"); if (!list) return;
    if (!rfRes.length) list.innerHTML = '<p class="demo-empty">No reservations yet — save your first reservation using the form on the left.</p>';
    else list.innerHTML = rfRes.map(function(r){
      return '<div class="demo-item"><span class="tok">' + esc(r.id) + '</span><div class="grow"><b>' + esc(r.name) + '</b><small>' + esc(r.table) + ' · ' + esc(r.date) + ' · ' + esc(r.time) + '</small></div><span class="st st-live">Reserved</span></div>';
    }).join("");
  }
  if ($("rfResDate")) $("rfResDate").value = todayStr();
  if ($("rfResAdd")) $("rfResAdd").addEventListener("click", function(){
    var name = ($("rfResName").value || "").trim() || "Walk-in Guest";
    var r = { id:"RES-" + String(rfResNext++).padStart(2,"0"), name:name, date:$("rfResDate").value || todayStr(), time:$("rfResTime").value, table:$("rfResTable").value };
    rfRes.push(r); rfResRender();
    $("rfResMsg").textContent = "✓ Reservation saved! " + name + " — " + r.table + ", " + r.date + " ko " + r.time + " par.";
  });
  rfResRender();

  /* ---------- GymDesk ---------- */
  var gd = [
    { name:"Waqas Ahmad", plan:"Monthly", fee:3000, pin:"1111", phone:"0300 9876543", joined:"2026-11-05", paid:true, checkedIn:true },
    { name:"Shahzaib Noor", plan:"Quarterly", fee:8000, pin:"2222", phone:"0321 5551234", joined:"2026-11-18", paid:true, checkedIn:false },
    { name:"Ali Hamza", plan:"Monthly", fee:3000, pin:"3333", phone:"0333 2468012", joined:"2026-12-01", paid:false, checkedIn:false }
  ];
  function gdQrText(m){ return "GYMDESK-PIN:" + m.pin; }
  function gdRender(){
    var list = $("gdList"); if (!list) return;
    if (!gd.length) list.innerHTML = '<p class="demo-empty">No members yet — add a member using the form on the left.</p>';
    else list.innerHTML = gd.map(function(m, i){
      var st = m.checkedIn ? '<span class="st st-done">Checked-In ✓</span>' : '<span class="st st-wait">Not In</span>';
      var fee = m.paid ? '<span class="st st-done">Fee Paid</span>' : '<span class="st st-due">Fee Due</span>';
      var btn = (m.paid ? "" : '<button type="button" class="mini" data-gd="' + i + '">Mark Fee as Paid</button>') + (m.checkedIn ? "" : '<button type="button" class="mini" data-gd-qr="' + i + '">QR Check-In</button>');
      return '<div class="demo-item"><span class="tok">PIN ' + esc(m.pin) + '</span><span class="gd-qr" data-gd-qrbox="' + esc(gdQrText(m)) + '" title="Member QR — PIN ' + esc(m.pin) + '"></span><div class="grow"><b>' + esc(m.name) + '</b><small>' + esc(m.plan) + ' · ' + rs(m.fee) + (m.phone ? '<br>📱 ' + esc(m.phone) : '') + (m.joined ? '<br>📅 Joined: ' + esc(m.joined) : '') + '</small></div>' + fee + st + btn + '</div>';
    }).join("");
    /* Har member ka QR code — us ka PIN encode hai (site wala hi QRCode library) */
    var boxes = list.querySelectorAll("[data-gd-qrbox]");
    for (var q = 0; q < boxes.length; q++){
      var box = boxes[q], txt = box.getAttribute("data-gd-qrbox");
      box.innerHTML = "";
      if (typeof QRCode !== "undefined") {
        try { new QRCode(box, { text: txt, width: 56, height: 56, correctLevel: QRCode.CorrectLevel.M }); }
        catch (err) { box.innerHTML = '<span class="qr-fallback">QR · ' + esc(txt) + '</span>'; }
      } else box.innerHTML = '<span class="qr-fallback">QR · ' + esc(txt) + '</span>';
    }
    $("gdTotal").textContent = rs(gd.filter(function(m){ return m.paid; }).reduce(function(a,m){ return a + m.fee; }, 0));
    $("gdStatMembers").textContent = gd.length;
    $("gdStatIn").textContent = gd.filter(function(m){ return m.checkedIn; }).length;
    $("gdStatPaid").textContent = gd.filter(function(m){ return m.paid; }).length;
    $("gdStatDue").textContent = gd.filter(function(m){ return !m.paid; }).length;
  }
  function gdDoCheckIn(m, via){
    if (m.checkedIn) { $("gdMsg").textContent = m.name + " is already checked in today."; return; }
    m.checkedIn = true; gdRender();
    $("gdMsg").textContent = "✓ Attendance marked! " + m.name + " — " + via + " has checked in.";
  }
  if ($("gdJoined")) $("gdJoined").value = todayStr();
  if ($("gdAdd")) $("gdAdd").addEventListener("click", function(){
    var name = ($("gdName").value || "").trim() || "New Member";
    var pl = splitVal($("gdPlan").value);
    var pin = (($("gdPin").value || "").trim() || "0000").slice(0, 4);
    if (gd.some(function(m){ return m.pin === pin; })) { $("gdMsg").textContent = "⚠ This PIN already belongs to another member — please choose a different PIN."; return; }
    var m = { name:name, plan:pl.name, fee:pl.price, pin:pin, phone:($("gdPhone").value || "").trim(), joined:$("gdJoined").value || todayStr(), paid:true, checkedIn:false };
    gd.push(m);
    gdRender();
    $("gdMsg").textContent = (window.__curLang==="ur-roman") ? "✓ " + name + " member ban gaya — check-in PIN: " + pin + ", aur us ka QR code list mein ban gaya hai. QR ya PIN se check-in try karein." : "✓ " + name + " is now a member — check-in PIN: " + pin + ", and their QR code has been added to the list. Try check-in with the QR or PIN.";
  });
  if ($("gdCheck")) $("gdCheck").addEventListener("click", function(){
    var pin = ($("gdCheckPin").value || "").trim();
    var m = gd.filter(function(x){ return x.pin === pin; })[0];
    if (!m) { $("gdMsg").textContent = "⚠ No member found for this PIN. The PIN is shown in the members list — enter that one."; return; }
    gdDoCheckIn(m, "PIN se");
  });
  if ($("gdQrCheck")) $("gdQrCheck").addEventListener("click", function(){
    var raw = ($("gdQrText").value || "").trim();
    var digits = raw.replace(/[^0-9]/g, "");
    var m = gd.filter(function(x){ return x.pin === digits; })[0];
    if (!raw) { $("gdMsg").textContent = "⚠ First scan the member's QR code, then enter / paste their code here (for example GYMDESK-PIN:1234)."; return; }
    if (!m) { $("gdMsg").textContent = "⚠ No member found for this QR code — the PIN inside the QR did not match any member."; return; }
    gdDoCheckIn(m, "QR code se");
  });
  if ($("gdList")) $("gdList").addEventListener("click", function(e){
    var qb = e.target.closest ? e.target.closest("[data-gd-qr]") : null;
    if (qb) { var qm = gd[parseInt(qb.getAttribute("data-gd-qr"), 10)]; if (qm) gdDoCheckIn(qm, "QR code se"); return; }
    var btn = e.target.closest ? e.target.closest("[data-gd]") : null; if (!btn) return;
    var m = gd[parseInt(btn.getAttribute("data-gd"), 10)]; if (m) m.paid = true;
    gdRender();
  });
  gdRender();

  /* ---------- SchoolDesk ---------- */
  var SD_SUBJECTS = ["English", "Urdu", "Math", "Science", "Islamiyat"];
  var sdToday = new Date().getDate();
  function sdSeedHist(roll, att){
    /* Is month ke guzre dinon ki hazri — monthly report ke liye tayyar record */
    var h = {};
    for (var d = 1; d < sdToday; d++) h[d] = ((d + roll) % 9 === 0) ? "A" : "P";
    if (att === "present") h[sdToday] = "P";
    else if (att === "absent") h[sdToday] = "A";
    return h;
  }
  var sd = [
    { name:"Fatima Zahra", cls:"Class 6", roll:4, fee:2500, phone:"0301 2345678", att:"present", paid:true, marks:{ English:85, Urdu:78, Math:92, Science:88, Islamiyat:95 } },
    { name:"Muhammad Ali", cls:"Class 6", roll:9, fee:2500, phone:"0321 9876543", att:"present", paid:true, marks:null },
    { name:"Zainab Bibi", cls:"Class 5", roll:2, fee:2000, phone:"0333 5551234", att:"unmarked", paid:false, marks:null }
  ];
  sd.forEach(function(s){ s.hist = sdSeedHist(s.roll, s.att); });
  function sdCounts(s){
    var p = 0, a = 0, pd = [], ad = [];
    Object.keys(s.hist).forEach(function(d){ if (s.hist[d] === "P") { p++; pd.push(d); } else if (s.hist[d] === "A") { a++; ad.push(d); } });
    return { p:p, a:a, pd:pd, ad:ad };
  }
  function sdRenderReport(){
    var rep = $("sdReport"); if (!rep) return;
    var mon = $("sdMonth");
    if (mon) mon.textContent = new Date().toLocaleDateString("en-GB", { month:"long", year:"numeric" });
    if (!sd.length) { rep.innerHTML = '<p class="demo-empty">No students yet.</p>'; return; }
    var rows = sd.map(function(s){
      var c = sdCounts(s);
      var tot = c.p + c.a;
      var pct = tot ? Math.round(c.p * 100 / tot) + "%" : "—";
      return '<tr><td><b>' + esc(s.name) + '</b><br><small>' + esc(s.cls) + ' · Roll ' + esc(s.roll) + '</small></td>' +
        '<td>' + (c.pd.length ? ((window.__curLang==="ur-roman") ? "Din " : "Day ") + c.pd.join(", ") : "—") + '</td>' +
        '<td>' + (c.ad.length ? ((window.__curLang==="ur-roman") ? "Din " : "Day ") + c.ad.join(", ") : "—") + '</td>' +
        '<td class="n"><b>' + c.p + '</b></td><td class="n"><b>' + c.a + '</b></td><td class="n">' + pct + '</td></tr>';
    }).join("");
    rep.innerHTML = '<table class="rep-table"><thead><tr><th>Student</th><th>Present Days (' + ((window.__curLang==="ur-roman") ? 'is month' : 'this month') + ')</th><th>Absent Days (' + ((window.__curLang==="ur-roman") ? 'is month' : 'this month') + ')</th><th class="n">Present</th><th class="n">Absent</th><th class="n">' + ((window.__curLang==="ur-roman") ? 'Hazri %' : 'Attendance %') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
  function sdRenderCard(){
    var card = $("sdCard"); if (!card) return;
    var sel = $("sdMarkStudent");
    var s = sd[sel ? (parseInt(sel.value, 10) || 0) : 0];
    if (!s) { card.innerHTML = '<p class="demo-empty">Please add a student first.</p>'; return; }
    if (!s.marks) { card.innerHTML = '<p class="demo-empty">' + esc(s.name) + ' marks have not been entered yet — enter and save the marks for each subject using the form on the left, and the report card will be generated here.</p>'; return; }
    var total = 0;
    var rows = SD_SUBJECTS.map(function(sub){ var v = Number(s.marks[sub] || 0); total += v; return '<tr><td>' + sub + '</td><td class="n">' + v + ' / 100</td></tr>'; }).join("");
    var pct = Math.round(total / (SD_SUBJECTS.length * 100) * 1000) / 10;
    var grade = pct >= 80 ? "A+" : pct >= 70 ? "A" : pct >= 60 ? "B" : pct >= 50 ? "C" : pct >= 40 ? "D" : "F";
    card.innerHTML = '<p style="margin-bottom:8px"><b>' + esc(s.name) + '</b> — ' + esc(s.cls) + ' · Roll ' + esc(s.roll) + '</p>' +
      '<table class="rep-table"><thead><tr><th>Subject</th><th class="n">Marks</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="rep-line" style="margin-top:8px"><span>Total</span><b>' + total + ' / ' + (SD_SUBJECTS.length * 100) + '</b></div>' +
      '<div class="rep-line"><span>Percentage</span><b>' + pct + '%</b></div>' +
      '<div class="rep-line"><span>Grade</span><b>' + grade + '</b></div>';
  }
  function sdFillMarkForm(){
    var sel = $("sdMarkStudent"); if (!sel) return;
    var s = sd[parseInt(sel.value, 10) || 0];
    SD_SUBJECTS.forEach(function(sub){
      var inp = $("sdMark" + sub);
      if (inp) inp.value = (s && s.marks && s.marks[sub] != null) ? s.marks[sub] : "";
    });
  }
  function sdRender(){
    var list = $("sdList"); if (!list) return;
    if (!sd.length) list.innerHTML = '<p class="demo-empty">No students yet — add a student using the form on the left.</p>';
    else list.innerHTML = sd.map(function(s, i){
      var att = s.att === "present" ? '<span class="st st-done">Present</span>' : s.att === "absent" ? '<span class="st st-due">Absent</span>' : '<span class="st st-wait">' + ((window.__curLang==="ur-roman") ? 'Hazri Baqi' : 'Attendance Pending') + '</span>';
      var fee = s.paid ? '<span class="st st-done">Fee Paid</span>' : '<span class="st st-due">Fee Due</span>';
      var btns = '<button type="button" class="mini" data-sd-att="' + i + '" data-to="present">P</button><button type="button" class="mini" data-sd-att="' + i + '" data-to="absent">A</button>' + (s.paid ? "" : '<button type="button" class="mini" data-sd-fee="' + i + '">Fee Paid</button>');
      return '<div class="demo-item"><span class="tok">Roll ' + esc(s.roll) + '</span><div class="grow"><b>' + esc(s.name) + '</b><small>' + esc(s.cls) + ' · Fee ' + rs(s.fee) + ' · Parent: ' + esc(s.phone) + '</small></div>' + att + fee + btns + '</div>';
    }).join("");
    $("sdTotal").textContent = rs(sd.filter(function(s){ return s.paid; }).reduce(function(a,s){ return a + s.fee; }, 0));
    $("sdStatStudents").textContent = sd.length;
    $("sdStatPresent").textContent = sd.filter(function(s){ return s.att === "present"; }).length;
    $("sdStatAbsent").textContent = sd.filter(function(s){ return s.att === "absent"; }).length;
    $("sdStatDue").textContent = sd.filter(function(s){ return !s.paid; }).length;
    /* Marks form ka student dropdown taaza rakho */
    var sel = $("sdMarkStudent");
    if (sel) {
      var cur = sel.value;
      sel.innerHTML = sd.map(function(s, i){ return '<option value="' + i + '">' + esc(s.name) + ' — ' + esc(s.cls) + ' (Roll ' + esc(s.roll) + ')</option>'; }).join("");
      if (cur !== "" && sd[parseInt(cur, 10)]) sel.value = cur;
    }
    sdRenderReport();
    sdRenderCard();
  }
  if ($("sdAdd")) $("sdAdd").addEventListener("click", function(){
    var name = ($("sdName").value || "").trim() || "New Student";
    var ns = { name:name, cls:$("sdClass").value, roll:parseInt($("sdRoll").value, 10) || 1, fee:parseFloat($("sdFee").value) || 0, phone:($("sdPhone").value || "").trim(), att:"unmarked", paid:false, marks:null };
    ns.hist = sdSeedHist(ns.roll, ns.att);
    sd.push(ns);
    sdRender();
    $("sdMsg").textContent = (window.__curLang==="ur-roman") ? "✓ " + name + " register mein add ho gaya — ab list mein P (Present) / A (Absent) se hazri lagayein." : "✓ " + name + " added to the register — now mark attendance in the list with P (Present) / A (Absent).";
  });
  if ($("sdList")) $("sdList").addEventListener("click", function(e){
    var b1 = e.target.closest ? e.target.closest("[data-sd-att]") : null;
    if (b1) { var s1 = sd[parseInt(b1.getAttribute("data-sd-att"), 10)]; if (s1) { s1.att = b1.getAttribute("data-to"); s1.hist[sdToday] = s1.att === "present" ? "P" : "A"; } sdRender(); return; }
    var b2 = e.target.closest ? e.target.closest("[data-sd-fee]") : null;
    if (b2) { var s2 = sd[parseInt(b2.getAttribute("data-sd-fee"), 10)]; if (s2) s2.paid = true; sdRender(); }
  });
  if ($("sdMarkStudent")) $("sdMarkStudent").addEventListener("change", function(){ sdFillMarkForm(); sdRenderCard(); });
  if ($("sdMarkSave")) $("sdMarkSave").addEventListener("click", function(){
    var sel = $("sdMarkStudent");
    var s = sd[sel ? (parseInt(sel.value, 10) || 0) : 0];
    if (!s) { $("sdMarkMsg").textContent = "⚠ Please select a student first."; return; }
    var m = {}, filled = 0;
    SD_SUBJECTS.forEach(function(sub){
      var v = parseFloat($("sdMark" + sub).value);
      m[sub] = isNaN(v) ? 0 : Math.max(0, Math.min(100, v));
      if (!isNaN(v)) filled++;
    });
    if (!filled) { $("sdMarkMsg").textContent = "⚠ Enter marks for at least one subject."; return; }
    s.marks = m;
    sdRender();
    $("sdMarkMsg").textContent = (window.__curLang==="ur-roman") ? "✓ " + s.name + " ke marks save ho gaye — report card saath wali screen par ban gaya hai." : "✓ Marks saved for " + s.name + " — the report card is ready on the next screen.";
  });
  sdRender();
  sdFillMarkForm();

  /* ---------- CareFlow ---------- */
  var cf = [
    { token:"A-01", name:"Ghulam Abbas", age:58, phone:"0300 7654321", history:"BP", date:todayStr(), doctor:"Dr. Ahmad — General", time:"9:00 AM", consult:1000, test:"No test", testPrice:0, rx:((window.__curLang==="ur-roman") ? "Paracetamol 500mg — din mein 2 dafa, 3 din. BP ki dawai regular lein." : "Paracetamol 500mg — twice a day for 3 days. Take BP medicine regularly."), status:"done" },
    { token:"A-02", name:"Shazia Parveen", age:9, phone:"0321 3456789", history:"None", date:todayStr(), doctor:"Dr. Fatima — Child Specialist", time:"10:00 AM", consult:1500, test:"CBC Test", testPrice:800, rx:"", status:"room" },
    { token:"A-03", name:"Rana Aslam", age:41, phone:"0333 9871234", history:"Sugar", date:todayStr(), doctor:"Dr. Ahmad — General", time:"11:00 AM", consult:1000, test:"Sugar Test", testPrice:300, rx:"", status:"waiting" }
  ];
  var cfNext = 4;
  function cfRender(){
    var list = $("cfList"); if (!list) return;
    if (!cf.length) list.innerHTML = '<p class="demo-empty">No patients yet — issue the first token using the form on the left.</p>';
    else list.innerHTML = cf.map(function(p, i){
      var st = p.status === "waiting" ? '<span class="st st-wait">Waiting</span>' : p.status === "room" ? '<span class="st st-live">Doctor ke Paas</span>' : '<span class="st st-done">Done</span>';
      var btn = p.status === "waiting" ? '<button type="button" class="mini" data-cf="' + i + '" data-to="room">' + ((window.__curLang==="ur-roman") ? 'Andar Bhejein' : 'Send In') + '</button>' : p.status === "room" ? '<button type="button" class="mini" data-cf="' + i + '" data-to="done">Done + Bill</button>' : "";
      var bill = p.consult + p.testPrice;
      var rec = esc(p.doctor) + ' · 📅 ' + esc(p.date || "") + ' · ' + esc(p.time) +
        '<br>Age: ' + (p.age !== "" && p.age != null ? esc(p.age) + ' years' : '—') + ' · Phone: ' + esc(p.phone || "—") + ' · Medical History: ' + esc(p.history || "None") +
        (p.rx ? '<br>💊 Prescription: ' + esc(p.rx) : '') +
        '<br>Bill: Consultation ' + rs(p.consult) + (p.testPrice ? ' + ' + esc(p.test) + ' ' + rs(p.testPrice) : '') + ' = <b>' + rs(bill) + '</b>';
      return '<div class="demo-item"><span class="tok">' + esc(p.token) + '</span><div class="grow"><b>' + esc(p.name) + '</b><small>' + rec + '</small></div>' + st + btn + '</div>';
    }).join("");
    var done = cf.filter(function(p){ return p.status === "done"; });
    $("cfTotal").textContent = rs(done.reduce(function(a,p){ return a + p.consult + p.testPrice; }, 0));
    $("cfStatTotal").textContent = cf.length;
    $("cfStatWait").textContent = cf.filter(function(p){ return p.status === "waiting"; }).length;
    $("cfStatRoom").textContent = cf.filter(function(p){ return p.status === "room"; }).length;
    $("cfStatDone").textContent = done.length;
    /* Prescription form ka patient dropdown taaza rakho */
    var rxSel = $("cfRxPatient");
    if (rxSel) {
      var cur = rxSel.value;
      rxSel.innerHTML = cf.map(function(p, i){ return '<option value="' + i + '">' + esc(p.token) + ' — ' + esc(p.name) + '</option>'; }).join("");
      if (cur !== "" && cf[parseInt(cur, 10)]) rxSel.value = cur;
    }
  }
  if ($("cfDate")) $("cfDate").value = todayStr();
  if ($("cfAdd")) $("cfAdd").addEventListener("click", function(){
    var name = ($("cfName").value || "").trim() || "Walk-in Patient";
    var doc = splitVal($("cfDoctor").value);
    var tst = splitVal($("cfTest").value);
    var ageRaw = ($("cfAge").value || "").trim();
    var p = { token:"A-" + String(cfNext++).padStart(2,"0"), name:name, age:ageRaw === "" ? "" : parseInt(ageRaw, 10), phone:($("cfPhone").value || "").trim(), history:($("cfHistory").value || "").trim() || "None", date:$("cfDate").value || todayStr(), doctor:doc.name, time:$("cfTime").value, consult:doc.price, test:tst.name, testPrice:tst.price, rx:"", status:"waiting" };
    cf.push(p); cfRender();
    $("cfMsg").textContent = "✓ " + name + " token is " + p.token + " (" + p.date + ", " + p.time + ") — bill: " + rs(p.consult + p.testPrice) + ((window.__curLang==="ur-roman") ? ". Poora record (age, phone, history) queue mein save ho gaya." : ". The full record (age, phone, history) has been saved in the queue.");
  });
  if ($("cfRxSave")) $("cfRxSave").addEventListener("click", function(){
    var sel = $("cfRxPatient");
    var p = cf[sel ? (parseInt(sel.value, 10) || 0) : 0];
    var txt = ($("cfRxText").value || "").trim();
    if (!p) { $("cfRxMsg").textContent = "⚠ Please select a patient first."; return; }
    if (!txt) { $("cfRxMsg").textContent = "⚠ Please write the prescription first."; return; }
    p.rx = txt; cfRender();
    $("cfRxMsg").textContent = (window.__curLang==="ur-roman") ? "✓ " + p.name + " (" + p.token + ") ki prescription record par save ho gayi." : "✓ Prescription for " + p.name + " (" + p.token + ") saved to the record.";
  });
  if ($("cfList")) $("cfList").addEventListener("click", function(e){
    var btn = e.target.closest ? e.target.closest("[data-cf]") : null; if (!btn) return;
    var p = cf[parseInt(btn.getAttribute("data-cf"), 10)]; if (p) p.status = btn.getAttribute("data-to");
    cfRender();
  });
  cfRender();

  /* ---------- CareFlow — Pharmacy Stock ---------- */
  var CF_LOW = 10;
  var cfStock = [
    { name:"Paracetamol 500mg", qty:120 },
    { name:"Amoxicillin 250mg", qty:8 },
    { name:"Ibuprofen 400mg", qty:45 },
    { name:"Cetirizine 10mg", qty:5 },
    { name:"ORS Sachets", qty:60 }
  ];
  function cfStockRender(){
    var list = $("cfStockList"); if (!list) return;
    list.innerHTML = cfStock.map(function(m, i){
      var low = m.qty <= CF_LOW;
      var st = low ? '<span class="st st-due">⚠ Low Stock</span>' : '<span class="st st-done">In Stock</span>';
      return '<div class="demo-item"><div class="grow"><b>' + esc(m.name) + '</b><small>Stock: <b>' + m.qty + '</b> units</small></div>' + st +
        '<button type="button" class="mini" data-med-sub="' + i + '" aria-label="Decrease stock">−1</button>' +
        '<button type="button" class="mini" data-med-add="' + i + '" aria-label="' + ((window.__curLang==="ur-roman") ? 'Stock barhayein' : 'Increase stock') + '">+10</button></div>';
    }).join("");
    var alertBox = $("cfStockAlert");
    if (alertBox) {
      var lows = cfStock.filter(function(m){ return m.qty <= CF_LOW; });
      alertBox.innerHTML = lows.length ? '<div class="stock-alert">⚠ <b>Low-stock alert:</b> ' + lows.map(function(m){ return esc(m.name) + ((window.__curLang==="ur-roman") ? " — sirf " + m.qty + " bache" : " — only " + m.qty + " left"); }).join(" · ") + '. Order more medicine before it runs out.</div>' : "";
    }
  }
  if ($("cfMedAdd")) $("cfMedAdd").addEventListener("click", function(){
    var name = ($("cfMedName").value || "").trim();
    var qty = Math.max(1, parseInt($("cfMedQty").value, 10) || 0);
    if (!name) { $("cfMedMsg").textContent = "⚠ Please enter the medicine name first."; return; }
    var ex = null;
    cfStock.forEach(function(m){ if (m.name.toLowerCase() === name.toLowerCase()) ex = m; });
    if (ex) { ex.qty += qty; $("cfMedMsg").textContent = (window.__curLang==="ur-roman") ? "✓ " + ex.name + " restock ho gayi — " + qty + " add hue, ab kul stock " + ex.qty + " hai." : "✓ " + ex.name + " restocked — " + qty + " added, total stock is now " + ex.qty + "."; }
    else { cfStock.push({ name:name, qty:qty }); $("cfMedMsg").textContent = "✓ New medicine added to stock: " + name + " — " + qty + " units."; }
    cfStockRender();
  });
  if ($("cfStockList")) $("cfStockList").addEventListener("click", function(e){
    var add = e.target.closest ? e.target.closest("[data-med-add]") : null;
    if (add) { var m1 = cfStock[parseInt(add.getAttribute("data-med-add"), 10)]; if (m1) m1.qty += 10; cfStockRender(); return; }
    var sub = e.target.closest ? e.target.closest("[data-med-sub]") : null;
    if (sub) { var m2 = cfStock[parseInt(sub.getAttribute("data-med-sub"), 10)]; if (m2 && m2.qty > 0) m2.qty -= 1; cfStockRender(); }
  });
  cfStockRender();

  /* ---------- Reset demo — sample data wapas, jo type kiya tha wo clear ---------- */
  function demoResetMsg(id, name){
    var m = $(id);
    if (m) m.textContent = "\u21BA " + name + ((window.__curLang==="ur-roman") ? " demo reset ho gaya \u2014 sample data wapas aa gaya hai. Jo kuch type karein wo sirf try karne ke liye hai, data save nahi hota." : " demo reset \u2014 sample data is back. Anything you type is only for trying it out; no data is saved.");
  }
  function resetDemo(which){
    if (which === "salon"){
      sb = [
        { token:"S-01", name:"Imran Shahid", service:"Haircut", price:500, barber:"Ali", time:"10:00 AM", phone:"0300 1112233", status:"done" },
        { token:"S-02", name:"Danish Ali", service:"Haircut + Beard", price:700, barber:"Usman", time:"11:00 AM", phone:"0321 4455667", status:"chair" },
        { token:"S-03", name:"Fahad Mehmood", service:"Beard Trim", price:300, barber:"Bilal", time:"12:00 PM", phone:"0333 7788990", status:"waiting" }
      ];
      sbNext = 4; sbRender(); demoResetMsg("sbMsg", "SalonBook");
    } else if (which === "resto"){
      rf = [
        { id:"ORD-01", table:"Table 2", item:"Chicken Karahi (Half)", qty:1, price:1450, status:"new" },
        { id:"ORD-02", table:"Table 1", item:"Chicken Biryani", qty:2, price:350, status:"ready" }
      ];
      rfNext = 3;
      rfRes = [ { id:"RES-01", name:"Ahmed Raza", date:todayStr(), time:"8:00 PM", table:"Table 3" } ];
      rfResNext = 2;
      rfRender(); rfResRender();
      if ($("rfResMsg")) $("rfResMsg").textContent = "";
      demoResetMsg("rfMsg", "RestoFlow");
    } else if (which === "gym"){
      gd = [
        { name:"Waqas Ahmad", plan:"Monthly", fee:3000, pin:"1111", phone:"0300 9876543", joined:"2026-11-05", paid:true, checkedIn:true },
        { name:"Shahzaib Noor", plan:"Quarterly", fee:8000, pin:"2222", phone:"0321 5551234", joined:"2026-11-18", paid:true, checkedIn:false },
        { name:"Ali Hamza", plan:"Monthly", fee:3000, pin:"3333", phone:"0333 2468012", joined:"2026-12-01", paid:false, checkedIn:false }
      ];
      gdRender();
      if ($("gdQrText")) $("gdQrText").value = "";
      if ($("gdCheckPin")) $("gdCheckPin").value = "";
      demoResetMsg("gdMsg", "GymDesk");
    } else if (which === "school"){
      sd = [
        { name:"Fatima Zahra", cls:"Class 6", roll:4, fee:2500, phone:"0301 2345678", att:"present", paid:true, marks:{ English:85, Urdu:78, Math:92, Science:88, Islamiyat:95 } },
        { name:"Muhammad Ali", cls:"Class 6", roll:9, fee:2500, phone:"0321 9876543", att:"present", paid:true, marks:null },
        { name:"Zainab Bibi", cls:"Class 5", roll:2, fee:2000, phone:"0333 5551234", att:"unmarked", paid:false, marks:null }
      ];
      sd.forEach(function(st){ st.hist = sdSeedHist(st.roll, st.att); });
      sdRender(); sdFillMarkForm();
      if ($("sdMarkMsg")) $("sdMarkMsg").textContent = "";
      demoResetMsg("sdMsg", "SchoolDesk");
    } else if (which === "hospital"){
      cf = [
        { token:"A-01", name:"Ghulam Abbas", age:58, phone:"0300 7654321", history:"BP", date:todayStr(), doctor:"Dr. Ahmad \u2014 General", time:"9:00 AM", consult:1000, test:"No test", testPrice:0, rx:((window.__curLang==="ur-roman") ? "Paracetamol 500mg \u2014 din mein 2 dafa, 3 din. BP ki dawai regular lein." : "Paracetamol 500mg \u2014 twice a day for 3 days. Take BP medicine regularly."), status:"done" },
        { token:"A-02", name:"Shazia Parveen", age:9, phone:"0321 3456789", history:"None", date:todayStr(), doctor:"Dr. Fatima \u2014 Child Specialist", time:"10:00 AM", consult:1500, test:"CBC Test", testPrice:800, rx:"", status:"room" },
        { token:"A-03", name:"Rana Aslam", age:41, phone:"0333 9871234", history:"Sugar", date:todayStr(), doctor:"Dr. Ahmad \u2014 General", time:"11:00 AM", consult:1000, test:"Sugar Test", testPrice:300, rx:"", status:"waiting" }
      ];
      cfNext = 4;
      cfStock = [
        { name:"Paracetamol 500mg", qty:120 },
        { name:"Amoxicillin 250mg", qty:8 },
        { name:"Ibuprofen 400mg", qty:45 },
        { name:"Cetirizine 10mg", qty:5 },
        { name:"ORS Sachets", qty:60 }
      ];
      cfRender(); cfStockRender();
      if ($("cfRxMsg")) $("cfRxMsg").textContent = "";
      if ($("cfMedMsg")) $("cfMedMsg").textContent = "";
      if ($("cfRxText")) $("cfRxText").value = "";
      demoResetMsg("cfMsg", "CareFlow");
    }
  }
  var resetBtns = document.querySelectorAll("[data-reset]");
  for (var ri = 0; ri < resetBtns.length; ri++){
    resetBtns[ri].addEventListener("click", function(){ resetDemo(this.getAttribute("data-reset")); });
  }

  /* ---------- Software demos — currency toggle (PKR · USD · GBP) ---------- */
  function swRenderAll(){ applyPkrLabels(); sbRender(); rfRender(); rfResRender(); gdRender(); sdRender(); cfRender(); cfStockRender(); }
  var swBtns = document.querySelectorAll(".sw-cur");
  for (var swi = 0; swi < swBtns.length; swi++) {
    swBtns[swi].addEventListener("click", function(){
      SW_CUR = this.getAttribute("data-cur") || "PKR";
      for (var j = 0; j < swBtns.length; j++) swBtns[j].classList.toggle("active", swBtns[j] === this);
      swRenderAll();
    });
  }
  /* Live demo rates — open.er-api.com se har visit par fresh; fail ho to
     indicative fallback (10 Dec 2026) rehta hai aur note mein saaf likha jata hai. */
  (function(){
    var note = $("swRateNote");
    fetch("https://open.er-api.com/v6/latest/USD").then(function(r){ return r.json(); }).then(function(d){
      if (!d || !d.rates || !d.rates.PKR || !d.rates.GBP) throw new Error("rates");
      SW_RATES.USD = d.rates.PKR;
      SW_RATES.GBP = d.rates.PKR / d.rates.GBP;
      var when = d.time_last_update_utc ? new Date(d.time_last_update_utc) : new Date();
      var dateStr = when.toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" });
      if (note) note.textContent = ((window.__curLang==="ur-roman") ? "Neeche saare demos ki prices isi currency mein badal jayengi — live rates: 1 USD = PKR " : "All demo prices below will convert to this currency — live rates: 1 USD = PKR ") + SW_RATES.USD.toFixed(2) + " · 1 GBP = PKR " + SW_RATES.GBP.toFixed(2) + " (updated " + dateStr + ", open.er-api.com).";
      swRenderAll();
    }).catch(function(){
      if (note) note.textContent = "All demo prices below will be converted to this currency — live rates could not be loaded, indicative rates: 1 USD = PKR 276.27 · 1 GBP = PKR 359.88 (10 Dec 2026).";
    });
  })();
})();

;

/* ===== Video Tools — Viral Subtitle Studio & Dubbing (Device Voices) =====
   Sab kuchh browser mein: video kahin upload nahi hoti. Captions script /
   boli hui awaz se bante hain, timing video ki lambai par baithti hai,
   SRT/VTT download hoti hai, aur dubbing device ki speech voices se chalti hai. */
(function(){
  "use strict";
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  if (!$("vsVideo")) return;

  var video = $("vsVideo"), capEl = $("vsCap"), stage = $("vsStage");
  var cues = [];            /* [{start,end,text}] seconds */
  var objUrl = null;
  var activeIdx = -1;

  /* ---------- Video load ---------- */
  function loadFile(file){
    if (!file) return;
    if (objUrl) { try { URL.revokeObjectURL(objUrl); } catch (e) {} }
    objUrl = URL.createObjectURL(file);
    video.src = objUrl;
    video.style.display = "block";
    $("vsStageEmpty").style.display = "none";
    $("vsFileInfo").textContent = "📁 " + file.name + " (" + (file.size / 1048576).toFixed(1) + " MB) — " + ((window.__curLang==="ur-roman") ? "video chalane par captions saath saath aayenge. Captions dobara banayein to timing is video ki asal lambai par baithegi." : "captions will play along when you play the video. If you create the captions again, the timing will match this video's actual length.");
    stopDub();
  }
  $("vsFile").addEventListener("change", function(){ loadFile(this.files && this.files[0]); });
  ["dragover","dragenter"].forEach(function(ev){ stage.addEventListener(ev, function(e){ e.preventDefault(); stage.classList.add("dragover"); }); });
  ["dragleave","drop"].forEach(function(ev){ stage.addEventListener(ev, function(e){ e.preventDefault(); stage.classList.remove("dragover"); }); });
  stage.addEventListener("drop", function(e){
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) loadFile(f);
  });
  video.addEventListener("loadedmetadata", function(){ updateStats(); });

  /* ---------- Caption banana ---------- */
  function splitChunks(text, per){
    var words = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    var chunks = [], cur = [];
    words.forEach(function(w){
      cur.push(w);
      var endsSentence = /[.!?۔]$/.test(w);
      if (cur.length >= per || (endsSentence && cur.length >= Math.max(2, per - 2))) { chunks.push(cur.join(" ")); cur = []; }
    });
    if (cur.length) chunks.push(cur.join(" "));
    return chunks;
  }
  function totalDuration(wordCount){
    if (video.src && isFinite(video.duration) && video.duration > 0) return video.duration;
    return Math.max(3, wordCount / 2.6); /* ~156 words per minute */
  }
  function buildCues(){
    var text = $("vsScript").value || "";
    var per = parseInt($("vsPerCue").value, 10) || 4;
    var chunks = splitChunks(text, per);
    if (!chunks.length) { $("vsStatus").textContent = "⚠ First write or paste a script — then captions will be created."; return; }
    var wordsTotal = text.replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;
    var dur = totalDuration(wordsTotal), t = 0;
    cues = chunks.map(function(c){
      var wc = c.split(" ").length;
      var d = Math.max(0.7, dur * wc / Math.max(1, wordsTotal));
      var cue = { start: t, end: Math.min(dur, t + d), text: c };
      t += d;
      return cue;
    });
    if (cues.length) cues[cues.length - 1].end = Math.max(cues[cues.length - 1].end, cues[cues.length - 1].start + 0.5);
    activeIdx = -1;
    renderCues();
    updateStats();
    $("vsStatus").textContent = (window.__curLang==="ur-roman") ? "✓ " + cues.length + " captions tayyar! Video play karein — captions style ke saath live chalenge. Neeche se kisi caption ki timing ya text badal bhi sakte hain." : "✓ " + cues.length + " captions ready! Play the video — captions will run live with the style. You can also change any caption's timing or text below.";
    showCapAt(video.currentTime || 0);
  }
  $("vsBuildBtn").addEventListener("click", buildCues);
  $("vsClearBtn").addEventListener("click", function(){ $("vsScript").value = ""; $("vsScript").focus(); });

  function renderCues(){
    var list = $("vsCueList");
    if (!cues.length) { list.innerHTML = '<p class="demo-empty">No captions have been created yet — press the button above.</p>'; return; }
    list.innerHTML = cues.map(function(c, i){
      return '<div class="vs-cue" data-cue-row="' + i + '">' +
        '<span class="cue-n">' + (i + 1) + '</span>' +
        '<input type="number" min="0" step="0.1" value="' + c.start.toFixed(1) + '" data-cue-f="start" data-i="' + i + '" aria-label="Caption ' + (i + 1) + ' start (seconds)">' +
        '<input type="number" min="0" step="0.1" value="' + c.end.toFixed(1) + '" data-cue-f="end" data-i="' + i + '" aria-label="Caption ' + (i + 1) + ' end (seconds)">' +
        '<input type="text" value="' + esc(c.text) + '" data-cue-f="text" data-i="' + i + '" aria-label="Caption ' + (i + 1) + ' text">' +
        '<button type="button" class="cue-seek" data-seek="' + i + '">▶</button></div>';
    }).join("");
  }
  $("vsCueList").addEventListener("input", function(e){
    var inp = e.target.closest ? e.target.closest("[data-cue-f]") : null; if (!inp) return;
    var c = cues[parseInt(inp.getAttribute("data-i"), 10)]; if (!c) return;
    var f = inp.getAttribute("data-cue-f");
    if (f === "text") c.text = inp.value;
    else { var v = parseFloat(inp.value); if (!isNaN(v) && v >= 0) c[f] = v; }
    showCapAt(video.currentTime || 0, true);
  });
  $("vsCueList").addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest("[data-seek]") : null; if (!b) return;
    var c = cues[parseInt(b.getAttribute("data-seek"), 10)]; if (!c) return;
    if (video.src) { video.currentTime = c.start; video.play(); }
    showCapAt(c.start, true);
  });

  /* ---------- Live preview ---------- */
  function cueAt(t){
    for (var i = 0; i < cues.length; i++) if (t >= cues[i].start && t < cues[i].end) return i;
    return -1;
  }
  function showCapAt(t, force){
    var idx = cueAt(t);
    if (idx !== activeIdx || force) {
      activeIdx = idx;
      var rows = $("vsCueList").querySelectorAll("[data-cue-row]");
      rows.forEach(function(r, i){ r.classList.toggle("active", i === idx); });
    }
    if (idx < 0) { capEl.style.display = "none"; return; }
    var c = cues[idx];
    var words = c.text.split(/\s+/).filter(Boolean);
    var prog = c.end > c.start ? (t - c.start) / (c.end - c.start) : 1;
    var onIdx = Math.min(words.length - 1, Math.floor(prog * words.length));
    capEl.innerHTML = words.map(function(w, i){ return '<span class="w' + (i === onIdx ? " on" : "") + '">' + esc(w) + '</span>'; }).join(" ");
    capEl.style.display = "block";
  }
  video.addEventListener("timeupdate", function(){ showCapAt(video.currentTime); });
  video.addEventListener("seeked", function(){ showCapAt(video.currentTime, true); });
  video.addEventListener("ended", function(){ capEl.style.display = "none"; stopDub(); });

  /* Style controls */
  var STYLE_NAMES = { hormozi: "Bold Pop", karaoke: "Karaoke", beast: "Power Red", minimal: "Minimal", urdu: "Urdu Nastaliq" };
  function applyStyle(){
    capEl.setAttribute("data-style", $("vsStyle").value);
    capEl.className = "vs-cap " + $("vsPos").value;
    capEl.style.fontSize = $("vsSize").value + "px";
    $("vsSizeVal").textContent = $("vsSize").value;
    $("vsStatStyle").textContent = STYLE_NAMES[$("vsStyle").value] || "—";
    showCapAt(video.currentTime || (cues.length ? cues[0].start : 0), true);
  }
  ["vsStyle","vsPos","vsSize"].forEach(function(id){ $(id).addEventListener("input", applyStyle); $(id).addEventListener("change", applyStyle); });

  function fmtDur(s){
    if (!isFinite(s) || s <= 0) return "—";
    var m = Math.floor(s / 60), ss = Math.round(s % 60);
    return m + ":" + String(ss).padStart(2, "0");
  }
  function updateStats(){
    $("vsStatCues").textContent = cues.length;
    $("vsStatWords").textContent = ($("vsScript").value || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;
    var wordsTotal = parseInt($("vsStatWords").textContent, 10) || 0;
    $("vsStatDur").textContent = fmtDur(totalDuration(wordsTotal)) + (video.src && isFinite(video.duration) && video.duration > 0 ? "" : " (andaaza)");
  }
  $("vsScript").addEventListener("input", updateStats);

  /* ---------- Bol kar live captions (Speech Recognition) ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, recording = false;
  if (!SR) {
    $("vsMicBtn").disabled = true;
    $("vsRecStatus").textContent = "ℹ Voice captions are not supported in this browser (they are available in Chrome or Edge). Paste your script to create captions — everything else will work here.";
  }
  $("vsMicBtn").addEventListener("click", function(){
    if (!SR) return;
    if (recording) { rec.stop(); return; }
    rec = new SR();
    rec.lang = $("vsSrcLang").value;
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = function(ev){
      var add = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) add += ev.results[i][0].transcript + " ";
      if (add) { $("vsScript").value = (($("vsScript").value || "") + " " + add).replace(/\s+/g, " ").trim(); updateStats(); }
    };
    rec.onend = function(){ recording = false; $("vsMicBtn").classList.remove("recording"); $("vsMicBtn").textContent = (window.__curLang==="ur-roman") ? "🎤 Bol Kar Live Captions" : "🎤 Live Captions by Speaking"; $("vsRecStatus").textContent = "🎤 Recording stopped. Now press ✨ Create Captions — captions with timing will be ready."; };
    rec.onerror = function(ev){ $("vsRecStatus").textContent = "⚠ Could not create captions from the mic (" + (ev.error || "error") + ") — check the microphone permission, or paste the script."; };
    try {
      rec.start();
      recording = true;
      $("vsMicBtn").classList.add("recording");
      $("vsMicBtn").textContent = "⏹ Recording… Press to Stop";
      $("vsRecStatus").textContent = "🎤 Listening… speak the video's dialogue, and the words will be written into the script. (If you want me to hear the video's audio, play the video on another device / speaker, or paste the script.)";
    } catch (e) { $("vsRecStatus").textContent = "⚠ Recording could not start — try Chrome / Edge."; }
  });

  /* ---------- SRT / VTT export ---------- */
  function stamp(s, comma){
    s = Math.max(0, s || 0);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = Math.floor(s % 60), ms = Math.round((s - Math.floor(s)) * 1000);
    if (ms === 1000) { ms = 0; ss += 1; }
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0") + (comma ? "," : ".") + String(ms).padStart(3, "0");
  }
  function download(name, content, type){
    var blob = new Blob([content], { type: type || "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  }
  function needCues(){ if (!cues.length) { $("vsDlStatus").textContent = "Please create captions first."; return false; } return true; }
  $("vsSrtBtn").addEventListener("click", function(){
    if (!needCues()) return;
    var out = cues.map(function(c, i){ return (i + 1) + "\n" + stamp(c.start, true) + " --> " + stamp(c.end, true) + "\n" + c.text + "\n"; }).join("\n");
    download("ckl-viral-subtitles.srt", out);
    $("vsDlStatus").textContent = "✔ SRT downloaded — upload it to YouTube / Facebook / CapCut.";
  });
  $("vsVttBtn").addEventListener("click", function(){
    if (!needCues()) return;
    var out = "WEBVTT\n\n" + cues.map(function(c){ return stamp(c.start, false) + " --> " + stamp(c.end, false) + "\n" + c.text + "\n"; }).join("\n");
    download("ckl-viral-subtitles.vtt", out, "text/vtt;charset=utf-8");
    $("vsDlStatus").textContent = "✔ VTT has been downloaded.";
  });
  $("vsCopyBtn").addEventListener("click", function(){
    if (!needCues()) return;
    var txt = cues.map(function(c){ return "[" + stamp(c.start, false) + "] " + c.text; }).join("\n");
    function done(){ $("vsDlStatus").textContent = (window.__curLang==="ur-roman") ? "✔ Captions copy ho gaye." : "✔ Captions copied."; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
    else { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); }
  });

  /* ================= Dubbing (Device Voices) ================= */
  var synth = window.speechSynthesis || null;
  var voices = [];
  function loadVoices(){ if (synth) voices = synth.getVoices() || []; fillVoiceSelect(); }
  function fillVoiceSelect(){
    var lang = $("dubLang").value;
    var prefix = lang.split("-")[0].toLowerCase();
    var sel = $("dubVoice");
    var matched = voices.filter(function(v){ return (v.lang || "").toLowerCase().indexOf(prefix) === 0; });
    var list = matched.length ? matched : voices;
    sel.innerHTML = list.map(function(v, i){ return '<option value="' + esc(v.name) + '">' + esc(v.name) + " (" + esc(v.lang) + ")</option>"; }).join("");
    if (!voices.length) $("dubVoiceNote").textContent = "ℹ No speech voice has loaded on this device yet — try reloading the page; most phones / computers already have voices installed.";
    else if (!matched.length) $("dubVoiceNote").textContent = "ℹ This language (" + lang + ")'s dedicated voice was not found on this device — below is a total of " + voices.length + " voices are available, choose any one, or add a voice for this language from your device Settings. Total languages with voices on this device: " + voices.map(function(v){ return v.lang; }).filter(function(v, i, a){ return a.indexOf(v) === i; }).length + ".";
    else $("dubVoiceNote").textContent = "✓ This language has " + matched.length + " voice(s) are available on this device — total " + voices.length + " voices load hain.";
  }
  if (synth) { loadVoices(); if (typeof synth.onvoiceschanged !== "undefined") synth.onvoiceschanged = loadVoices; }
  else $("dubVoiceNote").textContent = "ℹ Speech (voice) is not supported in this browser — dubbing will work in Chrome / Edge / Safari.";

  function chosenVoice(){
    var name = $("dubVoice").value;
    return voices.filter(function(v){ return v.name === name; })[0] || null;
  }
  function speakText(text, onend){
    if (!synth) { $("dubStatus").textContent = "⚠ Voice is not supported in this browser — try Chrome / Edge."; if (onend) onend(); return; }
    synth.cancel();
    var parts = String(text || "").replace(/\s+/g, " ").trim().match(/[^.!?।]+[.!?।]*/g) || [];
    parts = parts.map(function(p){ return p.trim(); }).filter(Boolean);
    if (!parts.length) { $("dubStatus").textContent = "⚠ Please write the dubbing script first."; if (onend) onend(); return; }
    var v = chosenVoice(), rate = parseFloat($("dubRate").value) || 1, pitch = parseFloat($("dubPitch").value) || 1;
    var chunks = [], cur = "";
    parts.forEach(function(p){ if ((cur + " " + p).length > 170) { if (cur) chunks.push(cur); cur = p; } else cur = (cur + " " + p).trim(); });
    if (cur) chunks.push(cur);
    chunks.forEach(function(c, i){
      var u = new SpeechSynthesisUtterance(c);
      if (v) u.voice = v;
      u.lang = $("dubLang").value;
      u.rate = rate; u.pitch = pitch;
      if (i === chunks.length - 1 && onend) u.onend = onend;
      synth.speak(u);
    });
  }

  /* Translate link — script + target zuban ke saath */
  function updateTranslateLink(){
    var tl = $("dubLang").value.split("-")[0];
    var src = ($("vsScript").value || $("dubText").value || "").slice(0, 4000);
    $("dubTranslateLink").href = "https://translate.google.com/?sl=auto&tl=" + encodeURIComponent(tl) + "&text=" + encodeURIComponent(src) + "&op=translate";
  }
  $("dubLang").addEventListener("change", function(){ fillVoiceSelect(); updateTranslateLink(); });
  $("dubRate").addEventListener("input", function(){ $("dubRateVal").textContent = Number(this.value).toFixed(2); });
  $("dubPitch").addEventListener("input", function(){ $("dubPitchVal").textContent = Number(this.value).toFixed(2); });
  $("dubFillBtn").addEventListener("click", function(){
    var t = cues.length ? cues.map(function(c){ return c.text; }).join(" ") : ($("vsScript").value || "");
    if (!t.trim()) { $("dubStatus").textContent = "⚠ The captions / script above are empty — add text there first."; return; }
    $("dubText").value = t;
    updateTranslateLink();
    $("dubStatus").textContent = "✓ Script text received. If you need a translation, open the 🌐 button, copy the translation and paste it here — then press Dub Play.";
  });

  /* Dub video ke saath — har caption ke waqt par us ki line boli jati hai */
  var dubTimer = null, dubIdx = -1, dubCues = [];
  function buildDubCues(){
    var text = $("dubText").value || "";
    if (cues.length) {
      var chunks = splitChunks(text, parseInt($("vsPerCue").value, 10) || 4);
      dubCues = cues.map(function(c, i){ return { start: c.start, end: c.end, text: chunks[i] || "" }; });
      /* Agar tarjuma lines zyada / kam hain to baqi text aakhri cues mein baant dein */
      if (chunks.length > cues.length) {
        var extra = chunks.slice(cues.length - 1).join(" ");
        if (dubCues.length) dubCues[dubCues.length - 1].text = extra;
      }
    } else {
      var chunks2 = splitChunks(text, 6);
      var per = 2.4, t = 0;
      dubCues = chunks2.map(function(c){ var d = { start: t, end: t + per, text: c }; t += per; return d; });
    }
    return dubCues.filter(function(c){ return c.text.trim(); });
  }
  function stopDub(){
    if (dubTimer) { clearInterval(dubTimer); dubTimer = null; }
    dubIdx = -1;
    if (synth) synth.cancel();
  }
  $("dubPlayBtn").addEventListener("click", function(){
    if (!synth) { $("dubStatus").textContent = "⚠ Voice is not supported in this browser — try Chrome / Edge."; return; }
    var dc = buildDubCues();
    if (!dc.length) { $("dubStatus").textContent = "⚠ The dubbing script is empty — paste the translation here first."; return; }
    stopDub();
    if (video.src) {
      video.muted = true;
      video.currentTime = 0;
      video.play();
      $("dubStatus").textContent = "🔊 Dubbing is playing — the video is muted, and the voice in the new language will speak at each caption's timing. Press ⏹ Stop to finish.";
      dubTimer = setInterval(function(){
        var t = video.currentTime;
        var idx = -1;
        for (var i = 0; i < dc.length; i++) if (t >= dc[i].start && t < dc[i].end + 0.4) { idx = i; break; }
        if (idx >= 0 && idx !== dubIdx) {
          dubIdx = idx;
          synth.cancel();
          var u = new SpeechSynthesisUtterance(dc[idx].text);
          var v = chosenVoice();
          if (v) u.voice = v;
          u.lang = $("dubLang").value;
          u.rate = parseFloat($("dubRate").value) || 1;
          u.pitch = parseFloat($("dubPitch").value) || 1;
          synth.speak(u);
        }
        if (video.ended) { stopDub(); video.muted = false; $("dubStatus").textContent = "✓ Dubbing complete — the video has ended."; }
      }, 150);
    } else {
      $("dubStatus").textContent = "🔊 No video is loaded — only the dubbed voice is playing. To dub with video, first select a video in Subtitle Studio above.";
      speakText($("dubText").value);
    }
  });
  $("dubSpeakBtn").addEventListener("click", function(){
    stopDub();
    $("dubStatus").textContent = "🔊 Dubbed voice is playing…";
    speakText($("dubText").value, function(){ $("dubStatus").textContent = "✓ Audio finished."; });
  });
  $("dubStopBtn").addEventListener("click", function(){
    stopDub();
    if (video.src) { video.pause(); video.muted = false; }
    $("dubStatus").textContent = "⏹ Dubbing stopped.";
  });

  /* Shuru ki haalat */
  applyStyle();
  updateStats();
  updateTranslateLink();
  buildCues();
})();

;

/* ===== Dashboard overview — KPI count-up (4 second) + donut sweep
   (4.5 second) HAR dafa dobara chalte hain jab woh hissa viewport mein
   aaye — upar se neeche scroll ho ya neeche se upar, dono taraf se.
   Poori lambi #dash section observe karne ki bajaye numbers wali patti
   (.dash-kpis) aur chart/donut wale panels (.dash-panels) ALAG ALAG
   observe hote hain: section-level trigger par neeche se upar scroll
   mein animation tab chal jati thi jab donut abhi screen par aaya hi
   nahi hota tha — nazar aane se pehle hi khatam ho jati thi.
   Hissa poori tarah bahar jaye to sab reset (numbers 0, donut khaali),
   taake dobara aane par replay saaf nazar aaye.
   prefers-reduced-motion par final values foran. ===== */
(function(){
  "use strict";
  var dash = document.getElementById("dash");
  if (!dash) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nums = dash.querySelectorAll("[data-count]");
  var COUNT_MS = 2400; /* count-up ki muddat — mobile par 0 par atke na rahein */
  function countUp(elm){
    var target = parseInt(elm.getAttribute("data-count"), 10) || 0;
    if (elm._crf) cancelAnimationFrame(elm._crf);
    if (reduce || !window.requestAnimationFrame){ elm.textContent = target; return; }
    var t0 = null;
    function tick(ts){
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / COUNT_MS), e = 1 - Math.pow(1 - p, 3);
      elm.textContent = Math.round(target * e);
      if (p < 1) elm._crf = requestAnimationFrame(tick); else elm.textContent = target;
    }
    elm.textContent = 0;
    elm._crf = requestAnimationFrame(tick);
  }
  function playNums(){
    for (var i = 0; i < nums.length; i++) countUp(nums[i]);
  }
  function resetNums(){
    for (var i = 0; i < nums.length; i++){
      if (nums[i]._crf) cancelAnimationFrame(nums[i]._crf);
      nums[i].textContent = parseInt(nums[i].getAttribute("data-count"), 10) || 0;
    }
  }
  function playCharts(){
    dash.classList.remove("play");
    void dash.offsetWidth; /* animation restart ke liye reflow */
    dash.classList.add("play");
  }
  if (reduce || !("IntersectionObserver" in window)){
    dash.classList.add("play");
    for (var i = 0; i < nums.length; i++) nums[i].textContent = parseInt(nums[i].getAttribute("data-count"), 10) || 0;
    return;
  }
  /* Hissa ~30% nazar aaye to us ki animation chalao; poori tarah bahar
     jane par reset — taake dobara entry (kisi bhi direction se) par
     replay ho. State flag is liye ke aadha dikhne par baar baar
     restart na ho. */
  function watch(elm, onIn, onOut){
    if (!elm) return;
    var inside = false;
    var io = new IntersectionObserver(function(es){
      for (var i = 0; i < es.length; i++){
        var en = es[i];
        if (!inside && en.isIntersecting){
          inside = true; onIn();
        } else if (inside && !en.isIntersecting){
          inside = false; onOut();
        }
      }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    io.observe(elm);
  }
  watch(dash.querySelector(".dash-kpis"), playNums, resetNums);
  watch(dash.querySelector(".dash-panels"), playCharts, function(){ dash.classList.remove("play"); });
  /* Safety: observer kisi wajah se na chale to screen par dikhne wale
     chart ko 1.2s baad khud play kar do — bars kabhi ghaib na rahein. */
  setTimeout(function(){
    var p = dash.querySelector(".dash-panels");
    if (!p || dash.classList.contains("play")) return;
    var r = p.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) playCharts();
  }, 1200);
})();

;

/* ===== Background music — chill lo-fi / hip-hop beat (Code XR reel wali
   feel: soft kick, snare, hats, warm Rhodes chords, halki vinyl crackle).
   Sab Web Audio se browser mein hi banta hai — koi file nahi, reel ka
   copyright song bilkul copy nahi. Browser ki autoplay policy ki wajah
   se page khulte hi nahi bajti — visitor ke PEHLE click par khud start
   ho jati hai; Music button se band / dobara on ho sakti hai. ===== */
(function(){
  "use strict";
  var btn = document.getElementById("musicBtn");
  if (!btn) return;
  var ctx = null, master = null, timer = null, step = 0, playing = false;
  var BPM = 84, SPB = 60 / BPM / 4; /* ek 16th note ka waqt — relaxed tempo */
  var CHORDS = [
    [174.61, 220.00, 261.63, 329.63], /* F maj7 */
    [164.81, 196.00, 246.94, 293.66], /* E min7 */
    [146.83, 174.61, 220.00, 261.63], /* D min7 */
    [130.81, 164.81, 196.00, 246.94]  /* C maj7 */
  ];
  var ROOTS = [87.31, 82.41, 73.42, 65.41]; /* F2 · E2 · D2 · C2 */
  var KICKS = [0, 7, 10], SNARES = [4, 12];
  var noiseBuf = null, padBus = null, crackle = null, nextT = 0;
  function ensureCtx(){
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    master.connect(ctx.destination);
    /* Chords + bass ke liye warm low-pass bus — baaki drums seedha master par */
    var pf = ctx.createBiquadFilter();
    pf.type = "lowpass"; pf.frequency.value = 1150; pf.Q.value = 0.4;
    padBus = ctx.createGain(); padBus.gain.value = 0.9;
    padBus.connect(pf); pf.connect(master);
    var len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  function noiseSrc(t, dur){
    var s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    s.start(t); s.stop(t + dur + 0.05);
    return s;
  }
  function kick(t){
    var o = ctx.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.5, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + 0.3);
  }
  function snare(t){
    var n = noiseSrc(t, 0.16);
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800; bp.Q.value = 0.8;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    n.connect(bp); bp.connect(g); g.connect(master);
    var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = 188;
    var og = ctx.createGain();
    og.gain.setValueAtTime(0.07, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    o.connect(og); og.connect(master);
    o.start(t); o.stop(t + 0.1);
  }
  function hat(t, open){
    var n = noiseSrc(t, open ? 0.24 : 0.05);
    var hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 7600;
    var g = ctx.createGain();
    g.gain.setValueAtTime(open ? 0.035 : 0.05, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (open ? 0.22 : 0.045));
    n.connect(hp); hp.connect(g); g.connect(master);
  }
  function bassN(f, t){
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.13, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + SPB * 7);
    o.connect(g); g.connect(padBus);
    o.start(t); o.stop(t + SPB * 7 + 0.05);
  }
  function chordPad(freqs, t){
    var dur = SPB * 16; /* poora ek bar */
    freqs.forEach(function(f, i){
      [0, 5].forEach(function(det){
        var o = ctx.createOscillator();
        o.type = "triangle"; o.frequency.value = f; o.detune.value = det - 2.5;
        var g = ctx.createGain();
        var peak = i === 0 ? 0.05 : 0.034;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.5);
        g.gain.setValueAtTime(peak, t + Math.max(0.6, dur - 0.7));
        g.gain.linearRampToValueAtTime(0, t + dur + 0.35);
        o.connect(g); g.connect(padBus);
        o.start(t); o.stop(t + dur + 0.45);
      });
    });
  }
  function startCrackle(){
    if (crackle) return;
    var len = ctx.sampleRate * 3;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0), lp = 0;
    for (var i = 0; i < len; i++){
      lp = lp * 0.94 + (Math.random() * 2 - 1) * 0.06;
      d[i] = lp * 0.35;
      if (Math.random() < 0.00035) d[i] += (Math.random() * 2 - 1) * 0.5;
    }
    var s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
    var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 4200;
    var g = ctx.createGain(); g.gain.value = 0.05;
    s.connect(f); f.connect(g); g.connect(master);
    s.start();
    crackle = { src: s, gain: g };
  }
  function stopCrackle(){
    if (!crackle) return;
    try {
      crackle.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
      crackle.src.stop(ctx.currentTime + 0.45);
    } catch (e) {}
    crackle = null;
  }
  function scheduleStep(s, t){
    var bar = Math.floor(s / 16) % 4, st = s % 16;
    var tt = t + (st % 2 === 1 ? SPB * 0.16 : 0); /* halka lo-fi swing */
    if (st === 0) chordPad(CHORDS[bar], t);
    if (KICKS.indexOf(st) >= 0) kick(tt);
    if (SNARES.indexOf(st) >= 0) snare(tt);
    if (st % 2 === 0) hat(tt, st === 14);
    if (st === 0 || st === 10) bassN(ROOTS[bar], tt);
  }
  function schedule(){
    if (!playing || !ctx) return;
    step = 0;
    nextT = ctx.currentTime + 0.08;
    startCrackle();
    timer = setInterval(function(){
      if (!playing || !ctx) return;
      while (nextT < ctx.currentTime + 0.16){
        scheduleStep(step, nextT);
        nextT += SPB;
        step++;
      }
    }, 42);
  }
  function start(){
    if (!ensureCtx()) return;
    if (ctx.resume) ctx.resume();
    playing = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.4);
    schedule();
    btn.classList.add("on");
    btn.setAttribute("aria-pressed", "true");
  }
  function stop(){
    playing = false;
    if (timer){ clearInterval(timer); timer = null; }
    stopCrackle();
    if (ctx && master) master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    btn.classList.remove("on");
    btn.setAttribute("aria-pressed", "false");
  }
  btn.addEventListener("click", function(){
    if (playing){ stop(); userOff = true; } else start();
  });
  /* AUTO start — visitor ke pehle click par music khud chal padta hai
     (browser ki autoplay policy: pehle click se pehle awaaz nahi baj
     sakti, is liye page khulte hi nahi, pehle click par). Dock ke apne
     buttons is se bahar hain — un ka toggle khud kaam karta hai.
     Visitor music band kar de to phir auto start dobara nahi hota. */
  var autoArmed = true, userOff = false;
  document.addEventListener("pointerdown", function(e){
    if (!autoArmed || playing || userOff) return;
    if (e.target && e.target.closest && e.target.closest("#musicBtn, #soundBtn")) return;
    autoArmed = false;
    start();
  }, true);
})();

;

/* Alag pages par gaye tools ka search index — homepage search se seedha sahi page khulta hai. */
window.CKL_TOOL_INDEX = [["shopify-calc", "🛍️ Shopify / E-Commerce Profit Calculator", "/calculators/"], ["amazon-calc", "📦 Amazon FBA Profit Calculator", "/calculators/"], ["ebay-calc", "🏷️ eBay Profit Calculator", "/calculators/"], ["walmart-calc", "🛒 Walmart Profit Calculator", "/calculators/"], ["etsy-calc", "🧶 Etsy Fee & Profit Calculator", "/calculators/"], ["aliexpress-calc", "🚀 AliExpress Profit Calculator", "/calculators/"], ["alibaba-calc", "🏭 Alibaba Profit Calculator (Per Unit)", "/calculators/"], ["daraz-calc", "🧾 Daraz Fee & Profit Calculator", "/calculators/"], ["currency", "💱 Currency Converter — Worldwide", "/calculators/"], ["emi", "🏦 Loan / EMI Calculator", "/calculators/"], ["unit-converter", "📏 Unit Converter — Metric ⇄ Imperial (US)", "/calculators/"], ["tool-bijli", "💡 Electricity Bill Calculator", "/calculators/"], ["tool-pta", "📱 PTA Mobile Tax Calculator", "/calculators/"], ["tool-photo-kit", "📸 Daraz / Shopify Product Photo Kit", "/calculators/"], ["tool-vat", "🧾 UK VAT Calculator", "/calculators/"], ["tool-uk-pay", "💷 UK Take-Home Pay Calculator", "/calculators/"], ["tool-us-tax", "🧾 US Sales Tax Calculator", "/calculators/"], ["tool-tip", "🍽️ Tip Calculator", "/calculators/"], ["tool-cn-tax", "🧾 个人所得税计算器", "/calculators/"], ["tool-cn-mortgage", "🏠 房贷计算器", "/calculators/"], ["tool-jp-tax", "🧾 消費税計算", "/calculators/"], ["tool-jp-salary", "💴 手取り給与計算（概算）", "/calculators/"], ["tool-pdf-merge", "📑 PDF Merge — Combine Multiple PDFs Into One", "/file-tools/"], ["tool-pdf-compress", "🗜️ PDF Compressor", "/file-tools/"], ["tool-pdf-split", "✂️ PDF Split — Separate Pages", "/file-tools/"], ["tool-img2pdf", "🖼️ Image to PDF", "/file-tools/"], ["tool-pdf2img", "🖨️ PDF to Image", "/file-tools/"], ["tool-bg-remove", "🪄 Background Remover — Product Photos", "/file-tools/"], ["tool-img-compress", "🗜️ Image Compressor", "/file-tools/"], ["tool-img-resize", "📐 Image Resizer", "/file-tools/"], ["tool-img-convert", "🔄 JPG ↔ PNG Converter", "/file-tools/"], ["tool-word-counter", "🔢 Word Counter", "/file-tools/"], ["tool-roman-urdu", "🔤 Roman Urdu → اردو Script Converter", "/file-tools/"], ["tool-cv", "📄 CV / Resume Builder", "/file-tools/"], ["tool-age", "🎂 Age Calculator", "/file-tools/"], ["tool-invoice", "🧾 Invoice Generator", "/file-tools/"], ["tool-quotation", "📋 Quotation Maker", "/file-tools/"], ["tool-password", "🔐 Password Generator", "/file-tools/"], ["walink", "💬 WhatsApp Link Generator", "/file-tools/"], ["qrgen", "🔳 QR Code Generator — For Anything", "/file-tools/"], ["tool-upscaler", "🔍 Image Upscaler — Enlarge Photos 2x / 4x (Not AI Upscaling)", "/file-tools/"], ["tool-desc-gen", "✍️ Product Description Generator", "/file-tools/"], ["tool-hashtag-gen", "#️⃣ Hashtag Generator — Trends for Every Country", "/file-tools/"], ["tool-viral-sub", "🎬 Viral Subtitle Studio — Video Par Stylish Captions", "/file-tools/"], ["tool-ai-dub", "🗣️ Dubbing (Device Voices) — Hear Your Video in Another Language", "/file-tools/"], ["live-crypto", "🪙 Crypto Prices — Live", "/live-tools/"], ["live-currency", "💱 Currency Converter — Live Rates", "/live-tools/"], ["live-weather", "🌦️ Weather — Live", "/live-tools/"], ["demo-salon", "SalonBook — Live Demo", "/software/"], ["demo-resto", "RestoFlow — Live Demo", "/software/"], ["demo-gym", "GymDesk — Live Demo", "/software/"], ["demo-school", "SchoolDesk — Live Demo", "/software/"], ["demo-hospital", "CareFlow — Live Demo", "/software/"]];

/* Top bar search — saare tools aur demos ki list se live results;
   result par click = router usi tool par le jata hai. */
(function(){
  "use strict";
  var input = document.getElementById("siteSearch");
  var box = document.getElementById("searchResults");
  if (!input || !box) return;
  var seen = {}, items = [];
  function add(id, title, url){
    if (!id || !title || seen[id]) return;
    seen[id] = 1;
    items.push({ id: id, title: title.replace(/\s+/g, " ").trim(), url: url || "" });
  }
  (window.CKL_TOOL_INDEX || []).forEach(function(e){ add(e[0], e[1], e[2]); });
  var nodes = document.querySelectorAll(".tool[id], .demo-panel[id]");
  for (var i = 0; i < nodes.length; i++){
    var h = nodes[i].querySelector("h3");
    if (h) add(nodes[i].id, h.textContent);
  }
  var groups = document.querySelectorAll("section.tools-group[id]");
  for (var j = 0; j < groups.length; j++){
    var gh = groups[j].querySelector("h2");
    if (gh) add(groups[j].id, gh.textContent);
  }
  function close(){ box.hidden = true; box.innerHTML = ""; }
  function go(id, url){
    close();
    input.blur();
    if (url && !document.getElementById(id)){ location.href = url + "#" + id; return; }
    if (location.hash === "#" + id){
      var elm = document.getElementById(id);
      if (elm) elm.scrollIntoView();
    } else {
      location.hash = "#" + id;
    }
  }
  function render(){
    var q = input.value.trim().toLowerCase();
    if (q.length < 2){ close(); return; }
    var hits = [];
    for (var k = 0; k < items.length && hits.length < 8; k++){
      if (items[k].title.toLowerCase().indexOf(q) >= 0) hits.push(items[k]);
    }
    box.innerHTML = "";
    if (!hits.length){
      var none = document.createElement("div");
      none.className = "tb-none";
      none.textContent = "No tool found — browse the categories below, or ask us on WhatsApp.";
      box.appendChild(none);
    } else {
      hits.forEach(function(hit){
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = "🔧 " + hit.title;
        b.addEventListener("click", function(){ go(hit.id, hit.url); });
        box.appendChild(b);
      });
    }
    box.hidden = false;
  }
  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  input.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
      var first = box.querySelector("button");
      if (first){ e.preventDefault(); first.click(); }
    } else if (e.key === "Escape"){ close(); }
  });
  document.addEventListener("click", function(e){
    if (!box.hidden && !e.target.closest(".tb-search")) close();
  });
})();

;

/* ===== FX — scroll reveal, sliding nav pill, click ripple, card tilt,
   aur "tun tun" button sounds. Sab halka aur tez; reduced-motion ki
   poori izzat. Koi data save nahi hota — state sirf is session ki hai. ===== */
(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var html = document.documentElement;

  /* ---------- Scroll reveal — har section nazar aane par fade + slide up,
     grid ke andar staggered ---------- */
  var SEL = ".sec-head,.sec-sub,.group-head,.country-head,.region-head,.batch-h,.kpi,.cat-card,.group-nav-card,.tool,.prod,.pkg,.web-card,.demo-panel,.link-card,.course,.vs-step,.sw-stat,.cta-band,.community,.about-card,.svc-includes,.svc-cta,.view-top-row,.subnav,.demo-notice-banner,footer .cols > div";
  if (!reduce && "IntersectionObserver" in window){
    html.classList.add("fx-on");
    var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
    els.forEach(function(elm){
      var i = 0, n = elm;
      while ((n = n.previousElementSibling) && i < 6){
        if (n.matches && n.matches(SEL)) i++;
      }
      var d = Math.min(i * 70, 420);
      elm._rvDelay = d;
      elm.style.transitionDelay = d + "ms";
      elm.classList.add("rv");
    });
    var rio = new IntersectionObserver(function(es){
      es.forEach(function(en){
        var elm = en.target;
        if (en.isIntersecting){
          elm.classList.add("rv-in");
        } else {
          /* Bahar nikalte hi wapas chhupa do — dobara scroll karne
             (upar ya neeche, kisi bhi direction) par animation replay ho.
             Pehle observer unobserve kar deta tha aur classes mita deta
             tha, is liye dobara scroll par kuch nahi hota tha. */
          elm.classList.remove("rv-in");
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function(elm){ rio.observe(elm); });
    /* Safety sweep — SIRF jo element abhi screen par dikh raha hai use
       dikha do, taake koi card hamesha ke liye opacity 0 par na atke.
       Neeche wale (abhi nazar na aane wale) elements ko chhedo mat —
       pehle sweep 2s mein SAB ko reveal kar deta tha, is liye scroll
       karne par kisi cheez ki animation bachti hi nahi thi.
       Display:none views ke elements ko bhi skip karo. */
    var sweep = function(){
      els.forEach(function(elm){
        if (!elm.classList.contains("rv") || elm.classList.contains("rv-in")) return;
        if (!elm.getClientRects().length) return;
        var r = elm.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) elm.classList.add("rv-in");
      });
    };
    setTimeout(sweep, 2000);
    /* View badalne ya browser Back se wapas aane par screen par mojood
       elements ko dobara reveal karo — warna animation/content ghaib
       reh jata tha. */
    var sweepSoon = function(){ setTimeout(sweep, 60); setTimeout(sweep, 500); };
    window.addEventListener("pageshow", sweepSoon);
    window.addEventListener("hashchange", sweepSoon);
    if (window.MutationObserver){
      new MutationObserver(sweepSoon).observe(html, { attributes: true, attributeFilter: ["data-active-view"] });
    }
  }

  /* ---------- Sidebar / top nav — orange pill active item tak slide ---------- */
  var inner = document.querySelector(".chips-inner");
  if (inner){
    var pill = document.createElement("span");
    pill.className = "nav-pill";
    pill.setAttribute("aria-hidden", "true");
    inner.appendChild(pill);
    inner.classList.add("has-pill");
    var placePill = function(){
      var act = inner.querySelector(".chip.active");
      if (!act){ pill.style.opacity = "0"; return; }
      pill.style.width = act.offsetWidth + "px";
      pill.style.height = act.offsetHeight + "px";
      pill.style.transform = "translate(" + act.offsetLeft + "px," + act.offsetTop + "px)";
      pill.style.opacity = "1";
    };
    if (window.MutationObserver){
      new MutationObserver(placePill).observe(html, { attributes: true, attributeFilter: ["data-active-view"] });
      new MutationObserver(placePill).observe(inner, { characterData: true, subtree: true, childList: true });
    }
    window.addEventListener("resize", placePill);
    window.addEventListener("load", placePill);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePill);
    setTimeout(placePill, 60);
    setTimeout(placePill, 450);
  }

  /* ---------- Click ripple — button dabane par halki si leher ---------- */
  if (!reduce){
    document.addEventListener("pointerdown", function(e){
      var t = e.target && e.target.closest ? e.target.closest("button, .btn, .chip, .back-btn, .subnav a, .tb-bell") : null;
      if (!t || t.disabled) return;
      var r = t.getBoundingClientRect();
      if (!r.width || !r.height) return;
      t.classList.add("rip-host");
      var s = document.createElement("span");
      s.className = "rip";
      var d = Math.max(r.width, r.height) * 1.15;
      s.style.width = d + "px";
      s.style.height = d + "px";
      s.style.left = (e.clientX - r.left - d / 2) + "px";
      s.style.top = (e.clientY - r.top - d / 2) + "px";
      t.appendChild(s);
      setTimeout(function(){ if (s.parentNode) s.parentNode.removeChild(s); }, 680);
    });
  }

  /* ---------- Card tilt — sirf mouse wale devices par, bohat halka ---------- */
  if (!reduce && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches){
    var tiltEls = document.querySelectorAll(".kpi,.cat-card,.pkg,.link-card,.sw-stat");
    Array.prototype.forEach.call(tiltEls, function(elm){
      elm.addEventListener("pointerenter", function(){ elm.classList.add("tilt-on"); });
      elm.addEventListener("pointermove", function(e){
        var r = elm.getBoundingClientRect();
        if (!r.width) return;
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        elm.style.transform = "translateY(-5px) perspective(720px) rotateX(" + (-y * 3.2).toFixed(2) + "deg) rotateY(" + (x * 3.2).toFixed(2) + "deg)";
      });
      elm.addEventListener("pointerleave", function(){
        elm.style.transform = "";
        elm.classList.remove("tilt-on");
      });
    });
  }

  /* ---------- Tun-tun button sounds — Web Audio se synthesized soft pop,
     do-note wali. Pehli interaction se pehle kabhi nahi bajti; Sound
     button se band ho sakti hai. ---------- */
  var sBtn = document.getElementById("soundBtn");
  var sLbl = sBtn ? sBtn.querySelector(".sound-lbl") : null;
  var sIco = sBtn ? sBtn.querySelector(".sound-ico") : null;
  var sOn = true, sCtx = null, sMaster = null;
  var SOUND_LBL = { en: "Sound", ur: "آواز", ar: "الصوت", es: "Sonido", fr: "Son", de: "Ton", tr: "Ses", ja: "サウンド", zh: "声音" };
  function syncSoundLbl(){
    if (!sLbl) return;
    var l = html.getAttribute("lang") || "en";
    sLbl.textContent = SOUND_LBL[l] || "Sound";
  }
  if (window.MutationObserver) new MutationObserver(syncSoundLbl).observe(html, { attributes: true, attributeFilter: ["lang"] });
  syncSoundLbl();
  function sEnsure(){
    if (sCtx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    sCtx = new AC();
    var f = sCtx.createBiquadFilter();
    f.type = "lowpass"; f.frequency.value = 5200;
    sMaster = sCtx.createGain(); sMaster.gain.value = 0.5;
    sMaster.connect(f); f.connect(sCtx.destination);
    return true;
  }
  function pop(f0, f1, t, dur, vol){
    var o = sCtx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    var g = sCtx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(sMaster);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function tun(){
    if (!sOn || !sEnsure()) return;
    if (sCtx.resume) sCtx.resume();
    var t = sCtx.currentTime + 0.01;
    pop(920, 540, t, 0.085, 0.20);
    pop(1240, 760, t + 0.075, 0.1, 0.15);
  }
  document.addEventListener("click", function(e){
    if (!sOn) return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("#soundBtn")) return;
    if (t.closest("input, textarea")) return;
    tun();
  });
  if (sBtn){
    sBtn.addEventListener("click", function(){
      sOn = !sOn;
      sBtn.setAttribute("aria-pressed", sOn ? "true" : "false");
      sBtn.classList.toggle("off", !sOn);
      if (sIco) sIco.textContent = sOn ? "🔊" : "🔇";
      if (sOn) tun();
    });
  }
})();

;

/* Themes Shop — mini previews ki sidebar interactivity + category filter.
   Har theme ka demo data neeche hai; sidebar click par stats aur chart badalte hain. */
(function(){
  "use strict";
  var DATA = {"mercato": {"type": "bars", "pages": [{"t": "Overview", "s": [["Revenue", "$85.5k", "\u2198 \u22122.7%"], ["Orders", "9,058", "\u2198 \u221219.7%"], ["Products", "5,451", "\u2197 +16.5%"]], "c": [82, 53, 30, 45, 24, 73, 67]}, {"t": "Orders", "s": [["Revenue", "$50.4k", "\u2198 \u221224.7%"], ["Orders", "8,865", "\u2197 +8.1%"], ["Products", "1,942", "\u2197 +8.2%"]], "c": [75, 35, 41, 52, 41, 64, 65]}, {"t": "Reports", "s": [["Revenue", "$82.0k", "\u2198 \u22126.5%"], ["Orders", "667", "\u2197 +11.0%"], ["Products", "7,729", "\u2198 \u221216.4%"]], "c": [74, 28, 37, 31, 81, 92, 88]}]}, "glassy": {"type": "line", "pages": [{"t": "Overview", "s": [["MRR", "$30.2k", "\u2197 +14.2%"], ["Active Users", "252", "\u2197 +25.8%"], ["Churn", "4.3%", "\u2198 \u22120.8%"]], "c": [32, 55, 85, 80, 51, 27, 63]}, {"t": "Usage", "s": [["MRR", "$49.1k", "\u2197 +2.1%"], ["Active Users", "6,287", "\u2197 +28.2%"], ["Churn", "5.1%", "\u2198 \u22121.2%"]], "c": [24, 31, 93, 45, 60, 88, 97]}, {"t": "Reports", "s": [["MRR", "$48.3k", "\u2198 \u221215.5%"], ["Active Users", "2,016", "\u2197 +11.2%"], ["Churn", "3.8%", "\u2198 \u22120.6%"]], "c": [88, 58, 42, 90, 23, 54, 81]}]}, "emerald": {"type": "donut", "pages": [{"t": "Overview", "s": [["Revenue", "$79.3k", "\u2198 \u22122.4%"], ["Transactions", "7,652", "\u2198 \u221215.0%"], ["Profit", "$60.5k", "\u2197 +20.7%"]], "c": 87}, {"t": "Transactions", "s": [["Revenue", "$63.1k", "\u2197 +6.0%"], ["Transactions", "7,736", "\u2197 +9.1%"], ["Profit", "$65.6k", "\u2198 \u22127.8%"]], "c": 95}, {"t": "Reports", "s": [["Revenue", "$57.2k", "\u2197 +14.5%"], ["Transactions", "5,863", "\u2197 +1.5%"], ["Profit", "$80.5k", "\u2197 +12.7%"]], "c": 79}]}, "ocean": {"type": "area", "pages": [{"t": "Overview", "s": [["Sessions", "3,783", "\u2197 +23.8%"], ["Signups", "7,944", "\u2197 +2.4%"], ["Conversion", "3.4%", "\u2197 +0.4%"]], "c": [53, 45, 90, 38, 24, 82, 37]}, {"t": "Traffic", "s": [["Sessions", "4,264", "\u2197 +9.5%"], ["Signups", "2,538", "\u2197 +23.2%"], ["Conversion", "2.8%", "\u2198 \u22120.3%"]], "c": [63, 31, 85, 40, 51, 93, 88]}, {"t": "Reports", "s": [["Sessions", "2,461", "\u2197 +21.0%"], ["Signups", "8,026", "\u2197 +13.1%"], ["Conversion", "3.1%", "\u2197 +0.5%"]], "c": [90, 60, 30, 30, 23, 66, 29]}]}, "sunset": {"type": "bars", "pages": [{"t": "Overview", "s": [["Sales", "$31.2k", "\u2197 +21.8%"], ["Orders", "2,182", "\u2198 \u221210.2%"], ["Visitors", "7,181", "\u2198 \u221219.6%"]], "c": [40, 94, 88, 89, 66, 70, 58]}, {"t": "Orders", "s": [["Sales", "$52.2k", "\u2197 +25.1%"], ["Orders", "7,319", "\u2197 +12.2%"], ["Visitors", "4,821", "\u2198 \u221210.4%"]], "c": [46, 82, 18, 70, 53, 37, 51]}, {"t": "Reports", "s": [["Sales", "$51.0k", "\u2197 +19.3%"], ["Orders", "4,991", "\u2197 +3.8%"], ["Visitors", "5,148", "\u2197 +7.0%"]], "c": [78, 58, 32, 22, 89, 27, 31]}]}, "minimal": {"type": "meters", "pages": [{"t": "Overview", "s": [["Tasks Done", "9,025", "\u2198 \u22123.4%"], ["Projects", "9,051", "\u2197 +14.3%"], ["Team Online", "12", "\u2198 \u22123.8%"]], "c": [["Organic", 91], ["Social", 51], ["Ads", 86], ["Referral", 64]]}, {"t": "Activity", "s": [["Tasks Done", "9,789", "\u2197 +8.4%"], ["Projects", "9,393", "\u2197 +12.5%"], ["Team Online", "14", "\u2197 +7.3%"]], "c": [["Organic", 84], ["Social", 35], ["Ads", 55], ["Referral", 51]]}, {"t": "Reports", "s": [["Tasks Done", "7,997", "\u2197 +26.6%"], ["Projects", "4,437", "\u2198 \u221214.8%"], ["Team Online", "11", "\u2197 +13.5%"]], "c": [["Organic", 39], ["Social", 50], ["Ads", 84], ["Referral", 88]]}]}, "vaultx": {"type": "line", "pages": [{"t": "Overview", "s": [["Portfolio", "$53.5k", "\u2198 \u221222.1%"], ["Trades", "2,646", "\u2197 +26.8%"], ["Profit", "$7.6k", "\u2198 \u221223.4%"]], "c": [97, 33, 68, 60, 39, 19, 23]}, {"t": "Trading", "s": [["Portfolio", "$86.2k", "\u2197 +17.1%"], ["Trades", "9,738", "\u2197 +5.0%"], ["Profit", "$42.0k", "\u2197 +1.5%"]], "c": [62, 51, 26, 35, 83, 45, 41]}, {"t": "Reports", "s": [["Portfolio", "$14.4k", "\u2197 +11.8%"], ["Trades", "941", "\u2197 +19.0%"], ["Profit", "$92.9k", "\u2197 +11.7%"]], "c": [84, 24, 80, 39, 24, 73, 93]}]}, "medicore": {"type": "bars", "pages": [{"t": "Overview", "s": [["Patients Today", "2,817", "\u2197 +18.9%"], ["Appointments", "2,355", "\u2197 +21.4%"], ["Beds Free", "18", "\u2197 +22.0%"]], "c": [88, 82, 89, 32, 31, 41, 50]}, {"t": "Patients", "s": [["Patients Today", "2,793", "\u2197 +4.5%"], ["Appointments", "6,243", "\u2197 +11.4%"], ["Beds Free", "42", "\u2198 \u221228.2%"]], "c": [25, 68, 44, 43, 44, 18, 67]}, {"t": "Reports", "s": [["Patients Today", "9,239", "\u2197 +18.1%"], ["Appointments", "7,288", "\u2197 +6.7%"], ["Beds Free", "26", "\u2197 +2.9%"]], "c": [52, 76, 52, 33, 61, 62, 98]}]}, "fitpulse": {"type": "meters", "pages": [{"t": "Overview", "s": [["Members", "4,975", "\u2197 +13.8%"], ["Check-ins", "1,047", "\u2197 +8.0%"], ["Classes", "5,121", "\u2198 \u221222.3%"]], "c": [["Organic", 46], ["Social", 71], ["Ads", 83], ["Referral", 35]]}, {"t": "Workouts", "s": [["Members", "6,777", "\u2197 +11.2%"], ["Check-ins", "9,459", "\u2197 +5.8%"], ["Classes", "8,514", "\u2197 +6.1%"]], "c": [["Organic", 56], ["Social", 47], ["Ads", 96], ["Referral", 94]]}, {"t": "Reports", "s": [["Members", "1,601", "\u2197 +16.5%"], ["Check-ins", "4,013", "\u2197 +22.0%"], ["Classes", "5,402", "\u2198 \u221219.5%"]], "c": [["Organic", 81], ["Social", 82], ["Ads", 98], ["Referral", 73]]}]}, "eduboard": {"type": "donut", "pages": [{"t": "Overview", "s": [["Students", "2,237", "\u2197 +3.6%"], ["Attendance", "65%", "\u2197 +24.0%"], ["Courses", "24", "\u2198 \u221225.7%"]], "c": 52}, {"t": "Classes", "s": [["Students", "4,556", "\u2197 +5.0%"], ["Attendance", "70%", "\u2197 +18.5%"], ["Courses", "28", "\u2197 +16.1%"]], "c": 67}, {"t": "Reports", "s": [["Students", "3,084", "\u2198 \u221225.3%"], ["Attendance", "57%", "\u2197 +11.5%"], ["Courses", "21", "\u2198 \u22123.0%"]], "c": 80}]}, "restro": {"type": "bars", "pages": [{"t": "Overview", "s": [["Orders", "5,548", "\u2197 +21.4%"], ["Revenue", "$60.9k", "\u2197 +15.4%"], ["Live Tables", "14", "\u2197 +13.7%"]], "c": [24, 94, 95, 90, 57, 21, 95]}, {"t": "Menu", "s": [["Orders", "6,240", "\u2197 +16.2%"], ["Revenue", "$72.5k", "\u2198 \u221215.4%"], ["Live Tables", "22", "\u2198 \u22125.3%"]], "c": [27, 98, 91, 98, 81, 65, 30]}, {"t": "Reports", "s": [["Orders", "6,987", "\u2198 \u221217.2%"], ["Revenue", "$73.6k", "\u2197 +27.9%"], ["Live Tables", "18", "\u2197 +18.7%"]], "c": [64, 83, 37, 69, 42, 64, 80]}]}, "skytrip": {"type": "line", "pages": [{"t": "Overview", "s": [["Bookings", "8,247", "\u2198 \u221211.3%"], ["Revenue", "$79.3k", "\u2197 +18.8%"], ["Trips Live", "1,646", "\u2197 +15.8%"]], "c": [46, 67, 67, 39, 95, 27, 75]}, {"t": "Trips", "s": [["Bookings", "3,758", "\u2197 +11.2%"], ["Revenue", "$28.7k", "\u2197 +2.1%"], ["Trips Live", "5,998", "\u2197 +1.3%"]], "c": [58, 47, 39, 47, 97, 22, 62]}, {"t": "Reports", "s": [["Bookings", "112", "\u2197 +23.4%"], ["Revenue", "$10.9k", "\u2197 +4.2%"], ["Trips Live", "9,389", "\u2197 +4.2%"]], "c": [80, 80, 45, 49, 72, 82, 30]}]}, "estate": {"type": "donut", "pages": [{"t": "Overview", "s": [["Listings", "2,295", "\u2197 +13.0%"], ["Viewings", "1,450", "\u2198 \u221220.7%"], ["Deals", "3,445", "\u2197 +9.7%"]], "c": 79}, {"t": "Listings", "s": [["Listings", "906", "\u2197 +9.0%"], ["Viewings", "1,341", "\u2197 +15.4%"], ["Deals", "8,749", "\u2198 \u221216.9%"]], "c": 65}, {"t": "Reports", "s": [["Listings", "5,162", "\u2197 +16.9%"], ["Viewings", "1,270", "\u2198 \u221215.6%"], ["Deals", "99", "\u2197 +10.8%"]], "c": 87}]}, "beatwave": {"type": "bars", "pages": [{"t": "Overview", "s": [["Listeners", "4,157", "\u2197 +13.9%"], ["Streams", "4,163", "\u2197 +10.2%"], ["Artists", "5,991", "\u2198 \u22127.1%"]], "c": [67, 19, 65, 78, 95, 94, 50]}, {"t": "Playlists", "s": [["Listeners", "4,881", "\u2198 \u22124.5%"], ["Streams", "5,381", "\u2197 +16.2%"], ["Artists", "3,353", "\u2198 \u22125.3%"]], "c": [47, 65, 95, 66, 86, 78, 95]}, {"t": "Reports", "s": [["Listeners", "3,335", "\u2197 +4.5%"], ["Streams", "2,149", "\u2197 +2.4%"], ["Artists", "3,789", "\u2197 +16.5%"]], "c": [82, 21, 44, 84, 60, 89, 74]}]}, "gamecore": {"type": "line", "pages": [{"t": "Overview", "s": [["Players Online", "3,667", "\u2197 +26.2%"], ["Matches", "6,978", "\u2197 +5.5%"], ["Win Rate", "63%", "\u2197 +21.0%"]], "c": [49, 85, 85, 52, 80, 55, 76]}, {"t": "Matches", "s": [["Players Online", "3,929", "\u2197 +3.4%"], ["Matches", "3,790", "\u2197 +13.1%"], ["Win Rate", "39%", "\u2198 \u22122.1%"]], "c": [82, 80, 86, 34, 25, 65, 38]}, {"t": "Reports", "s": [["Players Online", "8,867", "\u2197 +27.0%"], ["Matches", "7,550", "\u2197 +15.2%"], ["Win Rate", "50%", "\u2197 +10.0%"]], "c": [49, 50, 96, 88, 34, 43, 45]}]}, "bankcore": {"type": "area", "pages": [{"t": "Overview", "s": [["Accounts", "7,065", "\u2197 +19.8%"], ["Deposits", "$33.6k", "\u2197 +19.2%"], ["Loans", "8,575", "\u2197 +2.1%"]], "c": [37, 98, 58, 39, 39, 40, 51]}, {"t": "Accounts", "s": [["Accounts", "2,990", "\u2197 +11.9%"], ["Deposits", "$73.7k", "\u2197 +8.6%"], ["Loans", "7,928", "\u2197 +5.8%"]], "c": [49, 26, 53, 58, 68, 36, 62]}, {"t": "Reports", "s": [["Accounts", "5,767", "\u2197 +3.3%"], ["Deposits", "$14.1k", "\u2197 +27.2%"], ["Loans", "3,373", "\u2198 \u221224.9%"]], "c": [38, 20, 88, 19, 59, 19, 43]}]}, "shopkart": {"type": "bars", "pages": [{"t": "Overview", "s": [["Sales", "$20.3k", "\u2197 +24.1%"], ["Orders", "7,648", "\u2197 +13.6%"], ["Returns", "459", "\u2197 +4.2%"]], "c": [80, 39, 78, 75, 18, 34, 92]}, {"t": "Products", "s": [["Sales", "$45.1k", "\u2197 +25.0%"], ["Orders", "9,368", "\u2197 +10.5%"], ["Returns", "562", "\u2197 +3.8%"]], "c": [83, 31, 70, 87, 45, 70, 41]}, {"t": "Reports", "s": [["Sales", "$82.6k", "\u2197 +12.5%"], ["Orders", "9,468", "\u2197 +28.1%"], ["Returns", "568", "\u2197 +5.1%"]], "c": [92, 89, 32, 41, 43, 95, 48]}]}, "logiflow": {"type": "meters", "pages": [{"t": "Overview", "s": [["Deliveries", "6,498", "\u2197 +7.6%"], ["Vehicles", "5,021", "\u2197 +9.9%"], ["On-Time", "72%", "\u2197 +24.3%"]], "c": [["Organic", 63], ["Social", 63], ["Ads", 95], ["Referral", 61]]}, {"t": "Fleet", "s": [["Deliveries", "6,456", "\u2197 +11.6%"], ["Vehicles", "5,742", "\u2197 +18.1%"], ["On-Time", "68%", "\u2197 +2.0%"]], "c": [["Organic", 74], ["Social", 91], ["Ads", 89], ["Referral", 30]]}, {"t": "Reports", "s": [["Deliveries", "4,936", "\u2197 +23.1%"], ["Vehicles", "4,829", "\u2197 +3.7%"], ["On-Time", "40%", "\u2197 +9.1%"]], "c": [["Organic", 73], ["Social", 31], ["Ads", 31], ["Referral", 46]]}]}, "agro": {"type": "donut", "pages": [{"t": "Overview", "s": [["Sales", "$60.4k", "\u2198 \u22126.3%"], ["Fields", "6,367", "\u2198 \u221211.7%"], ["Harvest (kg)", "9,538", "\u2197 +14.5%"]], "c": 83}, {"t": "Fields", "s": [["Sales", "$94.7k", "\u2197 +4.3%"], ["Fields", "6,522", "\u2197 +8.5%"], ["Harvest (kg)", "4,462", "\u2198 \u22129.4%"]], "c": 80}, {"t": "Reports", "s": [["Sales", "$32.9k", "\u2197 +24.9%"], ["Fields", "2,454", "\u2197 +14.0%"], ["Harvest (kg)", "9,242", "\u2197 +5.5%"]], "c": 82}]}, "legal": {"type": "meters", "pages": [{"t": "Overview", "s": [["Cases", "5,961", "\u2197 +27.7%"], ["Clients", "6,669", "\u2197 +27.5%"], ["Billable Hours", "947", "\u2197 +19.6%"]], "c": [["Organic", 53], ["Social", 45], ["Ads", 94], ["Referral", 53]]}, {"t": "Cases", "s": [["Cases", "491", "\u2197 +14.1%"], ["Clients", "6,288", "\u2198 \u221211.0%"], ["Billable Hours", "4,286", "\u2198 \u22129.6%"]], "c": [["Organic", 88], ["Social", 92], ["Ads", 43], ["Referral", 90]]}, {"t": "Reports", "s": [["Cases", "827", "\u2198 \u221212.2%"], ["Clients", "1,876", "\u2197 +13.5%"], ["Billable Hours", "3,524", "\u2197 +8.3%"]], "c": [["Organic", 93], ["Social", 69], ["Ads", 41], ["Referral", 86]]}]}, "hotellux": {"type": "line", "pages": [{"t": "Overview", "s": [["Bookings", "655", "\u2197 +6.8%"], ["Occupancy", "82%", "\u2197 +25.1%"], ["Guests", "7,099", "\u2198 \u221223.5%"]], "c": [24, 93, 29, 55, 74, 60, 40]}, {"t": "Rooms", "s": [["Bookings", "591", "\u2197 +23.6%"], ["Occupancy", "91%", "\u2197 +2.6%"], ["Guests", "5,275", "\u2197 +17.3%"]], "c": [92, 56, 85, 93, 50, 23, 88]}, {"t": "Reports", "s": [["Bookings", "5,810", "\u2197 +11.5%"], ["Occupancy", "40%", "\u2197 +5.8%"], ["Guests", "4,249", "\u2197 +27.9%"]], "c": [18, 63, 21, 25, 75, 77, 57]}]}, "petcare": {"type": "bars", "pages": [{"t": "Overview", "s": [["Appointments", "2,364", "\u2197 +21.1%"], ["Pets", "2,570", "\u2198 \u221220.4%"], ["Sales", "$35.2k", "\u2197 +13.7%"]], "c": [41, 43, 84, 93, 87, 65, 43]}, {"t": "Visits", "s": [["Appointments", "7,366", "\u2197 +18.2%"], ["Pets", "9,794", "\u2197 +24.3%"], ["Sales", "$29.9k", "\u2197 +25.4%"]], "c": [23, 70, 55, 74, 40, 57, 32]}, {"t": "Reports", "s": [["Appointments", "368", "\u2197 +13.8%"], ["Pets", "5,504", "\u2198 \u221212.1%"], ["Sales", "$57.2k", "\u2197 +27.6%"]], "c": [67, 46, 51, 97, 52, 28, 18]}]}, "garage": {"type": "meters", "pages": [{"t": "Overview", "s": [["Jobs Done", "8,383", "\u2197 +20.7%"], ["Vehicles In", "4,553", "\u2197 +5.5%"], ["Revenue", "$38.9k", "\u2198 \u221224.2%"]], "c": [["Organic", 49], ["Social", 42], ["Ads", 39], ["Referral", 42]]}, {"t": "Jobs", "s": [["Jobs Done", "4,099", "\u2197 +13.0%"], ["Vehicles In", "6,051", "\u2197 +5.4%"], ["Revenue", "$43.4k", "\u2197 +21.7%"]], "c": [["Organic", 34], ["Social", 38], ["Ads", 84], ["Referral", 43]]}, {"t": "Reports", "s": [["Jobs Done", "2,793", "\u2197 +16.8%"], ["Vehicles In", "6,248", "\u2198 \u22122.9%"], ["Revenue", "$88.9k", "\u2198 \u221224.9%"]], "c": [["Organic", 66], ["Social", 84], ["Ads", 82], ["Referral", 80]]}]}, "salon": {"type": "donut", "pages": [{"t": "Overview", "s": [["Appointments", "4,198", "\u2198 \u221226.4%"], ["Clients", "939", "\u2197 +4.0%"], ["Sales", "$59.3k", "\u2197 +22.2%"]], "c": 83}, {"t": "Services", "s": [["Appointments", "7,436", "\u2198 \u22128.5%"], ["Clients", "9,304", "\u2197 +2.4%"], ["Sales", "$46.3k", "\u2197 +27.2%"]], "c": 64}, {"t": "Reports", "s": [["Appointments", "7,958", "\u2197 +14.7%"], ["Clients", "6,105", "\u2197 +27.7%"], ["Sales", "$23.6k", "\u2197 +8.8%"]], "c": 73}]}, "folio": {"type": "line", "pages": [{"t": "Overview", "s": [["Shoots", "5,052", "\u2198 \u221221.0%"], ["Clients", "6,535", "\u2197 +5.1%"], ["Bookings", "2,337", "\u2198 \u221227.1%"]], "c": [50, 95, 87, 67, 83, 91, 63]}, {"t": "Gallery", "s": [["Shoots", "8,940", "\u2197 +21.3%"], ["Clients", "1,352", "\u2197 +21.7%"], ["Bookings", "6,523", "\u2197 +17.7%"]], "c": [48, 66, 47, 77, 19, 28, 97]}, {"t": "Reports", "s": [["Shoots", "3,440", "\u2197 +3.5%"], ["Clients", "4,817", "\u2197 +26.2%"], ["Bookings", "3,368", "\u2197 +16.0%"]], "c": [97, 93, 68, 31, 60, 83, 67]}]}, "newsroom": {"type": "bars", "pages": [{"t": "Overview", "s": [["Articles", "8,664", "\u2197 +18.7%"], ["Readers", "1,037", "\u2197 +13.8%"], ["Comments", "7,615", "\u2197 +20.4%"]], "c": [98, 30, 21, 48, 70, 88, 78]}, {"t": "Stories", "s": [["Articles", "3,764", "\u2197 +7.6%"], ["Readers", "6,271", "\u2197 +27.1%"], ["Comments", "8,625", "\u2198 \u22127.4%"]], "c": [74, 44, 29, 70, 29, 22, 32]}, {"t": "Reports", "s": [["Articles", "6,287", "\u2197 +2.7%"], ["Readers", "3,133", "\u2198 \u221225.9%"], ["Comments", "5,845", "\u2197 +22.0%"]], "c": [84, 77, 96, 89, 97, 24, 31]}]}, "charity": {"type": "donut", "pages": [{"t": "Overview", "s": [["Donations", "$87.8k", "\u2198 \u22123.6%"], ["Donors", "9,239", "\u2197 +15.9%"], ["Campaigns", "9,712", "\u2197 +4.4%"]], "c": 57}, {"t": "Campaigns", "s": [["Donations", "$13.3k", "\u2198 \u221219.6%"], ["Donors", "8,001", "\u2198 \u221220.2%"], ["Campaigns", "5,026", "\u2198 \u221213.8%"]], "c": 96}, {"t": "Reports", "s": [["Donations", "$25.5k", "\u2197 +12.7%"], ["Donors", "639", "\u2198 \u221212.1%"], ["Campaigns", "9,586", "\u2197 +19.8%"]], "c": 52}]}, "construct": {"type": "meters", "pages": [{"t": "Overview", "s": [["Projects", "6,332", "\u2197 +1.3%"], ["Workers", "9,524", "\u2197 +18.9%"], ["Tasks", "7,950", "\u2197 +18.1%"]], "c": [["Organic", 52], ["Social", 44], ["Ads", 90], ["Referral", 72]]}, {"t": "Sites", "s": [["Projects", "8,946", "\u2197 +4.3%"], ["Workers", "9,754", "\u2197 +22.7%"], ["Tasks", "8,407", "\u2197 +23.7%"]], "c": [["Organic", 94], ["Social", 58], ["Ads", 39], ["Referral", 30]]}, {"t": "Reports", "s": [["Projects", "8,641", "\u2198 \u221224.7%"], ["Workers", "9,783", "\u2197 +17.0%"], ["Tasks", "2,996", "\u2197 +25.3%"]], "c": [["Organic", 76], ["Social", 71], ["Ads", 72], ["Referral", 83]]}]}, "evvolt": {"type": "line", "pages": [{"t": "Overview", "s": [["Charges", "6,589", "\u2198 \u221220.6%"], ["Stations", "1,788", "\u2197 +17.4%"], ["Energy (kWh)", "2,774", "\u2197 +13.8%"]], "c": [98, 65, 58, 84, 84, 68, 22]}, {"t": "Stations", "s": [["Charges", "5,302", "\u2197 +12.7%"], ["Stations", "2,267", "\u2198 \u221214.9%"], ["Energy (kWh)", "6,254", "\u2197 +11.7%"]], "c": [83, 63, 90, 91, 47, 55, 34]}, {"t": "Reports", "s": [["Charges", "8,730", "\u2197 +21.8%"], ["Stations", "1,341", "\u2197 +11.3%"], ["Energy (kWh)", "5,560", "\u2197 +28.3%"]], "c": [54, 61, 48, 29, 91, 68, 24]}]}, "peoplehr": {"type": "bars", "pages": [{"t": "Overview", "s": [["Employees", "2,166", "\u2198 \u221211.4%"], ["Open Roles", "2,938", "\u2197 +18.3%"], ["Interviews", "1,299", "\u2197 +18.1%"]], "c": [29, 54, 97, 87, 73, 22, 40]}, {"t": "Hiring", "s": [["Employees", "5,043", "\u2197 +8.1%"], ["Open Roles", "4,044", "\u2197 +11.5%"], ["Interviews", "4,049", "\u2197 +9.6%"]], "c": [54, 21, 58, 84, 66, 56, 26]}, {"t": "Reports", "s": [["Employees", "1,701", "\u2197 +6.1%"], ["Open Roles", "3,536", "\u2197 +3.4%"], ["Interviews", "4,922", "\u2197 +6.3%"]], "c": [69, 96, 58, 72, 66, 90, 86]}]}, "invoice": {"type": "area", "pages": [{"t": "Overview", "s": [["Invoices", "6,812", "\u2198 \u221220.2%"], ["Paid", "$70.0k", "\u2197 +8.0%"], ["Pending", "$90.1k", "\u2197 +27.1%"]], "c": [42, 65, 66, 79, 90, 89, 42]}, {"t": "Clients", "s": [["Invoices", "5,875", "\u2197 +11.2%"], ["Paid", "$60.4k", "\u2197 +2.5%"], ["Pending", "$54.0k", "\u2197 +12.5%"]], "c": [62, 85, 56, 86, 72, 76, 39]}, {"t": "Reports", "s": [["Invoices", "1,014", "\u2197 +14.7%"], ["Paid", "$29.7k", "\u2197 +26.3%"], ["Pending", "$83.3k", "\u2197 +9.2%"]], "c": [86, 98, 73, 54, 89, 60, 20]}]}, "cinema": {"type": "donut", "pages": [{"t": "Overview", "s": [["Tickets", "7,347", "\u2197 +23.3%"], ["Shows", "6,003", "\u2197 +19.2%"], ["Revenue", "$69.7k", "\u2197 +5.6%"]], "c": 83}, {"t": "Shows", "s": [["Tickets", "9,704", "\u2197 +3.9%"], ["Shows", "5,621", "\u2197 +17.8%"], ["Revenue", "$72.4k", "\u2197 +14.0%"]], "c": 75}, {"t": "Reports", "s": [["Tickets", "1,450", "\u2197 +24.9%"], ["Shows", "3,441", "\u2198 \u221212.8%"], ["Revenue", "$13.6k", "\u2197 +8.1%"]], "c": 64}]}};
  function pts(vals){
    return vals.map(function(v, i){ return (i * 16.66).toFixed(1) + "," + (42 - (v / 100) * 38 - 2).toFixed(1); }).join(" ");
  }
  function chartHTML(type, c){
    if (type === "bars"){
      return '<div class="tp-bars">' + c.map(function(v){ return '<i style="height:' + v + '%"></i>'; }).join("") + "</div>";
    }
    if (type === "line" || type === "area"){
      var p = pts(c);
      var fill = type === "area" ? '<polygon class="tp-fill" points="0,42 ' + p + ' 100,42"></polygon>' : "";
      return '<svg class="tp-svg" viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden="true">' + fill +
        '<polyline class="tp-line" pathLength="100" points="' + p + '"></polyline></svg>';
    }
    if (type === "donut"){
      var off = (163.4 * (1 - c / 100)).toFixed(1);
      return '<div class="tp-donut"><svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle class="tp-dbg" cx="32" cy="32" r="26"></circle>' +
        '<circle class="tp-dfg" cx="32" cy="32" r="26" style="stroke-dashoffset:' + off + '"></circle></svg><b>' + c + "%</b></div>";
    }
    return '<div class="tp-meters">' + c.map(function(m){
      return '<div class="tp-meter"><span>' + m[0] + '</span><span class="tp-track"><i style="width:' + m[1] + '%"></i></span><b>' + m[1] + "%</b></div>";
    }).join("") + "</div>";
  }
  document.addEventListener("click", function(e){
    var btn = e.target && e.target.closest ? e.target.closest(".tp-nav") : null;
    if (!btn) return;
    var tp = btn.closest(".tp");
    if (!tp) return;
    var d = DATA[tp.getAttribute("data-theme")];
    if (!d) return;
    var page = d.pages[parseInt(btn.getAttribute("data-pv"), 10) || 0];
    if (!page) return;
    var navs = tp.querySelectorAll(".tp-nav");
    for (var i = 0; i < navs.length; i++) navs[i].classList.toggle("on", navs[i] === btn);
    tp.querySelector(".tp-title").textContent = page.t;
    var stats = tp.querySelectorAll(".tp-stat");
    page.s.forEach(function(s, j){
      if (!stats[j]) return;
      stats[j].querySelector("small").textContent = s[0];
      stats[j].querySelector("b").textContent = s[1];
      stats[j].querySelector("em").textContent = s[2];
    });
    tp.querySelector(".tp-chart").innerHTML = chartHTML(d.type, page.c);
    tp.classList.remove("swap");
    void tp.offsetWidth;
    tp.classList.add("swap");
  });
  var fbtns = document.querySelectorAll(".th-filter button");
  for (var k = 0; k < fbtns.length; k++){
    fbtns[k].addEventListener("click", function(){
      /* Scope per section: dashboard filter sirf #themes cards, Shopify filter sirf #shopify-themes cards. */
      var group = this.closest(".th-filter");
      var scope = this.closest("section") || document;
      var f = this.getAttribute("data-f");
      var gbtns = group ? group.querySelectorAll("button") : [this];
      for (var a = 0; a < gbtns.length; a++) gbtns[a].classList.toggle("on", gbtns[a] === this);
      var cards = scope.querySelectorAll(".theme-card");
      for (var b = 0; b < cards.length; b++){
        cards[b].classList.toggle("hide", f !== "all" && cards[b].getAttribute("data-cat") !== f);
      }
    });
  }
})();

;

/* ===== Dec 9 update — hamburger menu, prompt copy, live tools ===== */
(function(){
  "use strict";
  /* ---------- Hamburger drawer (mobile) ---------- */
  var nav = document.querySelector(".chips");
  var menuBtn = document.getElementById("menuBtn");
  var backdrop = document.getElementById("navBackdrop");
  function setMenu(open){
    if (!nav) return;
    nav.classList.toggle("open", open);
    if (backdrop) backdrop.classList.toggle("show", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuBtn) menuBtn.addEventListener("click", function(){ setMenu(!nav.classList.contains("open")); });
  if (backdrop) backdrop.addEventListener("click", function(){ setMenu(false); });
  if (nav) nav.addEventListener("click", function(e){ if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") setMenu(false); });

  /* ---------- Prompt copy buttons ---------- */
  document.addEventListener("click", function(e){
    var btn = e.target && e.target.closest ? e.target.closest(".copy-btn") : null;
    if (!btn) return;
    var card = btn.closest(".prompt-card");
    if (!card) return;
    var txt = card.querySelector(".prompt-text");
    var ok = card.querySelector(".copy-ok");
    if (!txt) return;
    var text = txt.textContent.replace(/\s+/g, " ").trim();
    /* Batch 4a dedupe: card par chhota marker hai — copy mein poora standard negative prompt wapas lagao */
    text = text.replace("[CKL standard negative prompt — printed once in the note at the top of this page]", "no text, no watermark, no logo, no distorted hands, no extra fingers, no blurry faces, no plastic AI look");
    function done(){
      if (ok){ ok.textContent = "✓ Copied — now paste it into your AI tool"; setTimeout(function(){ ok.textContent = ""; }, 3200); }
      btn.textContent = "✓ Copied";
      setTimeout(function(){ btn.textContent = "📋 Copy Prompt"; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { if (ok) ok.textContent = "Copy didn't work — please select the text and copy it manually"; }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Crypto — CoinGecko live ---------- */
  var COINS = [
    ["bitcoin","Bitcoin","BTC"],["ethereum","Ethereum","ETH"],["tether","Tether","USDT"],
    ["binancecoin","BNB","BNB"],["solana","Solana","SOL"],["ripple","XRP","XRP"],
    ["dogecoin","Dogecoin","DOGE"],["cardano","Cardano","ADA"]
  ];
  var cryptoGrid = document.getElementById("cryptoGrid");
  var cryptoStatus = document.getElementById("cryptoStatus");
  function fmtUSD(v){ return "$" + Number(v).toLocaleString("en-US",{maximumFractionDigits: v < 1 ? 4 : 2, minimumFractionDigits: v < 1 ? 2 : 2}); }
  function fmtPKR(v){ return "Rs " + Math.round(Number(v)).toLocaleString("en-US"); }
  function loadCrypto(){
    if (!cryptoGrid) return;
    if (cryptoStatus) cryptoStatus.textContent = "Status: live prices are loading…";
    fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether,binancecoin,solana,ripple,dogecoin,cardano&vs_currencies=usd,pkr&include_24hr_change=true&include_last_updated_at=true")
      .then(function(r){ if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function(d){
        cryptoGrid.innerHTML = "";
        var updated = null;
        COINS.forEach(function(c){
          var p = d[c[0]]; if (!p) return;
          if (p.last_updated_at) updated = p.last_updated_at;
          var chg = p.usd_24h_change || 0;
          var div = document.createElement("div");
          div.className = "coin";
          div.innerHTML = '<div class="c-name">' + c[1] + ' <span class="c-sym">' + c[2] + '</span></div>' +
            '<div class="c-usd">' + fmtUSD(p.usd) + '</div>' +
            '<div class="c-pkr">' + fmtPKR(p.pkr) + '</div>' +
            '<div class="chg ' + (chg >= 0 ? "up" : "dn") + '">' + (chg >= 0 ? "▲ +" : "▼ ") + chg.toFixed(2) + '% · 24h</div>';
          cryptoGrid.appendChild(div);
        });
        if (cryptoStatus) cryptoStatus.innerHTML = "Status: <b>LIVE</b> · Source: CoinGecko" + (updated ? " · Updated: " + new Date(updated * 1000).toLocaleTimeString() : "") + " · Auto-refresh: 60s";
      })
      .catch(function(){
        if (cryptoStatus) cryptoStatus.textContent = "Status: live prices could not be loaded (CoinGecko limit or internet) — press Refresh.";
        if (!cryptoGrid.children.length || cryptoGrid.querySelector(".note")) cryptoGrid.innerHTML = '<p class="note">No data received yet — refresh in a little while.</p>';
      });
  }
  var crBtn = document.getElementById("cryptoRefresh");
  if (crBtn) crBtn.addEventListener("click", loadCrypto);
  if (cryptoGrid){ __idle(loadCrypto); setInterval(loadCrypto, 60000); }

  /* ---------- Currency — live rates (open.er-api.com) ---------- */
  var lvRates = null, lvUpdated = "";
  var FALLBACK = { USD:1, PKR:276.27, GBP:0.75, EUR:0.865, AED:3.6725, SAR:3.75, INR:88.4, BDT:122.2, CAD:1.40, AUD:1.538, CNY:7.11, TRY:42.0 };
  var lvAmt = document.getElementById("lvAmt"), lvFrom = document.getElementById("lvFrom"), lvTo = document.getElementById("lvTo");
  var lvOut = document.getElementById("lvOut"), lvRateOut = document.getElementById("lvRateOut"), lvRateFrom = document.getElementById("lvRateFrom"), lvStatus = document.getElementById("lvStatus");
  function lvConvert(){
    if (!lvAmt || !lvOut) return;
    var rates = lvRates || FALLBACK;
    var amt = parseFloat(lvAmt.value) || 0, f = lvFrom.value, t = lvTo.value;
    if (!rates[f] || !rates[t]) return;
    var out = amt / rates[f] * rates[t];
    var dec = (t === "PKR" || t === "INR" || t === "BDT") ? 0 : 2;
    lvOut.textContent = t + " " + out.toLocaleString("en-US",{minimumFractionDigits:dec, maximumFractionDigits:dec});
    lvRateFrom.textContent = f;
    lvRateOut.textContent = "= " + t + " " + (rates[t] / rates[f]).toLocaleString("en-US",{maximumFractionDigits:4});
  }
  function loadRates(){
    if (lvStatus) lvStatus.textContent = (window.__curLang==="ur-roman") ? "Status: live rates load ho rahe hain…" : "Status: loading live rates…";
    fetch("https://open.er-api.com/v6/latest/USD")
      .then(function(r){ if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function(d){
        if (!d || !d.rates || !d.rates.PKR) throw new Error("bad data");
        lvRates = d.rates; lvUpdated = d.time_last_update_utc || "";
        lvConvert();
        if (lvStatus) lvStatus.innerHTML = "Status: <b>LIVE rates</b> · Source: open.er-api.com" + (lvUpdated ? " · Updated: " + lvUpdated : "");
      })
      .catch(function(){
        lvRates = null; lvConvert();
        if (lvStatus) lvStatus.textContent = "Status: live rates could not load — showing indicative fallback rates (updated 10 Dec 2026). Please reload to try again.";
      });
  }
  if (lvAmt){
    [lvAmt, lvFrom, lvTo].forEach(function(el){ el.addEventListener("input", lvConvert); el.addEventListener("change", lvConvert); });
    var sw = document.getElementById("lvSwap");
    if (sw) sw.addEventListener("click", function(){ var v = lvFrom.value; lvFrom.value = lvTo.value; lvTo.value = v; lvConvert(); });
    var rf = document.getElementById("lvRefresh");
    if (rf) rf.addEventListener("click", loadRates);
    lvConvert(); __idle(loadRates);
  }

  /* ---------- Weather — Open-Meteo live ---------- */
  var wxOut = document.getElementById("wxOut");
  var WXC = {0:["☀️","Saaf aasman"],1:["🌤️","Mostly clear"],2:["⛅","Thode badal"],3:["☁️","Badal chhaye"],45:["🌫️","Dhund"],48:["🌫️","Dhund"],51:["🌦️","Halki boonda-bandi"],53:["🌦️","Boonda-bandi"],55:["🌦️","Boonda-bandi"],61:["🌧️","Halki barish"],63:["🌧️","Barish"],65:["🌧️","Tez barish"],66:["🌧️","Jamti barish"],67:["🌧️","Jamti barish"],71:["🌨️","Halki barf"],73:["🌨️","Barf"],75:["🌨️","Tez barf"],77:["🌨️","Barf ke daane"],80:["🌦️","Barish ke jhakkar"],81:["🌧️","Barish ke jhakkar"],82:["⛈️","Shadeed jhakkar"],85:["🌨️","Barf ke jhakkar"],86:["🌨️","Barf ke jhakkar"],95:["⛈️","Garaj chamak"],96:["⛈️","Thunderstorm with hail"],99:["⛈️","Thunderstorm with hail"]};
  function wxInfo(code){ return WXC[code] || ["🌡️","—"]; }
  function loadWeather(city){
    if (!wxOut) return;
    city = (city || "").trim();
    if (!city){ wxOut.innerHTML = '<p class="note">Please enter a city name first.</p>'; return; }
    wxOut.innerHTML = '<p class="note">"' + city + '"\'s live weather is loading…</p>';
    var KNOWN = { chakwal:[32.93286,72.85394,"Chakwal","Pakistan"], lahore:[31.54972,74.34361,"Lahore","Pakistan"], karachi:[24.8608,67.0104,"Karachi","Pakistan"], islamabad:[33.72148,73.04329,"Islamabad","Pakistan"], dubai:[25.276987,55.296249,"Dubai","United Arab Emirates"], london:[51.50853,-0.12574,"London","United Kingdom"] };
    function wxFetch(url){
      var ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var timer = ctl ? setTimeout(function(){ ctl.abort(); }, 20000) : null;
      return fetch(url, ctl ? { signal: ctl.signal } : undefined)
        .then(function(r){ if (timer) clearTimeout(timer); if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .catch(function(e){ if (timer) clearTimeout(timer); throw e; });
    }
    function wxForecast(p){
      return wxFetch("https://api.open-meteo.com/v1/forecast?latitude=" + p.latitude + "&longitude=" + p.longitude + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto")
        .then(function(w){ if (!w || !w.current || !w.daily) throw new Error("bad weather data"); return { place: p, wx: w }; });
    }
    var knownFirst = KNOWN[city.toLowerCase()];
    var wxStart = knownFirst
      ? wxForecast({ latitude:knownFirst[0], longitude:knownFirst[1], name:knownFirst[2], country:knownFirst[3] })
      : wxFetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1&language=en&format=json")
        .then(function(g){
          if (!g || !g.results || !g.results.length) throw new Error("city not found");
          return wxForecast(g.results[0]);
        });
    function wxFallback(){
      /* Open-Meteo fail ho jaye to wttr.in backup — known cities coordinates se,
         taake buyer ko weather hamesha nazar aaye (18 Dec 2026 fix). */
      var k = KNOWN[city.toLowerCase()];
      var q = k ? (k[0] + "," + k[1]) : encodeURIComponent(city);
      return wxFetch("https://wttr.in/" + q + "?format=j1").then(function(d){
        var cur = d && d.current_condition && d.current_condition[0];
        if (!cur) throw new Error("bad fallback data");
        var area = (d.nearest_area && d.nearest_area[0]) || {};
        var name = k ? k[2] : ((area.areaName && area.areaName[0] && area.areaName[0].value) || city);
        var country = k ? k[3] : ((area.country && area.country[0] && area.country[0].value) || "");
        var daily = { time:[], weather_code:[], temperature_2m_max:[], temperature_2m_min:[] };
        (d.weather || []).forEach(function(w){
          daily.time.push(w.date); daily.weather_code.push(3);
          daily.temperature_2m_max.push(parseFloat(w.maxtempC));
          daily.temperature_2m_min.push(parseFloat(w.mintempC));
        });
        return { place:{ name:name, country:country }, wx:{ timezone:"Asia/Karachi",
          current:{ temperature_2m:parseFloat(cur.temp_C), apparent_temperature:parseFloat(cur.FeelsLikeC),
            relative_humidity_2m:parseFloat(cur.humidity), wind_speed_10m:parseFloat(cur.windspeedKmph),
            weather_code:3, desc:(cur.weatherDesc && cur.weatherDesc[0] && cur.weatherDesc[0].value) || "" },
          daily:daily } };
      });
    }
    wxStart
      .catch(function(err){
        return new Promise(function(res){ setTimeout(res, 1500); }).then(function(){
          var k = KNOWN[city.toLowerCase()];
          if (k) return wxForecast({ latitude:k[0], longitude:k[1], name:k[2], country:k[3] });
          throw err;
        });
      })
      .catch(function(){ return wxFallback(); })
      .then(function(res){
        var p = res.place, w = res.wx, cur = w.current;
        var ci = wxInfo(cur.weather_code); if (cur.desc) ci = [ci[0], cur.desc];
        var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        var html = '<div class="wx-now"><span class="wx-temp">' + Math.round(cur.temperature_2m) + '°C</span>' +
          '<span><b>' + p.name + (p.country ? ", " + p.country : "") + '</b> — ' + ci[0] + ' ' + ci[1] + '<br>' +
          '<span style="color:var(--muted);font-weight:700;font-size:.9rem">' + ((window.__curLang==="ur-roman") ? 'Mehsoos: ' : 'Feels like: ') + Math.round(cur.apparent_temperature) + '°C · ' + ((window.__curLang==="ur-roman") ? 'Nami: ' : 'Humidity: ') + cur.relative_humidity_2m + '% · ' + ((window.__curLang==="ur-roman") ? 'Hawa: ' : 'Wind: ') + Math.round(cur.wind_speed_10m) + ' km/h</span></span></div>';
        html += '<div class="wx-days">';
        for (var i = 0; i < w.daily.time.length; i++){
          var di = wxInfo(w.daily.weather_code[i]);
          var dt = new Date(w.daily.time[i] + "T12:00:00");
          html += '<div class="wx-day"><b>' + (i === 0 ? ((window.__curLang==="ur-roman") ? "Aaj" : "Today") : days[dt.getDay()]) + '</b><span class="wx-ico">' + di[0] + '</span><span>' + Math.round(w.daily.temperature_2m_max[i]) + '° / ' + Math.round(w.daily.temperature_2m_min[i]) + '°</span></div>';
        }
        html += '</div><p class="live-status">Source: <b>Open-Meteo</b> (backup: wttr.in) · Live data · Timezone: ' + (w.timezone || "local") + '</p>';
        wxOut.innerHTML = html;
      })
      .catch(function(){
        wxOut.innerHTML = '<p class="note">The weather could not be loaded — re-enter the city name with English spelling, or check your internet connection.</p>';
      });
  }
  var wxBtn = document.getElementById("wxBtn");
  if (wxBtn) wxBtn.addEventListener("click", function(){ loadWeather(document.getElementById("wxCity").value); });
  var wxCity = document.getElementById("wxCity");
  if (wxCity) wxCity.addEventListener("keydown", function(e){ if (e.key === "Enter"){ e.preventDefault(); loadWeather(wxCity.value); } });
  document.querySelectorAll(".wx-chip").forEach(function(ch){
    ch.addEventListener("click", function(){ if (wxCity) wxCity.value = ch.getAttribute("data-city"); loadWeather(ch.getAttribute("data-city")); });
  });
  if (wxOut) loadWeather("Chakwal");
})();

;

/* ===== Dec 9 — 5 naye Seller & Creator Tools (sab browser mein, koi upload nahi) ===== */
(function(){
  "use strict";
  function el(id){ return document.getElementById(id); }
  function copyText(t, okEl){
    function done(){ if (okEl){ okEl.textContent = "✓ Copied"; setTimeout(function(){ okEl.textContent=""; }, 2500); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function(){ fb(); }); else fb();
    function fb(){ var ta=document.createElement("textarea"); ta.value=t; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); try{ document.execCommand("copy"); done(); }catch(e){} document.body.removeChild(ta); }
  }
  function loadImg(file, cb){
    var url = URL.createObjectURL(file); var img = new Image();
    img.onload = function(){ cb(img, url); };
    img.onerror = function(){ URL.revokeObjectURL(url); cb(null, null); };
    img.src = url;
  }

  /* ---------- 1) Background Remover — kinaron se flood-fill (merged tool, Image Tools mein) ---------- */
  var bgpImg = null, bgpCanvas = null;
  var bgpFile = el("bgpFile"), bgpTol = el("bgpTol");
  if (bgpTol) bgpTol.addEventListener("input", function(){ el("bgpTolVal").textContent = bgpTol.value; });
  if (bgpFile) bgpFile.addEventListener("change", function(){
    var f = bgpFile.files && bgpFile.files[0]; if (!f) return;
    loadImg(f, function(img){
      if (!img){ el("bgpStatus").textContent = "Image could not load — try JPG/PNG."; return; }
      bgpImg = img; var b = el("bgpBefore"); b.src = img.src; b.style.display = "block";
      el("bgpStatus").textContent = "Your photo is ready — now press Remove Background.";
    });
  });
  function bgpProcess(){
    if (!bgpImg){ el("bgpStatus").textContent = "Please upload a photo first."; return; }
    var maxSide = 1600, sc = Math.min(1, maxSide / Math.max(bgpImg.naturalWidth, bgpImg.naturalHeight));
    var W = Math.round(bgpImg.naturalWidth * sc), H = Math.round(bgpImg.naturalHeight * sc);
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var cx = cv.getContext("2d"); cx.drawImage(bgpImg, 0, 0, W, H);
    var data; try { data = cx.getImageData(0, 0, W, H); } catch(e){ el("bgpStatus").textContent = "This image could not be processed."; return; }
    var d = data.data, tol = parseInt(bgpTol.value, 10) || 42, thr = tol * 4.2;
    /* Kinaron ke pixels se background rang ka andaza */
    var samples = [];
    function px(x, y){ var i = (y * W + x) * 4; return [d[i], d[i+1], d[i+2]]; }
    for (var x = 0; x < W; x += 7){ samples.push(px(x, 0)); samples.push(px(x, H - 1)); }
    for (var y = 0; y < H; y += 7){ samples.push(px(0, y)); samples.push(px(W - 1, y)); }
    var bg = [0,0,0]; samples.forEach(function(s){ bg[0]+=s[0]; bg[1]+=s[1]; bg[2]+=s[2]; });
    bg = [bg[0]/samples.length, bg[1]/samples.length, bg[2]/samples.length];
    /* Flood fill sirf kinaron se — product ke andar ka milta rang mehfooz rehta hai */
    var visited = new Uint8Array(W * H), stack = [];
    function seed(x, y){ var p = y * W + x; if (!visited[p]){ visited[p] = 2; stack.push(p); } }
    for (var sx = 0; sx < W; sx++){ seed(sx, 0); seed(sx, H - 1); }
    for (var sy = 0; sy < H; sy++){ seed(0, sy); seed(W - 1, sy); }
    function closeBg(p){
      var i = p * 4, dr = d[i]-bg[0], dg = d[i+1]-bg[1], db = d[i+2]-bg[2];
      return (dr*dr + dg*dg + db*db) < thr * thr;
    }
    while (stack.length){
      var p = stack.pop(); if (!closeBg(p)) continue; visited[p] = 1;
      var x = p % W, y = (p / W) | 0;
      if (x > 0 && !visited[p-1]){ visited[p-1] = 2; stack.push(p-1); }
      if (x < W-1 && !visited[p+1]){ visited[p+1] = 2; stack.push(p+1); }
      if (y > 0 && !visited[p-W]){ visited[p-W] = 2; stack.push(p-W); }
      if (y < H-1 && !visited[p+W]){ visited[p+W] = 2; stack.push(p+W); }
    }
    for (var q = 0; q < W * H; q++){ if (visited[q] === 1) d[q*4+3] = 0; }
    cx.putImageData(data, 0, 0); bgpCanvas = cv;
    var out = el("bgpAfter"); out.src = cv.toDataURL("image/png"); out.style.display = "block";
    el("bgpDownload").disabled = false;
    el("bgpStatus").textContent = "✓ Background removed — download the PNG. If the edges are not clean, change the tolerance and try again.";
  }
  var bgpRun = el("bgpRun"); if (bgpRun) bgpRun.addEventListener("click", bgpProcess);
  var bgpDl = el("bgpDownload"); if (bgpDl) bgpDl.addEventListener("click", function(){
    if (!bgpCanvas) return; var a = document.createElement("a"); a.download = "ckl-product-no-bg.png"; a.href = bgpCanvas.toDataURL("image/png"); a.click();
  });

  /* ---------- 2) Image Upscaler — smoothing + sharpening ---------- */
  var upImg = null;
  var upFile = el("upFile");
  if (upFile) upFile.addEventListener("change", function(){
    var f = upFile.files && upFile.files[0]; if (!f) return;
    loadImg(f, function(img){
      if (!img){ el("upStatus").textContent = "The image did not load."; return; }
      upImg = img; var b = el("upBefore"); b.src = img.src; b.style.display = "block";
      el("upBeforeInfo").textContent = "(" + img.naturalWidth + " × " + img.naturalHeight + ")";
      el("upStatus").textContent = "Photo is ready — press Upscale.";
    });
  });
  function sharpen(ctx, W, H){
    try {
      var src = ctx.getImageData(0, 0, W, H), out = ctx.createImageData(W, H);
      var s = src.data, o = out.data, k = 0.55;
      function v(x, y, c){ x = Math.max(0, Math.min(W-1, x)); y = Math.max(0, Math.min(H-1, y)); return s[(y*W+x)*4+c]; }
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++){
        var i = (y*W+x)*4;
        for (var c = 0; c < 3; c++){
          var val = v(x,y,c) * (1 + 4*k) - k * (v(x-1,y,c) + v(x+1,y,c) + v(x,y-1,c) + v(x,y+1,c));
          o[i+c] = Math.max(0, Math.min(255, val));
        }
        o[i+3] = s[i+3];
      }
      ctx.putImageData(out, 0, 0);
    } catch(e){}
  }
  var upRun = el("upRun"); if (upRun) upRun.addEventListener("click", function(){
    if (!upImg){ el("upStatus").textContent = "Please upload a photo first."; return; }
    var scale = parseInt(el("upScale").value, 10) || 2;
    var W = upImg.naturalWidth * scale, H = upImg.naturalHeight * scale;
    if (W > 8000 || H > 8000){ el("upStatus").textContent = "The photo is too large — try 2x."; return; }
    var cv = el("upCanvas"); cv.width = W; cv.height = H;
    var cx = cv.getContext("2d");
    cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = "high";
    /* Do marhalon mein upscale — ek dum jump se zyada saaf result aata hai */
    if (scale === 4){
      var mid = document.createElement("canvas"); mid.width = upImg.naturalWidth * 2; mid.height = upImg.naturalHeight * 2;
      var mc = mid.getContext("2d"); mc.imageSmoothingEnabled = true; mc.imageSmoothingQuality = "high";
      mc.drawImage(upImg, 0, 0, mid.width, mid.height); cx.drawImage(mid, 0, 0, W, H);
    } else cx.drawImage(upImg, 0, 0, W, H);
    sharpen(cx, W, H);
    cv.style.display = "block";
    el("upAfterInfo").textContent = "(" + W + " × " + H + ")";
    el("upDownload").disabled = false;
    el("upStatus").textContent = "✓ Upscale is ready — download it.";
  });
  var upDl = el("upDownload"); if (upDl) upDl.addEventListener("click", function(){
    var cv = el("upCanvas"); if (!cv.width) return;
    var a = document.createElement("a"); a.download = "ckl-upscaled.png"; a.href = cv.toDataURL("image/png"); a.click();
  });

  /* ---------- 3) Product Description Generator ---------- */
  var PD = {
    en:{intro:["Introducing","Meet"], perfect:"designed for people who want quality they can feel from day one", order:"Order today and experience the difference yourself.", why:"Why you will love it", guar:"Quality checked before dispatch. Your satisfaction comes first."},
    "ur-roman":{intro:["Presenting","Miliye"], perfect:"made for people who want real quality in everyday life", order:"Order today and feel the difference yourself.", why:"Why you'll love it", guar:"A quality check is done before dispatch. Your satisfaction is our first responsibility."},
    ur:{intro:["پیش ہے","ملئے"], perfect:"ان لوگوں کے لیے بنایا گیا ہے جو روزمرہ میں اصل کوالٹی چاہتے ہیں", order:"آج ہی آرڈر کریں اور فرق خود محسوس کریں۔", why:"آپ کو یہ کیوں پسند آئے گا", guar:"ڈسپیچ سے پہلے کوالٹی چیک کی جاتی ہے۔"},
    ar:{intro:["نقدم لكم","تعرفوا على"], perfect:"مصمم لمن يبحث عن جودة حقيقية في الاستخدام اليومي", order:"اطلب اليوم وجرّب الفرق بنفسك.", why:"لماذا ستحبه", guar:"يتم فحص الجودة قبل الشحن. رضاكم أولويتنا."},
    es:{intro:["Presentamos","Conoce"], perfect:"diseñado para quienes buscan calidad real en el día a día", order:"Pídelo hoy y nota la diferencia.", why:"Por qué te encantará", guar:"Calidad revisada antes del envío."},
    fr:{intro:["Découvrez","Voici"], perfect:"conçu pour celles et ceux qui veulent une vraie qualité au quotidien", order:"Commandez aujourd'hui et sentez la différence.", why:"Pourquoi vous allez l'adorer", guar:"Qualité contrôlée avant l'expédition."},
    de:{intro:["Wir präsentieren","Entdecken Sie"], perfect:"gemacht für Menschen, die im Alltag echte Qualität wollen", order:"Bestellen Sie heute und erleben Sie den Unterschied.", why:"Warum Sie es lieben werden", guar:"Vor dem Versand qualitätsgeprüft."},
    tr:{intro:["Tanıtıyoruz","Karşınızda"], perfect:"günlük hayatta gerçek kalite isteyenler için tasarlandı", order:"Bugün sipariş verin, farkı kendiniz görün.", why:"Neden çok seveceksiniz", guar:"Kargodan önce kalite kontrolü yapılır."},
    zh:{intro:["为您介绍","认识一下"], perfect:"为追求日常品质的人而设计", order:"立即下单，亲身体验不同。", why:"您会喜欢它的原因", guar:"发货前经过质量检查。"},
    ja:{intro:["ご紹介します","新登場"], perfect:"日常で本物の品質を求める方のために作られました", order:"今すぐ注文して、違いを実感してください。", why:"おすすめポイント", guar:"発送前に品質チェック済みです。"}
  };
  var pdGen = el("pdGen");
  if (pdGen) pdGen.addEventListener("click", function(){
    var name = (el("pdName").value || "").trim();
    var feats = (el("pdFeatures").value || "").split("\n").map(function(s){ return s.trim(); }).filter(Boolean);
    if (!name || !feats.length){ el("pdStatus").textContent = "Enter a product name and at least one feature."; return; }
    var tone = el("pdTone").value, plat = el("pdPlatform").value, lang = el("pdLang").value, L = PD[lang] || PD.en;
    var price = (el("pdPrice").value || "").trim(), cur = el("pdCur").value;
    var toneWord = tone === "luxury" ? (lang === "ur-roman" ? "premium shandaar" : "premium") : tone === "funny" ? (lang === "ur-roman" ? "interesting and useful" : "fun and genuinely useful") : (lang === "ur-roman" ? "professional and trustworthy" : "professional and reliable");
    var title = name + " — " + feats[0].replace(/\.$/, "") + (price ? " | " + cur + price : "") + " | " + plat;
    var desc = L.intro[0] + " " + name + " — " + toneWord + ", " + L.perfect + ". " +
      feats.map(function(f){ return f.replace(/\.$/, ""); }).join(". ") + ". " + L.guar + " " + L.order;
    if (tone === "funny" && lang === "en") desc += " Warning: side effects include smiling every time you use it.";
    if (tone === "luxury" && lang === "en") desc += " Presented with the finish and attention to detail that premium buyers expect.";
    var bullets = feats.map(function(f){ return "✓ " + f; }).join("\n");
    var words = name.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(/\s+/).filter(function(w){ return w.length > 2; }).slice(0, 3);
    var tags = words.map(function(w){ return "#" + w; }).concat(["#onlineshopping", "#musthave", "#" + plat.toLowerCase().replace(/[^a-z]/g, "") + "finds"]).slice(0, 5).join(" ");
    el("pdTitleOut").textContent = title;
    el("pdDescOut").textContent = desc;
    el("pdBulletsOut").textContent = bullets;
    el("pdTagsOut").textContent = tags;
    el("pdOut").style.display = "block";
    el("pdStatus").textContent = "✓ Description ready — use the Copy button for each section.";
  });
  document.querySelectorAll(".pd-copy").forEach(function(b){
    b.addEventListener("click", function(){ var t = el(b.getAttribute("data-t")); if (t) copyText(t.textContent, el("pdStatus")); });
  });

  /* ---------- 4) Hashtag Generator ---------- */
  var HT = {
    fashion:["#fashion","#style","#ootd","#fashionstyle","#outfit","#fashionblogger","#streetstyle","#fashionista","#clothingbrand","#newcollection","#fashiondaily","#styleinspo","#lookbook","#trendyoutfits","#fashiongram","#instafashion","#outfitideas","#fashionaddict","#modestfashion","#summerstyle"],
    food:["#food","#foodie","#foodblogger","#instafood","#foodphotography","#foodlover","#yummy","#foodstagram","#homemadefood","#foodiesofinstagram","#tasty","#foodreels","#streetfood","#foodlovers","#eatlocal","#foodgram","#deliciousfood","#foodinspo","#recipeoftheday","#foodaholic"],
    electronics:["#tech","#gadgets","#electronics","#techreview","#instatech","#gadgetlover","#technews","#smartgadgets","#techdaily","#unboxing","#techie","#innovation","#device","#techworld","#gadgetshop","#newtech","#techlover","#electronicstore","#smartlife","#techunboxing"],
    beauty:["#beauty","#makeup","#skincare","#beautyblogger","#makeuplover","#glowup","#skincareroutine","#beautytips","#makeupartist","#selfcare","#beautycommunity","#naturalbeauty","#makeupoftheday","#skincareproducts","#beautygram","#glowingskin","#makeupaddict","#beautyinfluencer","#cleanbeauty","#beautyreels"],
    fitness:["#fitness","#gym","#workout","#fitnessmotivation","#gymlife","#healthylifestyle","#fitfam","#training","#bodybuilding","#fitnessjourney","#exercise","#gymmotivation","#fitlife","#health","#muscle","#workoutroutine","#fitnessaddict","#gymtime","#strongnotskinny","#fitnessgoals"],
    home:["#home","#homedecor","#interiordesign","#homedesign","#homeinspo","#decor","#interior","#homestyle","#homeorganization","#livingroomdecor","#homedecoration","#interiordecor","#homesweethome","#decorinspo","#modernhome","#homeideas","#kitcheninspo","#homeimprovement","#cozyhome","#homeliving"],
    travel:["#travel","#travelgram","#wanderlust","#travelphotography","#instatravel","#travelblogger","#vacation","#trip","#travelling","#traveltheworld","#adventure","#traveladdict","#holiday","#travelguide","#exploremore","#travellife","#beautifuldestinations","#travelreels","#roamtheplanet","#passportready"],
    business:["#smallbusiness","#onlineshopping","#shoplocal","#supportsmallbusiness","#ecommerce","#seller","#onlinestore","#businessowner","#entrepreneur","#shopsmall","#sale","#newarrivals","#onlineshop","#shoppingonline","#bestdeals","#customerservice","#qualityproducts","#ordernow","#shopnow","#businessgrowth"],
    photography:["#photography","#photooftheday","#photographer","#naturephotography","#portraitphotography","#photographylover","#instaphoto","#photo","#capturethemoment","#photographyeveryday","#lensculture","#shotonphone","#photographyislife","#dailyphoto","#photocommunity","#visualsoflife","#photographyaddict","#framing","#lightandshadow","#photostory"],
    pets:["#pets","#petlover","#dogsofinstagram","#catsofinstagram","#petsofinstagram","#doglovers","#catlover","#petlife","#furryfriend","#petcare","#doglife","#catlife","#petcommunity","#pawfect","#petstagram","#ilovemydog","#ilovemycat","#petfriendly","#cutepets","#petreels"]
  };
  var HTR = {
    global:["#viral","#trending","#explorepage","#reelsinstagram","#foryou","#instagood","#dailyinspo","#musthave","#shoponline","#worldwide"],
    usa:["#usa","#americanstyle","#usashopping","#madeinusa","#nycstyle","#losangeleslife","#texasbusiness","#floridaliving","#chicagolife","#usasmallbusiness"],
    uk:["#uk","#londonlife","#ukshopping","#britishstyle","#uksmallbusiness","#londonblogger","#manchesterlife","#ukfashion","#shopuk","#ukbusiness"],
    uae:["#uae","#dubai","#dubaishopping","#dubailife","#abudhabi","#mydubai","#uaebusiness","#gulflife","#dubaistyle","#emirates"],
    europe:["#europe","#europeanstyle","#parisstyle","#berlinlife","#amsterdamlife","#europeshopping","#eurolife","#italystyle","#spainlife","#europebusiness"],
    pakistan:["#pakistan","#pakistanistyle","#lahore","#karachi","#islamabad","#pakistanibusiness","#madeinpakistan","#pakistanifashion","#onlineshoppingpakistan","#darazpk"],
    india:["#india","#indianshopping","#mumbai","#delhi","#madeinindia","#indianfashion","#bangalorelife","#indianbusiness","#shopindia","#desistyle"]
  };
  var HINTS = {
    global:"💡 Best posting time (general guidance): 7–9 AM or 6–9 PM in your audience's local time — check your Insights for the actual best time.",
    usa:"💡 Common best time for the USA: 7–9 AM or 6–9 PM (EST/PST) — afternoons also work well on weekends. Confirm with Insights.",
    uk:"💡 General best time for the UK: 7–8 AM commute time or 7–9 PM — engagement is higher on Sunday evenings. Confirm with Insights.",
    uae:"💡 Common best time for the UAE/Gulf: 12–2 PM or 8–11 PM — the time after Jummah is also strong. Confirm with Insights.",
    europe:"💡 General best time for Europe: 8–9 AM or 6–8 PM (CET). Confirm with Insights.",
    pakistan:"💡 Common best time for Pakistan: 12–2 in the afternoon or 8–11 at night — response is higher on weekends. Confirm with Insights.",
    india:"💡 General best time for India: 11 AM–1 PM or 7–10 PM (IST). Confirm with Insights."
  };
  var htGen = el("htGen");
  if (htGen) htGen.addEventListener("click", function(){
    var niche = HT[el("htNiche").value] || HT.fashion, region = HTR[el("htRegion").value] || HTR.global;
    var kw = (el("htKeyword").value || "").trim().toLowerCase().replace(/[^a-z0-9 ]/g, "");
    var tags = [];
    if (kw) tags.push("#" + kw.replace(/\s+/g, ""), "#" + kw.replace(/\s+/g, "") + "love");
    niche.concat(region).forEach(function(t){ if (tags.indexOf(t) < 0) tags.push(t); });
    tags = tags.slice(0, 30);
    el("htOut").value = tags.join(" ");
    el("htHint").textContent = HINTS[el("htRegion").value] || HINTS.global;
    el("htStatus").textContent = (window.__curLang==="ur-roman") ? "✓ " + tags.length + " hashtags tayyar hain." : "✓ " + tags.length + " hashtags ready.";
  });
  var htCopy = el("htCopy"); if (htCopy) htCopy.addEventListener("click", function(){
    var v = el("htOut").value; if (!v){ el("htStatus").textContent = "Please create hashtags first."; return; } copyText(v, el("htStatus"));
  });

})();

;

/* ===== Mobile FX — bounce, Added pop, preview morphs, scroll reveal ===== */
(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Reduced-motion: sirf animations band — cart state har haal mein chalti hai,
     warna Buy buttons aur cart count ka sync wahan bhi toot jata hai. */

  /* ---------- Bouncy buttons + ripple fallback ---------- */
  var BOUNCE_SEL = ".btn, .chip, .th-filter button, .tp-nav, .back-btn, .subnav a, .wx-chip";
  if (!reduce) document.addEventListener("pointerdown", function(e){
    var b = e.target && e.target.closest ? e.target.closest(BOUNCE_SEL) : null;
    if (!b) return;
    b.classList.remove("btn-pop"); void b.offsetWidth; b.classList.add("btn-pop");
    setTimeout(function(){ b.classList.remove("btn-pop"); }, 480);
  }, { passive: true });

  /* ---------- Card tap lift + glow ---------- */
  var CARD_SEL = ".tool, .prod, .pkg, .theme-card, .prompt-card, .cat-card, .link-card, .demo-panel";
  if (!reduce) document.addEventListener("pointerdown", function(e){
    var c = e.target && e.target.closest ? e.target.closest(CARD_SEL) : null;
    if (!c) return;
    c.classList.add("tap-lift");
    setTimeout(function(){ c.classList.remove("tap-lift"); }, 350);
  }, { passive: true });

  /* ---------- Cart — AIK hi source of truth ----------
     cartItems (har item ke href ki key) hi asal state hai. renderCart() usi
     aik state se header pill ka count AUR har Buy button ka label likhta
     hai — is liye page re-render, language change ya view switch ke baad
     bhi button aur count hamesha agree karte hain. Cart wala button dobara
     dabane par item toggle (remove) ho jata hai — duplicate add kabhi nahi
     hota. Sirf is session ki selection hai — koi data save nahi hota. */
  var BUY_SEL = 'a[href*="gumroad.com"], .th-order a.btn, .th-bundle-buy a.btn, .prod .order a.btn';
  var cartItems = {};
  var cartPill = null;
  function isCartBtn(b){ return !!(b.closest && (b.closest(".theme-card") || b.closest(".th-bundle"))); }
  function ensurePill(){
    if (cartPill) return cartPill;
    var filter = document.querySelector(".th-filter");
    if (!filter) return null;
    cartPill = document.createElement("div");
    cartPill.className = "cart-pill";
    cartPill.setAttribute("role", "status");
    cartPill.innerHTML = '<span class="cp-ico" aria-hidden="true">🛒</span><span class="cp-txt">Cart · 0 selected</span>';
    filter.parentNode.insertBefore(cartPill, filter);
    return cartPill;
  }
  function cartSize(){ var n = 0; for (var k in cartItems) if (Object.prototype.hasOwnProperty.call(cartItems, k)) n++; return n; }
  function renderCart(bounce){
    var n = cartSize();
    var pill = ensurePill();
    if (pill){
      pill.classList.toggle("show", n > 0);
      var txt = pill.querySelector(".cp-txt");
      var label = "Cart · " + n + " selected";
      if (txt && txt.textContent !== label) txt.textContent = label;
      if (bounce && n > 0 && !reduce){ pill.classList.remove("cart-bounce"); void pill.offsetWidth; pill.classList.add("cart-bounce"); }
    }
    document.querySelectorAll(BUY_SEL).forEach(function(b){
      if (!isCartBtn(b)) return;
      var span = b.querySelector("span") || b;
      if (cartItems[b.href]){
        if (!b.classList.contains("added-state")) b.classList.add("added-state");
        if (span.textContent !== "Added ✓") span.textContent = "Added ✓";
        b.setAttribute("data-in-cart", "1");
      } else if (b.getAttribute("data-in-cart")){
        b.classList.remove("added-state");
        b.removeAttribute("data-in-cart");
        /* Label sirf tab haath se wapas lagao jab wo abhi bhi "Added ✓" ho
           (Gumroad buttons). data-i18n wale spans ko language system khud
           sambhalta hai — toggle-off par neeche __applyLang chalta hai. */
        if (span.textContent === "Added ✓"){
          var orig = b.getAttribute("data-buy-label");
          if (orig) span.textContent = orig;
        }
      }
    });
  }
  /* Har cart button ka asal label yaad rakho (toggle-off par wapas lagane ke liye) */
  document.querySelectorAll(BUY_SEL).forEach(function(b){
    if (!isCartBtn(b)) return;
    var span = b.querySelector("span") || b;
    if (!b.getAttribute("data-buy-label")) b.setAttribute("data-buy-label", span.textContent);
  });
  renderCart(false);
  /* Re-render ke baad bhi sync: language change / view switch button text
     badal de to observer renderCart ko dobara chala kar labels wapas theek
     kar deta hai. renderCart sirf mismatch par likhta hai — loop nahi banta. */
  if ("MutationObserver" in window && document.body){
    var cartSyncQueued = false;
    new MutationObserver(function(){
      if (cartSyncQueued) return;
      cartSyncQueued = true;
      setTimeout(function(){ cartSyncQueued = false; renderCart(false); }, 60);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.addEventListener("hashchange", function(){ renderCart(false); });

  /* ---------- Buy / Order buttons — cart toggle + Added ✓ ---------- */
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest ? e.target.closest(BUY_SEL) : null;
    if (!b) return;
    var span = b.querySelector("span") || b;
    if (isCartBtn(b)){
      /* Theme / bundle button: toggle — pehli dafa add, dusri dafa remove.
         Label aur count sirf renderCart likhta hai, yahan haath se nahi. */
      var wasIn = !!cartItems[b.href];
      if (wasIn) delete cartItems[b.href]; else cartItems[b.href] = true;
      if (wasIn && window.__applyLang){
        try { window.__applyLang(document.documentElement.getAttribute("lang") || "en"); } catch (err) {}
      }
      renderCart(true);
      if (!reduce){ span.style.animation = "addedPop .35s cubic-bezier(.22,.68,.32,1)"; setTimeout(function(){ span.style.animation = ""; }, 400); }
    } else if (!b.dataset.addedBusy){
      /* Baqi buy buttons (digital products waghera): purana temporary flash */
      b.dataset.addedBusy = "1";
      var orig = span.textContent;
      b.classList.add("added-state");
      span.textContent = "Added ✓";
      if (!reduce) span.style.animation = "addedPop .35s cubic-bezier(.22,.68,.32,1)";
      setTimeout(function(){
        span.textContent = orig; span.style.animation = "";
        b.classList.remove("added-state"); delete b.dataset.addedBusy;
      }, 1600);
    }
  });

  /* ---------- Theme preview morph — har switch par naya andaaz ---------- */
  var ANIM = ["anim-flip", "anim-zoom", "anim-slide", "anim-wash"];
  if (!reduce) document.addEventListener("pointerdown", function(e){
    var nav = e.target && e.target.closest ? e.target.closest(".tp-nav") : null;
    if (!nav) return;
    var tp = nav.closest(".tp"); if (!tp) return;
    var i = (parseInt(tp.dataset.animI || "0", 10) + 1) % ANIM.length;
    tp.dataset.animI = i;
    ANIM.forEach(function(a){ tp.classList.remove(a); });
    void tp.offsetWidth;
    tp.classList.add(ANIM[i]);
    setTimeout(function(){ tp.classList.remove(ANIM[i]); }, 600);
  }, { passive: true });

  /* ---------- Theme filter — visible cards staggered entry ---------- */
  if (!reduce) document.addEventListener("click", function(e){
    var fb = e.target && e.target.closest ? e.target.closest(".th-filter button") : null;
    if (!fb) return;
    setTimeout(function(){
      var vis = document.querySelectorAll(".theme-card:not(.hide)");
      vis.forEach(function(card, idx){
        card.classList.remove("th-in");
        card.style.animationDelay = Math.min(idx * 45, 400) + "ms";
        void card.offsetWidth;
        card.classList.add("th-in");
      });
    }, 30);
  });

  /* ---------- Product thumbs — tap par flip ---------- */
  if (!reduce) document.addEventListener("pointerdown", function(e){
    var th = e.target && e.target.closest ? e.target.closest(".prod .thumb") : null;
    if (!th) return;
    th.classList.remove("thumb-pop"); void th.offsetWidth; th.classList.add("thumb-pop");
    setTimeout(function(){ th.classList.remove("thumb-pop"); }, 600);
  }, { passive: true });

  /* ---------- Scroll reveal — halka, ek baar, phir observer band ---------- */
  if (!reduce && "IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        /* Nazar aaye to dikhao, bahar nikle to wapas chhupao — taake
           dobara scroll (upar/neeche) par card ki animation replay ho. */
        if (en.isIntersecting){ en.target.classList.add("inview"); }
        else { en.target.classList.remove("inview"); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
    document.querySelectorAll(".tool, .prod, .pkg, .cat-card, .link-card, .demo-panel, .theme-card, .prompt-card, .web-card, .group-nav-card").forEach(function(elm){
      elm.classList.add("rvx"); io.observe(elm);
    });
    /* Jo pehle se screen par hain wo foran reveal — 1.2s safety fallback.
       SIRF dikhai dene wale elements; display:none views aur neeche wale
       cards ko mat chhedo, warna un ki scroll animation pehle hi khatam. */
    setTimeout(function(){
      document.querySelectorAll(".rvx:not(.inview)").forEach(function(elm){
        if (!elm.getClientRects().length) return;
        var r = elm.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) elm.classList.add("inview");
      });
    }, 1200);
  }
})();

;

/* ===== Batch 4a — hero search, light mode, cookie banner, tool error-handling +
   action buttons, related tools, privacy badges, currency selectors, unit
   converter, contact form, prompts negative-prompt dedupe, calculator SEO routes.
   Sab kuchh isi page ke andar — koi data kahin save ya upload nahi hota. ===== */
(function(){
  "use strict";
  function q(s, r){ return (r || document).querySelector(s); }
  function qa(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clean(s){ return (s || "").replace(/\s+/g, " ").trim(); }

  /* ---------- Light mode toggle (dark default) ---------- */
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn){
    themeBtn.addEventListener("click", function(){
      var html = document.documentElement;
      var light = html.getAttribute("data-theme") !== "light";
      if (light) html.setAttribute("data-theme", "light"); else html.removeAttribute("data-theme");
      themeBtn.textContent = light ? "🌙 Dark" : "☀️ Light";
      themeBtn.setAttribute("aria-pressed", light ? "true" : "false");
    });
  }

  /* ---------- Cookie banner (session-only choice) ---------- */
  function showCookieBanner(){
    var banner = document.getElementById("cookieBanner");
    if (!banner) return;
    banner.hidden = false;
    var acc = document.getElementById("cookieAccept");
    if (acc) acc.addEventListener("click", function(){ banner.hidden = true; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showCookieBanner);
  else showCookieBanner();

  /* ---------- Tool index + categories (hero search + related tools) ---------- */
  function categoryOf(tool){
    var cb = tool.closest ? tool.closest(".country-block") : null;
    if (cb){ var ch = cb.querySelector(".country-head h3"); if (ch) return clean(ch.textContent) + " Tools"; }
    var sec = tool.closest ? tool.closest("section") : null;
    if (sec){
      var hs = sec.querySelectorAll(".batch-h"), bh = null;
      for (var i = 0; i < hs.length; i++){ if (hs[i].compareDocumentPosition(tool) & 4) bh = hs[i]; }
      if (bh) return clean(bh.textContent).split("—")[0].trim();
      var h2 = sec.querySelector(".group-head h2");
      if (h2) return clean(h2.textContent);
    }
    var view = tool.closest ? tool.closest("[data-view]") : null;
    return view ? view.getAttribute("data-view").replace(/-/g, " ") : "Tools";
  }
  function titleOf(tool){
    var h = tool.querySelector("h3");
    return h ? clean(h.textContent) : tool.id;
  }
  var toolNodes = qa("article.tool[id]");

  /* ---------- Hero search — live filter ---------- */
  var heroInput = document.getElementById("heroSearch");
  var heroBox = document.getElementById("heroResults");
  if (heroInput && heroBox){
    var index = toolNodes.map(function(t){ return { id: t.id, title: titleOf(t), cat: categoryOf(t), url: "" }; });
    (window.CKL_TOOL_INDEX || []).forEach(function(e){
      if (!index.some(function(x){ return x.id === e[0]; })) index.push({ id: e[0], title: e[1], cat: "Free Tool", url: e[2] });
    });
    function closeHero(){ heroBox.hidden = true; heroBox.innerHTML = ""; }
    function goTool(id, url){
      closeHero(); heroInput.blur();
      if (url && !document.getElementById(id)){ location.href = url + "#" + id; return; }
      if (location.hash === "#" + id){ var e = document.getElementById(id); if (e) e.scrollIntoView(); }
      else location.hash = "#" + id;
    }
    function renderHero(){
      var query = heroInput.value.trim().toLowerCase();
      if (query.length < 2){ closeHero(); return; }
      var hits = index.filter(function(it){
        return (it.title + " " + it.cat + " " + it.id).toLowerCase().indexOf(query) >= 0;
      });
      heroBox.innerHTML = "";
      if (!hits.length){
        var none = document.createElement("div");
        none.className = "tb-none";
        none.textContent = "No tools found for “" + heroInput.value.trim() + "” — try “profit”, “PDF”, “currency” or “QR”, or browse the categories below.";
        heroBox.appendChild(none);
      } else {
        var count = document.createElement("div");
        count.className = "hr-count";
        count.textContent = hits.length + (hits.length === 1 ? " tool found" : " tools found");
        heroBox.appendChild(count);
        hits.slice(0, 10).forEach(function(hit){
          var b = document.createElement("button");
          b.type = "button";
          b.innerHTML = "🔧 <span></span><small></small>";
          b.querySelector("span").textContent = hit.title;
          b.querySelector("small").textContent = hit.cat;
          b.addEventListener("click", function(){ goTool(hit.id, hit.url); });
          heroBox.appendChild(b);
        });
      }
      heroBox.hidden = false;
    }
    heroInput.addEventListener("input", renderHero);
    heroInput.addEventListener("focus", renderHero);
    heroInput.addEventListener("keydown", function(e){
      if (e.key === "Enter"){ var f = heroBox.querySelector("button"); if (f){ e.preventDefault(); f.click(); } }
      else if (e.key === "Escape") closeHero();
    });
    document.addEventListener("click", function(e){
      if (!heroBox.hidden && !(e.target.closest && e.target.closest(".hero-search"))) closeHero();
    });
  }

  /* ---------- Per-tool: privacy badge, error box, actions, related tools ---------- */
  function copyText(text, done){
    function fb(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(true); } catch (e) { done(false); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){ done(true); }, fb);
    else fb();
  }
  function resultText(tool){
    var res = tool.querySelector(".result");
    if (res){
      var parts = [];
      qa(".big, .line", res).forEach(function(n){ var s = clean(n.textContent); if (s && s !== "—") parts.push(s); });
      if (parts.length) return parts.join("\n");
    }
    var ta = tool.querySelector("textarea");
    if (ta && ta.value) return ta.value;
    return "";
  }
  toolNodes.forEach(function(tool){
    try {
      /* Privacy badge near file / text inputs */
      if (tool.querySelector('input[type="file"], textarea, input[type="text"]') && !tool.querySelector(".privacy-badge")){
        var badge = document.createElement("p");
        badge.className = "privacy-badge";
        badge.textContent = "🔒 100% Private: All processing happens locally in your browser. Your data is never uploaded or stored.";
        var desc = tool.querySelector(".desc");
        if (desc && desc.parentNode) desc.parentNode.insertBefore(badge, desc.nextSibling);
        else tool.insertBefore(badge, tool.children[1] || null);
      }
      /* Error box */
      var err = document.createElement("p");
      err.className = "tool-error"; err.setAttribute("role", "alert"); err.hidden = true;
      tool.appendChild(err);
      function showErr(msg){ err.textContent = msg; err.hidden = false; }
      function hideErr(){ err.hidden = true; err.textContent = ""; }
      tool.__showErr = showErr; tool.__hideErr = hideErr;
      /* Friendly error when a touched number field is left empty / invalid */
      tool.addEventListener("change", function(e){
        var inp = e.target;
        if (inp && inp.type === "number" && (inp.value === "" || isNaN(parseFloat(inp.value)))){
          var lab = tool.querySelector('label[for="' + inp.id + '"]');
          showErr("⚠️ Please enter a valid number" + (lab ? " in “" + clean(lab.textContent) + "”" : "") + " — empty or invalid values can't be calculated.");
        }
      });
      tool.addEventListener("input", function(){
        var bad = qa('input[type="number"]', tool).some(function(i){ return i.value !== "" && isNaN(parseFloat(i.value)); });
        if (!bad){
          var res = tool.querySelector(".result");
          var txt = res ? res.textContent : "";
          if (/NaN|Infinity/.test(txt)) showErr("⚠️ Something went wrong with that calculation — please check your numbers and try again.");
          else if (!err.hidden && err.textContent.indexOf("valid number") < 0) hideErr();
        }
      });
      /* File-first check on main action buttons */
      tool.addEventListener("click", function(e){
        var btn = e.target && e.target.closest ? e.target.closest(".actions .btn-brand") : null;
        if (!btn) return;
        var files = qa('input[type="file"]', tool);
        if (files.length && files.every(function(f){ return !f.files || !f.files.length; })){
          showErr("⚠️ Please choose a file first — then press the button again.");
        }
      });
      /* Save defaults for Reset */
      var defaults = [];
      qa("input, select, textarea", tool).forEach(function(inp){
        defaults.push({ el: inp, value: inp.value, checked: inp.checked });
      });
      /* Actions row: Copy / Download / Reset */
      var actions = document.createElement("div");
      actions.className = "tool-actions";
      var hasResult = !!tool.querySelector(".result") || !!tool.querySelector("textarea");
      var okSpan = document.createElement("span");
      okSpan.className = "copy-ok"; okSpan.setAttribute("aria-live", "polite");
      function feedback(msg){ okSpan.textContent = msg; setTimeout(function(){ okSpan.textContent = ""; }, 2600); }
      if (hasResult){
        var copyBtn = document.createElement("button");
        copyBtn.type = "button"; copyBtn.className = "btn btn-ghost"; copyBtn.textContent = "📋 Copy Result";
        copyBtn.addEventListener("click", function(){
          var txt = resultText(tool);
          if (!txt){ showErr("⚠️ Nothing to copy yet — fill in the fields first and let the result appear."); return; }
          hideErr();
          copyText(titleOf(tool) + "\n" + txt, function(ok){
            if (ok){ copyBtn.textContent = "✓ Copied!"; feedback("✓ Copied!"); setTimeout(function(){ copyBtn.textContent = "📋 Copy Result"; }, 2200); }
            else showErr("⚠️ Copy didn't work in this browser — please select the result text and copy it manually.");
          });
        });
        actions.appendChild(copyBtn);
        var dlBtn = document.createElement("button");
        dlBtn.type = "button"; dlBtn.className = "btn btn-ghost"; dlBtn.textContent = "⬇ Download Result";
        dlBtn.addEventListener("click", function(){
          var txt = resultText(tool);
          if (!txt){ showErr("⚠️ Nothing to download yet — fill in the fields first and let the result appear."); return; }
          hideErr();
          var blob = new Blob([titleOf(tool) + "\n\n" + txt + "\n\n— Calculated free at ckltools.com"], { type: "text/plain" });
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob); a.download = tool.id + "-result.txt";
          document.body.appendChild(a); a.click();
          setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 400);
          feedback("✓ Downloaded!");
        });
        actions.appendChild(dlBtn);
      }
      var resetBtn = document.createElement("button");
      resetBtn.type = "button"; resetBtn.className = "btn btn-ghost"; resetBtn.textContent = "↺ Clear / Reset";
      resetBtn.addEventListener("click", function(){
        defaults.forEach(function(d){
          if (d.el.type === "file"){ d.el.value = ""; return; }
          if (d.el.type === "checkbox" || d.el.type === "radio"){ d.el.checked = d.checked; }
          else d.el.value = d.value;
          d.el.dispatchEvent(new Event("input", { bubbles: true }));
          d.el.dispatchEvent(new Event("change", { bubbles: true }));
        });
        hideErr(); feedback("✓ Cleared — back to the starting values.");
      });
      actions.appendChild(resetBtn);
      actions.appendChild(okSpan);
      tool.appendChild(actions);
      /* Related tools — same category group */
      var grid = tool.closest(".tools-grid");
      var siblings = grid ? qa("article.tool[id]", grid).filter(function(t){ return t !== tool; }) : [];
      if (siblings.length < 3){
        var sec2 = tool.closest("section");
        if (sec2) qa("article.tool[id]", sec2).forEach(function(t){ if (t !== tool && siblings.indexOf(t) < 0) siblings.push(t); });
      }
      if (siblings.length){
        var rel = document.createElement("div");
        rel.className = "related-tools";
        var h = document.createElement("h4"); h.textContent = "Related Tools"; rel.appendChild(h);
        var links = document.createElement("div"); links.className = "rel-links";
        siblings.slice(0, 4).forEach(function(s){
          var a = document.createElement("a");
          a.href = "#" + s.id; a.textContent = titleOf(s);
          links.appendChild(a);
        });
        rel.appendChild(links);
        tool.appendChild(rel);
      }
    } catch (e) { /* one tool's extras must never break the page */ }
  });

  /* ---------- Currency selectors on financial calculators ---------- */
  var CURTOOLS = {
    "shopify-calc": { base: "PKR", money: ["shPrice","shCost","shDel","shPack","shAd","shLabel","shSetup","shProcFee","shOtherFee","shRetShip","shRetHandle"] },
    "amazon-calc": { base: "USD", money: ["amPrice","amCost","amFba","amShipIn","amOther","amRetCost"] },
    "ebay-calc": { base: "USD", money: ["ebPrice","ebCost","ebFixed","ebShip","ebOther","ebRetCost"] },
    "walmart-calc": { base: "USD", money: ["wmPrice","wmCost","wmWfs","wmShipIn","wmOther","wmRetCost"] },
    "etsy-calc": { base: "USD", money: ["etPrice","etCost","etShipCharged","etShipCost","etOther","etAds","etRetCost"] },
    "aliexpress-calc": { base: "USD", money: ["aePrice","aeCost","aeShip","aeOther","aeRetCost"] },
    "alibaba-calc": { base: "USD", money: ["abResale","abUnit","abFreight","abLocal"] },
    "daraz-calc": { base: "PKR", money: ["dzPrice","dzCost","dzShip","dzPack","dzRetCost"] },
    "emi": { base: "PKR", money: ["emiAmt"] }
  };
  var CURS = [["USD","$"],["EUR","€"],["GBP","£"],["AED","AED "],["INR","₹"],["PKR","PKR "]];
  var SYM = { USD: "$", EUR: "€", GBP: "£", AED: "AED ", INR: "₹", PKR: "PKR " };
  var perUSD = { USD: 1, EUR: 0.86, GBP: 0.75, AED: 3.6725, INR: 88.4, PKR: 276.27 };
  var ratesLive = false;
  __idle(function(){ try {
    fetch("https://open.er-api.com/v6/latest/USD").then(function(r){ return r.json(); }).then(function(d){
      if (d && d.rates){ CURS.forEach(function(c){ if (d.rates[c[0]]) perUSD[c[0]] = d.rates[c[0]]; }); ratesLive = true; }
      qa(".cur-switch small").forEach(function(s){ s.textContent = "Amounts convert at live rates (open.er-api.com). Percentages stay unchanged."; });
    }).catch(function(){});
  } catch (e) {} });
  Object.keys(CURTOOLS).forEach(function(tid){
    var tool = document.getElementById(tid);
    if (!tool) return;
    var cfg = CURTOOLS[tid];
    var cur = cfg.base, rewriting = false;
    var wrap = document.createElement("div");
    wrap.className = "cur-switch";
    var lab = document.createElement("label"); lab.textContent = "💱 Currency:"; lab.setAttribute("for", tid + "-cur");
    var sel = document.createElement("select"); sel.id = tid + "-cur";
    CURS.forEach(function(c){
      var o = document.createElement("option");
      o.value = c[0]; o.textContent = c[0] + " (" + c[1].trim() + ")";
      if (c[0] === cfg.base) o.selected = true;
      sel.appendChild(o);
    });
    var note = document.createElement("small");
    note.textContent = "Amounts convert at indicative rates. Percentages stay unchanged.";
    wrap.appendChild(lab); wrap.appendChild(sel); wrap.appendChild(note);
    var desc = tool.querySelector(".desc");
    if (desc && desc.parentNode) desc.parentNode.insertBefore(wrap, desc.nextSibling);
    else tool.insertBefore(wrap, tool.children[1] || null);
    function fmtMoney(v){
      var dec = (cur === "PKR" || cur === "INR") ? 0 : 2;
      return SYM[cur] + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }
    function convertResults(){
      if (cur === cfg.base || rewriting) return;
      var res = tool.querySelector(".result");
      if (!res) return;
      rewriting = true;
      var baseRe = cfg.base === "PKR" ? /PKR\s?([\d][\d,]*\.?\d*)/g : /\$\s?([\d][\d,]*\.?\d*)/g;
      var walker = document.createTreeWalker(res, NodeFilter.SHOW_TEXT);
      var nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function(node){
        if (cfg.base === "PKR" ? node.nodeValue.indexOf("PKR") < 0 : node.nodeValue.indexOf("$") < 0) return;
        node.nodeValue = node.nodeValue.replace(baseRe, function(m, num){
          var v = parseFloat(num.replace(/,/g, ""));
          if (isNaN(v)) return m;
          return fmtMoney(v / perUSD[cfg.base] * perUSD[cur]);
        });
      });
      rewriting = false;
    }
    var res = tool.querySelector(".result");
    if (res && window.MutationObserver){
      new MutationObserver(function(){ convertResults(); }).observe(res, { childList: true, characterData: true, subtree: true });
    }
    sel.addEventListener("change", function(){
      var next = sel.value;
      if (next === cur) return;
      var factor = perUSD[next] / perUSD[cur];
      cfg.money.forEach(function(mid){
        var inp = document.getElementById(mid);
        if (!inp || inp.value === "") return;
        var v = parseFloat(inp.value);
        if (isNaN(v)) return;
        inp.value = Math.round(v * factor * 100) / 100;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      });
      qa("label", tool).forEach(function(l){
        if (/\((PKR|USD|EUR|GBP|AED|INR)\)/.test(l.textContent)) l.textContent = l.textContent.replace(/\((PKR|USD|EUR|GBP|AED|INR)\)/g, "(" + next + ")");
      });
      cur = next;
      /* recalc in base format first, then the observer converts the display */
      var first = document.getElementById(cfg.money[0]);
      if (first){ first.dispatchEvent(new Event("input", { bubbles: true })); }
      convertResults();
    });
  });

  /* ---------- Unit converter (Metric ⇄ Imperial) ---------- */
  var ucVal = document.getElementById("ucVal"), ucOut = document.getElementById("ucOut"),
      ucType = document.getElementById("ucType"), ucLabel = document.getElementById("ucValLabel"),
      ucToImp = document.getElementById("ucToImp"), ucToMet = document.getElementById("ucToMet");
  if (ucVal && ucOut && ucType){
    var ucDir = "imp"; /* metric -> imperial */
    function ucFmt(v){ return Number(v.toFixed(2)).toLocaleString("en-US", { maximumFractionDigits: 2 }); }
    var UC_LABELS = {
      weight: ["Value (kg)", "Value (lbs)"],
      length: ["Value (cm)", "Value (inches)"],
      distance: ["Value (km)", "Value (miles)"],
      temp: ["Value (°C)", "Value (°F)"]
    };
    function ucCalc(){
      var type = ucType.value;
      ucLabel.textContent = UC_LABELS[type][ucDir === "imp" ? 0 : 1];
      var v = parseFloat(ucVal.value);
      if (ucVal.value === "" || isNaN(v)){ ucOut.textContent = "—"; return; }
      var out = "";
      if (type === "weight") out = ucDir === "imp" ? ucFmt(v * 2.20462) + " lbs" : ucFmt(v / 2.20462) + " kg";
      else if (type === "distance") out = ucDir === "imp" ? ucFmt(v / 1.60934) + " miles" : ucFmt(v * 1.60934) + " km";
      else if (type === "temp") out = ucDir === "imp" ? ucFmt(v * 9 / 5 + 32) + " °F" : ucFmt((v - 32) * 5 / 9) + " °C";
      else if (type === "length"){
        if (ucDir === "imp"){
          var totalIn = v / 2.54, ft = Math.floor(totalIn / 12), inch = totalIn - ft * 12;
          out = ft + " ft " + ucFmt(inch) + " in (" + ucFmt(totalIn) + " in)";
        } else out = ucFmt(v * 2.54) + " cm";
      }
      ucOut.textContent = out;
    }
    function ucSetDir(d){
      ucDir = d;
      ucToImp.className = "btn " + (d === "imp" ? "btn-brand" : "btn-ghost");
      ucToMet.className = "btn " + (d === "met" ? "btn-brand" : "btn-ghost");
      ucToImp.setAttribute("aria-pressed", d === "imp" ? "true" : "false");
      ucToMet.setAttribute("aria-pressed", d === "met" ? "true" : "false");
      ucCalc();
    }
    ucToImp.addEventListener("click", function(){ ucSetDir("imp"); });
    ucToMet.addEventListener("click", function(){ ucSetDir("met"); });
    ucVal.addEventListener("input", ucCalc);
    ucType.addEventListener("change", ucCalc);
    ucCalc();
  }

  /* ---------- Prompts: one standard-negative note per category page ---------- */
  qa('section[data-view^="prompts-"]').forEach(function(sec){
    if (sec.querySelector(".neg-note")) return;
    var note = document.createElement("p");
    note.className = "neg-note";
    note.innerHTML = "<b>Standard CKL negative prompt</b> — most prompts on this page use this same negative prompt; when a card shows “[CKL standard negative prompt]”, copy-paste adds the full text automatically: <i>no text, no watermark, no logo, no distorted hands, no extra fingers, no blurry faces, no plastic AI look</i>. Some cards add extra category-specific negatives after it.";
    var sub = sec.querySelector(".sec-sub");
    if (sub && sub.parentNode) sub.parentNode.insertBefore(note, sub.nextSibling);
    else sec.insertBefore(note, sec.children[1] || null);
  });

  /* ---------- Contact form — opens the visitor's own email app ---------- */
  var cf = document.getElementById("contactForm");
  if (cf){
    cf.addEventListener("submit", function(e){
      e.preventDefault();
      var name = document.getElementById("cfName").value.trim(),
          email = document.getElementById("cfEmail").value.trim(),
          msg = document.getElementById("cfMsg").value.trim(),
          errBox = document.getElementById("cfError"), ok = document.getElementById("cfOk");
      function fail(m){ errBox.textContent = m; errBox.hidden = false; }
      if (!name || !email || !msg){ fail("⚠️ Please fill in your name, email and message first."); return; }
      if (email.indexOf("@") < 0 || email.indexOf(".") < 0){ fail("⚠️ That email address doesn't look right — please check it and try again."); return; }
      errBox.hidden = true;
      var subject = encodeURIComponent("CKL Tools contact — " + name);
      var body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
      var ma = document.createElement("a");
      ma.href = "mailto:cklecomsolution@gmail.com?subject=" + subject + "&body=" + body;
      document.body.appendChild(ma); ma.click(); ma.remove();
      if (ok) ok.textContent = "✓ Your email app should open now — just press Send there.";
    });
  }

  /* ---------- Calculator SEO routes: meta, JSON-LD, SEO blocks ---------- */
  var TOOLS_SEO = {
    "shopify-profit-calculator": { id: "shopify-calc", name: "Shopify Profit Calculator", title: "Shopify Profit Calculator — Free, With Returns | CKL Tools", desc: "Calculate your real Shopify profit per order — product cost, delivery, packaging, ads, payment fees and return losses included. Free, instant and private." },
    "amazon-profit-calculator": { id: "amazon-calc", name: "Amazon FBA Profit Calculator", title: "Amazon FBA Profit Calculator — Fees & Returns | CKL Tools", desc: "Work out your real Amazon FBA profit per unit after referral fees, FBA fulfilment fees, inbound shipping, ads and returns. Free, instant and private." },
    "ebay-profit-calculator": { id: "ebay-calc", name: "eBay Profit Calculator", title: "eBay Profit Calculator — Final Value Fees | CKL Tools", desc: "Calculate your real eBay profit per order after final value fees, the fixed order fee, shipping, Promoted Listings ads and returns. Free and private." },
    "walmart-profit-calculator": { id: "walmart-calc", name: "Walmart Profit Calculator", title: "Walmart Profit Calculator — Referral & WFS Fees | CKL", desc: "Work out your real Walmart marketplace profit after referral fees, WFS fulfilment, inbound shipping, ads and returns. Free, instant and fully private." },
    "etsy-profit-calculator": { id: "etsy-calc", name: "Etsy Profit Calculator", title: "Etsy Profit Calculator — Fees, Ads & Returns | CKL Tools", desc: "Calculate your real Etsy profit per order — material costs, shipping charged vs paid, packaging, Etsy Ads and returns all included. Free and private." },
    "aliexpress-profit-calculator": { id: "aliexpress-calc", name: "AliExpress Profit Calculator", title: "AliExpress Profit Calculator — Dropship Profit | CKL Tools", desc: "Work out your real AliExpress dropshipping profit per order after product cost, shipping, commission, payment fees, ads and returns. Free and private." },
    "alibaba-profit-calculator": { id: "alibaba-calc", name: "Alibaba Profit Calculator", title: "Alibaba Profit Calculator — Landed Cost & Margin | CKL", desc: "Calculate your true Alibaba landed cost and profit per unit — unit price, freight, customs duty, platform fees and local delivery. Free and private." },
    "daraz-profit-calculator": { id: "daraz-calc", name: "Daraz Profit Calculator", title: "Daraz Profit Calculator — Commission & Returns | CKL Tools", desc: "Calculate your real Daraz profit per order in PKR after commission, payment fees, shipping, packaging, tax on fees and returns. Free, instant, private." },
    "currency-converter": {"id": "currency", "name": "Currency Converter", "cat": "Money Tools", "catUrl": "https://ckltools.com/#/calculators", "title": "Currency Converter — Live Rates, 12 Currencies | CKL", "desc": "Convert between PKR, USD, GBP, EUR, AED, SAR, INR and more with live exchange rates. Free, instant, no sign-up — built for freelancers and sellers."},
    "emi-calculator": {"id": "emi", "name": "Loan / EMI Calculator", "cat": "Money Tools", "catUrl": "https://ckltools.com/#/calculators", "title": "EMI Calculator — Monthly Loan Payment & Total | CKL", "desc": "Work out the monthly EMI on any loan or installment plan before you sign — principal, interest rate and tenure in, monthly payment and total cost out."},
    "unit-converter": {"id": "unit-converter", "name": "Unit Converter", "cat": "Money Tools", "catUrl": "https://ckltools.com/#/calculators", "title": "Unit Converter — Metric ⇄ Imperial (US Units) | CKL", "desc": "Convert weight, length, distance and temperature between metric and Imperial / US units — kg to lbs, cm to inches, km to miles, °C to °F. Free and instant."},
    "live-crypto-prices": {"id": "live-crypto", "name": "Live Crypto Prices", "cat": "Live Data Tools", "catUrl": "https://ckltools.com/#/live", "title": "Live Crypto Prices — BTC, ETH in USD & PKR | CKL Tools", "desc": "See live prices for Bitcoin, Ethereum and top coins in USD and PKR, with 24-hour change. Rates refresh automatically — free, no account, no sign-up needed."},
    "live-currency-rates": {"id": "live-currency", "name": "Live Currency Rates", "cat": "Live Data Tools", "catUrl": "https://ckltools.com/#/live", "title": "Live Currency Rates — Today's Exchange Rates | CKL", "desc": "Today's live exchange rates load the moment the page opens, with the rate date shown on screen. Check USD, GBP, EUR, AED and more against PKR — free."},
    "live-weather": {"id": "live-weather", "name": "Live Weather", "cat": "Live Data Tools", "catUrl": "https://ckltools.com/#/live", "title": "Live Weather — Any City, 7-Day Forecast | CKL Tools", "desc": "Live weather for any city in the world: current temperature, feels-like, wind and humidity, plus a 7-day forecast. Free, instant, no sign-up or API key."},
    "qr-code-generator": {"id": "qrgen", "name": "QR Code Generator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "QR Code Generator — Free QR for Any Link | CKL Tools", "desc": "Make a QR code for a website, shop link, WhatsApp number, video or social page and download it as a PNG. Free, unlimited, no watermark and no sign-up."},
    "whatsapp-link-generator": {"id": "walink", "name": "WhatsApp Link Generator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "WhatsApp Link Generator — Click-to-Chat Link | CKL", "desc": "Create your WhatsApp click-to-chat link with a pre-filled message. Customers start a chat in one click without saving your number. Free and instant."},
    "viral-subtitle-studio": {"id": "tool-viral-sub", "name": "Viral Subtitle Studio", "cat": "Video Tools", "catUrl": "https://ckltools.com/#/video-tools", "title": "Viral Subtitle Studio — Stylish Video Captions | CKL", "desc": "Add bold pop captions, karaoke word-highlight and Urdu Nastaliq subtitles to your video script, then download SRT or VTT files. Free, in your browser."},
    "dubbing-device-voices": {"id": "tool-ai-dub", "name": "Dubbing (Device Voices)", "cat": "Video Tools", "catUrl": "https://ckltools.com/#/video-tools", "title": "Dubbing with Device Voices — Video in Any Language", "desc": "Hear your video script dubbed into other languages using your device's own voices — Urdu to English, Arabic, Hindi and more. Free preview, in-browser."},
    "background-remover": {"id": "tool-bg-remove", "name": "Background Remover", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Background Remover — Free Transparent PNG | CKL Tools", "desc": "Remove the background from a product photo right in your browser and download a transparent PNG. Perfect for Daraz and Shopify listings. Free, private."},
    "image-upscaler": {"id": "tool-upscaler", "name": "Image Upscaler", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Image Upscaler — Enlarge Photos 2x or 4x | CKL Tools", "desc": "Enlarge a small photo 2x or 4x with high-quality smoothing and light sharpening, right in your browser. Free, no upload, no sign-up — download instantly."},
    "photo-kit": {"id": "tool-photo-kit", "name": "Daraz / Shopify Product Photo Kit", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "Product Photo Kit — Daraz & Shopify Photos | CKL Tools", "desc": "Prepare a marketplace-ready product photo in one click: clean background, 800×800 size and compression for Daraz and Shopify listings. Free, in-browser."},
    "image-compressor": {"id": "tool-img-compress", "name": "Image Compressor", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Image Compressor — Reduce Photo Size Free | CKL Tools", "desc": "Compress JPG, PNG and WebP images without ruining quality. Control the quality slider, preview the result and download a smaller file. Free and private."},
    "image-converter": {"id": "tool-img-convert", "name": "Image Converter", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Image Converter — JPG, PNG & WebP Online | CKL Tools", "desc": "Convert images between JPG, PNG and WebP in your browser — PNG to JPG for smaller files, JPG to PNG, or anything to WebP. Free, instant, no upload."},
    "image-resizer": {"id": "tool-img-resize", "name": "Image Resizer", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Image Resizer — Resize Photos to Any Size | CKL Tools", "desc": "Resize a photo to exact pixel dimensions — 800×800 for Daraz and Shopify, 1080×1080 for Instagram — with aspect-ratio lock. Free, in your browser."},
    "image-to-pdf": {"id": "tool-img2pdf", "name": "Image to PDF", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Image to PDF — Convert Photos to PDF Free | CKL Tools", "desc": "Turn one or more photos into a single PDF — documents, assignments and product catalogues. Free, in your browser, your files never leave your device."},
    "pdf-to-image": {"id": "tool-pdf2img", "name": "PDF to Image", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "PDF to Image — Convert PDF Pages to PNG | CKL Tools", "desc": "Convert every page of a PDF into PNG images — for WhatsApp sharing, printing or posting. Free, in your browser, files never leave your device."},
    "pdf-compressor": {"id": "tool-pdf-compress", "name": "PDF Compressor", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "PDF Compressor — Reduce PDF File Size Free | CKL Tools", "desc": "Shrink a PDF by re-saving it efficiently — scanned and heavy PDFs benefit most. Free, in your browser, with no upload and no page limits from us."},
    "pdf-merger": {"id": "tool-pdf-merge", "name": "PDF Merge", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "PDF Merger — Combine PDF Files into One | CKL Tools", "desc": "Merge two or more PDF files into a single document, in the order you choose. Free, in your browser — your files never leave your device. No sign-up."},
    "pdf-splitter": {"id": "tool-pdf-split", "name": "PDF Split", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "PDF Splitter — Extract Pages from a PDF | CKL Tools", "desc": "Extract only the pages you need from a PDF — type ranges like 1-3,5 and download them as a new file. Free, in your browser, completely private."},
    "word-counter": {"id": "tool-word-counter", "name": "Word Counter", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Word Counter — Count Words & Characters Free | CKL", "desc": "Count words and characters in an essay, article or assignment instantly as you type or paste. Free for students and writers — no sign-up, fully private."},
    "password-generator": {"id": "tool-password", "name": "Password Generator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Password Generator — Strong Random Passwords | CKL", "desc": "Generate strong, random passwords in one click — the kind no one can guess. Free, instant, and created on your device so no one else ever sees them."},
    "cv-builder": {"id": "tool-cv", "name": "CV / Resume Builder", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "CV Builder — Make a Professional Resume Free | CKL", "desc": "Fill in your details and get a clean, professional CV you can download as a PDF and apply with. Free, no sign-up, and your details never leave your device."},
    "quotation-generator": {"id": "tool-quotation", "name": "Quotation Maker", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Quotation Generator — Professional Quotes | CKL Tools", "desc": "Create a professional quotation or estimate for a client, line by line, and download it as a PDF. Free for freelancers, shops and service businesses."},
    "roman-urdu-converter": {"id": "tool-roman-urdu", "name": "Roman Urdu Converter", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Roman Urdu to Urdu Script Converter — Free | CKL Tools", "desc": "Type Roman Urdu and convert it into proper Urdu script for captions, posts and messages. Common words convert accurately. Free, instant and private."},
    "product-description-generator": {"id": "tool-desc-gen", "name": "Product Description Generator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Product Description Generator — Titles & Copy | CKL", "desc": "Enter a product name and features and get a professional title, full description, bullet points and hashtags — in 9 languages. Free for online sellers."},
    "hashtag-generator": {"id": "tool-hashtag-gen", "name": "Hashtag Generator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Hashtag Generator — 30 Hashtags by Niche | CKL Tools", "desc": "Pick your niche and country — UK, USA, Gulf, Europe, Pakistan and more — and get 30 relevant hashtags with one-click Copy All. Free and instant."},
    "invoice-generator": {"id": "tool-invoice", "name": "Invoice Generator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Invoice Generator — Free PDF Invoices Online | CKL", "desc": "Create a professional invoice and download it as a PDF — any currency, line items and totals calculated for you. Free for freelancers and shops."},
    "age-calculator": {"id": "tool-age", "name": "Age Calculator", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Age Calculator — Exact Age in Years & Days | CKL Tools", "desc": "Work out an exact age from a date of birth — years, months and days. For forms, IDs and admissions. Free, instant, and your dates never leave your device."},
    "electricity-bill-calculator": {"id": "tool-bijli", "name": "Electricity Bill Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "Electricity Bill Calculator — Electricity Bill | CKL Tools", "desc": "Estimate your electricity bill from units consumed using the current NEPRA tariff (S.R.O. 279(I)/2026, effective 1 Jan 2026) — slabs, GST and fees."},
    "pta-mobile-tax-calculator": {"id": "tool-pta", "name": "PTA Mobile Tax Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "PTA Mobile Tax Calculator — Pakistan Phone Tax | CKL", "desc": "Estimate the PTA tax to register a phone brought from abroad — enter the phone's C&F value in USD and get the approximate tax. Free, instant, private."},
    "uk-take-home-pay-calculator": {"id": "tool-uk-pay", "name": "UK Take-Home Pay Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "UK Take-Home Pay Calculator — After Tax & NI | CKL", "desc": "Estimate yearly and monthly take-home pay after UK Income Tax and National Insurance using 2026/27 bands (6 Apr 2026 – 5 Apr 2027). Free and instant."},
    "us-tax-calculator": {"id": "tool-us-tax", "name": "US Sales Tax Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "US Sales Tax Calculator — Total Price by State | CKL", "desc": "Work out the total price with US state sales tax added. State base rates are pre-filled — see the price you will actually pay at checkout. Free, instant."},
    "vat-calculator": {"id": "tool-vat", "name": "UK VAT Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "VAT Calculator — Add or Remove UK VAT Online | CKL", "desc": "Add VAT to a price, or work out the VAT inside a VAT-inclusive price. UK standard rate 20% and reduced rate 5% built in. Free, instant and private."},
    "china-tax-calculator": {"id": "tool-cn-tax", "name": "China Tax Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "China Income Tax Calculator — Monthly Net Pay | CKL", "desc": "Estimate monthly individual income tax and after-tax salary in China — 5,000 yuan monthly threshold with the annual progressive rate table. Free."},
    "china-mortgage-calculator": {"id": "tool-cn-mortgage", "name": "China Mortgage Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "China Mortgage Calculator — Monthly Payments | CKL", "desc": "Calculate a home-loan repayment in China using the equal monthly payment method: monthly payment, total interest and total repaid. Free and instant."},
    "japan-tax-calculator": {"id": "tool-jp-tax", "name": "Japan Tax Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "Japan Tax Calculator — Consumption Tax 10% / 8% | CKL", "desc": "Calculate Japanese consumption tax on tax-exclusive or tax-inclusive prices — standard rate 10% and reduced rate 8% both supported. Free and instant."},
    "japan-salary-calculator": {"id": "tool-jp-salary", "name": "Japan Salary Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "Japan Salary Calculator — Take-Home Pay | CKL Tools", "desc": "Estimate take-home pay from a monthly salary in Japan after social insurance (health, pension, employment) and income and resident taxes. Free."},
    "tip-calculator": {"id": "tool-tip", "name": "Tip Calculator", "cat": "Country Tools", "catUrl": "https://ckltools.com/#/countries", "title": "Tip Calculator — Split the Bill Fairly | CKL Tools", "desc": "Split a restaurant bill fairly — tip, total and per-person amount in one tap. Choose your tip percentage and the number of people. Free and instant."}
  };
  window.CKL_VARIANTS_SEO = {
    "compress-jpg": {"id": "var-compress-jpg", "name": "Compress JPG", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Compress JPG — Reduce JPG File Size Free | CKL Tools", "desc": "Compress JPG images online for free — smaller files, same sharp look. Quality slider, live preview, no upload: your photos never leave your device."},
    "compress-png": {"id": "var-compress-png", "name": "Compress PNG", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Compress PNG — Reduce PNG File Size Free | CKL Tools", "desc": "Compress PNG images online for free. Shrink screenshots, logos and graphics, preview the result and download — all in your browser, nothing uploaded."},
    "compress-webp": {"id": "var-compress-webp", "name": "Compress WebP", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Compress WebP — Reduce WebP File Size Free | CKL Tools", "desc": "Compress WebP images online for free and make your website even faster. Quality slider and live preview, processed in your browser — nothing uploaded."},
    "compress-image-under-50kb": {"id": "var-compress-image-under-50kb", "name": "Compress Image Under 50 KB", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Compress Image Under 50 KB — Free Online | CKL Tools", "desc": "Shrink an image to under 50 KB for online forms, admissions and job applications. Quality pre-set low — adjust until your file fits. Free, in-browser."},
    "compress-image-for-instagram": {"id": "var-compress-image-for-instagram", "name": "Compress Image for Instagram", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "Compress Image for Instagram — Free Online | CKL Tools", "desc": "Prepare photos for Instagram: compress them yourself at high quality so Instagram does not crush them for you. Free, in your browser, nothing uploaded."},
    "webp-to-jpg": {"id": "var-webp-to-jpg", "name": "Convert WebP to JPG", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "WebP to JPG Converter — Free Online Tool | CKL Tools", "desc": "Convert WebP images to JPG for free — for forms, marketplaces and apps that refuse WebP. Instant, in your browser, with nothing uploaded. No sign-up."},
    "jpg-to-webp": {"id": "var-jpg-to-webp", "name": "Convert JPG to WebP", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "JPG to WebP Converter — Free Online Tool | CKL Tools", "desc": "Convert JPG images to WebP for a faster website — same photo quality, smaller file. Free, instant, in your browser, with nothing uploaded or stored."},
    "png-to-webp": {"id": "var-png-to-webp", "name": "Convert PNG to WebP", "cat": "File & Image Tools", "catUrl": "https://ckltools.com/#/file-tools", "title": "PNG to WebP Converter — Free Online Tool | CKL Tools", "desc": "Convert PNG images to WebP and cut heavy graphics down to size — screenshots and web graphics load faster as WebP. Free, in-browser, nothing uploaded."}
  };
  function metaEl(sel){ return document.querySelector(sel); }
  var homeMeta = {
    title: "CKL Tools — Every Tool a Seller Needs. All in One Place.",
    desc: "Free profit calculators for Shopify, Amazon, Daraz, eBay and Etsy — plus a currency converter, QR and file tools, business software, SMM services and websites.",
    url: "https://ckltools.com/"
  };
  function setMeta(attr, key, val){
    var m = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (m) m.setAttribute("content", val);
  }
  function setCanonical(href){
    var c = document.querySelector('link[rel="canonical"]');
    if (c) c.setAttribute("href", href);
  }
  var seoApplied = null;
  window.CKL_SEO_TOOL = function(slug){
    var d = TOOLS_SEO[slug] || (window.CKL_VARIANTS_SEO && window.CKL_VARIANTS_SEO[slug]);
    if (!d) return;
    seoApplied = slug;
    var url = "https://ckltools.com/#/" + slug + "/";
    document.title = d.title;
    setMeta("name", "description", d.desc);
    setMeta("property", "og:title", d.title);
    setMeta("property", "og:description", d.desc);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", d.title);
    setMeta("name", "twitter:description", d.desc);
    setCanonical(url);
    /* SEO content block + one h1 with the tool name */
    qa(".tool-seo").forEach(function(b){ b.hidden = true; });
    var block = document.getElementById("seo-" + d.id);
    if (block){
      block.hidden = false;
      if (!block.querySelector("h1")){
        var h1 = document.createElement("h1");
        h1.className = "tool-page-title"; h1.textContent = d.name;
        block.insertBefore(h1, block.firstChild);
      }
    }
    /* JSON-LD: WebApplication + BreadcrumbList + FAQPage */
    var old = document.getElementById("ckl-jsonld-tool");
    if (old) old.remove();
    var faqs = [];
    if (block) qa(".faq-item", block).forEach(function(f){
      var qn = f.querySelector("h4"), an = f.querySelector("p");
      if (qn && an) faqs.push({ "@type": "Question", "name": clean(qn.textContent), "acceptedAnswer": { "@type": "Answer", "text": clean(an.textContent) } });
    });
    var ld = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebApplication", "name": d.name, "url": url, "applicationCategory": "UtilitiesApplication", "operatingSystem": "All", "browserRequirements": "Requires JavaScript", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" } },
        { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ckltools.com/" },
          { "@type": "ListItem", "position": 2, "name": d.cat || "Profit Calculators", "item": d.catUrl || "https://ckltools.com/#/calculators" },
          { "@type": "ListItem", "position": 3, "name": d.name, "item": url }
        ] },
        { "@type": "FAQPage", "mainEntity": faqs }
      ]
    };
    var s = document.createElement("script");
    s.type = "application/ld+json"; s.id = "ckl-jsonld-tool";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  };
  window.CKL_SEO_RESET = function(){
    if (!seoApplied) return;
    seoApplied = null;
    document.title = window.__t ? window.__t("doc.title") : homeMeta.title;
    setMeta("name", "description", homeMeta.desc);
    setMeta("property", "og:title", homeMeta.title);
    setMeta("property", "og:description", homeMeta.desc);
    setMeta("property", "og:url", homeMeta.url);
    setMeta("name", "twitter:title", homeMeta.title);
    setMeta("name", "twitter:description", homeMeta.desc);
    setCanonical(homeMeta.url);
    var old = document.getElementById("ckl-jsonld-tool");
    if (old) old.remove();
    qa(".tool-seo").forEach(function(b){ b.hidden = true; });
  };
  /* Direct load / back-forward on a tool route */
  var hNow = (location.hash || "").replace(/^#\//, "").replace(/\/+$/, "");
  if (TOOLS_SEO[hNow] || (window.CKL_VARIANTS_SEO && window.CKL_VARIANTS_SEO[hNow])) window.CKL_SEO_TOOL(hNow);
})();

;

/* PWA — service worker register (10 Dec speed fix): sw.js pehle se maujood
   tha par kabhi register hi nahi hua tha, is liye repeat visits par bhi
   poora 1.9 MB dobara download hota tha. Ab shell cache se instant
   mile ga; API calls (live rates/crypto/weather) SW se nahi guzarte,
   wo hamesha fresh rehte hain. Load ke baad register taake pehli
   paint se takrao na ho. */
if ("serviceWorker" in navigator){
  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", function(){
    if (hadController && !sessionStorage.getItem("ckl-sw-reloaded")){
      sessionStorage.setItem("ckl-sw-reloaded", "1");
      location.reload();
    }
  });
  window.addEventListener("load", function(){
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
      .then(function(reg){ return reg.update(); })
      .catch(function(){});
  });
}

/* ===== Exit feedback popup (Usama, 16 Dec 2026) =====
   Jaane lage to poochho: website kaisi lagi, review + suggestion.
   Ek baar dikha kar 7 din chup (localStorage), session mein ek baar,
   pehle 20 second nahi. Submit usi Google Sheet endpoint par. */
(function(){
  try{
    var KEY="ckl-exit-feedback-at", now=Date.now();
    if(localStorage.getItem(KEY)&&now-+localStorage.getItem(KEY)<7*24*3600*1000)return;
    if(sessionStorage.getItem(KEY))return;
    var shown=false,start=now;
    function show(){
      if(shown||Date.now()-start<20000)return; shown=true;
      sessionStorage.setItem(KEY,"1"); localStorage.setItem(KEY,String(Date.now()));
      var wrap=document.createElement("div");
      wrap.setAttribute("role","dialog");wrap.setAttribute("aria-label","Website feedback");
      wrap.style.cssText="position:fixed;inset:0;background:rgba(8,8,10,.72);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px";
      wrap.innerHTML='<div style="background:#17181c;border:1px solid #2a2b31;border-radius:20px;max-width:440px;width:100%;padding:24px;color:#f5f2ec;font-family:inherit;box-sizing:border-box">'
        +'<button type="button" aria-label="Close" style="float:right;background:none;border:0;color:#b9b4a8;font-size:1.4rem;cursor:pointer">×</button>'
        +'<h2 style="margin:0 0 6px;font-size:1.3rem">Website kaisi lagi?</h2>'
        +'<p style="color:#b9b4a8;margin:0 0 14px">Review dein, aur batayein is mein aur kya add karein jis se aap ko faida ho.</p>'
        +'<div class="ckl-x-stars" style="display:flex;gap:6px;margin-bottom:12px">'
        +[1,2,3,4,5].map(function(n){return'<button type="button" data-n="'+n+'" aria-label="'+n+' stars" style="background:none;border:0;font-size:2rem;line-height:1;cursor:pointer;color:#4a4b53;padding:2px">★</button>';}).join("")
        +'</div>'
        +'<input class="ckl-x-name" placeholder="Aap ka naam *" maxlength="60" style="width:100%;box-sizing:border-box;background:#101116;border:1.5px solid #33343c;border-radius:12px;color:#f5f2ec;padding:12px;font:inherit;margin-bottom:10px">'
        +'<input class="ckl-x-mobile" placeholder="Mobile number (03xx-xxxxxxx) *" inputmode="tel" maxlength="15" style="width:100%;box-sizing:border-box;background:#101116;border:1.5px solid #33343c;border-radius:12px;color:#f5f2ec;padding:12px;font:inherit;margin-bottom:10px">'
        +'<textarea class="ckl-x-text" rows="3" maxlength="600" placeholder="Kya add karein jis se aap ko faida ho? *" style="width:100%;box-sizing:border-box;background:#101116;border:1.5px solid #33343c;border-radius:12px;color:#f5f2ec;padding:12px;font:inherit;margin-bottom:12px"></textarea>'
        +'<button type="button" class="ckl-x-send" style="width:100%;background:linear-gradient(135deg,#ff7a1a,#ff9a3d);color:#161006;border:0;border-radius:999px;padding:13px;font:inherit;font-weight:900;cursor:pointer">Raaye Bhejein</button>'
        +'<div class="ckl-x-msg" role="status" style="font-weight:700;margin-top:10px;min-height:1.2em"></div>'
        +'<div style="color:#8f8a7d;font-size:.82rem;margin-top:6px">CKL E-Com Solution, Chakwal · WhatsApp +92 310 4430089</div></div>';
      document.body.appendChild(wrap);
      var rating=0,btns=wrap.querySelectorAll(".ckl-x-stars button");
      btns.forEach(function(b){b.addEventListener("click",function(){rating=+b.getAttribute("data-n");
        btns.forEach(function(x){x.style.color=+x.getAttribute("data-n")<=rating?"#ffb03d":"#4a4b53";});});});
      function close(){wrap.remove();}
      wrap.querySelector("[aria-label=Close]").addEventListener("click",close);
      wrap.addEventListener("click",function(e){if(e.target===wrap)close();});
      wrap.querySelector(".ckl-x-send").addEventListener("click",function(){
        var msg=wrap.querySelector(".ckl-x-msg");
        var name=wrap.querySelector(".ckl-x-name").value.trim();
        var mobile=wrap.querySelector(".ckl-x-mobile").value.replace(/[\s-]/g,"");
        var text=wrap.querySelector(".ckl-x-text").value.trim();
        function err(m){msg.style.color="#ff7a6b";msg.textContent=m;}
        if(!rating)return err("Pehle stars select karein.");
        if(name.length<2)return err("Naam likhein.");
        if(!/^(\+92|0)3\d{9}$/.test(mobile))return err("Sahi Pakistani mobile number likhein.");
        if(text.length<4)return err("Apni raaye likhein.");
        msg.style.color="#b9b4a8";msg.textContent="Bhej rahe hain…";
        fetch("https://script.google.com/macros/s/AKfycbwQ_s230B51b_OTn1EL-kAKj63kYF7W5AsXbomfzMwrkEJpabvLzq5eilUSfB_XH2Smug/exec",
          {method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},
           body:JSON.stringify({type:"exit-feedback",rating:rating,name:name,mobile:mobile,text:text,
             page:location.href,at:new Date().toISOString(),status:"pending-approval"})})
          .then(function(){msg.style.color="#7ee2a0";msg.textContent="Shukriya "+name+"! Aap ki raaye mil gayi.";
            setTimeout(close,1600);})
          .catch(function(){err("Nahi gaya. WhatsApp +92 310 4430089 par bhej dein.");});
      });
    }
    document.addEventListener("mouseleave",function(e){if(e.clientY<=0)show();});
    document.addEventListener("mouseout",function(e){if(!e.relatedTarget&&e.clientY<=0)show();});
    /* Mobile: back dabane par ek baar poochho, phir jaane do */
    if("ontouchstart" in window){
      history.pushState({cklExit:1},"",location.href);
      window.addEventListener("popstate",function(){
        if(!shown&&Date.now()-start>=20000){show();}
      });
    }
  }catch(e){}
})();

/* Amazon FBM calculator (16 Dec 2026) */
(function(){function g(id){var e=document.getElementById(id);return e?parseFloat(e.value)||0:0;}
function calc(){var out=document.getElementById("fbmOut");if(!out)return;
var price=g("fbmPrice"),cost=g("fbmCost"),ref=price*g("fbmRef")/100,ship=g("fbmShip"),pack=g("fbmPack"),ads=price*g("fbmAcos")/100,ret=g("fbmReturn")/100,retCost=g("fbmRetCost"),qty=Math.max(1,g("fbmQty"));
var fees=ref;var profit=price-cost-ref-ship-pack-ads;var exp=profit-ret*(profit+retCost);
function f(n){return "$"+n.toFixed(2);}
out.textContent="Profit: "+f(profit)+" per order";
document.getElementById("fbmFees").textContent=f(fees);
document.getElementById("fbmNet").textContent=f(price-fees);
document.getElementById("fbmMargin").textContent=price?(profit/price*100).toFixed(1)+"%":"—";
document.getElementById("fbmExp").textContent=f(exp);
document.getElementById("fbmTotal").textContent=f(exp*qty);}
["fbmPrice","fbmCost","fbmRef","fbmShip","fbmPack","fbmAcos","fbmReturn","fbmRetCost","fbmQty"].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener("input",calc);});
calc();})();
