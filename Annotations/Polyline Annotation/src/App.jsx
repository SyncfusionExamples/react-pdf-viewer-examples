
import React, { useRef, useState } from 'react';
import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  Print,
  TextSelection,
  TextSearch,
  Annotation,
  FormFields,
  FormDesigner,
  Inject
} from '@syncfusion/ej2-react-pdfviewer';
export default function App() {
  const viewerRef = useRef(null);
  const getViewer = () => viewerRef.current;
  const togglePolyLine = () => {
    const viewer = getViewer();
    viewer.annotation.setAnnotationMode('Polyline');
  };
  const addPolyLine = () => {
    const viewer = getViewer();
    viewer.annotation.addAnnotation('Polyline', {
      pageNumber: 1,
      vertexPoints: [
        { x: 100, y: 100 },
        { x: 200, y: 150 },
        { x: 300, y: 100 }
      ],
      strokeColor: '#FF0000',
      thickness: 2,
      opacity: 1,
      author: 'Guest',
      subject: 'Polyline Annotation'
    });
  };
  const editPolyLine = () => {
    const viewer = getViewer();
    let polyline = viewer.annotationCollection.find(
      annotation => annotation.subject === 'Polyline Annotation'
    );
    if (polyline) {
      polyline.strokeColor = '#0000FF';
      polyline.thickness = 5;
      polyline.opacity = 0.5;
      polyline.subject = 'Edited Polyline';
      polyline.vertexPoints = [
        { x: 100, y: 100 },
        { x: 250, y: 200 },
        { x: 400, y: 120 }
      ];
      viewer.annotation.editAnnotation(polyline);
    }
  };
  const deleteAnnotation = () => {
    const viewer = getViewer();
    if (viewer.annotationCollection.length > 0) {
      viewer.annotation.deleteAnnotationById(
        viewer.annotationCollection[viewer.annotationCollection.length - 1].annotationId
      );
    }
  };
  return (
    <div>
      <div
        style={{
          marginBottom: '12px',
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap'
        }}
      >
        <button onClick={togglePolyLine}>
          Toggle PolyLine
        </button>
        <button onClick={addPolyLine}>
          Add Annotation
        </button>
        <button onClick={editPolyLine}>
          Edit Added Annotation
        </button>
        <button onClick={deleteAnnotation}>
          Delete Annotation
        </button>
      </div>
      <PdfViewerComponent
        ref={viewerRef}
        id="container"
        documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
        resourceUrl="https://cdn.syncfusion.com/ej2/30.1.37/dist/ej2-pdfviewer-lib"
        isAnnotationToolbarOpen={true}
        isCommandPanelOpen={true}
        style={{ height: '700px' }}
      >
        <Inject
          services={[
            Toolbar,
            Magnification,
            Navigation,
            Annotation,
            LinkAnnotation,
            BookmarkView,
            ThumbnailView,
            Print,
            TextSelection,
            TextSearch,
            FormFields,
            FormDesigner
          ]}
        />
      </PdfViewerComponent>
    </div>
  );
}
