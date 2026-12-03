import React, { useState } from 'react';
import { Image } from 'react-native';
import ImagePlaceholder from './ImagePlaceholder';

export default function ImageWithPlaceholder({ uri, style }) {
  const [failedUri, setFailedUri] = useState(null);

  if (!uri || failedUri === uri) {
    return <ImagePlaceholder style={style} />;
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      resizeMode="cover"
      onError={() => setFailedUri(uri)}
    />
  );
}
