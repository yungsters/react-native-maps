import React from 'react';
import decorateMapComponent, {
  USES_DEFAULT_IMPLEMENTATION,
  SUPPORTED,
} from './decorateMapComponent';

const defaultProps = {
  strokeColor: '#000',
  strokeWidth: 1,
};

class MapPolygon extends React.Component {
  setNativeProps(props) {
    this.polygon.setNativeProps(props);
  }

  render() {
    const AIRMapPolygon = this.getAirComponent();
    return (
      <AIRMapPolygon {...this.props} ref={ref => { this.polygon = ref; }} />
    );
  }
}

MapPolygon.defaultProps = defaultProps;

export default decorateMapComponent(MapPolygon, {
  componentType: 'Polygon',
  providers: {
    google: {
      ios: SUPPORTED,
      android: USES_DEFAULT_IMPLEMENTATION,
    },
  },
});
