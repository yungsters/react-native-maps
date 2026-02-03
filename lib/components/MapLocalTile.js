import React from 'react';

import decorateMapComponent, {
  USES_DEFAULT_IMPLEMENTATION,
  SUPPORTED,
} from './decorateMapComponent';

class MapLocalTile extends React.Component {
  render() {
    const AIRMapLocalTile = this.getAirComponent();
    return (
      <AIRMapLocalTile
        {...this.props}
      />
    );
  }
}

export default decorateMapComponent(MapLocalTile, {
  componentType: 'LocalTile',
  providers: {
    google: {
      ios: SUPPORTED,
      android: USES_DEFAULT_IMPLEMENTATION,
    },
  },
});
