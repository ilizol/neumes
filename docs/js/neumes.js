//TODO change this for debug
// var DEBUG = true;
var DEBUG = false;

var pdfEngine = window.pdfEngine !== undefined ? window.pdfEngine : "jspdf";
// var pdfEngine = 'pdfkit';
var hasOpenTypeMarks = window.hasOpenTypeMarks !== undefined ? window.hasOpenTypeMarks : false;
// var hasOpenTypeMarks = true;

var doc;
var pdfKitDoc;

if (pdfEngine === 'jspdf')
{
    var pageFormat = 'a4';
    doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: pageFormat,
        // putOnlyUsedFonts: true
    });
}
else if (pdfEngine === 'pdfkit')
{
    pdfKitDoc = new PDFDocument({
        size: 'A4',
        layout: 'portrait',
        margin: 0
    });
    const pdfKitStream = pdfKitDoc.pipe(blobStream());
    var pdfKitFonts = {};
    var jsPdfFontSource = new jsPDF();
    var pdfLineHeightFactor = jsPdfFontSource.getLineHeightFactor();

    function registerPdfKitFont(font)
    {
        if (pdfKitFonts[font])
        {
            return;
        }
        var fileName = font + '-normal.ttf';
        if (!jsPdfFontSource.existsFileInVFS(fileName))
        {
            return;
        }
        var base64 = jsPdfFontSource.getFileFromVFS(fileName);
        var binary = atob(base64);
        var fontData = Uint8Array.from(binary, function (character)
        {
            return character.charCodeAt(0);
        });
        pdfKitDoc.registerFont(font, fontData);
        pdfKitFonts[font] = true;
    }

    doc = {
        internal: {
            pageSize: {
                width: pdfKitDoc.page.width,
                height: pdfKitDoc.page.height
            },
            getLineHeight: function ()
            {
                return pdfKitDoc._fontSize * pdfLineHeightFactor;
            }
        },
        getTextWidth: function (text)
        {
            return pdfKitDoc.widthOfString(text);
        },
        setFont: function (font)
        {
            registerPdfKitFont(font);
            pdfKitDoc.font(font);
        },
        setFontSize: function (size)
        {
            pdfKitDoc.fontSize(size);
        },
        setTextColor: function (red, green, blue)
        {
            pdfKitDoc.fillColor([red, green, blue]);
        },
        setDrawColor: function (red, green, blue)
        {
            pdfKitDoc.strokeColor([red, green, blue]);
        },
        line: function (x1, y1, x2, y2)
        {
            pdfKitDoc.lineWidth(0.2).moveTo(x1, y1).lineTo(x2, y2).stroke();
        },
        text: function (text, x, y, options)
        {
            const scale = pdfKitDoc._fontSize / pdfKitDoc._font.font.unitsPerEm;

            // Convert top-left 'y' coordinate to baseline 'y' coordinate using font ascent
            const ascent = pdfKitDoc._font.font.ascent * scale;
            const baselineY = y - ascent;
            //options = { lineBreak: false };
            //pdfKitDoc.text(text, x, baselineY, options);

            pdfKitDoc.text(text, x, baselineY);
        },
        textWithOpenTypeMarks(baseChar, marks = [], x, y, options)
        {
            const startX = x;
            const startY = y;
            const fontkitFont = pdfKitDoc._font.font;
            const fontSize = pdfKitDoc._fontSize;
            const scale = fontSize / fontkitFont.unitsPerEm;
            // Convert top-left 'y' coordinate to baseline 'y' coordinate using font ascent
            const ascent = pdfKitDoc._font.font.ascent * scale;
            const baselineY = startY - ascent;

            if (!marks.length)
            {
                pdfKitDoc.text(baseChar, startX, baselineY);
                return;
            }

            // 1. Compute full GPOS layout sequence
            const combinedStr = baseChar + marks.map(m => m.mark).join('');
            const run = fontkitFont.layout(combinedStr);

            // 2. Draw base character at explicitly provided (x, y) coordinates
            pdfKitDoc.text(baseChar, startX, baselineY);

            // 3. Render each mark at calculated offset relative to start position
            let accumulatedAdvance = run.glyphs[0].advanceWidth;

            for (let i = 0; i < marks.length; i++)
            {
                const markIndex = i + 1;
                const markPos = run.positions[markIndex];
                const markColor = marks[i].color || 'red';

                const markX = startX + (accumulatedAdvance + markPos.xOffset) * scale;
                const markY = baselineY - (markPos.yOffset * scale); // PDF Y-axis is top-down

                pdfKitDoc.fillColor(markColor)
                    .text(marks[i].mark, markX, markY);

                accumulatedAdvance += markPos.xAdvance;
            }
        },
        addPage: function ()
        {
            pdfKitDoc.addPage();
        },
        save: function (fileName)
        {
            pdfKitDoc.end();

            pdfKitStream.on('finish', () =>
            {
                // const pdfUrl = pdfKitStream.toBlobURL('application/pdf');
                // window.open(pdfUrl, '_blank');

                // 1. Get the Blob directly from blob-stream
                const blob = pdfKitStream.toBlob('application/pdf');
                const pdfUrl = URL.createObjectURL(blob);

                // 2. Create a hidden download link
                const link = document.createElement('a');
                link.href = pdfUrl;
                link.download = fileName; // Set your filename here

                // 3. Trigger download and clean up
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Free up memory after download triggers
                setTimeout(() => URL.revokeObjectURL(pdfUrl), 1000);
            });
        }
    };
}

//var height = doc.internal.getLineHeight();
//alert(height);

//var dim = doc.getTextDimensions("test");
//alert(dim);

//### FILE NAME
var fileName = window.neumesFileName || "neumes.pdf";

//### HEADER
var headerFont = "Alegreya-Bold";
//### HEADER 2
var header2Font = "Alegreya-Medium";
//### HEADER 3
var header3Font = "Alegreya-Medium";
//### HEADER 4
var header4Font = "Alegreya-Medium";
//### TITLE
//var titleFont = "Alegreya-MediumItalic";
var titleFont = "Alegreya-Medium";
//### TITLE 2
var title2Font = "Alegreya-Medium";
//### DROPCAPS
//var dropcapsFont = "Alegreya-BoldItalic";
var dropcapsFont = "Alegreya-Bold";
//### DROPCAPS SMALL
var dropcapsSmallFont = "Alegreya-Bold";
//### MUSIC FONT FAMILY
var musicFontFamily = window.musicFontFamily || "Almouzios";
//var musicFontFamily = "Almouzios";
//var musicFontFamily = "Byzantinografos";
//var musicFontFamily = "KAAlmouzios";
//var musicFontFamily = "KAEZ";
//var musicFontFamily = "KANewStathis";
//var musicFontFamily = "NeumeSans";
var musicFontStroke = window.musicFontStroke !== undefined ? window.musicFontStroke : false;
//var musicFontStroke = true;
//### DYNAMIC FONT RESOLVER
function getCustomFont(fontType)
{
    return (window.customFonts && window.customFonts[fontType]) || null;
}
function resolveFont(fontType, kaSuffix, byzSuffix)
{
    var customFont = getCustomFont(fontType);
    if (customFont)
    {
        return customFont;
    }
    // Almouzios uses a single unified font file, no suffix needed
    if (musicFontFamily === 'Almouzios')
    {
        return musicFontFamily;
    }
    // Byzantinografos has Byz-prefixed separate files per character type
    if (musicFontFamily === 'Byzantinografos')
    {
        return 'Byz' + byzSuffix;
    }
    // Neume Sans uses a single unified font file
    if (musicFontFamily === 'NeumeSans')
    {
        return musicFontFamily + '-Regular';
    }
    // Kassia has KA-prefixed separate files per character type
    return musicFontFamily + kaSuffix + '-Regular';
}
//### NEUMES
var neumesFont = resolveFont('neumes', 'Main', 'Music');
//### FTHORA
var fthoraFont = resolveFont('fthora', 'Fthora', 'FthoresDieseis');
//### FTHORA INFO
var fthoraInfoFont = resolveFont('fthoraInfo', 'Fthora', 'Isokratimata');
//### CHRONOS
var chronosFont = resolveFont('chronos', 'Chronos', 'Music');
//### QUALITY
var qualityFont = resolveFont('quality', 'Main', 'Music');
//### ETERON
var eteronFont = resolveFont('eteron', 'Main', 'Music');
//### OLD
var oldFont = resolveFont('archaia', 'Archaia', 'MusicOldSymbols');
//### MARTYRIA
var martyriaFont = resolveFont('martyria', 'Martyria', 'Martiries');
//### ISON
//var isonFont = "Alegreya-BoldItalic";
var isonFont = "Alegreya-Bold";
//var isonFont = "Alegreya-Medium";
//### RYTHM
//var rythmFont = "Alegreya-MediumItalic";
var rythmFont = "Alegreya-Medium";
//### ASTERISK
var asteriskFont = "NotoSansSymbols2-Regular";
//### BREATH
var breathFont = resolveFont('breath', 'Main', 'Music');
//### SPECIAL
var specialFont = resolveFont('special', 'Combo', 'GreekFonts');
//### LYRICS
//var lyricsFont = "Alegreya-MediumItalic";
var lyricsFont = "Alegreya-Medium";

//### DEFAULT SIZES
// Get font sizes from window config or use defaults
var fontSizesConfig = window.neumesFontSizes || {};

var hFS = fontSizesConfig.hFS !== undefined ? fontSizesConfig.hFS : 18;
var h2FS = fontSizesConfig.h2FS !== undefined ? fontSizesConfig.h2FS : 18;
var h3FS = fontSizesConfig.h3FS !== undefined ? fontSizesConfig.h3FS : 26;
var h4FS = fontSizesConfig.h4FS !== undefined ? fontSizesConfig.h4FS : 18;
var tFS = fontSizesConfig.tFS !== undefined ? fontSizesConfig.tFS : 16;
var t2FS = fontSizesConfig.t2FS !== undefined ? fontSizesConfig.t2FS : 14;
var dFS = fontSizesConfig.dFS !== undefined ? fontSizesConfig.dFS : 40;
var dsFS = fontSizesConfig.dsFS !== undefined ? fontSizesConfig.dsFS : 30;
var nFS = fontSizesConfig.nFS !== undefined ? fontSizesConfig.nFS : 26;
var eFS = fontSizesConfig.eFS !== undefined ? fontSizesConfig.eFS : nFS;
var iFS = fontSizesConfig.iFS !== undefined ? fontSizesConfig.iFS : 12;
// ISON PARENTHESIS
var iPar = fontSizesConfig.iPar !== undefined ? fontSizesConfig.iPar : 1;
var rFS = fontSizesConfig.rFS !== undefined ? fontSizesConfig.rFS : 9;
var aFS = fontSizesConfig.aFS !== undefined ? fontSizesConfig.aFS : tFS;
var bFS = fontSizesConfig.bFS !== undefined ? fontSizesConfig.bFS : nFS;
var lFS = fontSizesConfig.lFS !== undefined ? fontSizesConfig.lFS : 16;
var sFS = fontSizesConfig.sFS !== undefined ? fontSizesConfig.sFS : nFS;
var headerFontSize = hFS;
var header2FontSize = h2FS;
var header3FontSize = h3FS;
var header4FontSize = h4FS;
var titleFontSize = tFS;
var title2FontSize = t2FS;
var dropcapsFontSize = dFS;
var dropcapsSmallFontSize = dsFS;
var neumesFontSize = nFS;
var fthoraFontSize = nFS;
var fthoraInfoFontSize = nFS;
var chronosFontSize = nFS;
var qualityFontSize = nFS;
var eteronFontSize = eFS;
var martyriaFontSize = nFS;
var isonFontSize = iFS;
var rythmFontSize = rFS;
var asteriskFontSize = aFS;
var breathFontSize = bFS;
var oldFontSize = nFS;
var specialFontSize = sFS;
var lyricsFontSize = lFS;

//### DEFAULT COLORS
//### BLACK
var blackRGB = [0, 0, 0]; // #000000
//### RED
//var redRGB = [187, 0, 14]; // #bb000e
var redRGB = [128, 0, 0]; // #800000
//### GRAY
//var grayRGB = [187, 187, 187]; // rgb(187, 187, 187)
var grayRGB = [128, 128, 128]; // rgb(128, 128, 128)

var hFC = "black";
var h2FC = "black";
var h3FC = "black";
var h4FC = "black";
var tFC = "red";
var t2FC = "red";
var dFC = "red";
var dsFC = "red";
var nFC = "black";
var fFC = "red";
var fiFC = "red";
var cFC = "red";
var qFC = "black";
var eFC = "red";
var mFC = "red";
var iFC = "red";
var rFC = "black";
var aFC = "red";
var bFC = "red";
var oFC = "black";
var lFC = "black";
var sFC = "black";
var headerFontColor = hFC;
var header2FontColor = h2FC;
var header3FontColor = h3FC;
var header4FontColor = h4FC;
var titleFontColor = tFC;
var title2FontColor = t2FC;
var dropcapsFontColor = dFC;
var dropcapsSmallFontColor = dsFC;
var neumesFontColor = nFC;
var fthoraFontColor = fFC;
var fthoraInfoFontColor = fiFC;
var chronosFontColor = cFC;
var qualityFontColor = qFC;
var eteronFontColor = eFC;
var martyriaFontColor = mFC;
var isonFontColor = iFC;
var rythmFontColor = rFC;
var asteriskFontColor = aFC;
var breathFontColor = bFC;
var oldFontColor = oFC;
var specialFontColor = sFC;
var lyricsFontColor = lFC;

//### DEFAULT LAYOUT
var startX = 46;
//var startX = 5;
//TODO check this
//var startY = 46;
//var startY = 44;
//var startY = 42;
//var startY = 40;
var startY = 38;
//var startY = 25;
//var startY = 64;
//var topY = 36;
//var topY = 34;
//var topY = 32;
//var topY = 30;
//var topY = 28;
var topY = 26;
var charSpace = 0;
//var isonDistance = 20;
var isonDistance = 16;
var neumesDistance = 30;
var rythmDistance = 10;
var lyricsDistance = 26;
//var lyricsDistance = 24;
//var lyricsDistance = 10;
//var lineDistance = 52;
//var lineDistance = 54;
//var lineDistance = 56;
//var lineDistance = 58;
//var lineDistance = 60;
//var lineDistance = 65;
var lineDistance = neumesDistance + lyricsDistance;
//TODO change this
var martyriaDistance = 0;
// Almouzios
if (musicFontFamily === 'Almouzios')
{
    martyriaDistance = 0;
}
// Byzantinografos
else if (musicFontFamily === 'Byzantinografos')
{
    martyriaDistance = lyricsDistance / 2.2;
}
// Kassia
else
{
    martyriaDistance = lyricsDistance / 3.5;
}
//TODO check this
//var neumesStartY = topY + lineDistance - lyricsDistance;
//var neumesStartY = topY + 40;
//var neumesStartY = topY + 38;
//var neumesStartY = topY + 36;
//var neumesStartY = topY + 34;
//var neumesStartY = topY + 32;
//var neumesStartY = topY + 30;
var neumesStartY = topY + neumesDistance;

//### BASIC VARIABLES
var hasLineNum = false;
var lineNum = 1;
var hasPageNum = false;
var pageNum = 1;
// var pageNum = -1; // ignore first 2 pages
var availSpace = 0;
var hasAvailSpace = false;
var hasPageMarginRulers = false;
var hasPageHorizontalRulers = false;
var hasPageVerticalRulers = false;
var hasBaselineRuler = false;
var lyricsBaselineRuler = 0;
var hasLyricsBaselineRuler = false;
//###################################################
if (DEBUG)
{
    //TODO change this for debug
    var hasLineNum = true;
    // var hasPageNum = true;
    // var hasAvailSpace = true;
    var hasPageMarginRulers = true;
    var hasPageHorizontalRulers = true;
    // var hasPageVerticalRulers = true;
    var hasBaselineRuler = true;
    // var hasLyricsBaselineRuler = true;
}
//###################################################
var pageWidth = doc.internal.pageSize.width;
var pageHeight = doc.internal.pageSize.height;
var ngX = startX;
var ngY = startY;
var currentX = ngX;
var ngWidth = 0;
var texts = [];
var textsAfter = [];
//TODO change this
var sequenceIndex = -1;
var sequenceAfterIndex = -1;
var sequences = [];
var sequencesAfter = [];
var lineTextIndex = 0;
var lineTexts = [];
var ngLength = neumes.length;

neumes.forEach(function (ng, i)
{
    ngWidth = 0;
    texts = [];
    textsAfter = [];
    //TODO change this
    sequenceIndex = -1;
    sequenceAfterIndex = -1;
    sequences = [];
    sequencesAfter = [];

    //### HEADER ###
    if (ng.h)
    {
        setFont('header');
        var hWidth = doc.getTextWidth(ng.h);
        ngWidth += hWidth;
    }
    //### HEADER 2 ###
    if (ng.h2)
    {
        setFont('header2');
        var h2Width = doc.getTextWidth(ng.h2);
        ngWidth += h2Width;
    }
    //### HEADER 3 ###
    if (ng.h3)
    {
        setFont('header3');
        var h3Width = doc.getTextWidth(ng.h3);
        ngWidth += h3Width;
    }
    //### HEADER 4 ###
    if (ng.h4)
    {
        setFont('header4');
        var h4Width = doc.getTextWidth(ng.h4);
        ngWidth += h4Width;
    }
    //### TITLE ###
    if (ng.t)
    {
        setFont('title');
        var tWidth = doc.getTextWidth(ng.t);
        var tWidthIgnoringMarks = getTextWidthIgnoringMarks(ng.t);
        var tHeight = doc.internal.getLineHeight();
        ngWidth += tWidth;
        if (tWidthIgnoringMarks < tWidth)
        {
            ngX -= tWidth - tWidthIgnoringMarks;
        }
        //TODO check this
        if (lineNum == 1 && lineTextIndex == 0)
        {
            ngY = neumesStartY;
        }
    }
    //### TITLE 2 ###
    if (ng.t2)
    {
        setFont('title2');
        var t2Width = doc.getTextWidth(ng.t2);
        var t2Height = doc.internal.getLineHeight();
        ngWidth += t2Width;
    }
    //### DROPCAPS ###
    if (ng.d)
    {
        setFont('dropcaps');
        var dWidth = doc.getTextWidth(ng.d);
        ngWidth += dWidth;
    }
    //### DROPCAPS SMALL ###
    if (ng.ds)
    {
        setFont('dropcaps_small');
        var dsWidth = doc.getTextWidth(ng.ds);
        ngWidth += dsWidth;
    }
    //### MARTYRIA ###
    if (ng.m)
    {
        setFont('martyria');
        var mWidth = doc.getTextWidth(ng.m);
        ngWidth += mWidth;
        //TODO check this
        if (lineNum == 1 && lineTextIndex == 0)
        {
            ngY = neumesStartY;
        }
    }
    //### MARTYRIA NARROW ###
    if (ng.mn)
    {
        setFont('martyria');
        var mnWidth = doc.getTextWidth(ng.mn) / 1.5;
        ngWidth += mnWidth;
        //TODO check this
        if (lineNum == 1 && lineTextIndex == 0)
        {
            ngY = neumesStartY;
        }
    }
    //### MARTYRIA NARROW 2 ###
    if (ng.mn2)
    {
        setFont('martyria');
        var mn2Width = doc.getTextWidth(ng.mn2) / 2.75;
        ngWidth += mn2Width;
        //TODO check this
        if (lineNum == 1 && lineTextIndex == 0)
        {
            ngY = neumesStartY;
        }
    }
    //### MARTYRIA RIGHT ###
    if (ng.mr)
    {
        setFont('martyria');
        var mrWidth = doc.getTextWidth(ng.mr);
        ngWidth += mrWidth;
    }
    //### MARTYRIA UPPER ###
    if (ng.mu)
    {
        setFont('martyria');
        var muWidth = doc.getTextWidth(ng.mu);
        ngWidth += muWidth;
    }
    //### MARTYRIA TITLE ###
    if (ng.mt)
    {
        setFont('martyria_title');
        var mtWidth = doc.getTextWidth(ng.mt);
        ngWidth += mtWidth;
        //TODO check this
        if (lineNum == 1 && lineTextIndex == 0)
        {
            ngY = neumesStartY;
        }
    }
    //### MARTYRIA TITLE UPPER ###
    if (ng.mtu)
    {
        setFont('martyria_title');
        var mtuWidth = doc.getTextWidth(ng.mtu);
        ngWidth += mtuWidth;
    }
    //### MARTYRIA TITLE UPPER 2 ###
    if (ng.mtu2)
    {
        setFont('martyria_title');
        var mtu2Width = doc.getTextWidth(ng.mtu2);
        ngWidth += mtu2Width;
    }
    //### ASTERISK ###
    if (ng.a && aFS)
    {
        setFont('asterisk');
        var aWidth = doc.getTextWidth(ng.a);
        ngWidth += aWidth;
    }
    //### BREATH ###
    if (ng.b && bFS)
    {
        setFont('breath');
        var bWidth = doc.getTextWidth(ng.b);
        ngWidth += bWidth;
    }
    //### BREATH NARROW ###
    if (ng.bn && bFS)
    {
        setFont('breath');
        var bnWidth = doc.getTextWidth(ng.bn) / 2;
        ngWidth += bnWidth;
    }
    //### WORD BREAK ###
    if (ng.br == 'wd')
    {
        setFont('lyrics');
        var wsWidth = doc.getTextWidth(" ");
        ngWidth += wsWidth;
    }
    //### WORD BREAK NARROW ###
    if (ng.br == 'wdn')
    {
        setFont('lyrics');
        var wsnWidth = doc.getTextWidth(" ") / 2;
        ngWidth += wsnWidth;
    }
    //### WORD BREAK 2 ###
    if (ng.br == 'wd2')
    {
        setFont('lyrics');
        var ws2Width = doc.getTextWidth("  ");
        ngWidth += ws2Width;
    }
    //### WORD BREAK 3 ###
    if (ng.br == 'wd3')
    {
        setFont('lyrics');
        var ws3Width = doc.getTextWidth("   ");
        ngWidth += ws3Width;
    }
    //### ISON ###
    if (ng.i && iFS && iPar)
    {
        ng.i = '(' + ng.i + ')';
    }
    //### ISON RIGHT ###
    if (ng.ir && iFS && iPar)
    {
        ng.ir = '(' + ng.ir + ')';
    }
    //### ISON UPPER ###
    if (ng.iu && iFS && iPar)
    {
        ng.iu = '(' + ng.iu + ')';
    }
    //### ISON LEFT UPPER ###
    if (ng.ilu && iFS && iPar)
    {
        ng.ilu = '(' + ng.ilu + ')';
    }
    //### ISON RIGHT UPPER ###
    if (ng.iru && iFS && iPar)
    {
        ng.iru = '(' + ng.iru + ')';
    }
    //### ISON RIGHT UPPER 2 ###
    if (ng.iru2 && iFS && iPar)
    {
        ng.iru2 = '(' + ng.iru2 + ')';
    }
    //### ISON AFTER (2) ###
    if (ng.i2 && iFS && iPar)
    {
        ng.i2 = '(' + ng.i2 + ')';
    }
    //### ISON RIGHT AFTER (2) ###
    if (ng.i2r && iFS && iPar)
    {
        ng.i2r = '(' + ng.i2r + ')';
    }
    //### ISON UPPER AFTER (2) ###
    if (ng.i2u && iFS && iPar)
    {
        ng.i2u = '(' + ng.i2u + ')';
    }
    //### ISON RIGHT UPPER AFTER (2) ###
    if (ng.i2ru && iFS && iPar)
    {
        ng.i2ru = '(' + ng.i2ru + ')';
    }
    //### NEUMES TITLE ###
    if (ng.nt)
    {
        setFont('neumes_title');
        var ntWidth = doc.getTextWidth(ng.nt);
        ngWidth += ntWidth;
    }
    //### NEUMES LOWER ###
    if (ng.nl)
    {
        setFont('neumes');
        var nlWidth = doc.getTextWidth(ng.nl);
        ngWidth += nlWidth;
    }
    //### NEUMES LOWER 2 ###
    if (ng.nl2)
    {
        setFont('neumes');
        var nl2Width = doc.getTextWidth(ng.nl2);
        ngWidth += nl2Width;
    }
    //### NEUMES LOWER 3 ###
    if (ng.nl3)
    {
        setFont('neumes');
        var nl3Width = doc.getTextWidth(ng.nl3);
        ngWidth += nl3Width;
    }
    //### NEUMES ###
    if (ng.n)
    {
        setFont('neumes');
        // if (keys[ng.n])
        // {
        //     ng.n = keys[ng.n];
        // }
        var nWidth = doc.getTextWidth(ng.n);
        ngWidth += nWidth;
        ngWidth += charSpace;
        //TODO check this
        if (lineNum == 1 && lineTextIndex == 0)
        {
            ngY = neumesStartY;
        }
        //### NEUMES BEFORE ###
        if (ng.nb)
        {
            setFont('neumes');
            // if (keys[ng.nb])
            // {
            //     ng.nb = keys[ng.nb];
            // }
            var nbWidth = doc.getTextWidth(ng.nb);
            ngWidth += nbWidth;
        }
        //### VAREIA ###
        if (ng.v)
        {
            setFont('quality');
            // Byzantinografos
            if (musicFontFamily === 'Byzantinografos')
            {
                var vWidth = doc.getTextWidth(ng.v) / 1.2;
                //var vWidth = doc.getTextWidth(ng.v) / 1.35;
                var vsWidth = doc.getTextWidth(" ") / 1.6;
                //var vsWidth = doc.getTextWidth(" ") / 15;
                ngWidth += vWidth;
                ngWidth += vsWidth;
            }
            else
            {
                var vWidth = doc.getTextWidth(ng.v);
                ngWidth += vWidth;
            }
        }
        //### NEUMES AFTER (2) ###
        if (ng.n2)
        {
            setFont('neumes');
            // if (keys[ng.n2])
            // {
            //     ng.n2 = keys[ng.n2];
            // }
            var n2Width = doc.getTextWidth(ng.n2);
            ngWidth += n2Width;
            ngWidth += charSpace;
        }
    }
    //### LYRICS ###
    if (ng.l && lFS)
    {
        setFont('lyrics');
        var lWidth = doc.getTextWidth(ng.l);
    }
    //### LYRICS MIDDLE ###
    if (ng.lm && lFS)
    {
        setFont('lyrics');
        var lmWidth = doc.getTextWidth(ng.lm);
    }
    //### LYRICS AFTER (2) ###
    if (ng.l2 && lFS)
    {
        setFont('lyrics');
        var l2Width = doc.getTextWidth(ng.l2);
    }
    //TODO check this
    if (lineNum == 1 && lineTextIndex == 0)
    {
        if (hasLineNum && lineNum > 0)
        {
            //### LINE NUMBER ###
            writeLineNum(ngY, lineNum);
        }
        if (hasPageNum && pageNum > 0)
        {
            //### PAGE NUMBER ###
            writePageNum(pageNum);
        }
        if (hasPageMarginRulers)
        {
            //### PAGE MARGIN RULERS ###
            drawPageMarginRulers();
        }
        if (hasPageHorizontalRulers)
        {
            //### PAGE HORIZONTAL RULERS ###
            drawPageHorizontalRulers();
        }
        if (hasPageVerticalRulers)
        {
            //### PAGE VERTICAL RULERS ###
            drawPageVerticalRulers();
        }
        if (hasBaselineRuler && ngY > 0)
        {
            //### BASELINE RULER ###
            drawBaselineRuler(ngY);
        }
    }
    var endX = ngX + ngWidth;
    var endY = ngY;
    if (ng.l && lFS)
    {
        endY += lyricsDistance;
    }
    if (
        ng.br == 'ln' ||
        ng.br == 'pg'
    )
    {
        //TODO check this
        //### LINE TEXTS ###
        writeLineTexts(
            lineTexts,
            0
        );
        //TODO check this
        lineTextIndex = 0;
        lineTexts = [];
    }
    if (
        ng.br == 'ln2' ||
        ng.br == 'ln3' ||
        ng.br == 'ln4' ||
        ng.br == 'ln5' ||
        ng.br == 'ln6'
    )
    {
        //TODO check this
        var alignment = 'center';
        if (ng.al)
        {
            alignment = ng.al;
        }
        availSpace = pageWidth - startX - ngX;
        if (availSpace >= 0)
        {
            if (hasAvailSpace && availSpace > 0)
            {
                //### AVAILABLE SPACE ###
                writeAvailSpace(ngY, availSpace);
            }
            //### LINE TEXTS ###
            writeLineTexts(
                lineTexts,
                availSpace,
                alignment
            );
            //TODO check this
            lineTextIndex = 0;
            lineTexts = [];
        }
    }
    // line break
    if (
        ng.br == 'ln' ||
        ng.br == 'ln2' ||
        ng.br == 'ln3' ||
        ng.br == 'ln4' ||
        ng.br == 'ln5' ||
        ng.br == 'ln6' ||
        endX >= pageWidth - startX
    )
    {
        //TODO check this
        if (endX >= pageWidth - startX)
        {
            availSpace = pageWidth - startX - ngX;
            if (availSpace >= 0)
            {
                if (hasAvailSpace && availSpace > 0)
                {
                    //### AVAILABLE SPACE ###
                    writeAvailSpace(ngY, availSpace);
                }
                //### LINE TEXTS ###
                writeLineTexts(
                    lineTexts,
                    availSpace
                );
                //TODO check this
                lineTextIndex = 0;
                lineTexts = [];
            }
        }
        ngX = startX;
        //TODO check this
        if (ng.br == 'ln2')
        {
            ngY += 18; // 16 * 1.3 = 20.8
        }
        else if (ng.br == 'ln3')
        {
            ngY += 22; // 16 * 1.4 = 22.4
        }
        else if (ng.br == 'ln4')
        {
            //ngY += 26; // 16 * 1.85 = 29.6
            ngY += lyricsDistance;
        }
        else if (ng.br == 'ln5')
        {
            //ngY += 28; // 16 * 2.05 = 32.8
            ngY += neumesDistance;
        }
        else if (ng.br == 'ln6')
        {
            ngY += 20;
        }
        else
        {
            ngY += lineDistance;
        }
        lineNum++;
        //TODO check this
        // lineTexts = [];
        if (ngY <= pageHeight - topY)
        {
            if (hasLineNum && lineNum > 0)
            {
                //### LINE NUMBER ###
                writeLineNum(ngY, lineNum);
            }
            if (hasBaselineRuler && ngY > 0)
            {
                //### BASELINE RULER ###
                drawBaselineRuler(ngY);
            }
        }
        endX = ngX + ngWidth;
        endY = ngY;
        lyricsBaselineRuler = 0;
    }
    // page break
    if (
        ng.br == 'pg' ||
        endY > pageHeight - topY
    )
    {
        //TODO change this for debug
        // if (endY > pageHeight - topY)
        // {
        //     console.log("Page break needed", endY, pageHeight - topY);
        // }
        doc.addPage();
        lineNum = 1;
        //TODO check this
        lineTextIndex = 0;
        //lineTexts = [];
        pageNum++;
        availSpace = 0;
        lyricsBaselineRuler = 0;
        ngX = startX;
        //TODO check this
        if (ng.br == 'pg')
        {
            ngY = startY;
        }
        else
        {
            ngY = neumesStartY;
        }
        if (hasLineNum && lineNum > 0)
        {
            //### LINE NUMBER ###
            writeLineNum(ngY, lineNum);
        }
        if (hasPageNum && pageNum > 0)
        {
            //### PAGE NUMBER ###
            writePageNum(pageNum);
        }
        if (hasAvailSpace && availSpace > 0)
        {
            //### AVAILABLE SPACE ###
            writeAvailSpace(ngY, availSpace);
        }
        if (hasPageMarginRulers)
        {
            //### PAGE MARGIN RULERS ###
            drawPageMarginRulers();
        }
        if (hasPageHorizontalRulers)
        {
            //### PAGE HORIZONTAL RULERS ###
            drawPageHorizontalRulers();
        }
        if (hasPageVerticalRulers)
        {
            //### PAGE VERTICAL RULERS ###
            drawPageVerticalRulers();
        }
        if (hasBaselineRuler && ngY > 0)
        {
            //### BASELINE RULER ###
            drawBaselineRuler(ngY);
        }
    }
    currentX = ngX;
    //### HEADER ###
    if (ng.h)
    {
        texts.push({
            f: 'header',
            x: ngX,
            y: ngY,
            t: ng.h
        });
    }
    //### HEADER 2 ###
    if (ng.h2)
    {
        texts.push({
            f: 'header2',
            x: ngX,
            y: ngY,
            t: ng.h2
        });
    }
    //### HEADER 3 ###
    if (ng.h3)
    {
        texts.push({
            f: 'header3',
            x: ngX,
            y: ngY,
            t: ng.h3
        });
    }
    //### HEADER 4 ###
    if (ng.h4)
    {
        texts.push({
            f: 'header4',
            x: ngX,
            y: ngY,
            t: ng.h4
        });
    }
    //### TITLE ###
    if (ng.t)
    {
        texts.push({
            f: 'title',
            x: ngX,
            y: ngY,
            t: ng.t
        });
    }
    //### TITLE 2 ###
    if (ng.t2)
    {
        texts.push({
            f: 'title2',
            x: ngX,
            y: ngY,
            t: ng.t2
        });
    }
    //### MARTYRIA TITLE ###
    if (ng.mt)
    {
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'martyria_title',
                x: currentX,
                y: ngY,
                t: ng.mt,
                m: []
            });
        }
        else
        {
            var xOffset = 0;
            var yOffset = 0;
            //TODO change this
            if (ng.t)
            {
                xOffset = tWidth / 2;
                yOffset = -tHeight / 2;
            }
            else
            {
                //yOffset = martyriaDistance;
                yOffset = martyriaDistance / 3;
            }
            texts.push({
                f: 'martyria_title',
                x: currentX + xOffset,
                y: ngY + yOffset,
                t: ng.mt
            });
        }
        //### MARTYRIA TITLE PARTIAL ###
        if (ng.mtp)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mtp,
                    //color: titleFontColor
                    color: redRGB
                });
            }
            else
            {
                var xOffset = mtWidth;
                texts.push({
                    f: 'martyria_title',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.mtp
                });
            }
        }
    }
    //### MARTYRIA TITLE UPPER ###
    if (ng.mtu)
    {
        setFont('martyria_title');
        texts.push({
            f: 'martyria_title',
            x: currentX,
            y: ngY,
            t: ng.mtu
        });
    }
    //### MARTYRIA TITLE UPPER 2 ###
    if (ng.mtu2)
    {
        setFont('martyria_title');
        var mtu2Height = doc.internal.getLineHeight();
        var yOffset = mtu2Height / 5;
        texts.push({
            f: 'martyria_title',
            x: currentX,
            y: ngY - yOffset,
            t: ng.mtu2
        });
    }
    //### MARTYRIA TITLE FTHORA ###
    if (ng.mtf)
    {
        var xOffset = 0;
        var yOffset = 0;
        if (ng.t)
        {
            xOffset = tWidth / 1.65;
            yOffset = tHeight / 1.5;
        }
        texts.push({
            f: 'martyria_title_fthora',
            x: currentX + xOffset,
            y: ngY - yOffset,
            t: ng.mtf
        });
    }
    //### MARTYRIA TITLE FTHORA UPPER ###
    if (ng.mtfu)
    {
        var xOffset = 0;
        var yOffset = 0;
        if (ng.t)
        {
            xOffset = tWidth * 1.3;
            yOffset = tHeight / 14;
        }
        texts.push({
            f: 'martyria_title_fthora',
            x: currentX + xOffset,
            y: ngY + yOffset,
            t: ng.mtfu
        });
    }
    //### DROPCAPS ###
    if (ng.d)
    {
        texts.push({
            f: 'dropcaps',
            x: ngX,
            y: ngY + lyricsDistance,
            t: ng.d
        });
    }
    //### DROPCAPS SMALL ###
    if (ng.ds)
    {
        texts.push({
            f: 'dropcaps_small',
            x: ngX,
            y: ngY + lyricsDistance,
            t: ng.ds
        });
    }
    //### WORD BREAK ###
    if (ng.br == 'wd')
    {
        //TODO check this
        if (
            ngX > startX &&
            ngX + wsWidth < pageWidth - startX
        )
        {
            texts.push({
                f: 'lyrics',
                x: ngX,
                y: ngY,
                t: ' '
            });
            //ngWidth += wsWidth;
        }
        else
        {
            ngWidth -= wsWidth;
        }
    }
    //### WORD BREAK NARROW ###
    if (ng.br == 'wdn')
    {
        //TODO check this
        if (
            ngX > startX &&
            ngX + wsnWidth < pageWidth - startX
        )
        {
            texts.push({
                f: 'lyrics',
                x: ngX,
                y: ngY,
                t: ' '
            });
            //ngWidth += wsnWidth;
        }
        else
        {
            ngWidth -= wsnWidth;
        }
    }
    //### WORD BREAK 2 ###
    if (ng.br == 'wd2')
    {
        //TODO check this
        if (
            ngX > startX &&
            ngX + ws2Width < pageWidth - startX
        )
        {
            texts.push({
                f: 'lyrics',
                x: ngX,
                y: ngY,
                t: '  '
            });
            //ngWidth += ws2Width;
        }
        else
        {
            ngWidth -= ws2Width;
        }
    }
    //### WORD BREAK 3 ###
    if (ng.br == 'wd3')
    {
        //TODO check this
        if (
            ngX > startX &&
            ngX + ws3Width < pageWidth - startX
        )
        {
            texts.push({
                f: 'lyrics',
                x: ngX,
                y: ngY,
                t: '   '
            });
            //ngWidth += ws3Width;
        }
        else
        {
            ngWidth -= ws3Width;
        }
    }
    //### NEUMES TITLE ###
    if (ng.nt)
    {
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'neumes_title',
                x: currentX,
                y: ngY,
                t: ng.nt,
                m: []
            });
        }
        else
        {
            texts.push({
                f: 'neumes_title',
                x: currentX,
                y: ngY,
                t: ng.nt
            });
        }
        //### NEUMES TITLE PARTIAL ###
        if (ng.ntp)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.ntp,
                    //color: titleFontColor
                    color: redRGB
                });
            }
            else
            {
                var xOffset = ntWidth;
                texts.push({
                    f: 'neumes_title',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.ntp
                });
            }
        }
        //### FTHORA ###
        if (ng.ntf)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.ntf,
                    //color: titleFontColor
                    //color: fthoraFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'neumes_title_fthora',
                    x: currentX,
                    y: ngY,
                    t: ng.ntf
                });
            }
        }
    }
    //### NEUMES LOWER ###
    if (ng.nl)
    {
        // if (keys[ng.nl])
        // {
        //     ng.nl = keys[ng.nl];
        // }
        var font = 'neumes';
        if (ng.font)
        {
            font = ng.font;
        }
        texts.push({
            f: font,
            x: ngX,
            y: ngY + lyricsDistance / 3,
            t: ng.nl
        });
    }
    //### NEUMES LOWER 2 ###
    if (ng.nl2)
    {
        // if (keys[ng.nl2])
        // {
        //     ng.nl2 = keys[ng.nl2];
        // }
        var font = 'neumes';
        if (ng.font)
        {
            font = ng.font;
        }
        texts.push({
            f: font,
            x: ngX,
            y: ngY + lyricsDistance / 4,
            t: ng.nl2
        });
    }
    //### NEUMES LOWER 3 ###
    if (ng.nl3)
    {
        // if (keys[ng.nl3])
        // {
        //     ng.nl3 = keys[ng.nl3];
        // }
        var font = 'neumes';
        if (ng.font)
        {
            font = ng.font;
        }
        texts.push({
            f: font,
            x: ngX,
            y: ngY + lyricsDistance / 1.15,
            t: ng.nl3
        });
    }
    //### NEUMES ###
    if (ng.n)
    {
        var lxOffset = 0;
        //### NEUMES BEFORE ###
        if (ng.nb)
        {
            texts.push({
                f: 'neumes',
                x: currentX,
                y: ngY,
                t: ng.nb
            });
            lxOffset += nbWidth;
            currentX += nbWidth;
        }
        //### VAREIA ###
        if (ng.v)
        {
            setFont('quality');
            var yOffset = 0;
            // Byzantinografos
            if (musicFontFamily === 'Byzantinografos')
            {
                var vHeight = doc.internal.getLineHeight();
                var yOffset = vHeight / 18;
                //var yOffset = -vHeight / 6;
                if (currentX > startX)
                {
                    lxOffset += vsWidth;
                    currentX += vsWidth;
                }
                else
                {
                    var xOffset = vsWidth / 1.5;
                    lxOffset += xOffset
                    currentX += xOffset;
                    ngWidth -= vsWidth - xOffset;
                }
            }
            texts.push({
                f: 'quality',
                x: currentX,
                y: ngY + yOffset,
                t: ng.v
            });
            lxOffset += vWidth;
            currentX += vWidth;
        }
        //### BREATH UPPER ###
        if (ng.bu && bFS)
        {
            setFont('breath');
            var buHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 4;
            var yOffset = buHeight / 3.5;
            texts.push({
                f: 'breath',
                x: currentX - xOffset,
                y: ngY - yOffset,
                t: ng.bu
            });
        }
        //### BREATH UPPER 2 ###
        if (ng.bu2 && bFS)
        {
            setFont('breath');
            var bu2Height = doc.internal.getLineHeight();
            var xOffset = nWidth / 5;
            var yOffset = bu2Height / 2.5;
            texts.push({
                f: 'breath',
                x: currentX - xOffset,
                y: ngY - yOffset,
                t: ng.bu2
            });
        }
        //### RYTHM ###
        if (ng.r && rFS)
        {
            texts.push({
                f: 'rythm',
                x: currentX,
                y: ngY - rythmDistance,
                t: ng.r
            });
        }
        //### RYTHM UPPER ###
        if (ng.ru && rFS)
        {
            setFont('rythm');
            var ruHeight = doc.internal.getLineHeight();
            var yOffset = ruHeight / 6;
            texts.push({
                f: 'rythm',
                x: currentX,
                y: ngY - rythmDistance - yOffset,
                t: ng.ru
            });
        }
        //### ISON ###
        if (ng.i && iFS)
        {
            texts.push({
                f: 'ison',
                x: currentX,
                y: ngY - isonDistance,
                t: ng.i
            });
        }
        //### ISON UPPER ###
        if (ng.iu && iFS)
        {
            setFont('ison');
            var iuHeight = doc.internal.getLineHeight();
            var yOffset = iuHeight / 6;
            texts.push({
                f: 'ison',
                x: currentX,
                y: ngY - isonDistance - yOffset,
                t: ng.iu
            });
        }
        //### ISON LEFT UPPER ###
        if (ng.ilu && iFS)
        {
            setFont('ison');
            var iluWidth = doc.getTextWidth(ng.ilu);
            var iluHeight = doc.internal.getLineHeight();
            var xOffset = iluWidth / 3;
            var yOffset = iluHeight / 6;
            texts.push({
                f: 'ison',
                x: currentX - xOffset,
                y: ngY - isonDistance - yOffset,
                t: ng.ilu
            });
        }
        //### NEUMES ###
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'neumes',
                x: currentX,
                y: ngY,
                t: ng.n,
                m: []
            });
        }
        //### FTHORA INFO ###
        if (ng.fi)
        {
            texts.push({
                f: 'fthoraInfo',
                x: currentX,
                y: ngY,
                t: ng.fi
            });
        }
        //### FTHORA INFO UPPER ###
        if (ng.fiu)
        {
            setFont('fthoraInfo');
            var fiHeight = doc.internal.getLineHeight();
            var yOffset = fiHeight / 18;
            texts.push({
                f: 'fthoraInfo',
                x: currentX,
                y: ngY - yOffset,
                t: ng.fiu
            });
        }
        //### FTHORA INFO UPPER 2 ###
        if (ng.fiu2)
        {
            setFont('fthoraInfo');
            var fiHeight = doc.internal.getLineHeight();
            var yOffset = fiHeight / 3.5;
            texts.push({
                f: 'fthoraInfo',
                x: currentX,
                y: ngY - yOffset,
                t: ng.fiu2
            });
        }
        //### FTHORA ###
        if (ng.f)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.f,
                    //color: fthoraFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'fthora',
                    x: currentX,
                    y: ngY,
                    t: ng.f
                });
            }
        }
        //### NEUMES MIDDLE ###
        if (ng.nm)
        {
            // if (keys[ng.nm])
            // {
            //     ng.nm = keys[ng.nm];
            // }
            //var xOffset = nWidth / 1.1;
            var xOffset = nWidth / 1.075;
            texts.push({
                f: 'neumes',
                x: currentX + xOffset,
                y: ngY,
                t: ng.nm
            });
        }
        //### FTHORA MIDDLE ###
        if (ng.fm)
        {
            var xOffset = nWidth / 6;
            texts.push({
                f: 'fthora',
                x: currentX - xOffset,
                y: ngY,
                t: ng.fm
            });
        }
        //### FTHORA UPPER ###
        if (ng.fu)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var yOffset = fHeight / 18;
            texts.push({
                f: 'fthora',
                x: currentX,
                y: ngY - yOffset,
                t: ng.fu
            });
        }
        //### FTHORA UPPER 2 ###
        if (ng.fu2)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var yOffset = fHeight / 10;
            texts.push({
                f: 'fthora',
                x: currentX,
                y: ngY - yOffset,
                t: ng.fu2
            });
        }
        //### FTHORA UPPER MIDDLE ###
        if (ng.fum)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 8;
            var yOffset = fHeight / 8;
            texts.push({
                f: 'fthora',
                x: currentX - xOffset,
                y: ngY - yOffset,
                t: ng.fum
            });
        }
        //### FTHORA LOWER ###
        if (ng.fl)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var yOffset = fHeight / 16;
            texts.push({
                f: 'fthora',
                x: currentX,
                y: ngY + yOffset,
                t: ng.fl
            });
        }
        //### FTHORA LOWER MIDDLE ###
        if (ng.flm)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 8;
            var yOffset = fHeight / 16;
            texts.push({
                f: 'fthora',
                x: currentX - xOffset,
                y: ngY + yOffset,
                t: ng.flm
            });
        }
        //### QUALITY ###
        if (ng.q)
        {
            //TODO change this
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.q,
                    //color: qualityFontColor
                    color: blackRGB
                });
            }
            else
            {
                texts.push({
                    f: 'quality',
                    x: currentX,
                    y: ngY,
                    t: ng.q
                });
            }
        }
        //### QUALITY RIGHTER ##
        if (ng.qr)
        {
            setFont('quality');
            var xOffset = nWidth / 24;
            texts.push({
                f: 'quality',
                x: currentX + xOffset,
                y: ngY,
                t: ng.qr
            });
        }
        //### QUALITY RIGHTER 2 ##
        if (ng.qr2)
        {
            setFont('quality');
            var xOffset = nWidth / 6;
            texts.push({
                f: 'quality',
                x: currentX + xOffset,
                y: ngY,
                t: ng.qr2
            });
        }
        //### QUALITY RIGHTER UPPER ###
        if (ng.qru)
        {
            setFont('quality');
            var qHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 24;
            var yOffset = qHeight / 32;
            texts.push({
                f: 'quality',
                x: currentX + xOffset,
                y: ngY - yOffset,
                t: ng.qru
            });
        }
        //### QUALITY UPPER ###
        if (ng.qu)
        {
            setFont('quality');
            var qHeight = doc.internal.getLineHeight();
            var yOffset = qHeight / 32;
            texts.push({
                f: 'quality',
                x: currentX,
                y: ngY - yOffset,
                t: ng.qu
            });
        }
        //### QUALITY RIGHTER LOWER ###
        if (ng.qrl)
        {
            setFont('quality');
            var qHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 24;
            var yOffset = qHeight / 32;
            texts.push({
                f: 'quality',
                x: currentX + xOffset,
                y: ngY + yOffset,
                t: ng.qrl
            });
        }
        //### QUALITY LOWER ###
        if (ng.ql)
        {
            setFont('quality');
            var qHeight = doc.internal.getLineHeight();
            var yOffset = qHeight / 32;
            texts.push({
                f: 'quality',
                x: currentX,
                y: ngY + yOffset,
                t: ng.ql
            });
        }
        //### OLD ###
        if (ng.o)
        {
            texts.push({
                f: 'old',
                x: currentX,
                y: ngY,
                t: ng.o
            });
        }
        //### NEUMES UPPER ###
        if (ng.nu)
        {
            setFont('neumes');
            // if (keys[ng.nu])
            // {
            //     ng.nu = keys[ng.nu];
            // }
            var nHeight = doc.internal.getLineHeight();
            var yOffset = nHeight / 5.5;
            texts.push({
                f: 'neumes',
                x: currentX,
                y: ngY - yOffset,
                t: ng.nu
            });
        }
        //### NEUMES UPPER LEFTER ###
        if (ng.nul)
        {
            setFont('neumes');
            // if (keys[ng.nul])
            // {
            //     ng.nul = keys[ng.nul];
            // }
            var nHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 5.5;
            var yOffset = nHeight / 5.5;
            texts.push({
                f: 'neumes',
                x: currentX - xOffset,
                y: ngY - yOffset,
                t: ng.nul
            });
        }
        //### NEUMES UPPER MIDDLE ###
        if (ng.num)
        {
            setFont('neumes');
            // if (keys[ng.num])
            // {
            //     ng.nu = keys[ng.num];
            // }
            var nHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 5.5;
            var yOffset = nHeight / 5.5;
            texts.push({
                f: 'neumes',
                x: currentX + xOffset,
                y: ngY - yOffset,
                t: ng.num
            });
        }
        //### CHRONOS BEFORE ###
        if (ng.cb)
        {
            texts.push({
                f: 'chronos',
                x: currentX,
                y: ngY,
                t: ng.cb
            });
        }
        //### NEUMES ###
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            // sequenceIndex++;
            // sequences.push({
            //     f: 'neumes',
            //     x: currentX,
            //     y: ngY,
            //     t: ng.n,
            //     m: []
            // });
        }
        else
        {
            texts.push({
                f: 'neumes',
                x: currentX,
                y: ngY,
                t: ng.n
            });
        }
        currentX += nWidth;
        //### NEUMES PARTIAL ###
        if (ng.np)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.np,
                    //color: neumesFontColor
                    color: blackRGB
                });
            }
            else
            {
                var xOffset = nWidth;
                texts.push({
                    f: 'neumes',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.np
                });
            }
        }
        //### CHRONOS ###
        if (ng.c)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.c,
                    //color: chronosFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'chronos',
                    x: currentX,
                    y: ngY,
                    t: ng.c
                });
            }
        }
        //### CHRONOS MIDDLE ###
        if (ng.cm)
        {
            setFont('chronos');
            var cHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 5;
            var yOffset = cHeight / 40;
            texts.push({
                f: 'chronos',
                x: currentX - xOffset,
                y: ngY - yOffset,
                t: ng.cm
            });
        }
        //### CHRONOS MIDDLE LOWER ###
        if (ng.cml)
        {
            setFont('chronos');
            var cHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 10;
            var yOffset = cHeight / 8;
            texts.push({
                f: 'chronos',
                x: currentX - xOffset,
                y: ngY + yOffset,
                t: ng.cml
            });
        }
        //### CHRONOS RIGHTER ###
        if (ng.cr)
        {
            var xOffset = nWidth / 12;
            texts.push({
                f: 'chronos',
                x: currentX + xOffset,
                y: ngY,
                t: ng.cr
            });
        }
        //### CHRONOS LOWER ###
        if (ng.cl)
        {
            setFont('chronos');
            var cHeight = doc.internal.getLineHeight();
            var yOffset = cHeight / 8;
            texts.push({
                f: 'chronos',
                x: currentX,
                y: ngY + yOffset,
                t: ng.cl
            });
        }
        //### ETERON ###
        if (ng.e)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.e,
                    //color: eteronFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'eteron',
                    x: currentX,
                    y: ngY,
                    t: ng.e
                });
            }
        }
        //### ETERON RIGHTER ###
        if (ng.er)
        {
            var xOffset = nWidth / 4;
            texts.push({
                f: 'eteron',
                x: currentX + xOffset,
                y: ngY,
                t: ng.er
            });
        }
        //### ETERON LOWER ###
        if (ng.el)
        {
            setFont('eteron');
            var eHeight = doc.internal.getLineHeight();
            var yOffset = eHeight / 32;
            texts.push({
                f: 'eteron',
                x: currentX,
                y: ngY + yOffset,
                t: ng.el
            });
        }
        //### NEUMES MIDDLE AFTER
        if (ng.nma)
        {
            // if (keys[ng.nma])
            // {
            //     ng.nma = keys[ng.nma];
            // }
            var xOffset = nWidth / 3.75;
            texts.push({
                f: 'neumes',
                x: currentX - xOffset,
                y: ngY,
                t: ng.nma
            });
        }
        //### NEUMES MIDDLE LEFTER ###
        if (ng.nml)
        {
            // if (keys[ng.nml])
            // {
            //     ng.nml = keys[ng.nml];
            // }
            texts.push({
                f: 'neumes',
                x: currentX - nWidth / 3.5,
                y: ngY,
                t: ng.nml
            });
        }
        //### NEUMES MIDDLE RIGHTER ###
        if (ng.nmr)
        {
            // if (keys[ng.nmr])
            // {
            //     ng.nmr = keys[ng.nmr];
            // }
            texts.push({
                f: 'neumes',
                x: currentX + nWidth / 12,
                y: ngY,
                t: ng.nmr
            });
        }
        //### NEUMES RIGHTER ###
        if (ng.nr)
        {
            // if (keys[ng.nr])
            // {
            //     ng.nr = keys[ng.nr];
            // }
            var xOffset = nWidth / 8;
            texts.push({
                f: 'neumes',
                x: currentX + xOffset,
                y: ngY,
                t: ng.nr
            });
        }
        //### NEUMES UPPER RIGHTER ###
        if (ng.nur)
        {
            // if (keys[ng.nur])
            // {
            //     ng.nur = keys[ng.nur];
            // }
            var nHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 8;
            var yOffset = nHeight / 18;
            texts.push({
                f: 'neumes',
                x: currentX + xOffset,
                y: ngY - yOffset,
                t: ng.nur
            });
        }
        //### NEUMES LOWER AFTER ###
        if (ng.nla)
        {
            // if (keys[ng.nla])
            // {
            //     ng.nla = keys[ng.nla];
            // }
            var nHeight = doc.internal.getLineHeight();
            var yOffset = nHeight / 3;
            texts.push({
                f: 'neumes',
                x: currentX,
                y: ngY + yOffset,
                t: ng.nla
            });
        }
        //### FTHORA MIDDLE AFTER ###
        if (ng.fma)
        {
            var xOffset = nWidth / 6;
            texts.push({
                f: 'fthora',
                x: currentX - xOffset,
                y: ngY,
                t: ng.fma
            });
        }
        //### FTHORA UPPER AFTER ###
        if (ng.fua)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var yOffset = fHeight / 18;
            texts.push({
                f: 'fthora',
                x: currentX,
                y: ngY - yOffset,
                t: ng.fua
            });
        }
        //### FTHORA UPPER MIDDLE AFTER ###
        if (ng.fuma)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 8;
            var yOffset = fHeight / 8;
            texts.push({
                f: 'fthora',
                x: currentX - xOffset,
                y: ngY - yOffset,
                t: ng.fuma
            });
        }
        //### FTHORA LOWER AFTER ###
        if (ng.fla)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var yOffset = fHeight / 16;
            texts.push({
                f: 'fthora',
                x: currentX,
                y: ngY + yOffset,
                t: ng.fla
            });
        }
        //### FTHORA RIGHTER LOWER AFTER ###
        if (ng.frla)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 8;
            var yOffset = fHeight / 8;
            texts.push({
                f: 'fthora',
                x: currentX + xOffset,
                y: ngY + yOffset,
                t: ng.frla
            });
        }
        //### FTHORA LOWER MIDDLE AFTER ###
        if (ng.flma)
        {
            setFont('fthora');
            var fHeight = doc.internal.getLineHeight();
            var xOffset = nWidth / 3;
            var yOffset = fHeight / 80;
            texts.push({
                f: 'fthora',
                x: currentX - xOffset,
                y: ngY + yOffset,
                t: ng.flma
            });
        }
        //### FTHORA AFTER ###
        if (ng.fa)
        {
            texts.push({
                f: 'fthora',
                x: currentX,
                y: ngY,
                t: ng.fa
            });
        }
        //### FTHORA RIGHTER AFTER ###
        if (ng.fra)
        {
            var xOffset = nWidth / 8;
            texts.push({
                f: 'fthora',
                x: currentX + xOffset,
                y: ngY,
                t: ng.fra
            });
        }
        //### FTHORA INFO AFTER ###
        if (ng.fia)
        {
            texts.push({
                f: 'fthoraInfo',
                x: currentX,
                y: ngY,
                t: ng.fia
            });
        }
        //### FTHORA INFO AFTER UPPER ###
        if (ng.fiau)
        {
            setFont('fthoraInfo');
            var fiHeight = doc.internal.getLineHeight();
            var yOffset = fiHeight / 18;
            texts.push({
                f: 'fthoraInfo',
                x: currentX,
                y: ngY - yOffset,
                t: ng.fiau
            });
        }
        //### RYTHM RIGHT ###
        if (ng.rr && rFS)
        {
            setFont('rythm');
            var rrWidth = doc.getTextWidth(ng.rr);
            texts.push({
                f: 'rythm',
                x: currentX - rrWidth - 2,
                y: ngY - rythmDistance,
                t: ng.rr
            });
        }
        //### ISON RIGHT ###
        if (ng.ir && iFS)
        {
            setFont('ison');
            var irWidth = doc.getTextWidth(ng.ir);
            texts.push({
                f: 'ison',
                x: currentX - irWidth - 2,
                y: ngY - isonDistance,
                t: ng.ir
            });
        }
        //### ISON RIGHT UPPER ###
        if (ng.iru && iFS)
        {
            setFont('ison');
            var iruWidth = doc.getTextWidth(ng.iru);
            var iruHeight = doc.internal.getLineHeight();
            var yOffset = iruHeight / 6;
            texts.push({
                f: 'ison',
                x: currentX - iruWidth - 2,
                y: ngY - isonDistance - yOffset,
                t: ng.iru
            });
        }
        //### ISON RIGHT UPPER 2 ###
        if (ng.iru2 && iFS)
        {
            setFont('ison');
            var iru2Width = doc.getTextWidth(ng.iru2);
            var iru2Height = doc.internal.getLineHeight();
            var yOffset = iru2Height / 6;
            texts.push({
                f: 'ison',
                x: currentX - iru2Width + 2,
                y: ngY - isonDistance - yOffset,
                t: ng.iru2
            });
        }
        //### LYRICS ###
        if (ng.l && lFS)
        {
            lxOffset += (nWidth / 2) - (lWidth / 2);
            //### SPECIAL ###
            if (ng.s)
            {
                setFont('special');
                var sWidth = doc.getTextWidth(ng.s);
                lxOffset -= sWidth / 2;
                var sHeight = doc.internal.getLineHeight();
                var yOffset = sHeight / 16;
                texts.push({
                    f: 'special',
                    x: ngX + lxOffset,
                    y: ngY + lyricsDistance + yOffset,
                    t: ng.s
                });
                lxOffset += sWidth;
            }
            //### SPECIAL AFTER ###
            if (ng.sa)
            {
                setFont('special');
                var saWidth = doc.getTextWidth(ng.sa);
                var saHeight = doc.internal.getLineHeight();
                var xOffset = (nWidth / 2) + (saWidth / 2);
                var yOffset = saHeight / 16;
                texts.push({
                    f: 'special',
                    x: ngX + xOffset,
                    y: ngY + lyricsDistance + yOffset,
                    t: ng.sa
                });
                lxOffset -= (saWidth / 2);
            }
            //### SPECIAL UPPER ###
            if (ng.su)
            {
                setFont('special');
                var suWidth = doc.getTextWidth(ng.su);
                lxOffset -= suWidth / 2;
                var suHeight = doc.internal.getLineHeight();
                var yOffset = suHeight / 32;
                texts.push({
                    f: 'special',
                    x: ngX + lxOffset,
                    y: ngY + lyricsDistance + yOffset,
                    t: ng.su
                });
                lxOffset += suWidth;
            }
            texts.push({
                f: 'lyrics',
                x: ngX + lxOffset,
                y: ngY + lyricsDistance,
                t: ng.l
            });
            if (hasLyricsBaselineRuler && !lyricsBaselineRuler)
            {
                lyricsBaselineRuler = 1;
                //### LYRICS BASELINE RULER ###
                drawLyricsBaselineRuler(ngY + lyricsDistance);
            }
        }
        //### NEUMES AFTER (2) ###
        if (ng.n2)
        {
            var lmxOffset = 0;
            var l2xOffset = 0;
            currentX += charSpace;
            //### ISON AFTER (2) ###
            if (ng.i2 && iFS)
            {
                textsAfter.push({
                    f: 'ison',
                    x: currentX,
                    y: ngY - isonDistance,
                    t: ng.i2
                });
            }
            //### ISON UPPER AFTER (2) ###
            if (ng.i2u && iFS)
            {
                setFont('ison');
                var i2uHeight = doc.internal.getLineHeight();
                var yOffset = i2uHeight / 6;
                textsAfter.push({
                    f: 'ison',
                    x: currentX,
                    y: ngY - isonDistance - yOffset,
                    t: ng.i2u
                });
            }
            //### FTHORA AFTER (2) ###
            if (ng.f2)
            {
                textsAfter.push({
                    f: 'fthora',
                    x: currentX,
                    y: ngY,
                    t: ng.f2
                });
            }
            //### FTHORA UPPER AFTER (2) ###
            if (ng.f2u)
            {
                setFont('fthora');
                var fHeight = doc.internal.getLineHeight();
                var yOffset = fHeight / 18;
                textsAfter.push({
                    f: 'fthora',
                    x: currentX,
                    y: ngY - yOffset,
                    t: ng.f2u
                });
            }
            //### NEUMES AFTER (2) ###
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE AFTER (2) ###
                //TODO change this
                sequenceAfterIndex++;
                sequencesAfter.push({
                    f: 'neumes',
                    x: currentX,
                    y: ngY,
                    t: ng.n2,
                    m: []
                });
            }
            else
            {
                textsAfter.push({
                    f: 'neumes',
                    x: currentX,
                    y: ngY,
                    t: ng.n2
                });
            }
            //### FTHORA AFTER (2) ###
            if (ng.f2a)
            {
                var xOffset = n2Width;
                textsAfter.push({
                    f: 'fthora',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.f2a
                });
            }
            //### FTHORA MIDDLE AFTER (2) ###
            if (ng.f2ma)
            {
                var xOffset = n2Width - n2Width / 6;
                textsAfter.push({
                    f: 'fthora',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.f2ma
                });
            }
            //### FTHORA LOWER AFTER (2) ###
            if (ng.f2la)
            {
                setFont('fthora');
                var fHeight = doc.internal.getLineHeight();
                var xOffset = n2Width;
                var yOffset = fHeight / 14;
                textsAfter.push({
                    f: 'fthora',
                    x: currentX + xOffset,
                    y: ngY + yOffset,
                    t: ng.f2la
                });
            }
            //### CHRONOS AFTER (2) ###
            if (ng.c2)
            {
                if (hasOpenTypeMarks)
                {
                    //### SEQUENCE MARKS AFTER (2) ###
                    //TODO change this
                    sequencesAfter[sequenceAfterIndex].m.push({
                        mark: ng.c2,
                        //color: chronosFontColor
                        color: redRGB
                    });
                }
                else
                {
                    var xOffset = n2Width;
                    textsAfter.push({
                        f: 'chronos',
                        x: currentX + xOffset,
                        y: ngY,
                        t: ng.c2
                    });
                }
            }
            //### CHRONOS MIDDLE AFTER (2) ###
            if (ng.cm2)
            {
                setFont('chronos');
                var cHeight = doc.internal.getLineHeight();
                var xOffset = n2Width - n2Width / 5;
                var yOffset = cHeight / 40;
                textsAfter.push({
                    f: 'chronos',
                    x: currentX + xOffset,
                    y: ngY - yOffset,
                    t: ng.cm2
                });
            }
            //### CHRONOS RIGHTER AFTER (2) ###
            if (ng.cr2)
            {
                var xOffset = n2Width + nWidth / 12;
                textsAfter.push({
                    f: 'chronos',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.cr2
                });
            }
            //### ETERON AFTER (2) ###
            if (ng.e2)
            {
                var xOffset = n2Width;
                textsAfter.push({
                    f: 'eteron',
                    x: currentX + xOffset,
                    y: ngY,
                    t: ng.e2
                });
            }
            //### OLD AFTER (2) ###
            if (ng.o2)
            {
                textsAfter.push({
                    f: 'old',
                    x: currentX,
                    y: ngY,
                    t: ng.o2
                });
            }
            //### ISON RIGHT AFTER (2) ###
            if (ng.i2r && iFS)
            {
                setFont('ison');
                var i2rWidth = doc.getTextWidth(ng.i2r);
                var xOffset = n2Width - i2rWidth - 2;
                textsAfter.push({
                    f: 'ison',
                    x: currentX + xOffset,
                    y: ngY - isonDistance,
                    t: ng.i2r
                });
            }
            //### ISON RIGHT UPPER AFTER (2) ###
            if (ng.i2ru && iFS)
            {
                setFont('ison');
                var i2ruWidth = doc.getTextWidth(ng.i2ru);
                var i2ruHeight = doc.internal.getLineHeight();
                var xOffset = n2Width - i2ruWidth - 2;
                var yOffset = i2ruHeight / 6;
                textsAfter.push({
                    f: 'ison',
                    x: currentX + xOffset,
                    y: ngY - isonDistance - yOffset,
                    t: ng.i2ru
                });
            }
            //### LYRICS MIDDLE ###
            if (ng.lm && lFS)
            {
                lmxOffset += (nWidth / 2) + (n2Width / 2) - (lmWidth / 2);
                textsAfter.push({
                    f: 'lyrics',
                    x: currentX - nWidth + lmxOffset,
                    y: ngY + lyricsDistance,
                    t: ng.lm
                });
            }
            //### LYRICS AFTER (2) ###
            if (ng.l2 && lFS)
            {
                l2xOffset += (n2Width / 2) - (l2Width / 2);
                //### SPECIAL AFTER (2) ###
                if (ng.s2)
                {
                    setFont('special');
                    var s2Width = doc.getTextWidth(ng.s2);
                    l2xOffset -= s2Width / 2;
                    var s2Height = doc.internal.getLineHeight();
                    var yOffset = s2Height / 16;
                    textsAfter.push({
                        f: 'special',
                        x: currentX + l2xOffset,
                        y: ngY + lyricsDistance + yOffset,
                        t: ng.s2
                    });
                    l2xOffset += s2Width;
                }
                //### SPECIAL UPPER AFTER (2) ###
                if (ng.s2u)
                {
                    setFont('special');
                    var s2uWidth = doc.getTextWidth(ng.s2u);
                    l2xOffset -= s2uWidth / 2;
                    var s2uHeight = doc.internal.getLineHeight();
                    var yOffset = s2uHeight / 32;
                    textsAfter.push({
                        f: 'special',
                        x: currentX + l2xOffset,
                        y: ngY + lyricsDistance + yOffset,
                        t: ng.s2u
                    });
                    l2xOffset += s2uWidth;
                }
                textsAfter.push({
                    f: 'lyrics',
                    x: currentX + l2xOffset,
                    y: ngY + lyricsDistance,
                    t: ng.l2
                });
            }
            currentX += n2Width;
        }
    }
    //### MARTYRIA ###
    if (ng.m)
    {
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'martyria',
                x: currentX,
                y: ngY + martyriaDistance,
                t: ng.m,
                m: []
            });
        }
        else
        {
            texts.push({
                f: 'martyria',
                x: currentX,
                y: ngY + martyriaDistance,
                t: ng.m
            });
            //### MARTYRIA AFTER UPPER ###
            if (ng.mau)
            {
                texts.push({
                    f: 'martyria',
                    x: currentX,
                    y: ngY - lyricsDistance / 3.5,
                    t: ng.mau
                });
            }
            /*
            if (ng.l && lFS)
            {
                var xOffset = (mWidth / 2) - (lWidth / 2);
                texts.push({
                    f: 'lyrics',
                    x: currentX + xOffset,
                    y: ngY + lyricsDistance,
                    t: ng.l
                });
            }
            */
        }
        //### MARTYRIA PARTIAL ###
        if (ng.mp)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mp,
                    //color: martyriaFontColor
                    color: redRGB
                });
            }
            else
            {
                var xOffset = mWidth;
                texts.push({
                    f: 'martyria',
                    x: currentX + xOffset,
                    y: ngY + martyriaDistance,
                    t: ng.mp
                });
            }
        }
        //### MARTYRIA FTHORA ###
        if (ng.mf)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mf,
                    //color: martyriaFontColor
                    //color: fthoraFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'fthora',
                    x: currentX,
                    y: ngY + martyriaDistance,
                    t: ng.mf
                });
            }
        }
    }
    //### MARTYRIA NARROW ###
    if (ng.mn)
    {
        //TODO check this
        var xOffset = mnWidth - mnWidth / 1.25;
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'martyria',
                x: currentX - xOffset,
                y: ngY + martyriaDistance,
                t: ng.mn,
                m: []
            });
        }
        else
        {
            texts.push({
                f: 'martyria',
                x: currentX - xOffset,
                y: ngY + martyriaDistance,
                t: ng.mn
            });
        }
        //### MARTYRIA PARTIAL NARROW ###
        if (ng.mpn)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mpn,
                    //color: martyriaFontColor
                    color: redRGB
                });
            }
            else
            {
                // var xOffset = mnWidth;
                texts.push({
                    f: 'martyria',
                    x: currentX + xOffset,
                    y: ngY + martyriaDistance,
                    t: ng.mpn
                });
            }
        }
        //### MARTYRIA FTHORA NARROW ###
        if (ng.mfn)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mfn,
                    //color: martyriaFontColor
                    //color: fthoraFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'fthora',
                    x: currentX,
                    y: ngY + martyriaDistance,
                    t: ng.mfn
                });
            }
        }
        currentX += mnWidth + xOffset * 1.5;
        //### MARTYRIA DIASTOLE NARROW ###
        if (ng.mdn)
        {
            texts.push({
                f: 'martyria_diastole',
                x: currentX,
                y: ngY + martyriaDistance,
                t: ng.mdn
            });
        }
    }
    //### MARTYRIA NARROW 2 ###
    if (ng.mn2)
    {
        //TODO check this
        var xOffset = mn2Width / 1.25;
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'martyria',
                x: currentX - xOffset,
                y: ngY + martyriaDistance,
                t: ng.mn2,
                m: []
            });
        }
        else
        {
            texts.push({
                f: 'martyria',
                x: currentX - xOffset,
                y: ngY + martyriaDistance,
                t: ng.mn2
            });
        }
        //### MARTYRIA PARTIAL NARROW 2 ###
        if (ng.mpn2)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mpn2,
                    //color: martyriaFontColor
                    color: redRGB
                });
            }
            else
            {
                // var xOffset = mnWidth;
                texts.push({
                    f: 'martyria',
                    x: currentX + xOffset,
                    y: ngY + martyriaDistance,
                    t: ng.mpn2
                });
            }
        }
        //### MARTYRIA FTHORA NARROW 2 ###
        if (ng.mfn2)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mfn2,
                    //color: martyriaFontColor
                    //color: fthoraFontColor
                    color: redRGB
                });
            }
            else
            {
                texts.push({
                    f: 'fthora',
                    x: currentX,
                    y: ngY + martyriaDistance,
                    t: ng.mfn2
                });
            }
        }
    }
    //### MARTYRIA RIGHT ###
    if (ng.mr)
    {
        currentX = pageWidth - startX - mrWidth;
        ngX = currentX;
        if (hasOpenTypeMarks)
        {
            //### SEQUENCE ###
            //TODO change this
            sequenceIndex++;
            sequences.push({
                f: 'martyria',
                x: currentX,
                y: ngY + martyriaDistance,
                t: ng.mr,
                m: []
            });
        }
        else
        {
            texts.push({
                f: 'martyria',
                x: currentX,
                y: ngY + martyriaDistance,
                t: ng.mr
            });
        }
        //### MARTYRIA PARTIAL RIGHT ###
        if (ng.mpr)
        {
            if (hasOpenTypeMarks)
            {
                //### SEQUENCE MARKS ###
                //TODO change this
                sequences[sequenceIndex].m.push({
                    mark: ng.mpr,
                    //color: martyriaFontColor
                    color: redRGB
                });
            }
            else
            {
                var xOffset = mrWidth;
                texts.push({
                    f: 'martyria',
                    x: currentX + xOffset,
                    y: ngY + martyriaDistance,
                    t: ng.mpr
                });
            }
        }
    }
    //### MARTYRIA DIASTOLE ###
    if (ng.md)
    {
        var xOffset = mWidth;
        texts.push({
            f: 'martyria_diastole',
            x: currentX + xOffset,
            y: ngY + martyriaDistance,
            t: ng.md
        });
    }
    //### MARTYRIA UPPER ###
    if (ng.mu)
    {
        texts.push({
            f: 'martyria',
            x: currentX,
            y: ngY,
            t: ng.mu
        });
    }
    //### ASTERISK ###
    if (ng.a && aFS)
    {
        texts.push({
            f: 'asterisk',
            x: currentX,
            y: ngY,
            t: ng.a
        });
    }
    //### BREATH ###
    if (ng.b && bFS)
    {
        texts.push({
            f: 'breath',
            x: currentX,
            y: ngY,
            t: ng.b
        });
        //### MARTYRIA DIASTOLE AFTER ###
        if (ng.mda)
        {
            texts.push({
                f: 'martyria_diastole',
                x: currentX + 1.725 * ngWidth,
                y: ngY + ngWidth / 1.725,
                t: ng.mda
            });
        }
        //### MARTYRIA AFTER UPPER ###
        if (ng.mau)
        {
            var xOffset = bWidth / 1.75;
            texts.push({
                f: 'martyria',
                x: currentX - xOffset,
                y: ngY - lyricsDistance / 3.5,
                t: ng.mau
            });
        }
    }
    //### BREATH NARROW ###
    if (ng.bn && bFS)
    {
        var xOffset = bnWidth / 2;
        texts.push({
            f: 'breath',
            x: currentX - xOffset,
            y: ngY,
            t: ng.bn
        });
    }
    //### MARTYRIA UPPER ###
    if (ng.mu)
    {
        texts.push({
            f: 'martyria',
            x: currentX,
            y: ngY,
            t: ng.mu
        });
    }

    //### SEQUENCES ###
    if (hasOpenTypeMarks)
    {
        //### SEQUENCE ###
        //TODO change this
        if (sequences.length > 0)
        {
            texts = sequences.concat(texts);
            if (sequencesAfter.length > 0)
            {
                textsAfter = sequencesAfter.concat(textsAfter);
            }
        }
    }
    if (texts.length > 0)
    {
        //writeTexts(texts);
        lineTextIndex++;
        lineTexts.push(texts);
        if (textsAfter.length > 0)
        {
            lineTexts.push(textsAfter);
        }
    }
    ngX += ngWidth;
    ngX += charSpace;
    //TODO check this
    if (i == ngLength - 1)
    {
        //### LINE TEXTS ###
        writeLineTexts(
            lineTexts,
            0
        );
        //TODO check this
        lineTextIndex = 0;
        lineTexts = [];
    }
});

setFont('neumes');
// doc.setFont(neumesFont);
// doc.setFontSize(neumesFontSize);
// doc.text("\uE084\uE0F0", 100, 100);
// doc.text("\uE084\uE0F0", 400, 100);
// doc.text("\uE000\uE0F0\uE0D3", 400, 100);

// doc.textWithOpenTypeMarks
//     (
//         '\uE000',
//         [
//             { mark: '\uE0F0', color: 'red' },
//             { mark: '\uE0D3', color: 'red' }
//         ],
//         400,
//         100
//     );

// colorRGB = blackRGB;
// doc.setTextColor(colorRGB[0], colorRGB[1], colorRGB[2]);
// doc.text("\uE000\uE0F0\uE0D3", 400, 100);

doc.save(fileName);