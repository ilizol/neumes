function setFont(type)
{
    var stroke = false;
    var color = "black";
    //### HEADER ###
    if (type == 'header')
    {
        doc.setFont(headerFont);
        doc.setFontSize(headerFontSize);
        color = headerFontColor;
    }
    //### HEADER 2 ###
    else if (type == 'header2')
    {
        doc.setFont(header2Font);
        doc.setFontSize(header2FontSize);
        color = header2FontColor;
    }
    //### HEADER 3 ###
    else if (type == 'header3')
    {
        doc.setFont(header3Font);
        doc.setFontSize(header3FontSize);
        color = header3FontColor;
    }
    //### HEADER 4 ###
    else if (type == 'header4')
    {
        doc.setFont(header4Font);
        doc.setFontSize(header4FontSize);
        color = header4FontColor;
    }
    //### TITLE ###
    else if (type == 'title')
    {
        doc.setFont(titleFont);
        doc.setFontSize(titleFontSize);
        color = titleFontColor;
    }
    //### TITLE 2 ###
    else if (type == 'title2')
    {
        doc.setFont(title2Font);
        doc.setFontSize(title2FontSize);
        color = title2FontColor;
    }
    //### DROPCAPS ###
    else if (type == 'dropcaps')
    {
        doc.setFont(dropcapsFont);
        doc.setFontSize(dropcapsFontSize);
        color = dropcapsFontColor;
    }
    //### DROPCAPS SMALL ###
    else if (type == 'dropcaps_small')
    {
        doc.setFont(dropcapsSmallFont);
        doc.setFontSize(dropcapsSmallFontSize);
        color = dropcapsSmallFontColor;
    }
    //### NEUMES ###
    else if (type == 'neumes')
    {
        stroke = musicFontStroke;
        doc.setFont(neumesFont);
        doc.setFontSize(neumesFontSize);
        color = neumesFontColor;
    }
    //### NEUMES TITLE ###
    else if (type == 'neumes_title')
    {
        stroke = musicFontStroke;
        doc.setFont(neumesFont);
        doc.setFontSize(neumesFontSize);
        color = titleFontColor;
    }
    //### NEUMES TITLE FTHORA ###
    else if (type == 'neumes_title_fthora')
    {
        stroke = musicFontStroke;
        doc.setFont(neumesFont);
        doc.setFontSize(neumesFontSize);
        color = titleFontColor;
    }
    //### MARTYRIA ###
    else if (type == 'martyria')
    {
        stroke = musicFontStroke;
        doc.setFont(martyriaFont);
        doc.setFontSize(martyriaFontSize);
        color = martyriaFontColor;
    }
    //### MARTYRIA TITLE ###
    else if (type == 'martyria_title')
    {
        stroke = musicFontStroke;
        doc.setFont(martyriaFont);
        doc.setFontSize(martyriaFontSize);
        color = titleFontColor;
    }
    //### MARTYRIA TITLE FTHORA ###
    else if (type == 'martyria_title_fthora')
    {
        stroke = musicFontStroke;
        doc.setFont(fthoraFont);
        doc.setFontSize(martyriaFontSize);
        color = titleFontColor;
    }
    //### MARTYRIA DIASTOLE ###
    else if (type == 'martyria_diastole')
    {
        stroke = musicFontStroke;
        doc.setFont(martyriaFont);
        doc.setFontSize(martyriaFontSize);
        color = neumesFontColor;
    }
    //### FTHORA ###
    else if (type == 'fthora')
    {
        stroke = musicFontStroke;
        doc.setFont(fthoraFont);
        doc.setFontSize(fthoraFontSize);
        color = fthoraFontColor;
    }
    //### FTHORA INFO ###
    else if (type == 'fthoraInfo')
    {
        stroke = musicFontStroke;
        doc.setFont(fthoraInfoFont);
        doc.setFontSize(fthoraInfoFontSize);
        color = fthoraInfoFontColor;
    }
    //### ISON ###
    else if (type == 'ison')
    {
        doc.setFont(isonFont);
        doc.setFontSize(isonFontSize);
        color = isonFontColor;
    }
    //### RYTHM ###
    else if (type == 'rythm')
    {
        doc.setFont(rythmFont);
        doc.setFontSize(rythmFontSize);
        color = rythmFontColor;
    }
    //### ASTERISK ###
    else if (type == 'asterisk')
    {
        doc.setFont(asteriskFont);
        doc.setFontSize(asteriskFontSize);
        color = asteriskFontColor;
    }
    //### BREATH ###
    else if (type == 'breath')
    {
        stroke = musicFontStroke;
        doc.setFont(breathFont);
        doc.setFontSize(breathFontSize);
        color = breathFontColor;
    }
    //### OLD ###
    else if (type == 'old')
    {
        stroke = musicFontStroke;
        doc.setFont(oldFont);
        doc.setFontSize(oldFontSize);
        color = oldFontColor;
    }
    //### SPECIAL ###
    else if (type == 'special')
    {
        stroke = musicFontStroke;
        doc.setFont(specialFont);
        doc.setFontSize(specialFontSize);
        color = specialFontColor;
    }
    //### CHRONOS ###
    else if (type == 'chronos')
    {
        stroke = musicFontStroke;
        doc.setFont(chronosFont);
        doc.setFontSize(chronosFontSize);
        color = chronosFontColor;
    }
    //### QUALITY ###
    else if (type == 'quality')
    {
        stroke = musicFontStroke;
        doc.setFont(qualityFont);
        doc.setFontSize(qualityFontSize);
        color = qualityFontColor;
    }
    //### ETERON ###
    else if (type == 'eteron')
    {
        stroke = musicFontStroke;
        doc.setFont(eteronFont);
        doc.setFontSize(eteronFontSize);
        color = eteronFontColor;
    }
    //### LYRICS ###
    else if (type == 'lyrics')
    {
        doc.setFont(lyricsFont);
        doc.setFontSize(lyricsFontSize);
        color = lyricsFontColor;
    }
    //### COLOR ###
    //### RED ###
    if (color == 'red')
    {
        colorRGB = redRGB;
    }
    else
    {
        colorRGB = blackRGB;
    }
    doc.setTextColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    return stroke;
}

function getTextWidthIgnoringMarks(text)
{
    const unmarkedText = text.normalize("NFD").replace(/\p{M}/gu, "");
    return doc.getTextWidth(unmarkedText);
}

function writeText(text, offsetX, offsetY)
{
    (typeof offsetX == 'undefined') ? offsetX = 0 : null;
    (typeof offsetY == 'undefined') ? offsetY = 0 : null;
    var textF = text.f;
    var textX = text.x + offsetX;
    //TODO change this for debug
    // var textX = text.x;
    var textY = text.y + offsetY;
    //TODO change this for debug
    // var textY = text.y;
    var textT = text.t;
    var stroke = setFont(textF);
    if (text.m)
    {
        var textM = text.m;
        doc.textWithOpenTypeMarks(
            textT,
            textM,
            textX,
            textY,
            stroke ? {
                renderingMode: 'fillThenStroke'
            } : undefined
        );
    }
    else
    {
        doc.text(
            textT,
            textX,
            textY,
            stroke ? {
                renderingMode: 'fillThenStroke'
            } : undefined
        );
    }
    /* TODO
     @param {string} [options.renderingMode=fill] - Set how the text should be rendered, possible values: fill, stroke, fillThenStroke, invisible, fillAndAddForClipping, strokeAndAddPathForClipping, fillThenStrokeAndAddToPathForClipping, addToPathForClipping.
     
    var text = API.__private__.text = API.text = function (text, x, y, options)
    */
}

function writeTexts(texts, offsetX, offsetY)
{
    (typeof offsetX == 'undefined') ? offsetX = 0 : null;
    (typeof offsetY == 'undefined') ? offsetY = 0 : null;
    texts.forEach(function (t)
    {
        writeText(t, offsetX, offsetY);
    });
}

function writeLineTexts(lineTexts, availSpace, alignment, offsetY)
{
    (typeof alignment == 'undefined') ? alignment = 'justify' : null;
    (typeof offsetY == 'undefined') ? offsetY = 0 : null;
    var offsetX = 0;
    var lineElements = lineTexts.length;
    if (!lineElements)
    {
        return false;
    }
    //TODO check this
    var lastTexts = lineTexts[lineElements - 1];
    //alert(lastTexts[0].t);
    //alert(lineElements);
    if (lastTexts[0].t == ' ')
    {
        lineElements--;
        lineTexts.pop();
        setFont('lyrics');
        var wsWidth = doc.getTextWidth(" ");
        availSpace += wsWidth;
        //alert(lineElements);
        //alert(availSpace);
    }
    if (availSpace > 0)
    {
        // justify
        if (alignment == 'justify' && lineElements > 1)
        {
            offsetX = availSpace / (lineElements - 1);
        }
        // center
        else if (alignment == 'center')
        {
            offsetX = availSpace / 2;
        }
        // right
        else if (alignment == 'right')
        {
            offsetX = availSpace;
        }
    }
    lineTexts.forEach(function (t, i)
    {
        // justify
        if (alignment == 'justify')
        {
            writeTexts(t, i * offsetX, offsetY);
        }
        else
        {
            writeTexts(t, offsetX, offsetY);
        }
    });
}

function writeLineNum(lineNumY, lineNum)
{
    var lineNumX = 2;
    writeText({
        f: 'lyrics',
        x: lineNumX,
        y: lineNumY,
        t: lineNum.toString()
    });
}

function writePageNum(pageNum)
{
    var pageWidth = doc.internal.pageSize.width;
    var pageHeight = doc.internal.pageSize.height;
    var right = pageWidth - startX;
    var bottom = pageHeight - topY;
    //TODO change this
    // var pageNumX = pageWidth - 35;
    // var pageNumX = pageWidth - 25;
    // var pageNumX = pageWidth - 15;
    // var pageNumY = pageHeight - 25;
    // var pageNumY = pageHeight - 15;
    // var pageNumY = pageHeight - 5;
    var pageNumX = right + 5;
    var pageNumY = bottom + 15;
    writeText({
        f: 'lyrics',
        x: pageNumX,
        y: pageNumY,
        t: pageNum.toString()
    });
}

function writeAvailSpace(availSpaceY, availSpace)
{
    var pageWidth = doc.internal.pageSize.width;
    var right = pageWidth - startX;
    var availSpaceX = right + 2;
    writeText({
        f: 'lyrics',
        x: availSpaceX,
        y: availSpaceY,
        t: availSpace.toFixed(2)
    });
}

function drawPageMarginRulers()
{
    var pageWidth = doc.internal.pageSize.width;
    var pageHeight = doc.internal.pageSize.height;
    var left = startX;
    var right = pageWidth - startX;
    var top = topY;
    var bottom = pageHeight - topY;

    // colorRGB = grayRGB;
    // colorRGB = redRGB;
    colorRGB = blackRGB;
    doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    doc.line(left, 0, left, pageHeight);
    doc.line(right, 0, right, pageHeight);
    doc.line(0, top, pageWidth, top);
    doc.line(0, bottom, pageWidth, bottom);
}

function drawPageHorizontalRulers()
{
    var pageWidth = doc.internal.pageSize.width;
    var pageHeight = doc.internal.pageSize.height;
    // var parts = 2;
    // var parts = 4;
    // var parts = 8;
    // var parts = 16;
    // var parts = 32;
    var parts = 64;

    // colorRGB = grayRGB;
    // colorRGB = redRGB;
    // colorRGB = blackRGB;
    // doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    for (var i = 1; i < parts; i++)
    {
        var y = i * pageHeight / parts;
        //TODO change this for debug
        // if (i == 1)
        // {
        //     console.log("drawPageHorizontalRulers size: y = " + y);
        // }
        if (y == pageHeight / 2)
        {
            // console.log("drawPageHorizontalRulers middle: y = " + y);
            colorRGB = blackRGB;
        }
        else
        {
            colorRGB = grayRGB;
        }
        doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
        doc.line(0, y, pageWidth, y);
    }
}

function drawPageVerticalRulers()
{
    var pageWidth = doc.internal.pageSize.width;
    var pageHeight = doc.internal.pageSize.height;
    // var parts = 2;
    // var parts = 4;
    // var parts = 8;
    // var parts = 16;
    // var parts = 32;
    var parts = 64;

    // colorRGB = grayRGB;
    // colorRGB = redRGB;
    // colorRGB = blackRGB;
    // doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    for (var i = 1; i < parts; i++)
    {
        var x = i * pageWidth / parts;
        //TODO change this for debug
        // if (i == 1)
        // {
        //     console.log("drawPageVerticalRulers size: x = " + x);
        // }
        if (x == pageWidth / 2)
        {
            // console.log("drawPageVerticalRulers middle: x = " + x);
            colorRGB = blackRGB;
        }
        else
        {
            colorRGB = grayRGB;
        }
        doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
        doc.line(x, 0, x, pageHeight);
    }
}

function drawBaselineRuler(baselineY)
{
    var pageWidth = doc.internal.pageSize.width;

    // colorRGB = grayRGB;
    colorRGB = redRGB;
    // colorRGB = blackRGB;
    doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    doc.line(0, baselineY, pageWidth, baselineY);
}

function drawLyricsBaselineRuler(baselineY)
{
    var pageWidth = doc.internal.pageSize.width;

    colorRGB = grayRGB;
    // colorRGB = redRGB;
    // colorRGB = blackRGB;
    doc.setDrawColor(colorRGB[0], colorRGB[1], colorRGB[2]);
    doc.line(0, baselineY, pageWidth, baselineY);
}