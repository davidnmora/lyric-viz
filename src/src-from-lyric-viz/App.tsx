import React, { useRef } from "react";
import "./index.css";
import Controls from "./components/controls/Controls";
import {
  CATEGORICAL_ENCODING,
  CATEGORICAL_FIELD,
  CONTINUOUS_FIELD,
  CONTINUOUS_LOWER_BOUND,
  CONTINUOUS_UPPER_BOUND,
  deepscatterInitialPrefs,
  onClickDataPoint,
  tooltipHTML,
} from "./the-only-files-that-need-dataset-specific-editing/data-specific-metadata";
// @ts-ignore
import ScatterPlot from "./components/deepscatter/deepscatter-dist-for-ease-of-access-and-edit.js";
import DeepScatterWrapper, {
  generateCategoricalFilter,
  generateRangeFilterObject,
} from "./components/deepscatter/DeepScatterWrapper";
import Scrollytelling from "./scrollytelling/Scrollytelling";
import type { StoryStep } from "./scrollytelling/scrollytelling-utils";
import labels from "./the-only-files-that-need-dataset-specific-editing/lyric-viz-region-labels";

function App() {
  const plotRef = useRef<ScatterPlot>();

  const updatePlotOnStepChange = ({ storyStep }: { storyStep: StoryStep }) => {
    const { zoomTo, prefsUpdate } = storyStep;
    if (plotRef.current && (zoomTo || prefsUpdate)) {
      plotRef.current.plotAPI({
        // TODO: every step should assume that it's applying changes to a blank,
        // default state. Ensure changes from the previous step don't carry over.
        zoom: {
          bbox: zoomTo,
        },
        ...prefsUpdate,
      });
    }
  };

  const updateRangeFilter = ({
    field,
    min,
    max,
  }: {
    field: string;
    min: number;
    max: number;
  }) => {
    plotRef?.current?.plotAPI({
      encoding: { filter: generateRangeFilterObject({ field, min, max }) },
    });
  };

  const rangeSliderProps = {
    field: CONTINUOUS_FIELD,
    updateRangeFilter,
    lowerBound: CONTINUOUS_LOWER_BOUND,
    upperBound: CONTINUOUS_UPPER_BOUND,
  };

  const updateCategoricalFilter = ({
    field,
    selectedValues,
  }: {
    field: string;
    selectedValues: Array<string>;
  }) => {
    plotRef?.current?.plotAPI({
      encoding: {
        filter2: generateCategoricalFilter({
          field,
          selectedValues,
        }),
      },
    });
  };

  return (
    <>
      <div style={{ width: "100%", height: "100%" }}>
        <DeepScatterWrapper
          plotRef={plotRef}
          prefs={deepscatterInitialPrefs}
          tooltipHTML={tooltipHTML}
          onClickDataPoint={onClickDataPoint}
          labels={labels}
        >
          <Controls
            rangeSliderProps={rangeSliderProps}
            categoricalField={CATEGORICAL_FIELD}
            categoricalEncoding={CATEGORICAL_ENCODING}
            updateCategoricalFilter={updateCategoricalFilter}
          />
          <Scrollytelling updatePlotOnStepChange={updatePlotOnStepChange} />
        </DeepScatterWrapper>
      </div>
    </>
  );
}

export default App;
