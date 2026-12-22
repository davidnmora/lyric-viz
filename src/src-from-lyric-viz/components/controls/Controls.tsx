import MultiRangeSlider from "multi-range-slider-react";
import React, { useContext, useState } from "react";
import Select from "@atlaskit/select";
import { useDebouncedCallback } from "use-debounce";

import {
  DeepScatterContext,
  retrieveDomainForAnEncodedAestheticProperty,
  retrieveRangeForAnEncodedAestheticProperty,
} from "../deepscatter/DeepScatterWrapper";

const MultiSelectDropdown = ({
  categoricalEncoding,
  updateCategoricalFilter,
  field,
}: {
  categoricalEncoding: string;
  updateCategoricalFilter: Function;
  field: string;
}) => {
  const [selectedValues, setSelectedValues] = useState([]);
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const { plotRef } = useContext(DeepScatterContext);
  const categoricalOptions = retrieveDomainForAnEncodedAestheticProperty({
    field: categoricalEncoding,
    plot: plotRef.current,
  });

  const colorRange = retrieveRangeForAnEncodedAestheticProperty({
    field: categoricalEncoding,
    plot: plotRef.current,
  });

  const options = categoricalOptions.map((id: any, index) => ({
    label: (
      <div style={{ color: colorRange[index % colorRange.length] }}>{id}</div>
    ),
    value: id,
  }));

  return (
    <>
      <h2>
        <label htmlFor="multi-select">Filter to one or more genres</label>
      </h2>
      <Select
        isMulti
        options={options}
        placeholder="Choose genres"
        value={selectedValues}
        // @ts-ignore
        onChange={(newlySelectedValues: Array<never>) => {
          setSelectedValues(newlySelectedValues);
          updateCategoricalFilter({
            field,
            selectedValues: newlySelectedValues.map(({ value }) => value),
          });
        }}
        menuIsOpen={menuIsOpen}
        onMenuOpen={() => setMenuIsOpen(true)}
        onMenuClose={() => setMenuIsOpen(false)}
      />
    </>
  );
};
export type RangeSliderPropsType = {
  field: string;
  updateRangeFilter: Function;
  lowerBound: number;
  upperBound: number;
};

const MultiRangeSliderComp = ({
  field,
  updateRangeFilter,
  lowerBound,
  upperBound,
}: RangeSliderPropsType) => {
  const [minValue, setMinValue] = useState(lowerBound);
  const [maxValue, setMaxValue] = useState(upperBound);

  const handleMultiRangeSliderInput = (e: any) => {
    setMinValue(e.minValue);
    setMaxValue(e.maxValue);

    updateRangeFilter({ field, min: e.minValue, max: e.maxValue });
  };

  return (
    <>
      <h2>Slide either end to filter between 1958-2022</h2>
      <MultiRangeSlider
        min={lowerBound}
        max={upperBound}
        step={1}
        minValue={minValue}
        maxValue={maxValue}
        onInput={handleMultiRangeSliderInput}
      />
    </>
  );
};

const TextSearch = ({ plotRef }: { plotRef: any }) => {
  const { interactionState, setInteractionState } =
    useContext(DeepScatterContext);
  // const { searchtext } = interactionState;

  const handleChange = (e: any) => {
    const searchtext = e.target.value || "";
    setInteractionState((state: any) => ({ ...state, searchtext }));
  };
  const debouncedHandleChange = useDebouncedCallback(handleChange, 300);
  return (
    <div style={{ paddingTop: 24, paddingBottom: 12 }}>
      <h2>
        <label htmlFor="input">Search the lyrics</label>
      </h2>
      <input
        type="text"
        placeholder={"eg 'never felt this way'"}
        onChange={debouncedHandleChange}
      />
    </div>
  );
};

export const CopyBoundingBox = ({ plotRef }: { plotRef: any }) => (
  <button
    onClick={() => {
      if (plotRef.current) {
        console.log("copied:", plotRef.current?._zoom?.current_corners());
        navigator.clipboard.writeText(
          JSON.stringify(plotRef.current?._zoom?.current_corners())
        );
      }
    }}
  >
    Click me get current bbox
  </button>
);

const Controls = ({
  rangeSliderProps,
  categoricalField,
  categoricalEncoding,
  updateCategoricalFilter,
}: {
  rangeSliderProps: RangeSliderPropsType;
  categoricalField: string;
  categoricalEncoding: string;
  updateCategoricalFilter: Function;
}) => {
  const { initialLoadComplete, plotRef } = useContext(DeepScatterContext);
  if (!initialLoadComplete) return null;

  return (
    <div
      style={{
        position: "fixed",
        zIndex: 400,
        width: 350,
        padding: 24,
      }}
    >
      <CopyBoundingBox plotRef={plotRef} />
      <MultiRangeSliderComp {...rangeSliderProps} />
      <TextSearch plotRef={plotRef} />
      <MultiSelectDropdown
        field={categoricalField}
        categoricalEncoding={categoricalEncoding}
        updateCategoricalFilter={updateCategoricalFilter}
      />
    </div>
  );
};

export default Controls;
