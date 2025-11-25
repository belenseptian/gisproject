// Make the DIV element draggable:
dragElement(document.getElementById("popup"));

function applyMargins() {
    var leftToggler = $(".mini-submenu-left");
    if (leftToggler.is(":visible")) {
        $("#map .ol-zoom")
            .css("margin-left", 0)
            .removeClass("zoom-top-opened-sidebar")
            .addClass("zoom-top-collapsed");
    } else {
        $("#map .ol-zoom")
            .css("margin-left", $(".sidebar-left").width())
            .removeClass("zoom-top-opened-sidebar")
            .removeClass("zoom-top-collapsed");
    }
}

function isConstrained() {
    return $(".sidebar").width() == $(window).width();
}

function applyInitialUIState() {
    if (isConstrained()) {
        $(".sidebar-left .sidebar-body").fadeOut('slide');
        $('.mini-submenu-left').fadeIn();
    }
}

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    // if present, the header is where you move the DIV from:
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    // otherwise, move the DIV from anywhere inside the DIV:
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

$(function() {
    // Popup
    var container = document.getElementById('popup');
    var content = document.getElementById('popup-content');
    var closer = document.getElementById('popup-closer');

    $('.sidebar-left .slide-submenu').on('click', function() {
        var thisEl = $(this);
        thisEl.closest('.sidebar-body').fadeOut('slide', function() {
            $('.mini-submenu-left').fadeIn();
            $('#map .ol-zoom').css('margin-top', '100px');
            applyMargins();
        });
    });

    $('.mini-submenu-left').on('click', function() {
        var thisEl = $(this);
        $('.sidebar-left .sidebar-body').toggle('slide');
        $('#map .ol-zoom').css('margin-top', '0');
        thisEl.hide();
        applyMargins();
    });

    $(window).on("resize", applyMargins);

    var geojsonLayer = new ol.layer.Vector({
        source: new ol.source.Vector({
            features: new ol.format.GeoJSON().readFeatures(layer1, {
                dataProjection: 'EPSG:4326',
                featureProjection: 'EPSG:3857'
            })
        })
    });

    var overlay = new ol.Overlay({
        element: container,
        autoPan: true,
        autoPanAnimation: {
            duration: 250
        }
    });

    // --- BASE LAYERS ---
    var osmLayer = new ol.layer.Tile({
        title: 'OSM',
        type: 'base',
        visible: true,
        source: new ol.source.OSM()
    });

    var topoLayer = new ol.layer.Tile({
        title: 'Satellite',
        type: 'base',
        visible: false,
        source: new ol.source.XYZ({
            url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            crossOrigin: 'anonymous'
        })
    });

    var nightLayer = new ol.layer.Tile({
        title: 'Dark Mode',
        type: 'base',
        visible: false,
        source: new ol.source.XYZ({
            url: 'https://{a-d}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
        })
    });

    var map = new ol.Map({
        target: "map",
        layers: [
            osmLayer,
            topoLayer,
            nightLayer
        ],
        view: new ol.View({
            center: ol.proj.transform([106.0, -2.75], 'EPSG:4326', 'EPSG:3857'),
            zoom: 6
        })
    });

    $('input[name="basemap"]').change(function() {
        var value = $(this).val();

        osmLayer.setVisible(value === "osm");
        topoLayer.setVisible(value === "topo");
        nightLayer.setVisible(value === "night");
    });

    closer.onclick = function() {
        overlay.setPosition(undefined);
        closer.blur();
        return false;
    };

    var pointFeatures = points.map(function(p) {
        var feature = new ol.Feature({
            geometry: new ol.geom.Point(
                ol.proj.transform(p.coords, 'EPSG:4326', 'EPSG:3857')
            ),
            REMARK: p.remark,
            IMG: p.img,
            narcotics: p.narcotics,
            violence: p.violence,
            robbery: p.robbery,
            homicide: p.homicide,
            assault: p.assault,
            human: p.human,
            corruption: p.corruption
        });

        feature.set('weight', p.weight);

        return feature;
    });

    var heatmapSource = new ol.source.Vector({
        features: pointFeatures
    });

    var heatmapLayer = new ol.layer.Heatmap({
        source: heatmapSource,
        blur: 25, // smoothness
        radius: 25, // temperature size
        gradient: [
            'rgba(0, 255, 255, 0)', // transparent low
            'blue',
            'cyan',
            'lime',
            'yellow',
            'orange',
            'red',
            'darkred' // highest intensity
        ]
    });

    // Click popup for both polygons & points
    map.on('singleclick', function(evt) {
        overlay.setPosition(undefined);

        map.forEachFeatureAtPixel(evt.pixel, function(feature) {
            var remark = feature.get('REMARK');
            var img = feature.get('IMG');
            var narcotics = feature.get('narcotics');
            var domestic = feature.get('violence');
            var robbery = feature.get('robbery');
            var homicide = feature.get('homicide');
            var assault = feature.get('assault');
            var human = feature.get('human');
            var corruption = feature.get('corruption');

            if (remark) {

                var total = narcotics + domestic + robbery + homicide + assault + human + corruption;

                var html = `
                <div style="font-size:13px;">
                  <h4 style="margin-top:0;">
                    <i class="fa fa-map-marker"></i> ${remark}
                  </h4>
                
                  <div style="margin-bottom:8px;">
                    <strong>Total Crimes:</strong>
                    <span style="
                      background:#c0392b;
                      color:#fff;
                      padding:3px 8px;
                      border-radius:20px;
                      margin-left:5px;
                    ">${total}</span>
                  </div>
                `;
                
                if (img) {
                  html += `
                    <img src="${img}" 
                         style="
                            width:100%; 
                            border-radius:6px; 
                            border:1px solid #ccc;
                            margin-bottom:10px;
                         ">
                  `;
                }
                
                html += `
                  <table class="table table-bordered table-condensed popup-table" 
                         style="margin-bottom:8px; font-size:12px;">
                
                    <tr>
                      <th><i class="fa fa-medkit text-danger"></i> Narcotics</th>
                      <td><b>${narcotics}</b></td>
                    </tr>
                
                    <tr>
                      <th><i class="fa fa-home text-warning"></i> Domestic Violence</th>
                      <td><b>${domestic}</b></td>
                    </tr>
                
                    <tr>
                      <th><i class="fa fa-user text-info"></i> Robbery</th>
                      <td><b>${robbery}</b></td>
                    </tr>
                
                    <tr>
                      <th><i class="fa fa-gavel text-dark"></i> Homicide</th>
                      <td><b>${homicide}</b></td>
                    </tr>
                
                    <tr>
                      <th><i class="fa fa-female text-danger"></i> Sexual Assault</th>
                      <td><b>${assault}</b></td>
                    </tr>
                
                    <tr>
                      <th><i class="fa fa-exchange text-warning"></i> Human Trafficking</th>
                      <td><b>${human}</b></td>
                    </tr>
                
                    <tr>
                      <th><i class="fa fa-bank text-info"></i> Corruption</th>
                      <td><b>${corruption}</b></td>
                    </tr>
                  </table>
                
                  <div style="
                    margin-top:6px;
                    font-size:10px;
                    color:#777;
                    text-align:right;
                    font-style:italic;
                  ">
                    Source: (Police Crime Statistics, 2022)
                  </div>
                </div>
                `;
                
                content.innerHTML = html;
                overlay.setPosition(evt.coordinate);

                content.innerHTML = html;
                overlay.setPosition(evt.coordinate);
            }
        });
    });

    // map.addLayer(geojsonLayer); // polygon
    map.addLayer(heatmapLayer); // new points
    map.addOverlay(overlay);

    applyInitialUIState();
    applyMargins();
});