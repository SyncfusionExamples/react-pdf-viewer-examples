import React, { useRef, useState } from 'react';
import {
  PdfViewerComponent,
  Inject,
  LayerView,
  LinkAnnotation,
  BookmarkView,
  Magnification,
  ThumbnailView,
  Toolbar,
  Navigation,
  TextSearch,
  TextSelection,
  Print,
  Annotation,
  Layer,
  LayerGroup,
  LayerNode,
  LayerPrintState,
  FreeTextSettings
} from '@syncfusion/ej2-react-pdfviewer';

import './App.css';

export default function App() {
  const viewerRef = useRef < PdfViewerComponent > (null);

  const document = window.location.origin + '/layered-document.pdf';
  const resource =
    'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';

  const [layers, setLayers] = useState < LayerNode[] > ([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [selectedNode, setSelectedNode] = useState < LayerNode | undefined > ();
  const [selectedLayer, setSelectedLayer] = useState < Layer | undefined > ();

  const [newName, setNewName] = useState('Demo Notes');
  const [editName, setEditName] = useState('');
  const [editVisible, setEditVisible] = useState(true);
  const [editLocked, setEditLocked] = useState(false);

  const [editPrintState, setEditPrintState] =
    useState < LayerPrintState > (LayerPrintState.AlwaysPrint);

  const [events, setEvents] = useState < string[] > ([]);
  const [status, setStatus] = useState('Load a layered PDF to begin.');

  const module = () => viewerRef.current?.layerViewModule;

  const isLayer = (node: LayerNode): node is Layer =>
    'isVisible' in node;

  const selectLayer = (index: number, collection = layers) => {
    const node = collection[index];
    const layer = node && isLayer(node) ? node : undefined;

    setSelectedIndex(index);
    setSelectedNode(node);
    setSelectedLayer(layer);

    setEditName(node?.name || '');
    setEditVisible(layer?.isVisible ?? true);
    setEditLocked(layer?.isLocked ?? false);
    setEditPrintState(
      layer?.printState ?? LayerPrintState.AlwaysPrint
    );
  };

  const refreshLayers = () => {
    const collection = [...(module()?.layerCollection || [])];

    setLayers(collection);

    if (selectedIndex >= 0 && selectedIndex < collection.length) {
      selectLayer(selectedIndex, collection);
    } else {
      setSelectedIndex(-1);
      setSelectedNode(undefined);
      setSelectedLayer(undefined);
    }

    setStatus(`${collection.length} top-level layer nodes available.`);
  };

  const addLayer = () => {
    if (!selectedNode || !newName.trim()) {
      setStatus('Select a parent and enter a valid name.');
      return;
    }

    module()?.addLayer(
      selectedNode as Layer | LayerGroup,
      newName.trim(),
      true
    );

    refreshLayers();
  };

  const addGroup = () => {
    if (!selectedNode || !newName.trim()) {
      setStatus('Select a parent and enter a valid name.');
      return;
    }

    module()?.addGroup(
      selectedNode as Layer | LayerGroup,
      newName.trim()
    );

    refreshLayers();
  };

  const toggleVisibility = (
    node: LayerNode,
    checked: boolean
  ) => {
    const layer = node as Layer;

    layer.isVisible = checked;
    module()?.edit(layer);

    refreshLayers();
  };

  const applyProperties = () => {
    if (!selectedLayer || !editName.trim()) return;

    selectedLayer.name = editName.trim();
    selectedLayer.isVisible = editVisible;
    selectedLayer.isLocked = editLocked;
    selectedLayer.printState = editPrintState;

    module()?.edit(selectedLayer);

    refreshLayers();
  };

  const moveToTop = () => {
    if (!selectedLayer) return;

    module()?.move(selectedLayer, 0);
    refreshLayers();
  };

  const removeSelected = (removeContent: boolean) => {
    if (!selectedNode) return;

    module()?.remove(selectedNode as Layer, removeContent);

    setSelectedIndex(-1);
    setSelectedNode(undefined);
    setSelectedLayer(undefined);

    refreshLayers();
  };

  const clearLayers = () => {
    if (!window.confirm('Remove all layers from this document?')) {
      return;
    }

    module()?.clear();

    setSelectedIndex(-1);
    setSelectedNode(undefined);
    setSelectedLayer(undefined);

    refreshLayers();
  };

  const addFreeText = () => {
    if (!viewerRef.current || !selectedLayer) return;

    viewerRef.current.annotation.addAnnotation('FreeText', {
      offset: { x: 100, y: 100 },
      width: 230,
      height: 60,
      pageNumber: 0,
      defaultText: 'Layer-based FreeText annotation',
      layer: selectedLayer
    } as FreeTextSettings);

    log('FreeText added to ' + selectedLayer.name);
  };

  const downloadPdf = () => {
    viewerRef.current?.download();
  };

  const log = (message: string) => {
    setEvents(previous => [
      `${new Date().toLocaleTimeString()} | ${message}`,
      ...previous
    ].slice(0, 30));
  };

  const onLayerAdded = (args: any) => {
    log('Added: ' + args.layer?.name);
    refreshLayers();
  };

  const onLayerRemoved = (args: any) => {
    log('Removed: ' + args.layer?.name);
    refreshLayers();
  };

  const onLayerMoved = (args: any) => {
    log(`Moved: ${args.layer?.name} to index ${args.targetIndex}`);
    refreshLayers();
  };

  const onLayerVisibilityChanging = (args: any) => {
    if (args.layer?.isLocked) {
      args.cancel = true;
      log('Visibility blocked for locked layer: ' + args.layer.name);
    }
  };

  const onLayerVisibilityChanged = (args: any) => {
    log(`Visibility: ${args.layer?.name} = ${args.isVisible}`);
    refreshLayers();
  };

  const onLayerPropertyChanged = (args: any) => {
    log('Properties changed: ' + args.layer?.name);
    refreshLayers();
  };

  return (
    <div className="demo">
      <header className="header">
        <h2>PDF Layer Management</h2>
        <p>
          Explore optional content groups, visibility, properties,
          annotations, and print behavior.
        </p>
      </header>

      <main className="layout">
        <aside className="sidebar">

          <section className="card">
            <h3>Document Layers</h3>

            <div className="layer-list">
              {layers.map((item, index) => (
                <div
                  key={index}
                  className={`layer-row ${selectedIndex === index ? 'active' : ''
                    }`}
                  onClick={() => selectLayer(index)}
                >
                  {isLayer(item) ? (
                    <input
                      type="checkbox"
                      checked={item.isVisible}
                      disabled={item.isLocked}
                      onClick={event => event.stopPropagation()}
                      onChange={event =>
                        toggleVisibility(item, event.target.checked)
                      }
                      aria-label="Toggle layer visibility"
                    />
                  ) : (
                    <span>📁</span>
                  )}

                  <span className="layer-name">{item.name}</span>

                  <span className="badge">
                    {isLayer(item) ? 'Layer' : 'Group'}
                  </span>
                </div>
              ))}

              {!layers.length && (
                <div className="hint" style={{ padding: 12 }}>
                  No layers found. Load a PDF containing optional
                  content groups.
                </div>
              )}
            </div>

            <button className="full" onClick={refreshLayers}>
              Refresh Layers
            </button>
          </section>

          <section className="card">
            <h3>Create Layers</h3>

            <div className="field">
              <label>New layer or group name</label>
              <input
                type="text"
                value={newName}
                onChange={event => setNewName(event.target.value)}
                placeholder="Enter a name"
              />
            </div>

            <div className="buttons">
              <button className="primary" onClick={addLayer}>
                + Add Layer
              </button>
              <button onClick={addGroup}>+ Add Group</button>
            </div>

            <p className="hint">
              New items are added under the selected layer or group.
            </p>
          </section>

          <section className="card">
            <h3>Selected Layer Properties</h3>

            <div className="field">
              <label>Layer name</label>
              <input
                type="text"
                value={editName}
                disabled={!selectedNode}
                onChange={event => setEditName(event.target.value)}
              />
            </div>

            <div className="field check">
              <input
                type="checkbox"
                checked={editVisible}
                disabled={!selectedLayer}
                onChange={event =>
                  setEditVisible(event.target.checked)
                }
              />
              <label>Visible</label>
            </div>

            <div className="field check">
              <input
                type="checkbox"
                checked={editLocked}
                disabled={!selectedLayer}
                onChange={event =>
                  setEditLocked(event.target.checked)
                }
              />
              <label>Locked</label>
            </div>

            <div className="field">
              <label>Print behavior</label>
              <select
                value={editPrintState}
                disabled={!selectedLayer}
                onChange={event =>
                  setEditPrintState(
                    event.target.value as LayerPrintState
                  )
                }
              >
                <option value={LayerPrintState.AlwaysPrint}>
                  Always Print
                </option>
                <option value={LayerPrintState.NeverPrint}>
                  Never Print
                </option>
                <option value={LayerPrintState.PrintWhenVisible}>
                  Print When Visible
                </option>
              </select>
            </div>

            <button
              className="primary full"
              disabled={!selectedLayer}
              onClick={applyProperties}
            >
              Apply Properties
            </button>
          </section>

          <section className="card">
            <h3>Layer Operations</h3>

            <div className="buttons">
              <button
                onClick={moveToTop}
                disabled={!selectedLayer}
              >
                Move to Top
              </button>

              <button
                onClick={() => removeSelected(false)}
                disabled={!selectedNode}
              >
                Remove Layer
              </button>

              <button
                className="danger"
                onClick={() => removeSelected(true)}
                disabled={!selectedNode}
              >
                Remove + Content
              </button>

              <button
                className="danger"
                onClick={clearLayers}
                disabled={!layers.length}
              >
                Clear All
              </button>
            </div>
          </section>

          <section className="card">
            <h3>Annotation &amp; Export</h3>

            <button
              className="primary full"
              onClick={addFreeText}
              disabled={!selectedLayer}
            >
              Add FreeText to Selected Layer
            </button>

            <button className="full" onClick={downloadPdf}>
              Download PDF
            </button>
          </section>

          <section className="card">
            <h3>Layer Events</h3>

            <div className="events" aria-live="polite">
              {events.length ? (
                events.map((event, index) => (
                  <div className="event" key={index}>
                    {event}
                  </div>
                ))
              ) : (
                <div>Waiting for layer events...</div>
              )}
            </div>

            <button
              className="full"
              onClick={() => setEvents([])}
            >
              Clear Event Log
            </button>

            <div className="status">{status}</div>
          </section>

        </aside>

        <section className="viewer-card">
          <div className="viewer-heading">
            <strong>PDF Viewer</strong>
            <span>Standalone Mode · Layer Support Enabled</span>
          </div>

          <PdfViewerComponent
            id="pdfViewer"
            ref={viewerRef}
            documentPath={document}
            resourceUrl={resource}
            enableLayerView={true}
            documentLoad={refreshLayers}
            layerAdded={onLayerAdded}
            layerRemoved={onLayerRemoved}
            layerMoved={onLayerMoved}
            layerVisibilityChanging={onLayerVisibilityChanging}
            layerVisibilityChanged={onLayerVisibilityChanged}
            layerPropertyChanged={onLayerPropertyChanged}
            style={{ display: 'block', height: '780px' }}
          >
            <Inject
              services={[
                LayerView,
                LinkAnnotation,
                BookmarkView,
                Magnification,
                ThumbnailView,
                Toolbar,
                Navigation,
                TextSearch,
                TextSelection,
                Print,
                Annotation
              ]}
            />
          </PdfViewerComponent>
        </section>
      </main>
    </div>
  );
}