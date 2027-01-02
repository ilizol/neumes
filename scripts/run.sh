#!/usr/bin/env bash

# curl -fsSL https://deno.land/install.sh | sh

#TODO change this for debug
# DEBUG=1
DEBUG=0

PROJECT_BASE="$HOME/Projects/neumes"
FONT_TTF_BASE="${PROJECT_BASE}/docs/fonts"
FONT_JS_BASE="${PROJECT_BASE}/docs/fonts"
HTML_BASE="${PROJECT_BASE}/docs/examples"

if [[ "$DEBUG" == "1" ]]; then
    #TODO change this for debug
    PDF_BASE="${PROJECT_BASE}/pdf_DEBUG"
else
    PDF_BASE="${PROJECT_BASE}/pdf"
fi

# Generate the JS produced by a local font TTF file.
if [[ "$DEBUG" == "1" ]]; then
    #TODO change this for debug
    TTF_TO_JS_RUN=(
        deno run
        --allow-read
        --allow-write
        ttf_to_js.js
    )
else
    TTF_TO_JS_RUN=(
        deno run
        --allow-read
        --allow-write
        ttf_to_js.js
        --input-dir "${FONT_TTF_BASE}"
        --output-dir "${FONT_JS_BASE}"
    )
fi

# if [[ "$DEBUG" == "1" ]]; then
    ################################################################
    # TODO change this for debug

    # Almouzios
    # "${TTF_TO_JS_RUN[@]}" "${FONT_TTF_BASE}/Almouzios.ttf"

    # Neume Sans
    # "${TTF_TO_JS_RUN[@]}" "${FONT_TTF_BASE}/NeumeSans-Regular.ttf"
    ################################################################
# else
#     "${TTF_TO_JS_RUN[@]}"
# fi

# Generate the PDF produced by a local score HTML page.
if [[ "$DEBUG" == "1" ]]; then
    #TODO change this for debug
    HTML_TO_PDF_RUN=(
        deno run
        --allow-run=/usr/bin/chromium,/usr/bin/kill
        --allow-read
        --allow-write
        --allow-env
        --allow-net
        html_to_pdf.js
    )
else
    HTML_TO_PDF_RUN=(
        deno run
        --allow-run=/usr/bin/chromium,/usr/bin/kill
        --allow-read
        --allow-write
        --allow-env
        --allow-net
        html_to_pdf.js
        --input-dir "${HTML_BASE}"
        --output-dir "${PDF_BASE}"
    )
fi

if [[ "$DEBUG" == "1" ]]; then
    ################################################################
    # TODO change this for debug
    # apolytikion_circumcision
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_circumcision" \
    #     "${HTML_BASE}/apolytikion_circumcision/apolytikion_circumcision_1.html"

    # apolytikion_nativity
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_nativity" \
    #     "${HTML_BASE}/apolytikion_nativity/apolytikion_nativity_1.html"

    # apolytikion_nativity_forefeast
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_nativity_forefeast" \
    #     "${HTML_BASE}/apolytikion_nativity_forefeast/apolytikion_nativity_forefeast_1.html"

    # apolytikion_prophet_daniel_and_three_servants
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_prophet_daniel_and_three_servants" \
    #     "${HTML_BASE}/apolytikion_prophet_daniel_and_three_servants/apolytikion_prophet_daniel_and_three_servants_1.html"

    # apolytikion_protomartyr_stephen
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_protomartyr_stephen" \
    #     "${HTML_BASE}/apolytikion_protomartyr_stephen/apolytikion_protomartyr_stephen_1.html"

    # apolytikion_saint_nicholas
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_saint_nicholas" \
    #     "${HTML_BASE}/apolytikion_saint_nicholas/apolytikion_saint_nicholas_1.html"

    # apolytikion_saint_spyridon
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/apolytikion_saint_spyridon" \
    #     "${HTML_BASE}/apolytikion_saint_spyridon/apolytikion_saint_spyridon_1.html"

    # doxastikon_holy_cross_elevation
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/doxastikon_holy_cross_elevation" \
    #     "${HTML_BASE}/doxastikon_holy_cross_elevation/doxastikon_holy_cross_elevation_1.html"

    # exams_2020
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/exams_2020" \
    #     "${HTML_BASE}/exams_2020/exams_2020_1.html"
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/exams_2020" \
    #     "${HTML_BASE}/exams_2020/exams_2020_2.html"

    # exams_2022
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/exams_2022" \
    #     "${HTML_BASE}/exams_2022/exams_2022_1.html"
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/exams_2022" \
    #     "${HTML_BASE}/exams_2022/exams_2022_2.html"

    # idiomela_holy_cross_elevation
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/idiomela_holy_cross_elevation" \
    #     "${HTML_BASE}/idiomela_holy_cross_elevation/idiomela_holy_cross_elevation_1.html"

    # kontakion_circumcision
    "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_circumcision" \
        "${HTML_BASE}/kontakion_circumcision/kontakion_circumcision_1.html"

    # kontakion_nativity
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_nativity" \
    #     "${HTML_BASE}/kontakion_nativity/kontakion_nativity_1.html"

    # kontakion_prophet_elias
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_prophet_elias" \
    #     "${HTML_BASE}/kontakion_prophet_elias/kontakion_prophet_elias_4.html"
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_prophet_elias" \
    #     "${HTML_BASE}/kontakion_prophet_elias/kontakion_prophet_elias_6.html"
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_prophet_elias" \
    #     "${HTML_BASE}/kontakion_prophet_elias/kontakion_prophet_elias_7.html"

    # kontakion_protomartyr_stephen
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_protomartyr_stephen" \
    #     "${HTML_BASE}/kontakion_protomartyr_stephen/kontakion_protomartyr_stephen_1.html"

    # kontakion_saint_spyridon
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/kontakion_saint_spyridon" \
    #     "${HTML_BASE}/kontakion_saint_spyridon/kontakion_saint_spyridon_4.html"

    # test_accidentals
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_accidentals" \
    #     "${HTML_BASE}/test_accidentals/test_accidentals_1.html"

    # test_martyria_fthora
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_martyria_fthora" \
    #     "${HTML_BASE}/test_martyria_fthora/test_martyria_fthora_1.html"

	# test_martyria_fthora_narrow
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_martyria_fthora_narrow" \
    #     "${HTML_BASE}/test_martyria_fthora_narrow/test_martyria_fthora_narrow_1.html"

	# test_martyria_fthora_narrow_2
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_martyria_fthora_narrow_2" \
    #     "${HTML_BASE}/test_martyria_fthora_narrow_2/test_martyria_fthora_narrow_2_1.html"

    # test_martyrias
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_martyrias" \
    #     "${HTML_BASE}/test_martyrias/test_martyrias_1.html"

	# test_martyrias_narrow
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_martyrias_narrow" \
    #     "${HTML_BASE}/test_martyrias_narrow/test_martyrias_narrow_1.html"


	# test_martyrias_narrow_2
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_martyrias_narrow_2" \
    #     "${HTML_BASE}/test_martyrias_narrow_2/test_martyrias_narrow_2_1.html"

    # test_mode_key
    # "${HTML_TO_PDF_RUN[@]}" --output-dir "${PDF_BASE}/test_mode_key" \
    #     "${HTML_BASE}/test_mode_key/test_mode_key_1.html"
    ################################################################
else
    # apolytikion_circumcision
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_circumcision"

    # apolytikion_nativity
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_nativity"

    # apolytikion_nativity_forefeast
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_nativity_forefeast"

    # apolytikion_prophet_daniel_and_three_servants
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_prophet_daniel_and_three_servants"

    # apolytikion_protomartyr_stephen
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_protomartyr_stephen"

    # apolytikion_saint_nicholas
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_saint_nicholas"

    # apolytikion_saint_spyridon
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="apolytikion_saint_spyridon"

    # doxastikon_holy_cross_elevation
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="doxastikon_holy_cross_elevation"

    # exams_2020
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="exams_2020"

    # exams_2022
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="exams_2022"

    # idiomela_holy_cross_elevation
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="idiomela_holy_cross_elevation"

    # kontakion_circumcision
    "${HTML_TO_PDF_RUN[@]}" --suffix-dir="kontakion_circumcision"

    # kontakion_nativity
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="kontakion_nativity"

    # kontakion_prophet_elias
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="kontakion_prophet_elias"

    # kontakion_protomartyr_stephen
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="kontakion_protomartyr_stephen"

    # kontakion_saint_john_theologian
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="kontakion_saint_john_theologian"

    # kontakion_saint_spyridon
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="kontakion_saint_spyridon"

    # test_accidentals
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_accidentals"

    # test_hyporoe
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_hyporoe"

    # test_martyria_fthora
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_martyria_fthora"

    # test_martyria_fthora_narrow
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_martyria_fthora_narrow"

    # test_martyria_fthora_narrow_2
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_martyria_fthora_narrow_2"

    # test_martyrias
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_martyrias"

    # test_martyrias_narrow
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_martyrias_narrow"

    # test_martyrias_narrow_2
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_martyrias_narrow_2"

    # test_mode_key
    # "${HTML_TO_PDF_RUN[@]}" --suffix-dir="test_mode_key"
fi
