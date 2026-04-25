var wms_layers = [];

var lyr_OrtofotodeCatalunyacolorvigent_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://geoserveis.icgc.cat/servei/catalunya/orto-territorial/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ortofoto_color_vigent",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Ortofoto de Catalunya color vigent',
                            popuplayertitle: 'Ortofoto de Catalunya color vigent',
                            type: '',
                            opacity: 0.500000,
                            
                            
                          });
              wms_layers.push([lyr_OrtofotodeCatalunyacolorvigent_0, 0]);
var format_canonades_orpicanonades_1 = new ol.format.GeoJSON();
var features_canonades_orpicanonades_1 = format_canonades_orpicanonades_1.readFeatures(json_canonades_orpicanonades_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_canonades_orpicanonades_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_canonades_orpicanonades_1.addFeatures(features_canonades_orpicanonades_1);
var lyr_canonades_orpicanonades_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_canonades_orpicanonades_1, 
                style: style_canonades_orpicanonades_1,
                popuplayertitle: 'canonades_orpi — canonades',
                interactive: true,
    title: 'canonades_orpi — canonades<br />\
    <img src="styles/legend/canonades_orpicanonades_1_0.png" /> Alta - Bombeig<br />\
    <img src="styles/legend/canonades_orpicanonades_1_1.png" /> Alta - Gravetat<br />\
    <img src="styles/legend/canonades_orpicanonades_1_2.png" /> Baixa - Bombeig<br />\
    <img src="styles/legend/canonades_orpicanonades_1_3.png" /> Baixa - Gravetat<br />\
    <img src="styles/legend/canonades_orpicanonades_1_4.png" /> <br />' });
var format_elements_orpielements_2 = new ol.format.GeoJSON();
var features_elements_orpielements_2 = format_elements_orpielements_2.readFeatures(json_elements_orpielements_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_elements_orpielements_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_elements_orpielements_2.addFeatures(features_elements_orpielements_2);
var lyr_elements_orpielements_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_elements_orpielements_2, 
                style: style_elements_orpielements_2,
                popuplayertitle: 'elements_orpi — elements',
                interactive: true,
    title: 'elements_orpi — elements<br />\
    <img src="styles/legend/elements_orpielements_2_0.png" /> <br />\
    <img src="styles/legend/elements_orpielements_2_1.png" /> - - - Pou<br />\
    <img src="styles/legend/elements_orpielements_2_2.png" /> - - - Dipòsit<br />\
    <img src="styles/legend/elements_orpielements_2_3.png" /> - - - Grup de pressió<br />\
    <img src="styles/legend/elements_orpielements_2_4.png" /> - - - Hidrant<br />\
    <img src="styles/legend/elements_orpielements_2_5.png" /> - - - Comptador<br />\
    <img src="styles/legend/elements_orpielements_2_6.png" /> - - - Reductora<br />\
    <img src="styles/legend/elements_orpielements_2_7.png" /> - - - Aixeta oberta<br />\
    <img src="styles/legend/elements_orpielements_2_8.png" /> - - - Aixeta oberta espallada<br />\
    <img src="styles/legend/elements_orpielements_2_9.png" /> - - - Aixeta tancada<br />\
    <img src="styles/legend/elements_orpielements_2_10.png" /> - - - Aixeta tancada espallada<br />\
    <img src="styles/legend/elements_orpielements_2_11.png" /> - - - Ventosa<br />\
    <img src="styles/legend/elements_orpielements_2_12.png" /> - - - Descarrega<br />\
    <img src="styles/legend/elements_orpielements_2_13.png" /> - - - Boca de rec<br />\
    <img src="styles/legend/elements_orpielements_2_14.png" /> - - - Node<br />\
    <img src="styles/legend/elements_orpielements_2_15.png" /> - - - Tap<br />' });

lyr_OrtofotodeCatalunyacolorvigent_0.setVisible(true);lyr_canonades_orpicanonades_1.setVisible(true);lyr_elements_orpielements_2.setVisible(true);
var layersList = [lyr_OrtofotodeCatalunyacolorvigent_0,lyr_canonades_orpicanonades_1,lyr_elements_orpielements_2];
lyr_canonades_orpicanonades_1.set('fieldAliases', {'fid': 'fid', 'state': 'state', 'state_type': 'state_type', 'modific': 'modific', 'descript': 'descript', 'descript_m': 'descript_m', 'Etiquetas_pos': 'Etiquetas_pos', 'etiqueta_pos': 'etiqueta_pos', 'canonada': 'canonada', 'explotacio': 'explotacio', 'Layer': 'Layer', 'MATERIAL': 'MATERIAL', 'DIAMETRE': 'DIAMETRE', 'TIMBRATGE': 'TIMBRATGE', 'TIPUS': 'TIPUS', 'IMPULSIO': 'IMPULSIO', 'TR_DIA_EXT': 'TR_DIA_EXT', 'TR_TIMBRAJ': 'TR_TIMBRAJ', 'longitud': 'longitud', });
lyr_elements_orpielements_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'state': 'state', 'state_type': 'state_type', 'no_funcion': 'no_funcion', 'cerrada': 'cerrada', 'element': 'element', 'observacio': 'observacio', 'state_mod': 'state_mod', 'espallada': 'espallada', 'tancada': 'tancada', 'explotacio': 'explotacio', 'etiqueta': 'etiqueta', 'info': 'info', 'Layer': 'Layer', 'etiqueta_pos': 'etiqueta_pos', 'visualitzacio_projecte': 'visualitzacio_projecte', 'etiqueta_dist': 'etiqueta_dist', 'marca': 'marca', 'dn': 'dn', 'data_subst_1': 'data_subst_1', 'obs_subst_1': 'obs_subst_1', 'data_instalacio': 'data_instalacio', 'obs_instalacio': 'obs_instalacio', 'data_substitucio': 'data_substitucio', 'obs_substitucio': 'obs_substitucio', 'data_revisio': 'data_revisio', 'obs_revisio': 'obs_revisio', 'VC_ESTADO': 'VC_ESTADO', 'VC_VIABILI': 'VC_VIABILI', 'CPO_NOMBRE': 'CPO_NOMBRE', 'BI_FIABILI': 'BI_FIABILI', 'BI_OBSERV': 'BI_OBSERV', });
lyr_canonades_orpicanonades_1.set('fieldImages', {'fid': 'TextEdit', 'state': 'Range', 'state_type': 'Range', 'modific': 'TextEdit', 'descript': 'TextEdit', 'descript_m': 'TextEdit', 'Etiquetas_pos': 'TextEdit', 'etiqueta_pos': 'TextEdit', 'canonada': 'TextEdit', 'explotacio': 'TextEdit', 'Layer': 'TextEdit', 'MATERIAL': 'TextEdit', 'DIAMETRE': 'Range', 'TIMBRATGE': 'Range', 'TIPUS': 'TextEdit', 'IMPULSIO': 'TextEdit', 'TR_DIA_EXT': 'TextEdit', 'TR_TIMBRAJ': 'TextEdit', 'longitud': 'TextEdit', });
lyr_elements_orpielements_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'state': 'TextEdit', 'state_type': 'TextEdit', 'no_funcion': 'CheckBox', 'cerrada': 'CheckBox', 'element': 'TextEdit', 'observacio': 'TextEdit', 'state_mod': 'TextEdit', 'espallada': 'TextEdit', 'tancada': 'TextEdit', 'explotacio': 'TextEdit', 'etiqueta': 'TextEdit', 'info': 'TextEdit', 'Layer': 'TextEdit', 'etiqueta_pos': 'TextEdit', 'visualitzacio_projecte': 'TextEdit', 'etiqueta_dist': 'Range', 'marca': 'TextEdit', 'dn': 'Range', 'data_subst_1': 'DateTime', 'obs_subst_1': 'TextEdit', 'data_instalacio': 'DateTime', 'obs_instalacio': 'TextEdit', 'data_substitucio': 'DateTime', 'obs_substitucio': 'TextEdit', 'data_revisio': 'DateTime', 'obs_revisio': 'TextEdit', 'VC_ESTADO': 'TextEdit', 'VC_VIABILI': 'TextEdit', 'CPO_NOMBRE': 'TextEdit', 'BI_FIABILI': 'TextEdit', 'BI_OBSERV': 'TextEdit', });
lyr_canonades_orpicanonades_1.set('fieldLabels', {'fid': 'no label', 'state': 'no label', 'state_type': 'no label', 'modific': 'no label', 'descript': 'no label', 'descript_m': 'no label', 'Etiquetas_pos': 'no label', 'etiqueta_pos': 'no label', 'canonada': 'no label', 'explotacio': 'no label', 'Layer': 'no label', 'MATERIAL': 'no label', 'DIAMETRE': 'no label', 'TIMBRATGE': 'no label', 'TIPUS': 'no label', 'IMPULSIO': 'no label', 'TR_DIA_EXT': 'no label', 'TR_TIMBRAJ': 'no label', 'longitud': 'no label', });
lyr_elements_orpielements_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'state': 'no label', 'state_type': 'no label', 'no_funcion': 'no label', 'cerrada': 'no label', 'element': 'no label', 'observacio': 'no label', 'state_mod': 'no label', 'espallada': 'no label', 'tancada': 'no label', 'explotacio': 'no label', 'etiqueta': 'no label', 'info': 'no label', 'Layer': 'no label', 'etiqueta_pos': 'no label', 'visualitzacio_projecte': 'no label', 'etiqueta_dist': 'no label', 'marca': 'no label', 'dn': 'no label', 'data_subst_1': 'no label', 'obs_subst_1': 'no label', 'data_instalacio': 'no label', 'obs_instalacio': 'no label', 'data_substitucio': 'no label', 'obs_substitucio': 'no label', 'data_revisio': 'no label', 'obs_revisio': 'no label', 'VC_ESTADO': 'no label', 'VC_VIABILI': 'no label', 'CPO_NOMBRE': 'no label', 'BI_FIABILI': 'no label', 'BI_OBSERV': 'no label', });
lyr_elements_orpielements_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});