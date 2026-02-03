import React from 'react';
import decorateMapComponent, {
  USES_DEFAULT_IMPLEMENTATION,
  SUPPORTED,
} from './decorateMapComponent';

const defaultProps = {
  strokeColor: '#000',
  strokeWidth: 1,
  lineJoin: 'round',
  lineCap: 'round',
};

class MapPolyline extends React.Component {
  setNativeProps(props) {
    this.polyline.setNativeProps(props);
  }

  render() {
    const AIRMapPolyline = this.getAirComponent();
    return (
      <AIRMapPolyline {...this.props} ref={ref => { this.polyline = ref; }} />
    );
  }
}

MapPolyline.defaultProps = defaultProps;

export default decorateMapComponent(MapPolyline, {
  componentType: 'Polyline',
  providers: {
    google: {
      ios: SUPPORTED,
      android: USES_DEFAULT_IMPLEMENTATION,
    },
  },
});
