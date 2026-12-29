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

  const addFormatTextboxFields = () => {
    const viewer = viewerRef.current;

    if (!viewer) {
      return;
    }

    const numberField = {
      name: 'NumberField',
      bounds: { X: 46, Y: 200, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Amount',
      thickness: 1,
      actions: {
        format: {
          script: 'AFNumber_Format(2, 0, 0, 0, "$", true)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', numberField);

    const percentField = {
      name: 'PercentField',
      bounds: { X: 46, Y: 300, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Percentage field',
      thickness: 1,
      actions: {
        format: {
          script: 'AFPercent_Format(2, 0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', percentField);

    const specialField = {
      name: 'SpecialField',
      bounds: { X: 46, Y: 400, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Special format',
      thickness: 1,
      actions: {
        format: {
          script: 'AFSpecial_Format(0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', specialField);

    const maskField = {
      name: 'MaskField',
      bounds: { X: 46, Y: 500, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Mask Field',
      thickness: 1,
      actions: {
        keyPressed: {
          script: 'AFSpecial_KeystrokeEx("AAA-9999")'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', maskField);
  };

  const addFormatDropDownFields = () => {
    const viewer = viewerRef.current;

    if (!viewer) {
      return;
    }

    // Number Format Dropdown
    const numberFormatDropDown = {
      name: 'NumberFormatDropDown',
      bounds: { X: 546, Y: 200, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Number Format',
      thickness: 1,
      options: [
        { itemName: '1', itemValue: '1' },
        { itemName: '11', itemValue: '11' }
      ],
      actions: {
        format: {
          script: 'AFNumber_Format(2, 0, 0, 0, "", true)'
        },
        keyPressed: {
          script: 'AFNumber_Keystroke(2, 0, 0, 0, "", true)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('DropDown', numberFormatDropDown);

    // Percentage Format Dropdown
    const percentageFormatDropDown = {
      name: 'PercentageFormatDropDown',
      bounds: { X: 546, Y: 300, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Percentage Format',
      thickness: 1,
      options: [
        { itemName: '1', itemValue: '1' },
        { itemName: '11', itemValue: '11' }
      ],
      actions: {
        format: {
          script: 'AFPercent_Format(2, 0)'
        },
        keyPressed: {
          script: 'AFPercent_Keystroke(2, 0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('DropDown', percentageFormatDropDown);

    // Special Format Dropdown
    const specialFormatDropDown = {
      name: 'SpecialFormatDropDown',
      bounds: { X: 546, Y: 400, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Special Format',
      thickness: 1,
      options: [
        { itemName: '12345', itemValue: '12345' },
        { itemName: '67890', itemValue: '67890' }
      ],
      actions: {
        format: {
          script: 'AFSpecial_Format(0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('DropDown', specialFormatDropDown);

    // Custom Mask Format Dropdown
    const customMaskDropDown = {
      name: 'CustomMaskDropDown',
      bounds: { X: 546, Y: 500, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Custom Mask Format (AAA-9999)',
      thickness: 1,
      options: [
        { itemName: 'ABC-1234', itemValue: 'ABC-1234' },
        { itemName: 'XYZ-5678', itemValue: 'XYZ-5678' }
      ],
      actions: {
        keyPressed: {
          script: 'AFSpecial_KeystrokeEx("AAA-9999")'
        }
      }
    };

    viewer.formDesignerModule.addFormField('DropDown', customMaskDropDown);
  };
  const addCalculateTextboxFields = () => {
    const viewer = viewerRef.current;

    if (!viewer) {
      return;
    }
    // Add Quantity field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Quantity',
      bounds: { X: 46, Y: 700, Width: 200, Height: 24 },
      tooltip: 'Quantity',
      pageNumber: 1
    });

    // Add Price field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Price',
      bounds: { X: 46, Y: 800, Width: 200, Height: 24 },
      tooltip: 'Price',
      pageNumber: 1
    });

    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Total',
      bounds: { X: 46, Y: 900, Width: 200, Height: 24 },
      pageNumber: 1,
      actions: {
        calculate: { script: 'AFSimple_Calculate("SUM", new Array("Quantity", "Price"))' }
      }
    });

  };
  const addCalculateDropDownFields = () => {
    const viewer = viewerRef.current;

    if (!viewer) {
      return;
    }
    // Add Quantity field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Qty',
      bounds: { X: 546, Y: 700, Width: 200, Height: 24 },
      tooltip: 'Quantity',
      value: '4',
      pageNumber: 1
    });

    // Add Price field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Amount',
      bounds: { X: 546, Y: 800, Width: 200, Height: 24 },
      tooltip: 'Amount',
      value: '12.5',
      pageNumber: 1
    });

    // Add Size dropdown with calculation script
    viewer.formDesignerModule.addFormField('DropDown', {
      name: 'Size',
      bounds: { X: 546, Y: 900, Width: 200, Height: 24 },
      pageNumber: 1,
      options: [
        { itemName: 'Small', itemValue: 'S' },
        { itemName: 'Large', itemValue: 'L' }
      ],
      actions: {
        calculate: {
          script: 'var total = AFMakeNumber(this.getField("Amount").value) * AFMakeNumber(this.getField("Qty").value);\n' +
            'event.value = total > 100 ? "L" : "S";'
        }
      }
    });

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
        <button onClick={addFormatTextboxFields}>
          Add Format Textbox Fields
        </button>
        <button onClick={addFormatDropDownFields}>
          Add Format Dropdown Fields
        </button>
        <button onClick={addCalculateTextboxFields}>
          Add Calculate Textbox Fields
        </button>
        <button onClick={addCalculateDropDownFields}>
          Add Calculate Dropdown Fields
        </button>
      </div>

      <PdfViewerComponent
        ref={viewerRef}
        id="container"
        documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
        resourceUrl="https://cdn.syncfusion.com/ej2/30.1.37/dist/ej2-pdfviewer-lib"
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