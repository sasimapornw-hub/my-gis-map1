var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_JinnyLayer_1_Layer_1_1 = new ol.format.GeoJSON();
var features_JinnyLayer_1_Layer_1_1 = format_JinnyLayer_1_Layer_1_1.readFeatures(json_JinnyLayer_1_Layer_1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JinnyLayer_1_Layer_1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JinnyLayer_1_Layer_1_1.addFeatures(features_JinnyLayer_1_Layer_1_1);
var lyr_JinnyLayer_1_Layer_1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JinnyLayer_1_Layer_1_1, 
                style: style_JinnyLayer_1_Layer_1_1,
                popuplayertitle: 'JinnyLayer_1_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/JinnyLayer_1_Layer_1_1.png" /> JinnyLayer_1_Layer_1'
            });
var format_BamLayer_1_Layer_1_2 = new ol.format.GeoJSON();
var features_BamLayer_1_Layer_1_2 = format_BamLayer_1_Layer_1_2.readFeatures(json_BamLayer_1_Layer_1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BamLayer_1_Layer_1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BamLayer_1_Layer_1_2.addFeatures(features_BamLayer_1_Layer_1_2);
var lyr_BamLayer_1_Layer_1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BamLayer_1_Layer_1_2, 
                style: style_BamLayer_1_Layer_1_2,
                popuplayertitle: 'BamLayer_1_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/BamLayer_1_Layer_1_2.png" /> BamLayer_1_Layer_1'
            });
var format_Fon_Layer_1_Layer_1_3 = new ol.format.GeoJSON();
var features_Fon_Layer_1_Layer_1_3 = format_Fon_Layer_1_Layer_1_3.readFeatures(json_Fon_Layer_1_Layer_1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fon_Layer_1_Layer_1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fon_Layer_1_Layer_1_3.addFeatures(features_Fon_Layer_1_Layer_1_3);
var lyr_Fon_Layer_1_Layer_1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fon_Layer_1_Layer_1_3, 
                style: style_Fon_Layer_1_Layer_1_3,
                popuplayertitle: 'Fon_Layer_1_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/Fon_Layer_1_Layer_1_3.png" /> Fon_Layer_1_Layer_1'
            });
var format_Noey_Layer_11_Layer_1_4 = new ol.format.GeoJSON();
var features_Noey_Layer_11_Layer_1_4 = format_Noey_Layer_11_Layer_1_4.readFeatures(json_Noey_Layer_11_Layer_1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Noey_Layer_11_Layer_1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Noey_Layer_11_Layer_1_4.addFeatures(features_Noey_Layer_11_Layer_1_4);
var lyr_Noey_Layer_11_Layer_1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Noey_Layer_11_Layer_1_4, 
                style: style_Noey_Layer_11_Layer_1_4,
                popuplayertitle: 'Noey_Layer_11_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/Noey_Layer_11_Layer_1_4.png" /> Noey_Layer_11_Layer_1'
            });
var format_Exported_Layers_13_Layer_1_5 = new ol.format.GeoJSON();
var features_Exported_Layers_13_Layer_1_5 = format_Exported_Layers_13_Layer_1_5.readFeatures(json_Exported_Layers_13_Layer_1_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exported_Layers_13_Layer_1_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exported_Layers_13_Layer_1_5.addFeatures(features_Exported_Layers_13_Layer_1_5);
var lyr_Exported_Layers_13_Layer_1_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exported_Layers_13_Layer_1_5, 
                style: style_Exported_Layers_13_Layer_1_5,
                popuplayertitle: 'Exported_Layers_13_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/Exported_Layers_13_Layer_1_5.png" /> Exported_Layers_13_Layer_1'
            });
var format_Layer_11_Layer_1_6 = new ol.format.GeoJSON();
var features_Layer_11_Layer_1_6 = format_Layer_11_Layer_1_6.readFeatures(json_Layer_11_Layer_1_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Layer_11_Layer_1_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Layer_11_Layer_1_6.addFeatures(features_Layer_11_Layer_1_6);
var lyr_Layer_11_Layer_1_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Layer_11_Layer_1_6, 
                style: style_Layer_11_Layer_1_6,
                popuplayertitle: 'Layer_11_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/Layer_11_Layer_1_6.png" /> Layer_11_Layer_1'
            });
var format_Basemap1__7 = new ol.format.GeoJSON();
var features_Basemap1__7 = format_Basemap1__7.readFeatures(json_Basemap1__7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Basemap1__7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Basemap1__7.addFeatures(features_Basemap1__7);
var lyr_Basemap1__7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Basemap1__7, 
                style: style_Basemap1__7,
                popuplayertitle: 'Basemap1_ดี',
                interactive: true,
                title: '<img src="styles/legend/Basemap1__7.png" /> Basemap1_ดี'
            });
var format_Exported_Layers_12_Layer_1_8 = new ol.format.GeoJSON();
var features_Exported_Layers_12_Layer_1_8 = format_Exported_Layers_12_Layer_1_8.readFeatures(json_Exported_Layers_12_Layer_1_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exported_Layers_12_Layer_1_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exported_Layers_12_Layer_1_8.addFeatures(features_Exported_Layers_12_Layer_1_8);
var lyr_Exported_Layers_12_Layer_1_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exported_Layers_12_Layer_1_8, 
                style: style_Exported_Layers_12_Layer_1_8,
                popuplayertitle: 'Exported_Layers_12_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/Exported_Layers_12_Layer_1_8.png" /> Exported_Layers_12_Layer_1'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_JinnyLayer_1_Layer_1_1.setVisible(true);lyr_BamLayer_1_Layer_1_2.setVisible(true);lyr_Fon_Layer_1_Layer_1_3.setVisible(true);lyr_Noey_Layer_11_Layer_1_4.setVisible(true);lyr_Exported_Layers_13_Layer_1_5.setVisible(true);lyr_Layer_11_Layer_1_6.setVisible(true);lyr_Basemap1__7.setVisible(true);lyr_Exported_Layers_12_Layer_1_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_JinnyLayer_1_Layer_1_1,lyr_BamLayer_1_Layer_1_2,lyr_Fon_Layer_1_Layer_1_3,lyr_Noey_Layer_11_Layer_1_4,lyr_Exported_Layers_13_Layer_1_5,lyr_Layer_11_Layer_1_6,lyr_Basemap1__7,lyr_Exported_Layers_12_Layer_1_8];
lyr_JinnyLayer_1_Layer_1_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_BamLayer_1_Layer_1_2.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Fon_Layer_1_Layer_1_3.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Noey_Layer_11_Layer_1_4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Exported_Layers_13_Layer_1_5.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Layer_11_Layer_1_6.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Basemap1__7.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Exported_Layers_12_Layer_1_8.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_JinnyLayer_1_Layer_1_1.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_BamLayer_1_Layer_1_2.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Fon_Layer_1_Layer_1_3.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Noey_Layer_11_Layer_1_4.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Exported_Layers_13_Layer_1_5.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Layer_11_Layer_1_6.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Basemap1__7.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Exported_Layers_12_Layer_1_8.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_JinnyLayer_1_Layer_1_1.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_BamLayer_1_Layer_1_2.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Fon_Layer_1_Layer_1_3.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Noey_Layer_11_Layer_1_4.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Exported_Layers_13_Layer_1_5.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Layer_11_Layer_1_6.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Basemap1__7.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Exported_Layers_12_Layer_1_8.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Exported_Layers_12_Layer_1_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});