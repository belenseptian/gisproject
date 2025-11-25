<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />

    <link rel="stylesheet" href="<?php echo e(asset('css/ol.css')); ?>" />
    <link rel="stylesheet" href="//maxcdn.bootstrapcdn.com/bootstrap/3.2.0/css/bootstrap.min.css" />
    <link rel="stylesheet" href="//maxcdn.bootstrapcdn.com/font-awesome/4.2.0/css/font-awesome.min.css" />
    <link rel="stylesheet" href="<?php echo e(asset('css/custom.css')); ?>" />
    <link rel="icon" href="https://upload.wikimedia.org/wikipedia/commons/6/6e/Lambang_Polri.png" sizes="32x32" />
    <title>SIPOLRI</title>
</head>

<body>
    <div class="container">
        <nav class="navbar navbar-fixed-top navbar-default" role="navigation" style="background: linear-gradient(to right, #1e3c72, #2a5298)">
            <div class="container-fluid">

                <div class="navbar-header">
                    <button type="button" class="navbar-toggle"
                        data-toggle="collapse"
                        data-target="#bs-example-navbar-collapse-1">
                        <span class="sr-only">Toggle navigation</span>
                        <span class="icon-bar"></span>
                        <span class="icon-bar"></span>
                        <span class="icon-bar"></span>
                    </button>
                    <a class="navbar-brand" href="#">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6e/Lambang_Polri.png?20121123081115"
                            style="display:inline-block; height:24px; margin-right:6px; margin-top:-4px;">
                        SIPOLRI
                    </a>
                </div>

                <div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1">

                    <ul class="nav navbar-nav">
                        <li class="active"><a href="#">Home</a></li>
                        <li><a href="https://polri.go.id/">Polri</a></li>

                        <!-- <li class="dropdown">
                            <a href="#" class="dropdown-toggle" data-toggle="dropdown">
                                Menus <b class="caret"></b>
                            </a>
                            <ul class="dropdown-menu">
                                <li><a href="#">Menu</a></li>
                                <li class="divider"></li>
                                <li><a href="#">Menu/a></li>
                                <li class="divider"></li>
                                <li><a href="#">Menu</a></li>
                            </ul>
                        </li> -->
                    </ul>

                    <form class="navbar-form navbar-left" role="search">
                        <div class="input-group">
                            <span class="input-group-addon">
                                <i class="fa fa-search"></i>
                            </span>
                            <input type="text" class="form-control" placeholder="Search crime, area, org...">
                        </div>
                    </form>

                    <ul class="nav navbar-nav navbar-right">
                        <li class="dropdown">
                            <a href="#" class="dropdown-toggle" data-toggle="dropdown">
                                <i class="fa fa-gear"></i>
                            </a>
                            <ul class="dropdown-menu">
                                <li><a href="#">Preferences</a></li>
                            </ul>
                        </li>

                        <li>
                            <a href="#"><i class="fa fa-sign-out"></i></a>
                        </li>
                    </ul>

                </div>
            </div>
        </nav>
    </div>

    <div class="navbar-offset"></div>

    <div id="map"></div>
    <!-- HEATMAP LEGEND -->
    <div class="heatmap-legend">
        <div class="heatmap-legend-title">Crime Density</div>
        <div class="legend-gradient"></div>
        <div class="legend-labels">
            <span>Low</span>
            <span>High</span>
        </div>
    </div>
    <div id="layerSwitcher" class="layer-switcher">
        <div class="ls-header">
            <i class="#"></i> Base Map
        </div>

        <label class="ls-option">
            <input type="radio" name="basemap" value="osm" checked>
            <span class="ls-custom"></span>
            <span class="ls-text">
                <i class="fa fa-globe"></i> Default
            </span>
        </label>

        <label class="ls-option">
            <input type="radio" name="basemap" value="topo">
            <span class="ls-custom"></span>
            <span class="ls-text">
                <i class="fa fa-globe"></i> Satellite
            </span>
        </label>

        <label class="ls-option">
            <input type="radio" name="basemap" value="night">
            <span class="ls-custom"></span>
            <span class="ls-text">
                <i class="fa fa-globe"></i> Night Mode
            </span>
        </label>
    </div>

    <div class="row main-row">

        <div class="col-sm-4 col-md-3 sidebar sidebar-left pull-left">
            <div class="panel-group sidebar-body" id="accordion-left">

                <div class="panel panel-default">
                    <div class="panel-heading">
                        <h4 class="panel-title">
                            <a data-toggle="collapse" href="#layers">
                                <i class="fa fa-list-alt"></i> AI Toolbox
                            </a>
                            <span class="pull-right slide-submenu">
                                <i class="fa fa-chevron-left"></i>
                            </span>
                        </h4>
                    </div>

                    <div id="layers" class="panel-collapse collapse in">
                        <div class="panel-body list-group">
                            <a href="#" class="list-group-item">
                                <i class="fa fa-code-fork"></i> Crime Analysis
                            </a>
                            <a href="#" class="list-group-item">
                                <i class="fa fa-code-fork"></i> Crime Prediction
                            </a>
                        </div>
                    </div>
                </div>

                <div class="panel panel-default">
                    <div class="panel-heading">
                        <h4 class="panel-title">
                            <a data-toggle="collapse" href="#layers2">
                                <i class="fa fa-list-alt"></i> Layers
                            </a>
                        </h4>
                    </div>

                    <div id="layers2" class="panel-collapse collapse in">
                        <div class="panel-body list-group">
                            <a href="#" class="list-group-item">
                                <i class="fa fa-navicon"></i> Crime
                            </a>
                            <a href="#" class="list-group-item">
                                <i class="fa fa-navicon"></i> Office
                            </a>
                        </div>
                    </div>
                </div>

                <div class="panel panel-default">
                    <div class="panel-heading">
                        <h4 class="panel-title">
                            <a data-toggle="collapse" href="#properties">
                                <i class="fa fa-list-alt"></i> AI Assistant
                            </a>
                        </h4>
                    </div>
                    <div id="properties" class="panel-collapse collapse in">
                        <div class="panel-body ai-panel-body">
                            <!-- CHAT OUTPUT -->
                            <div id="ai-chat-box" class="ai-chat-box">
                                <div class="ai-message bot">
                                    Hello 👋 How can I assist you today?
                                </div>
                            </div>

                            <!-- INPUT BAR (ChatGPT style) -->
                            <div class="ai-input-wrap">
                                <textarea
                                    id="ai-input"
                                    rows="1"
                                    placeholder="Message AI Assistant..."></textarea>

                                <button id="ai-send">
                                    <i class="fa fa-paper-plane"></i>
                                </button>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>

        <div class="mini-submenu mini-submenu-left pull-left">
            <i class="fa fa-list-alt"></i>
        </div>

    </div>

    <div id="popup" class="ol-popup">

        <div class="popup-header" id="popupheader">
            <span class="popup-title">
                <i class="fa fa-map-marker"></i> Location Info
            </span>

            <span class="popup-controls">
                <i class="fa fa-square-o" id="popup-maximize"></i>
                <i class="fa fa-times" id="popup-closer"></i>
            </span>
        </div>

        <div class="popup-body" id="popup-content"></div>

    </div>

    <script type="text/javascript" src="<?php echo e(asset('js/ol.js')); ?>"></script>
    <script type="text/javascript" src="<?php echo e(asset('js/layer1.geojson')); ?>"></script>
    <script type="text/javascript" src="<?php echo e(asset('js/layer2.geojson')); ?>"></script>
    <script type="text/javascript" src="//code.jquery.com/jquery-2.1.1.min.js"></script>
    <script type="text/javascript" src="//maxcdn.bootstrapcdn.com/bootstrap/3.2.0/js/bootstrap.min.js"></script>
    <script type="text/javascript" src="<?php echo e(asset('js/custom.js')); ?>"></script>

</body>

</html><?php /**PATH C:\xampp\htdocs\gisproject\resources\views/welcome.blade.php ENDPATH**/ ?>