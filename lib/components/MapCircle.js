import React from 'react';
import decorateMapComponent, {
  USES_DEFAULT_IMPLEMENTATION,
  SUPPORTED,
} from './decorateMapComponent';

const defaultProps = {
  strokeColor: '#000',
  strokeWidth: 1,
};

class MapCircle extends React.Component {
  setNativeProps(props) {
    this.circle.setNativeProps(props);
  }

  render() {
    const AIRMapCircle = this.getAirComponent();
    return (
      <AIRMapCircle {...this.props} ref={ref => { this.circle = ref; }} />
    );
  }
}

MapCircle.defaultProps = defaultProps;

export default decorateMapComponent(MapCircle, {
  componentType: 'Circle',
  providers: {
    google: {
      ios: SUPPORTED,
      android: USES_DEFAULT_IMPLEMENTATION,
    },
  },
});
