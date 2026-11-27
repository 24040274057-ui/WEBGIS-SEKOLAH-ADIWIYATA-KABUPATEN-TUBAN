ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([111.428333, -7.182543, 112.397531, -6.717685]);
var wms_layers = [];


        var lyr_BASEMAP_0 = new ol.layer.Tile({
            'title': 'BASEMAP',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BATASKECAMATAN_1 = new ol.format.GeoJSON();
var features_BATASKECAMATAN_1 = format_BATASKECAMATAN_1.readFeatures(json_BATASKECAMATAN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_BATASKECAMATAN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASKECAMATAN_1.addFeatures(features_BATASKECAMATAN_1);
var lyr_BATASKECAMATAN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASKECAMATAN_1, 
                style: style_BATASKECAMATAN_1,
                popuplayertitle: 'BATAS KECAMATAN',
                interactive: true,
                title: '<img src="styles/legend/BATASKECAMATAN_1.png" /> BATAS KECAMATAN'
            });
var format_INFORMASISEKOLAH_2 = new ol.format.GeoJSON();
var features_INFORMASISEKOLAH_2 = format_INFORMASISEKOLAH_2.readFeatures(json_INFORMASISEKOLAH_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_INFORMASISEKOLAH_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFORMASISEKOLAH_2.addFeatures(features_INFORMASISEKOLAH_2);
var lyr_INFORMASISEKOLAH_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFORMASISEKOLAH_2, 
                style: style_INFORMASISEKOLAH_2,
                popuplayertitle: 'INFORMASI SEKOLAH',
                interactive: true,
    title: 'INFORMASI SEKOLAH<br />\
    <img src="styles/legend/INFORMASISEKOLAH_2_0.png" /> Kabupaten<br />\
    <img src="styles/legend/INFORMASISEKOLAH_2_1.png" /> Mandiri<br />\
    <img src="styles/legend/INFORMASISEKOLAH_2_2.png" /> Nasional<br />\
    <img src="styles/legend/INFORMASISEKOLAH_2_3.png" /> Provinsi<br />\
    <img src="styles/legend/INFORMASISEKOLAH_2_4.png" /> <br />' });

lyr_BASEMAP_0.setVisible(true);lyr_BATASKECAMATAN_1.setVisible(true);lyr_INFORMASISEKOLAH_2.setVisible(true);
var layersList = [lyr_BASEMAP_0,lyr_BATASKECAMATAN_1,lyr_INFORMASISEKOLAH_2];
lyr_BATASKECAMATAN_1.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_INFORMASISEKOLAH_2.set('fieldAliases', {'fid': 'fid', 'NAMA': 'NAMA', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'STATUS ADIWIYATA': 'STATUS ADIWIYATA', 'NPSN': 'NPSN', 'TAHUN ADIWIYATA': 'TAHUN ADIWIYATA', 'FOTO': 'FOTO', });
lyr_BATASKECAMATAN_1.set('fieldImages', {'fid': 'TextEdit', 'NAMOBJ': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_INFORMASISEKOLAH_2.set('fieldImages', {'fid': 'TextEdit', 'NAMA': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'STATUS ADIWIYATA': 'TextEdit', 'NPSN': 'TextEdit', 'TAHUN ADIWIYATA': 'TextEdit', 'FOTO': 'ExternalResource', });
lyr_BATASKECAMATAN_1.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDPBPS': 'hidden field', 'WADMKC': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', 'luas': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', });
lyr_INFORMASISEKOLAH_2.set('fieldLabels', {'fid': 'header label - visible with data', 'NAMA': 'inline label - always visible', 'LATITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'STATUS ADIWIYATA': 'inline label - always visible', 'NPSN': 'inline label - always visible', 'TAHUN ADIWIYATA': 'inline label - always visible', 'FOTO': 'inline label - always visible', });
lyr_INFORMASISEKOLAH_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});