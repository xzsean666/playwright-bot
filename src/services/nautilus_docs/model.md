

# Model

The model subpackage defines a rich trading domain model.

The domain model is agnostic of any system design, seeking to represent the logic and state transitions of trading in a generic way. Many system implementations could be built around this domain model.

## Class: AccountBalance

Bases: `object`

AccountBalance(Money total, Money locked, Money free) -> None

Represents an account balance denominated in a particular currency.

*   **Parameters:**
    *   **total** ([_Money_](#nautilus_trader.model.Money)) – The total account balance.
    *   **locked** ([_Money_](#nautilus_trader.model.Money)) – The account balance locked (assigned to pending orders).
    *   **free** ([_Money_](#nautilus_trader.model.Money)) – The account balance free for trading.
*   **Raises:**
    *   **ValueError** – If money currencies are not equal.
    *   **ValueError** – If total - locked != free.

#### copy(self) → [AccountBalance](#nautilus_trader.model.AccountBalance)

Return a copy of this account balance.

*   **Return type:** [AccountBalance](#nautilus_trader.model.AccountBalance)

#### currency

The currency of the account.

*   **Returns:** Currency

#### free

The account balance free for trading.

*   **Returns:** Money

### _static_ from\_dict(dict values) → [AccountBalance](#nautilus_trader.model.AccountBalance)

Return an account balance from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [AccountBalance](#nautilus_trader.model.AccountBalance)

#### locked

The account balance locked (assigned to pending orders).

*   **Returns:** Money

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### total

The total account balance.

*   **Returns:** Money

## Class: AccountId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

AccountId(str value) -> None

Represents a valid account ID.

Must be correctly formatted with two valid strings either side of a hyphen. It is expected an account ID is the name of the issuer with an account number separated by a hyphen.

Example: “IB-D02851908”.

*   **Parameters:** **value** (_str_) – The account ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### WARNING

The issuer and number ID combination must be unique at the firm level.

#### get\_id(self) → str

Return the account ID without issuer name.

*   **Return type:** str

#### get\_issuer(self) → str

Return the account issuer for this ID.

*   **Return type:** str

## Class: Bar

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

Bar(BarType bar\_type, Price open, Price high, Price low, Price close, Quantity volume, uint64\_t ts\_event, uint64\_t ts\_init, bool is\_revision=False) -> None

Represents an aggregated bar.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](#nautilus_trader.model.BarType)) – The bar type for this bar.
    *   **open** ([_Price_](#nautilus_trader.model.Price)) – The bars open price.
    *   **high** ([_Price_](#nautilus_trader.model.Price)) – The bars high price.
    *   **low** ([_Price_](#nautilus_trader.model.Price)) – The bars low price.
    *   **close** ([_Price_](#nautilus_trader.model.Price)) – The bars close price.
    *   **volume** ([_Quantity_](#nautilus_trader.model.Quantity)) – The bars volume.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **is\_revision** (_bool_ _,_ _default False_) – If this bar is a revision of a previous bar with the same ts\_event.
*   **Raises:**
    *   **ValueError** – If high is not >= low.
    *   **ValueError** – If high is not >= close.
    *   **ValueError** – If low is not <= close.

#### bar\_type

BarType

Return the bar type of bar.

*   **Return type:** [BarType](#nautilus_trader.model.BarType)
*   **Type:** Bar.bar\_type

#### close

Price

Return the close price of the bar.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** Bar.close

### _static_ from\_dict(dict values) → [Bar](#nautilus_trader.model.Bar)

Return a bar parsed from the given values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [Bar](#nautilus_trader.model.Bar)

### _static_ from\_pyo3(pyo3\_bar) → [Bar](#nautilus_trader.model.Bar)

Return a legacy Cython bar converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_bar** (_nautilus\_pyo3.Bar_) – The pyo3 Rust bar to convert from.
*   **Return type:** [Bar](#nautilus_trader.model.Bar)

### _static_ from\_pyo3\_list(list pyo3\_bars) → list\[[Bar](#nautilus_trader.model.Bar)\]

Return legacy Cython bars converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_bars** (_list_ \*\[\*_nautilus\_pyo3.Bar_ _\]_) – The pyo3 Rust bars to convert from.
*   **Return type:** list\[[Bar](#nautilus_trader.model.Bar)\]

### _static_ from\_raw(BarType bar\_type, PriceRaw open, PriceRaw high, PriceRaw low, PriceRaw close, uint8\_t price\_prec, QuantityRaw volume, uint8\_t size\_prec, uint64\_t ts\_event, uint64\_t ts\_init) → [Bar](#nautilus_trader.model.Bar)

Create a bar from raw fixed-point values.

#### WARNING

This method is primarily for **internal use**. Most users should use `from_dict()` or other higher-level construction methods instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

### _static_ from\_raw\_arrays\_to\_list(BarType bar\_type, uint8\_t price\_prec, uint8\_t size\_prec, double\[:\] opens, double\[:\] highs, double\[:\] lows, double\[:\] closes, double\[:\] volumes, uint64\_t\[:\] ts\_events, uint64\_t\[:\] ts\_inits) → list\[[Bar](#nautilus_trader.model.Bar)\]

#### high

Price

Return the high price of the bar.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** Bar.high

#### is\_revision

If this bar is a revision for a previous bar with the same ts\_event.

*   **Returns:** bool

#### is\_single\_price(self) → bool

If the OHLC are all equal to a single price.

*   **Return type:** bool

#### low

Price

Return the low price of the bar.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** Bar.low

#### open

Price

Return the open price of the bar.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** Bar.open

### _static_ to\_dict(Bar obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.Bar

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.Bar

### _static_ to\_pyo3\_list(list bars) → list\[nautilus\_pyo3.Bar\]

Return pyo3 Rust bars converted from the given legacy Cython objects.

*   **Parameters:** **bars** (_list_ _\[_[_Bar_](#nautilus_trader.model.Bar) _\]_) – The legacy Cython bars to convert from.
*   **Return type:** list\[nautilus\_pyo3.Bar\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** Bar.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** Bar.ts\_init

#### volume

Quantity

Return the volume of the bar.

*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Type:** Bar.volume

## Class: BarSpecification

Bases: `object`

BarSpecification(int step, BarAggregation aggregation, PriceType price\_type) -> None

Represents a bar aggregation specification that defines how market data should be aggregated into bars (candlesticks).

A bar specification consists of three main components:

*   **Step**: The quantity or interval for aggregation (e.g., 5 for 5-minute bars)
*   **Aggregation**: The method/rule for aggregation (time, tick, volume, value, etc.)
*   **Price Type**: Which price to use for aggregation (BID, ASK, MID, LAST)

Bar specifications are used to define different types of bars:

**Time-based bars**: Aggregate data over fixed time intervals

*   Examples: 1-MINUTE-LAST, 5-MINUTE-MID, 1-HOUR-BID

**Tick-based bars**: Aggregate data after a certain number of ticks

*   Examples: 100-TICK-LAST, 1000-TICK-MID

**Volume-based bars**: Aggregate data after a certain volume threshold

*   Examples: 1000-VOLUME-LAST, 10000-VOLUME-MID

**Value-based bars**: Aggregate data after a certain dollar value threshold

*   Examples: 100000-VALUE-LAST, 1000000-VALUE-MID

**Information-based bars**: Advanced aggregation based on information flow

*   Examples: 1000-VALUE\_IMBALANCE-MID, 500-VALUE\_RUNS-LAST

The specification determines:

*   What triggers bar creation (aggregation method)
*   How often bars are created (step size)
*   Which price level to use for OHLCV calculation (price type)

*   **Parameters:**
    *   **step** (_int_) – The step size for bar aggregation. Must be positive.
        *   For time bars: interval in time units (1=1min, 5=5min, etc.)
        *   For tick bars: number of ticks per bar
        *   For volume/value bars: threshold amount
    *   **aggregation** ([_BarAggregation_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarAggregation)) – The aggregation method (MINUTE, TICK, VOLUME, VALUE, etc.)
    *   **price\_type** (_PriceType_) – The price type to use (BID, ASK, MID, LAST)
*   **Raises:** **ValueError** – If step is not valid or if invalid aggregation/price\_type combinations

#### aggregation

BarAggregation

Return the aggregation for the specification.

*   **Return type:** [BarAggregation](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarAggregation)
*   **Type:** BarSpecification.aggregation

### _static_ check\_information\_aggregated(BarAggregation aggregation)

Check if the given aggregation is an information-based aggregation type.

Information-based aggregation creates bars based on market microstructure patterns and sequential runs of similar market events. These bars capture information flow and market efficiency patterns by detecting sequences of directionally similar price movements or trading activity.

Information-based aggregation types include:

*   `TICK_RUNS`: Bars created when runs of tick price movements occur
*   `VOLUME_RUNS`: Bars created when runs of volume patterns occur
*   `VALUE_RUNS`: Bars created when runs of value patterns occur

Runs are sequences of consecutive events with the same directional property (e.g., consecutive upticks or downticks). This aggregation method is useful for analyzing market microstructure, information flow, and detecting patterns in high-frequency trading activity.

This differs from time-based aggregation (fixed intervals) and threshold-based aggregation (activity levels), focusing instead on sequential patterns and information content of market events.

*   **Parameters:** **aggregation** ([_BarAggregation_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarAggregation)) – The aggregation type to check.
*   **Returns:** True if the aggregation is information-based, else False.
*   **Return type:** bool

### _static_ check\_threshold\_aggregated(BarAggregation aggregation)

Check if the given aggregation is a threshold-based aggregation type.

Threshold-based aggregation creates bars when accumulated market activity reaches predefined thresholds, providing activity-driven sampling rather than time-driven sampling. These bars capture market dynamics based on actual trading patterns and volumes.

Threshold-based aggregation types include:

*   `TICK`: Bars created after N ticks (price changes)
*   `TICK_IMBALANCE`: Bars created when tick imbalance reaches threshold
*   `VOLUME`: Bars created after N units of volume are traded
*   `VOLUME_IMBALANCE`: Bars created when volume imbalance reaches threshold
*   `VALUE`: Bars created after N units of notional value are traded
*   `VALUE_IMBALANCE`: Bars created when value imbalance reaches threshold

This differs from time-based aggregation which creates bars at fixed time intervals, and information-based aggregation which creates bars based on market microstructure patterns and runs.

*   **Parameters:** **aggregation** ([_BarAggregation_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarAggregation)) – The aggregation type to check.
*   **Returns:** True if the aggregation is threshold-based, else False.
*   **Return type:** bool

### _static_ check\_time\_aggregated(BarAggregation aggregation)

Check if the given aggregation is a time-based aggregation type.

Time-based aggregation creates bars at fixed time intervals, where each bar represents market data for a specific time period. These bars are emitted when the time interval expires, regardless of trading activity level.

Time-based aggregation types include:

*   `MILLISECOND`: Bars created every N milliseconds
*   `SECOND`: Bars created every N seconds
*   `MINUTE`: Bars created every N minutes
*   `HOUR`: Bars created every N hours
*   `DAY`: Bars created every N days (calendar days)
*   `WEEK`: Bars created every N weeks (calendar weeks)
*   `MONTH`: Bars created every N months (calendar months)
*   `YEAR`: Bars created every N years (calendar years)

This is distinct from threshold-based aggregation (TICK, VOLUME, VALUE) which creates bars when activity thresholds are reached, and information-based aggregation (RUNS) which creates bars based on market microstructure patterns.

*   **Parameters:** **aggregation** ([_BarAggregation_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarAggregation)) – The aggregation type to check.
*   **Returns:** True if the aggregation is time-based, else False.
*   **Return type:** bool

### _static_ from\_str(str value) → [BarSpecification](#nautilus_trader.model.BarSpecification)

Return a bar specification parsed from the given string.

*   **Parameters:** **value** (_str_) – The bar specification string to parse.
    
*   **Return type:** [BarSpecification](#nautilus_trader.model.BarSpecification)
    
*   **Raises:** **ValueError** – If value is not a valid string.
    

### _static_ from\_timedelta(timedelta duration, PriceType price\_type) → [BarSpecification](#nautilus_trader.model.BarSpecification)

Return a bar specification parsed from the given timedelta and price\_type.

*   **Parameters:**
    
    *   **duration** (_timedelta_) – The bar specification timedelta to parse.
    *   **price\_type** (_PriceType_) – The bar specification price\_type.
*   **Return type:** [BarSpecification](#nautilus_trader.model.BarSpecification)
    
*   **Raises:** **ValueError** – If duration is not rounded step of aggregation.
    

#### get\_interval\_ns(self) → uint64\_t

Return the interval length in nanoseconds for time-based bar specifications.

Converts the bar specification’s time interval to nanoseconds based on its aggregation type and step size. This method is used for time calculations and (TODO: bar alignment).

*   **Returns:** The interval length in nanoseconds.
*   **Return type:** uint64\_t
*   **Raises:** **ValueError** – If the aggregation is not a time-based aggregation.

#### is\_information\_aggregated(self) → bool

Return a value indicating whether the aggregation method is information-driven.

Information-based aggregation creates bars based on market microstructure patterns and sequential runs of similar market events. This aggregation method captures information flow, market efficiency patterns, and the sequential nature of trading activity by detecting directional runs.

Information-based aggregation types supported:

*   `TICK_RUNS`: Bars based on runs of directional tick movements (upticks/downticks)
*   `VOLUME_RUNS`: Bars based on runs of volume patterns and clustering
*   `VALUE_RUNS`: Bars based on runs of notional value patterns

A “run” is a sequence of consecutive market events with the same directional or categorical property. For example, a tick run might be 5 consecutive upticks followed by 3 consecutive downticks.

Information-based bars are ideal for:

*   Market microstructure analysis and information flow studies
*   Detecting patterns in high-frequency trading and market efficiency
*   Analyzing sequential dependencies in market data
*   Capturing information content rather than just time or activity levels
*   Studying market maker behavior and order flow dynamics

This differs from time-based aggregation (fixed time intervals) and threshold-based aggregation (activity levels), focusing instead on the sequential information content and patterns within market events.

*   **Returns:** True if the aggregation method is information-based, else False.
*   **Return type:** bool

#### SEE ALSO

Get timedelta for time-based bars:

```
>>> spec = BarSpecification(30, BarAggregation.SECOND, PriceType.LAST)>>> spec.timedeltadatetime.timedelta(seconds=30)
```

#### is\_threshold\_aggregated(self) → bool

Return a value indicating whether the aggregation method is threshold-based.

Threshold-based aggregation types trigger bar creation when cumulative activity reaches predefined levels, making them ideal for volume and value-driven analysis rather than time-based intervals.

**Threshold-Based Aggregation Types**

Activity threshold types supported:

*   `TICK`: Bars based on tick count thresholds (every N ticks)
*   `VOLUME`: Bars based on volume thresholds (every N units traded)
*   `VALUE`: Bars based on notional value thresholds (every N dollars/currency traded)

Imbalance threshold types supported:

*   `TICK_IMBALANCE`: Bars based on cumulative tick flow imbalances
*   `VOLUME_IMBALANCE`: Bars based on cumulative volume imbalances
*   `VALUE_IMBALANCE`: Bars based on cumulative value flow imbalances

Threshold-based bars are ideal for:

*   Volume and activity-based analysis independent of time
*   Capturing market activity during varying trading intensities
*   Equal-activity sampling for statistical analysis
*   Risk management based on position sizing and exposure levels
*   Algorithmic trading strategies sensitive to market participation

This differs from time-based aggregation (fixed time intervals) and information-based aggregation (information content patterns), focusing instead on measurable activity and participation thresholds.

*   **Returns:** True if the aggregation method is threshold-based, else False.
*   **Return type:** bool

#### SEE ALSO

[`check_threshold_aggregated`](#nautilus_trader.model.BarSpecification.check_threshold_aggregated) : Static method for threshold aggregation checking

[`is_time_aggregated`](#nautilus_trader.model.BarSpecification.is_time_aggregated) : Check for time-based aggregation

[`is_information_aggregated`](#nautilus_trader.model.BarSpecification.is_information_aggregated) : Check for information-based aggregation

#### is\_time\_aggregated(self) → bool

Return a value indicating whether the aggregation method is time-driven.

Time-based aggregation creates bars at fixed time intervals based on calendar or clock time, providing consistent temporal sampling of market data. Each bar covers a specific time period regardless of trading activity level.

Time-based aggregation types supported:

*   `MILLISECOND`: Fixed millisecond intervals (high-frequency sampling)
*   `SECOND`: Fixed second intervals (short-term patterns)
*   `MINUTE`: Fixed minute intervals (most common for retail trading)
*   `HOUR`: Fixed hour intervals (intraday analysis)
*   `DAY`: Fixed daily intervals (daily charts, longer-term analysis)
*   `WEEK`: Fixed weekly intervals (weekly patterns, medium-term trends)
*   `MONTH`: Fixed monthly intervals (long-term analysis, seasonal patterns)
*   `YEAR`: Fixed yearly intervals (annual trends, long-term investment)

Time-based bars are ideal for:

*   Regular time-series analysis and charting
*   Consistent temporal sampling across different market conditions
*   Traditional technical analysis and pattern recognition
*   Comparing market behavior across fixed time periods

This differs from threshold aggregation (volume/tick-based) which creates bars when activity levels are reached, and information aggregation which creates bars based on market microstructure patterns.

*   **Returns:** True if the aggregation method is time-based, else False.
*   **Return type:** bool

#### SEE ALSO

[`is_threshold_aggregated`](#nautilus_trader.model.BarSpecification.is_threshold_aggregated) : Check for threshold-based aggregation

[`is_information_aggregated`](#nautilus_trader.model.BarSpecification.is_information_aggregated) : Check for information-based aggregation

#### price\_type

PriceType

Return the price type for the specification.

*   **Return type:** PriceType
*   **Type:** BarSpecification.price\_type

#### step

int

Return the step size for the specification.

*   **Return type:** int
*   **Type:** BarSpecification.step

#### timedelta

pd.Timedelta

Return the timedelta for the specification.

*   **Return type:** pandas.Timedelta
*   **Raises:** **ValueError** – If aggregation is not a time aggregation, or is\`\`MONTH\`\` (which is ambiguous).
*   **Type:** BarSpecification.timedelta

## Class: BarType

Bases: `object`

BarType(InstrumentId instrument\_id, BarSpecification bar\_spec, AggregationSource aggregation\_source=AggregationSource.EXTERNAL) -> None

Represents a bar type including the instrument ID, bar specification and aggregation source.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The bar type’s instrument ID.
    *   **bar\_spec** ([_BarSpecification_](#nautilus_trader.model.BarSpecification)) – The bar type’s specification.
    *   **aggregation\_source** (_AggregationSource_ _,_ _default EXTERNAL_) – The bar type aggregation source. If `INTERNAL` the DataEngine will subscribe to the necessary ticks and aggregate bars accordingly. Else if `EXTERNAL` then bars will be subscribed to directly from the venue / data provider.

#### aggregation\_source

AggregationSource

Return the aggregation source for the bar type.

*   **Return type:** AggregationSource
*   **Type:** BarType.aggregation\_source

#### composite(self) → [BarType](#nautilus_trader.model.BarType)

### _static_ from\_str(str value) → [BarType](#nautilus_trader.model.BarType)

Return a bar type parsed from the given string.

*   **Parameters:** **value** (_str_) – The bar type string to parse.
*   **Return type:** [BarType](#nautilus_trader.model.BarType)
*   **Raises:** **ValueError** – If value is not a valid string.

#### id\_spec\_key(self) → tuple

Return the instrument ID and bar specification as a tuple key.

Useful as a hashmap key when aggregation source should be ignored, such as for indicator registration where INTERNAL and EXTERNAL bars should trigger the same indicators.

*   **Return type:** tuple\[[InstrumentId](#nautilus_trader.model.InstrumentId), [BarSpecification](#nautilus_trader.model.BarSpecification)\]

#### instrument\_id

InstrumentId

Return the instrument ID for the bar type.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** BarType.instrument\_id

#### is\_composite(self) → bool

Return a value indicating whether the bar type corresponds to BarType::Composite in Rust.

*   **Return type:** bool

#### is\_externally\_aggregated(self) → bool

Return a value indicating whether the bar aggregation source is `EXTERNAL`.

*   **Return type:** bool

#### is\_internally\_aggregated(self) → bool

Return a value indicating whether the bar aggregation source is `INTERNAL`.

*   **Return type:** bool

#### is\_standard(self) → bool

Return a value indicating whether the bar type corresponds to BarType::Standard in Rust.

*   **Return type:** bool

### _static_ new\_composite(InstrumentId instrument\_id, BarSpecification bar\_spec, AggregationSource aggregation\_source, int composite\_step, BarAggregation composite\_aggregation, AggregationSource composite\_aggregation\_source) → [BarType](#nautilus_trader.model.BarType)

#### spec

BarSpecification

Return the specification for the bar type.

*   **Return type:** [BarSpecification](#nautilus_trader.model.BarSpecification)
*   **Type:** BarType.spec

#### standard(self) → [BarType](#nautilus_trader.model.BarType)

## Class: BookLevel

Bases: `object`

Represents an order book price level.

A price level on one side of the order book with one or more individual orders.

This class is read-only and cannot be initialized from Python.

*   **Parameters:**
    *   **price** ([_Price_](#nautilus_trader.model.Price)) – The price for the level.
    *   **orders** (_list_ _\[_[_BookOrder_](#nautilus_trader.model.BookOrder) _\]_) – The orders for the level.
*   **Raises:** **ValueError** – If orders is empty.

#### exposure(self) → double

Return the exposure at this level (price \* volume).

*   **Return type:** double

#### orders(self) → list

Return the orders for the level.

*   **Return type:** list\[[BookOrder](#nautilus_trader.model.BookOrder)\]

#### price

Price

Return the price for the level.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** BookLevel.price

#### side

OrderSide

Return the side for the level.

*   **Return type:** OrderSide
*   **Type:** BookLevel.side

#### size(self) → double

Return the size at this level.

*   **Return type:** double

## Class: BookOrder

Bases: `object`

BookOrder(OrderSide side, Price price, Quantity size, uint64\_t order\_id) -> None

Represents an order in a book.

*   **Parameters:**
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **price** ([_Price_](#nautilus_trader.model.Price)) – The order price.
    *   **size** ([_Quantity_](#nautilus_trader.model.Quantity)) – The order size.
    *   **order\_id** (_uint64\_t_) – The order ID.

#### exposure(self) → double

Return the total exposure for this order (price \* size).

*   **Return type:** double

### _static_ from\_dict(dict values) → [BookOrder](#nautilus_trader.model.BookOrder)

Return an order from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [BookOrder](#nautilus_trader.model.BookOrder)

### _static_ from\_raw(OrderSide side, PriceRaw price\_raw, uint8\_t price\_prec, QuantityRaw size\_raw, uint8\_t size\_prec, uint64\_t order\_id) → [BookOrder](#nautilus_trader.model.BookOrder)

Return a book order from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use other higher-level construction methods instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **price\_raw** (_int_) – The order raw price (as a scaled fixed-point integer).
    *   **price\_prec** (_uint8\_t_) – The order price precision.
    *   **size\_raw** (_int_) – The order raw size (as a scaled fixed-point integer).
    *   **size\_prec** (_uint8\_t_) – The order size precision.
    *   **order\_id** (_uint64\_t_) – The order ID.
*   **Return type:** [BookOrder](#nautilus_trader.model.BookOrder)

#### order\_id

uint64\_t

Return the book orders side.

*   **Return type:** uint64\_t
*   **Type:** BookOrder.order\_id

#### price

Price

Return the book orders price.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** BookOrder.price

#### side

OrderSide

Return the book orders side.

*   **Return type:** OrderSide
*   **Type:** BookOrder.side

#### signed\_size(self) → double

Return the signed size of the order (negative for `SELL`).

*   **Return type:** double

#### size

Quantity

Return the book orders size.

*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Type:** BookOrder.size

### _static_ to\_dict(BookOrder obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: ClientId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

ClientId(str value) -> None

Represents a system client ID.

*   **Parameters:** **value** (_str_) – The client ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique at the trader level.

## Class: ClientOrderId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

ClientOrderId(str value) -> None

Represents a valid client order ID (assigned by the Nautilus system).

*   **Parameters:** **value** (_str_) – The client order ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique at the firm level.

## Class: ComponentId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

ComponentId(str value) -> None

Represents a valid component ID.

*   **Parameters:** **value** (_str_) – The component ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique at the trader level.

## Class: Currency

Bases: `object`

Currency(str code, uint8\_t precision, uint16\_t iso4217, str name, CurrencyType currency\_type) -> None

Represents a medium of exchange in a specified denomination with a fixed decimal precision.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:**
    *   **code** (_str_) – The currency code.
    *   **precision** (_uint8\_t_) – The currency decimal precision.
    *   **iso4217** (_uint16_) – The currency ISO 4217 code.
    *   **name** (_str_) – The currency name.
    *   **currency\_type** (_CurrencyType_) – The currency type.
*   **Raises:**
    *   **ValueError** – If code is not a valid string.
    *   **OverflowError** – If precision is negative (< 0).
    *   **ValueError** – If precision greater than 16.
    *   **ValueError** – If name is not a valid string.

#### code

str

Return the currency code.

*   **Return type:** str
*   **Type:** Currency.code

#### currency\_type

CurrencyType

Return the currency type.

*   **Return type:** CurrencyType
*   **Type:** Currency.currency\_type

### _static_ from\_internal\_map(str code)

Return the currency with the given code from the built-in internal map (if found).

*   **Parameters:** **code** (_str_) – The code of the currency.
*   **Return type:** Currency or `None`

### _static_ from\_str(str code, bool strict=False)

Parse a currency from the given string (if found).

*   **Parameters:**
    *   **code** (_str_) – The code of the currency.
    *   **strict** (_bool_ _,_ _default False_) – If not strict mode then an unknown currency will very likely be a Cryptocurrency, so for robustness will then return a new Currency object using the given code with a default precision of 8.
*   **Return type:** Currency or `None`

### _static_ is\_crypto(str code)

Return whether a currency with the given code is `CRYPTO`.

*   **Parameters:** **code** (_str_) – The code of the currency.
*   **Returns:** True if `CRYPTO`, else False.
*   **Return type:** bool
*   **Raises:** **ValueError** – If code is not a valid string.

### _static_ is\_fiat(str code)

Return whether a currency with the given code is `FIAT`.

*   **Parameters:** **code** (_str_) – The code of the currency.
*   **Returns:** True if `FIAT`, else False.
*   **Return type:** bool
*   **Raises:** **ValueError** – If code is not a valid string.

#### iso4217

int

Return the currency ISO 4217 code.

*   **Return type:** str
*   **Type:** Currency.iso4217

#### name

str

Return the currency name.

*   **Return type:** str
*   **Type:** Currency.name

#### precision

int

Return the currency decimal precision.

*   **Return type:** uint8
*   **Type:** Currency.precision

### _static_ register(Currency currency, bool overwrite=False)

Register the given currency.

Will override the internal currency map.

*   **Parameters:**
    *   **currency** ([_Currency_](#nautilus_trader.model.Currency)) – The currency to register
    *   **overwrite** (_bool_) – If the currency in the internal currency map should be overwritten.

## Class: CustomData

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

CustomData(DataType data\_type, Data data) -> None

Provides a wrapper for custom data which includes data type information.

*   **Parameters:**
    *   **data\_type** ([_DataType_](#nautilus_trader.model.DataType)) – The data type.
    *   **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data object to wrap.

#### data

The data.

*   **Returns:** Data

#### data\_type

The data type.

*   **Returns:** DataType

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** CustomData.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** CustomData.ts\_init

## Class: DataType

Bases: `object`

DataType(type type, dict metadata=None) -> None

Represents a data type including metadata.

*   **Parameters:**
    *   **type** (_type_) – The Data type of the data.
    *   **metadata** (_dict_) – The data types metadata.
*   **Raises:**
    *   **ValueError** – If type is not either a subclass of Data or meets the Data contract.
    *   **TypeError** – If metadata contains a key or value which is not hashable.

#### WARNING

This class may be used as a key in hash maps throughout the system, thus the key and value contents of metadata must themselves be hashable.

#### metadata

The data types metadata.

*   **Returns:** dict\[str, object\]

#### topic

The data types topic string.

*   **Returns:** str

#### type

The Data type of the data.

*   **Returns:** type

## Class: ExecAlgorithmId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

ExecAlgorithmId(str value) -> None

Represents a valid execution algorithm ID.

*   **Parameters:** **value** (_str_) – The execution algorithm ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

## Class: FundingRateUpdate

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

FundingRateUpdate(InstrumentId instrument\_id, rate, uint64\_t ts\_event, uint64\_t ts\_init, next\_funding\_ns=None) -> None

Represents a funding rate update for a perpetual swap instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the funding rate.
    *   **rate** (_Decimal_) – The current funding rate.
    *   **next\_funding\_ns** (_int_ _,_ _optional_) – UNIX timestamp (nanoseconds) of the next funding payment (if available).
    *   **ts\_event** (_int_) – UNIX timestamp (nanoseconds) when the update occurred.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the data object was initialized.

### _static_ from\_dict(dict values) → [FundingRateUpdate](#nautilus_trader.model.FundingRateUpdate)

Return a funding rate update from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [FundingRateUpdate](#nautilus_trader.model.FundingRateUpdate)

### _static_ from\_pyo3(pyo3\_funding\_rate) → [FundingRateUpdate](#nautilus_trader.model.FundingRateUpdate)

Return a legacy Cython funding rate update converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_funding\_rate** (_nautilus\_pyo3.FundingRateUpdate_) – The pyo3 Rust funding rate update to convert from.
*   **Return type:** [FundingRateUpdate](#nautilus_trader.model.FundingRateUpdate)

### _static_ from\_pyo3\_list(list pyo3\_funding\_rates) → list\[[FundingRateUpdate](#nautilus_trader.model.FundingRateUpdate)\]

Return legacy Cython funding rate updates converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_funding\_rates** (_list_ \*\[\*_nautilus\_pyo3.FundingRateUpdate_ _\]_) – The pyo3 Rust funding rate updates to convert from.
*   **Return type:** list\[[FundingRateUpdate](#nautilus_trader.model.FundingRateUpdate)\]

#### instrument\_id

The instrument ID for the funding rate.

*   **Returns:** InstrumentId

#### next\_funding\_ns

UNIX timestamp (nanoseconds) of the next funding payment (if available, otherwise zero).

*   **Returns:** int or `None`

#### rate

The current funding rate.

*   **Returns:** Decimal

### _static_ to\_dict(FundingRateUpdate obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** FundingRateUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** FundingRateUpdate.ts\_init

## Class: InstrumentClose

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

InstrumentClose(InstrumentId instrument\_id, Price close\_price, InstrumentCloseType close\_type, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents an instrument close at a venue.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID.
    *   **close\_price** ([_Price_](#nautilus_trader.model.Price)) – The closing price for the instrument.
    *   **close\_type** (_InstrumentCloseType_) – The type of closing price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the close price event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### close\_price

The instrument close price.

*   **Returns:** Price

#### close\_type

The instrument close type.

*   **Returns:** InstrumentCloseType

### _static_ from\_dict(dict values) → [InstrumentClose](#nautilus_trader.model.InstrumentClose)

Return an instrument close price event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [InstrumentClose](#nautilus_trader.model.InstrumentClose)

### _static_ from\_pyo3(pyo3\_close) → [InstrumentClose](#nautilus_trader.model.InstrumentClose)

Return a legacy Cython instrument close converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_close** (_nautilus\_pyo3InstrumentClose._) – The pyo3 Rust instrument close to convert from.
*   **Return type:** [InstrumentClose](#nautilus_trader.model.InstrumentClose)

### _static_ from\_pyo3\_list(list pyo3\_closes) → list\[[InstrumentClose](#nautilus_trader.model.InstrumentClose)\]

Return legacy Cython instrument closes converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_closes** (_list_ \*\[\*_nautilus\_pyo3.InstrumentClose_ _\]_) – The pyo3 Rust instrument closes to convert from.
*   **Return type:** list\[[InstrumentClose](#nautilus_trader.model.InstrumentClose)\]

#### instrument\_id

The event instrument ID.

*   **Returns:** InstrumentId

### _static_ to\_dict(InstrumentClose obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.InstrumentClose

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.InstrumentClose

### _static_ to\_pyo3\_list(list closes) → list\[nautilus\_pyo3.InstrumentClose\]

Return pyo3 Rust index prices converted from the given legacy Cython objects.

*   **Parameters:** **closes** (_list_ _\[_[_InstrumentClose_](#nautilus_trader.model.InstrumentClose) _\]_) – The legacy Cython Rust instrument closes to convert from.
*   **Return type:** list\[nautilus\_pyo3.InstrumentClose\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the instance was created.

*   **Returns:** uint64\_t

## Class: InstrumentId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

InstrumentId(Symbol symbol, Venue venue) -> None

Represents a valid instrument ID.

The symbol and venue combination should uniquely identify the instrument.

*   **Parameters:**
    *   **symbol** ([_Symbol_](#nautilus_trader.model.Symbol)) – The instruments ticker symbol.
    *   **venue** ([_Venue_](#nautilus_trader.model.Venue)) – The instruments trading venue.

### _static_ from\_pyo3(pyo3\_instrument\_id) → [InstrumentId](#nautilus_trader.model.InstrumentId)

Return an instrument ID from the given PyO3 instance.

*   **Parameters:** **value** (_nautilus\_pyo3.InstrumentId_) – The PyO3 instrument ID instance.
*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)

### _static_ from\_str(str value: str) → [InstrumentId](#nautilus_trader.model.InstrumentId)

Return an instrument ID parsed from the given string value. Must be correctly formatted including symbol and venue components either side of a single period.

Examples: ‘AUD/USD.IDEALPRO’, ‘BTCUSDT.BINANCE’

*   **Parameters:** **value** (_str_) – The instrument ID string value to parse.
*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Raises:** **ValueError** – If value is not a valid instrument ID string.

#### is\_synthetic(self) → bool

Return whether the instrument ID is a synthetic instrument (with venue of ‘SYNTH’).

*   **Return type:** bool

#### symbol

Symbol

Returns the instrument ticker symbol.

*   **Return type:** [Symbol](#nautilus_trader.model.Symbol)
*   **Type:** InstrumentId.symbol

#### to\_pyo3(self)

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.InstrumentId

#### venue

Venue

Returns the instrument trading venue.

*   **Return type:** [Venue](#nautilus_trader.model.Venue)
*   **Type:** InstrumentId.venue

## Class: InstrumentStatus

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

InstrumentStatus(InstrumentId instrument\_id, MarketStatusAction action, uint64\_t ts\_event, uint64\_t ts\_init, str reason=None, str trading\_event=None, bool is\_trading: bool | None = None, bool is\_quoting: bool | None = None, bool is\_short\_sell\_restricted: bool | None = None) -> None

Represents an event that indicates a change in an instrument market status.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the status change.
    *   **action** (_MarketStatusAction_) – The instrument market status action.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the status event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reason** (_str_ _,_ _optional_) – Additional details about the cause of the status change.
    *   **trading\_event** (_str_ _,_ _optional_) – Further information about the status change (if provided).
    *   **is\_trading** (_bool_ _,_ _optional_) – The state of trading in the instrument.
    *   **is\_quoting** (_bool_ _,_ _optional_) – The state of quoting in the instrument.
    *   **is\_short\_sell\_restricted** (_bool_ _,_ _optional_) – The state of short sell restrictions for the instrument (if applicable).

#### action

The instrument market status action.

*   **Returns:** MarketStatusAction

### _static_ from\_dict(dict values) → [InstrumentStatus](#nautilus_trader.model.InstrumentStatus)

Return an instrument status update from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [InstrumentStatus](#nautilus_trader.model.InstrumentStatus)

### _static_ from\_pyo3(pyo3\_status) → [InstrumentStatus](#nautilus_trader.model.InstrumentStatus)

Return a legacy Cython quote tick converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_status** (_nautilus\_pyo3.InstrumentStatus_) – The pyo3 Rust instrument status to convert from.
*   **Return type:** [InstrumentStatus](#nautilus_trader.model.InstrumentStatus)

### _static_ from\_pyo3\_list(list pyo3\_status\_list) → list\[[QuoteTick](#nautilus_trader.model.QuoteTick)\]

Return legacy Cython instrument status converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_status\_list** (_list_ \*\[\*_nautilus\_pyo3.InstrumentStatus_ _\]_) – The pyo3 Rust instrument status list to convert from.
*   **Return type:** list\[[InstrumentStatus](#nautilus_trader.model.InstrumentStatus)\]

#### instrument\_id

The instrument ID.

*   **Returns:** InstrumentId

#### is\_quoting

bool | None

Return the state of quoting in the instrument (if known).

*   **Return type:** bool or `None`
*   **Type:** InstrumentStatus.is\_quoting

#### is\_short\_sell\_restricted

bool | None

Return the state of short sell restrictions for the instrument (if known and applicable).

*   **Return type:** bool or `None`
*   **Type:** InstrumentStatus.is\_short\_sell\_restricted

#### is\_trading

bool | None

Return the state of trading in the instrument (if known).

*   **Return type:** bool or `None`
*   **Type:** InstrumentStatus.is\_trading

#### reason

Additional details about the cause of the status change.

*   **Returns:** str or `None`

### _static_ to\_dict(InstrumentStatus obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.InstrumentStatus

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.InstrumentStatus

#### trading\_event

Further information about the status change (if provided).

*   **Returns:** str or `None`

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the instance was created.

*   **Returns:** uint64\_t

## Class: MarginBalance

Bases: `object`

MarginBalance(Money initial, Money maintenance, InstrumentId instrument\_id=None) -> None

Represents a margin balance optionally associated with a particular instrument.

*   **Parameters:**
    *   **initial** ([_Money_](#nautilus_trader.model.Money)) – The initial (order) margin requirement for the instrument.
    *   **maintenance** ([_Money_](#nautilus_trader.model.Money)) – The maintenance (position) margin requirement for the instrument.
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId) _,_ _optional_) – The instrument ID associated with the margin.
*   **Raises:**
    *   **ValueError** – If margin\_init currency does not equal currency.
    *   **ValueError** – If margin\_maint currency does not equal currency.
    *   **ValueError** – If any margin is negative (< 0).

#### copy(self) → [MarginBalance](#nautilus_trader.model.MarginBalance)

Return a copy of this margin balance.

*   **Return type:** [MarginBalance](#nautilus_trader.model.MarginBalance)

#### currency

The currency of the margin.

*   **Returns:** Currency

### _static_ from\_dict(dict values) → [MarginBalance](#nautilus_trader.model.MarginBalance)

Return a margin balance from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** MarginAccountBalance

#### initial

The initial margin requirement.

*   **Returns:** Money

#### instrument\_id

The instrument ID associated with the margin.

*   **Returns:** InstrumentId or `None`

#### maintenance

The maintenance margin requirement.

*   **Returns:** Money

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: MarkPriceUpdate

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

MarkPriceUpdate(InstrumentId instrument\_id, Price value, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a mark price update.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the mark price.
    *   **value** ([_Price_](#nautilus_trader.model.Price)) – The mark price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the update occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.

### _static_ from\_dict(dict values) → [MarkPriceUpdate](#nautilus_trader.model.MarkPriceUpdate)

Return a mark price from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [MarkPriceUpdate](#nautilus_trader.model.MarkPriceUpdate)

### _static_ from\_pyo3(pyo3\_mark\_price) → [MarkPriceUpdate](#nautilus_trader.model.MarkPriceUpdate)

Return a legacy Cython mark price converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_trade** (_nautilus\_pyo3.MarkPriceUpdate_) – The pyo3 Rust mark price to convert from.
*   **Return type:** [MarkPriceUpdate](#nautilus_trader.model.MarkPriceUpdate)

### _static_ from\_pyo3\_list(list pyo3\_mark\_prices) → list\[[MarkPriceUpdate](#nautilus_trader.model.MarkPriceUpdate)\]

Return legacy Cython trades converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_mark\_prices** (_list_ \*\[\*_nautilus\_pyo3.MarkPriceUpdate_ _\]_) – The pyo3 Rust mark prices to convert from.
*   **Return type:** list\[[MarkPriceUpdate](#nautilus_trader.model.MarkPriceUpdate)\]

#### instrument\_id

InstrumentId

Return the instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** MarkPriceUpdate.instrument\_id

### _static_ to\_dict(MarkPriceUpdate obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.MarkPriceUpdate

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.MarkPriceUpdate

### _static_ to\_pyo3\_list(list mark\_prices) → list\[nautilus\_pyo3.MarkPriceUpdate\]

Return pyo3 Rust mark prices converted from the given legacy Cython objects.

*   **Parameters:** **mark\_prices** (_list_ _\[_[_MarkPriceUpdate_](#nautilus_trader.model.MarkPriceUpdate) _\]_) – The legacy Cython Rust mark prices to convert from.
*   **Return type:** list\[nautilus\_pyo3.MarkPriceUpdate\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** MarkPriceUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** MarkPriceUpdate.ts\_init

#### value

Price

The mark price.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** MarkPriceUpdate.value

## Class: Money

Bases: `object`

Money(value, Currency currency) -> None

Represents an amount of money in a specified currency denomination.

*   `MONEY_MAX` = 17\_014\_118\_346\_046
*   `MONEY_MIN` = -17\_014\_118\_346\_046

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _string_ _or_ _Decimal_) – The amount of money in the currency denomination.
    *   **currency** ([_Currency_](#nautilus_trader.model.Currency)) – The currency of the money.
*   **Raises:**
    *   **ValueError** – If value is greater than 17\_014\_118\_346\_046.
    *   **ValueError** – If value is less than -17\_014\_118\_346\_046.

#### as\_decimal(self)

Return the value as a built-in Decimal.

*   **Return type:** Decimal

#### as\_double(self) → double

Return the value as a double.

*   **Return type:** double

#### currency

Currency

Return the currency for the money.

*   **Return type:** [Currency](#nautilus_trader.model.Currency)
*   **Type:** Money.currency

### _static_ from\_decimal(amount: decimal.Decimal, Currency currency) → [Money](#nautilus_trader.model.Money)

Return money from the given Decimal amount and currency.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:**
    *   **amount** (_Decimal_) – The Decimal amount for the money.
    *   **currency** ([_Currency_](#nautilus_trader.model.Currency)) – The currency of the money.
*   **Return type:** [Money](#nautilus_trader.model.Money)
*   **Raises:**
    *   **ValueError** – If inferred currency precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[MONEY\_RAW\_MIN, MONEY\_RAW\_MAX\].
    *   **OverflowError** – If inferred currency precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

### _static_ from\_raw(int raw: int, Currency currency) → [Money](#nautilus_trader.model.Money)

Return money from the given raw fixed-point integer and currency.

*   **Parameters:**
    *   **raw** (_int_) – The raw fixed-point money amount.
    *   **currency** ([_Currency_](#nautilus_trader.model.Currency)) – The currency of the money.
*   **Return type:** [Money](#nautilus_trader.model.Money)

#### WARNING

Small raw values can produce a zero money amount depending on the precision of the currency.

### _static_ from\_str(str value) → [Money](#nautilus_trader.model.Money)

Return money parsed from the given string.

Must be correctly formatted with a value and currency separated by a whitespace delimiter.

Example: “1000000.00 USD”.

*   **Parameters:** **value** (_str_) – The value to parse.
*   **Return type:** [Money](#nautilus_trader.model.Money)
*   **Raises:**
    *   **ValueError** – If inferred currency precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[MONEY\_RAW\_MIN, MONEY\_RAW\_MAX\].
    *   **OverflowError** – If inferred currency precision is negative (< 0).

#### raw

MoneyRaw

Return the raw memory representation of the money amount.

*   **Return type:** int
*   **Type:** Money.raw

#### to\_formatted\_str(self) → str

Return the formatted string representation of the money.

*   **Return type:** str

## Class: OrderBook

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBook(InstrumentId instrument\_id, BookType book\_type) -> None

Provides an order book which can handle L1/L2/L3 granularity data.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the order book.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.

#### add(self, BookOrder order, uint64\_t ts\_event, uint8\_t flags=0, uint64\_t sequence=0) → void

Add the given order to the book.

*   **Parameters:**
    *   **order** ([_BookOrder_](#nautilus_trader.model.BookOrder)) – The order to add.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the book event occurred.
    *   **flags** (_uint8\_t_ _,_ _default 0_) – The record flags bit field, indicating event end and data information.
    *   **sequence** (_uint64\_t_ _,_ _default 0_) – The unique sequence number for the update. If default 0 then will increment the sequence.
*   **Raises:** **RuntimeError** – If the book type is L1\_MBP.

#### apply(self, Data data) → void

Apply the given data to the order book.

*   **Parameters:** **delta** ([_OrderBookDelta_](#nautilus_trader.model.OrderBookDelta) _,_ [_OrderBookDeltas_](#nautilus_trader.model.OrderBookDeltas)) – The data to apply.

#### apply\_delta(self, OrderBookDelta delta) → void

Apply the order book delta.

*   **Parameters:** **delta** ([_OrderBookDelta_](#nautilus_trader.model.OrderBookDelta)) – The delta to apply.
*   **Raises:** **ValueError** – If delta.book\_type is not equal to self.type.

#### apply\_deltas(self, OrderBookDeltas deltas) → void

Apply the bulk deltas to the order book.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](#nautilus_trader.model.OrderBookDeltas)) – The deltas to apply.

#### apply\_depth(self, OrderBookDepth10 depth) → void

Apply the depth update to the order book.

*   **Parameters:** **depth** ([_OrderBookDepth10_](#nautilus_trader.model.OrderBookDepth10)) – The depth update to apply.

#### asks(self) → list

Return the bid levels for the order book.

*   **Returns:** Sorted in ascending order of price.
*   **Return type:** list\[[BookLevel](#nautilus_trader.model.BookLevel)\]

#### best\_ask\_price(self)

Return the best ask price in the book (if no asks then returns `None`).

*   **Return type:** double

#### best\_ask\_size(self)

Return the best ask size in the book (if no asks then returns `None`).

*   **Return type:** double or `None`

#### best\_bid\_price(self)

Return the best bid price in the book (if no bids then returns `None`).

*   **Return type:** double

#### best\_bid\_size(self)

Return the best bid size in the book (if no bids then returns `None`).

*   **Return type:** double

#### bids(self) → list

Return the bid levels for the order book.

*   **Returns:** Sorted in descending order of price.
*   **Return type:** list\[[BookLevel](#nautilus_trader.model.BookLevel)\]

#### book\_type

BookType

Return the order book type.

*   **Return type:** BookType
*   **Type:** OrderBook.book\_type

#### check\_integrity(self) → void

Check book integrity.

For all order books:

*   The bid side price should not be greater than the ask side price.

*   **Raises:** **RuntimeError** – If book integrity check fails.

#### clear(self, uint64\_t ts\_event, uint64\_t sequence=0) → void

Clear the entire order book.

#### clear\_asks(self, uint64\_t ts\_event, uint64\_t sequence=0) → void

Clear the asks from the order book.

#### clear\_bids(self, uint64\_t ts\_event, uint64\_t sequence=0) → void

Clear the bids from the order book.

#### delete(self, BookOrder order, uint64\_t ts\_event, uint8\_t flags=0, uint64\_t sequence=0) → void

Cancel the given order in the book.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to delete.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the book event occurred.
    *   **flags** (_uint8\_t_ _,_ _default 0_) – The record flags bit field, indicating event end and data information.
    *   **sequence** (_uint64\_t_ _,_ _default 0_) – The unique sequence number for the update. If default 0 then will increment the sequence.

#### get\_all\_crossed\_levels(self, OrderSide order\_side, Price price, uint8\_t size\_prec) → list

Return all price levels that would be crossed by an order at the given price.

Unlike simulate\_fills, this returns ALL crossed levels regardless of order quantity. Used when liquidity consumption tracking needs visibility into all available levels.

*   **Parameters:**
    *   **order\_side** (_OrderSide_) – The order side (BUY or SELL).
    *   **price** ([_Price_](#nautilus_trader.model.Price)) – The limit price to check against.
    *   **size\_prec** (_uint8\_t_) – The size precision for the quantities.
*   **Return type:** list\[([Price](#nautilus_trader.model.Price), [Quantity](#nautilus_trader.model.Quantity))\]

#### get\_avg\_px\_for\_quantity(self, Quantity quantity, OrderSide order\_side) → double

Return the average price expected for the given quantity based on the current state of the order book.

*   **Parameters:**
    *   **quantity** ([_Quantity_](#nautilus_trader.model.Quantity)) – The quantity for the calculation.
    *   **order\_side** (_OrderSide_) – The order side for the calculation.
*   **Return type:** double
*   **Raises:** **ValueError** – If order\_side is equal to `NO_ORDER_SIDE`

#### WARNING

If no average price can be calculated then will return 0.0 (zero).

#### get\_quantity\_for\_price(self, Price price, OrderSide order\_side) → double

Return the current total quantity for the given price based on the current state of the order book.

*   **Parameters:**
    *   **price** ([_Price_](#nautilus_trader.model.Price)) – The quantity for the calculation.
    *   **order\_side** (_OrderSide_) – The order side for the calculation.
*   **Return type:** double
*   **Raises:** **ValueError** – If order\_side is equal to `NO_ORDER_SIDE`

#### instrument\_id

InstrumentId

Return the books instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** OrderBook.instrument\_id

#### midpoint(self)

Return the mid point (if no market exists then returns `None`).

*   **Return type:** double or `None`

#### pprint(self, int num\_levels=3) → str

Return a string representation of the order book in a human-readable table format.

*   **Parameters:** **num\_levels** (_int_) – The number of levels to include.
*   **Return type:** str

#### reset(self) → void

Reset the order book (clear all stateful values).

#### sequence

int

Return the last sequence number for the book.

*   **Return type:** int
*   **Type:** OrderBook.sequence

#### simulate\_fills(self, Order order, uint8\_t price\_prec, uint8\_t size\_prec, bool is\_aggressive) → list

Simulate filling the book with the given order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to simulate fills for.
    *   **price\_prec** (_uint8\_t_) – The price precision for the fills.
    *   **size\_prec** (_uint8\_t_) – The size precision for the fills (based on the instrument definition).
    *   **is\_aggressive** (_bool_) – If the order is an aggressive liquidity taking order.

#### spread(self)

Return the top-of-book spread (if no bids or asks then returns `None`).

*   **Return type:** double or `None`

#### to\_quote\_tick(self) → [QuoteTick](#nautilus_trader.model.QuoteTick)

Return a QuoteTick created from the top of book levels.

Returns `None` when the top-of-book bid or ask is missing or invalid (zero size).

*   **Return type:** QuoteTick or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBook.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBook.ts\_init

#### ts\_last

int

Return the UNIX timestamp (nanoseconds) when the order book was last updated.

*   **Return type:** int
*   **Type:** OrderBook.ts\_last

#### update(self, BookOrder order, uint64\_t ts\_event, uint8\_t flags=0, uint64\_t sequence=0) → void

Update the given order in the book.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the book event occurred.
    *   **flags** (_uint8\_t_ _,_ _default 0_) – The record flags bit field, indicating event end and data information.
    *   **sequence** (_uint64\_t_ _,_ _default 0_) – The unique sequence number for the update. If default 0 then will increment the sequence.

#### update\_count

int

Return the books update count.

*   **Return type:** int
*   **Type:** OrderBook.update\_count

#### update\_quote\_tick(self, QuoteTick tick) → void

Update the order book with the given quote tick.

This operation is only valid for `L1_MBP` books maintaining a top level.

*   **Parameters:** **tick** ([_QuoteTick_](#nautilus_trader.model.QuoteTick)) – The quote tick to update with.
*   **Raises:** **RuntimeError** – If book\_type is not `L1_MBP`.

#### update\_trade\_tick(self, TradeTick tick) → void

Update the order book with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](#nautilus_trader.model.TradeTick)) – The trade tick to update with.
*   **Raises:** **RuntimeError** – If book\_type is not `L1_MBP`.

## Class: OrderBookDelta

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBookDelta(InstrumentId instrument\_id, BookAction action, BookOrder order: BookOrder | None, uint8\_t flags, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a single update/difference on an OrderBook.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the book.
    *   **action** (BookAction {`ADD`, `UPDATE`, `DELETE`, `CLEAR`}) – The order book delta action.
    *   **order** (BookOrder or `None`) – The book order for the delta.
    *   **flags** (_uint8\_t_) – The record flags bit field, indicating event end and data information. A value of zero indicates no flags.
    *   **sequence** (_uint64\_t_) – The unique sequence number for the update. If no sequence number provided in the source data then use a value of zero.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:** **ValueError** – If action is ADD or UPDATE and order.size is not positive (> 0).

#### action

BookAction

Return the deltas book action {`ADD`, `UPDATE`, `DELETE`, `CLEAR`}

*   **Return type:** BookAction
*   **Type:** OrderBookDelta.action

### _static_ capsule\_from\_list(list items)

### _static_ clear(InstrumentId instrument\_id, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init)

Return an order book delta which acts as an initial `CLEAR`.

*   **Return type:** [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

#### flags

uint8\_t

Return the flags for the delta.

*   **Return type:** uint8\_t
*   **Type:** OrderBookDelta.flags

### _static_ from\_dict(dict values) → [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

Return an order book delta from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

### _static_ from\_pyo3(pyo3\_delta) → [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

Return a legacy Cython order book delta converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_delta** (_nautilus\_pyo3.OrderBookDelta_) – The pyo3 Rust order book delta to convert from.
*   **Return type:** [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

### _static_ from\_pyo3\_list(list pyo3\_deltas) → list\[[OrderBookDelta](#nautilus_trader.model.OrderBookDelta)\]

Return legacy Cython order book deltas converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_deltas** (_list_ \*\[\*_nautilus\_pyo3.OrderBookDelta_ _\]_) – The pyo3 Rust order book deltas to convert from.
*   **Return type:** list\[[OrderBookDelta](#nautilus_trader.model.OrderBookDelta)\]

### _static_ from\_raw(InstrumentId instrument\_id, BookAction action, OrderSide side, PriceRaw price\_raw, uint8\_t price\_prec, QuantityRaw size\_raw, uint8\_t size\_prec, uint64\_t order\_id, uint8\_t flags, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init) → [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

Return an order book delta from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use other higher-level construction methods instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The trade instrument ID.
    *   **action** (BookAction {`ADD`, `UPDATE`, `DELETE`, `CLEAR`}) – The order book delta action.
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **price\_raw** (_int_) – The order raw price (as a scaled fixed-point integer).
    *   **price\_prec** (_uint8\_t_) – The order price precision.
    *   **size\_raw** (_int_) – The order raw size (as a scaled fixed-point integer).
    *   **size\_prec** (_uint8\_t_) – The order size precision.
    *   **order\_id** (_uint64\_t_) – The order ID.
    *   **flags** (_uint8\_t_) – The record flags bit field, indicating event end and data information. A value of zero indicates no flags.
    *   **sequence** (_uint64\_t_) – The unique sequence number for the update. If no sequence number provided in the source data then use a value of zero.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Return type:** [OrderBookDelta](#nautilus_trader.model.OrderBookDelta)

#### instrument\_id

InstrumentId

Return the deltas book instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** OrderBookDelta.instrument\_id

#### is\_add

BookAction

If the deltas book action is an `ADD`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_add

#### is\_clear

BookAction

If the deltas book action is a `CLEAR`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_clear

#### is\_delete

BookAction

If the deltas book action is a `DELETE`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_delete

#### is\_update

BookAction

If the deltas book action is an `UPDATE`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_update

### _static_ list\_from\_capsule(capsule) → list\[[OrderBookDelta](#nautilus_trader.model.OrderBookDelta)\]

#### order

BookOrder | None

Return the deltas book order for the action.

*   **Return type:** [BookOrder](#nautilus_trader.model.BookOrder)
*   **Type:** OrderBookDelta.order

#### sequence

uint64\_t

Return the sequence number for the delta.

*   **Return type:** uint64\_t
*   **Type:** OrderBookDelta.sequence

### _static_ to\_dict(OrderBookDelta obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

### _static_ to\_pyo3\_list(list deltas) → list\[nautilus\_pyo3.OrderBookDelta\]

Return pyo3 Rust order book deltas converted from the given legacy Cython objects.

*   **Parameters:** **pyo3\_deltas** (_list_ _\[_[_OrderBookDelta_](#nautilus_trader.model.OrderBookDelta) _\]_) – The pyo3 Rust order book deltas to convert from.
*   **Return type:** list\[nautilus\_pyo3.OrderBookDelta\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBookDelta.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBookDelta.ts\_init

## Class: OrderBookDeltas

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBookDeltas(InstrumentId instrument\_id, list deltas) -> None

Represents a batch of OrderBookDelta updates for an OrderBook.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the book.
    *   **deltas** (_list_ _\[_[_OrderBookDelta_](#nautilus_trader.model.OrderBookDelta) _\]_) – The batch of order book changes.
*   **Raises:** **ValueError** – If deltas is an empty list.

### _static_ batch(list data: list\[OrderBookDelta\]) → list\[[OrderBookDeltas](#nautilus_trader.model.OrderBookDeltas)\]

Groups the given list of OrderBookDelta records into batches, creating OrderBookDeltas objects when an F\_LAST flag is encountered.

The method iterates through the data list and appends each OrderBookDelta to the current batch. When an F\_LAST flag is found, it indicates the end of a batch. The batch is then appended to the list of completed batches and a new batch is started.

*   **Return type:** list\[[OrderBookDeltas](#nautilus_trader.model.OrderBookDeltas)\]
*   **Raises:**
    *   **ValueError** – If data is empty.
    *   **TypeError** – If data is not a list of OrderBookDelta.

#### WARNING

UserWarning : If there are remaining deltas in the final batch after the last F\_LAST flag.

#### deltas

list\[OrderBookDelta\]

Return the contained deltas.

*   **Return type:** list\[[OrderBookDeltas](#nautilus_trader.model.OrderBookDeltas)\]
*   **Type:** OrderBookDeltas.deltas

#### flags

uint8\_t

Return the flags for the last delta.

*   **Return type:** uint8\_t
*   **Type:** OrderBookDeltas.flags

### _static_ from\_dict(dict values) → [OrderBookDeltas](#nautilus_trader.model.OrderBookDeltas)

Return order book deltas from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderBookDeltas](#nautilus_trader.model.OrderBookDeltas)

#### instrument\_id

InstrumentId

Return the deltas book instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** OrderBookDeltas.instrument\_id

#### is\_snapshot

bool

If the deltas is a snapshot.

*   **Return type:** bool
*   **Type:** OrderBookDeltas.is\_snapshot

#### sequence

uint64\_t

Return the sequence number for the last delta.

*   **Return type:** uint64\_t
*   **Type:** OrderBookDeltas.sequence

#### to\_capsule(self)

### _static_ to\_dict(OrderBookDeltas obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self)

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.OrderBookDeltas

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBookDeltas.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBookDeltas.ts\_init

## Class: OrderBookDepth10

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBookDepth10(InstrumentId instrument\_id, list bids, list asks, list bid\_counts, list ask\_counts, uint8\_t flags, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a self-contained order book update with a fixed depth of 10 levels per side.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The instrument ID for the book.
    *   **bids** (_list_ _\[_[_BookOrder_](#nautilus_trader.model.BookOrder) _\]_) – The bid side orders for the update.
    *   **asks** (_list_ _\[_[_BookOrder_](#nautilus_trader.model.BookOrder) _\]_) – The ask side orders for the update.
    *   **bid\_counts** (_list_ \*\[\*_uint32\_t_ _\]_) – The count of bid orders per level for the update. Can be zeros if data not available.
    *   **ask\_counts** (_list_ \*\[\*_uint32\_t_ _\]_) – The count of ask orders per level for the update. Can be zeros if data not available.
    *   **flags** (_uint8\_t_) – The record flags bit field, indicating event end and data information. A value of zero indicates no flags.
    *   **sequence** (_uint64\_t_) – The unique sequence number for the update. If no sequence number provided in the source data then use a value of zero.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If bids, asks, bid\_counts, ask\_counts lengths are greater than 10.
    *   **ValueError** – If bids, asks, bid\_counts, ask\_counts lengths are not equal.

#### ask\_counts

list\[uint32\_t\]

Return the count of ask orders level for the update.

*   **Return type:** list\[uint32\_t\]
*   **Type:** OrderBookDepth10.ask\_counts

#### asks

list\[BookOrder\]

Return the ask orders for the update.

*   **Return type:** list\[[BookOrder](#nautilus_trader.model.BookOrder)\]
*   **Type:** OrderBookDepth10.asks

#### bid\_counts

list\[uint32\_t\]

Return the count of bid orders per level for the update.

*   **Return type:** list\[uint32\_t\]
*   **Type:** OrderBookDepth10.bid\_counts

#### bids

list\[BookOrder\]

Return the bid orders for the update.

*   **Return type:** list\[[BookOrder](#nautilus_trader.model.BookOrder)\]
*   **Type:** OrderBookDepth10.bids

### _static_ capsule\_from\_list(list items)

#### flags

uint8\_t

Return the flags for the depth update.

*   **Return type:** uint8\_t
*   **Type:** OrderBookDepth10.flags

### _static_ from\_dict(dict values) → [OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)

Return order book depth from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)

### _static_ from\_pyo3(pyo3\_depth) → [OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)

Return a legacy Cython order book depth converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_depth** (_nautilus\_pyo3.OrderBookDepth10_) – The pyo3 Rust order book depth to convert from.
*   **Return type:** [OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)

### _static_ from\_pyo3\_list(pyo3\_depths) → list\[[OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)\]

Return legacy Cython order book depths converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_depths** (_nautilus\_pyo3.OrderBookDepth10_) – The pyo3 Rust order book depths to convert from.
*   **Return type:** list\[[OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)\]

#### instrument\_id

InstrumentId

Return the depth updates book instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** OrderBookDepth10.instrument\_id

### _static_ list\_from\_capsule(capsule) → list\[[OrderBookDepth10](#nautilus_trader.model.OrderBookDepth10)\]

#### sequence

uint64\_t

Return the sequence number for the depth update.

*   **Return type:** uint64\_t
*   **Type:** OrderBookDepth10.sequence

### _static_ to\_dict(OrderBookDepth10 obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_quote\_tick(self) → [QuoteTick](#nautilus_trader.model.QuoteTick)

Return a QuoteTick created from the top of book levels.

Returns `None` when the top-of-book bid or ask is missing or invalid (NULL order or zero size).

*   **Return type:** QuoteTick or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBookDepth10.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBookDepth10.ts\_init

## Class: OrderListId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

OrderListId(str value) -> None

Represents a valid order list ID (assigned by the Nautilus system).

*   **Parameters:** **value** (_str_) – The order list ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

## Class: Position

Bases: `object`

Position(Instrument instrument, OrderFilled fill) -> None

Represents a position in a market.

The position ID may be assigned at the trading venue, or can be system generated depending on a strategies OMS (Order Management System) settings.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The trading instrument for the position.
    *   **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The order fill event which opened the position.
*   **Raises:**
    *   **ValueError** – If instrument.id is not equal to fill.instrument\_id.
    *   **ValueError** – If fill.position\_id is `None`.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### adjustments

Return the position adjustment events.

*   **Return type:** list\[[PositionAdjusted](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionAdjusted)\]

#### apply(self, OrderFilled fill) → void

Applies the given order fill event to the position.

If the position is FLAT prior to applying fill, the position state is reset (clearing existing events, commissions, etc.) before processing the new fill.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The order fill event to apply.
*   **Raises:** **KeyError** – If fill.trade\_id already applied to the position.

#### apply\_adjustment(self, PositionAdjusted adjustment) → void

Applies a position adjustment event.

This method handles adjustments to position quantity or realized PnL that occur outside of normal order fills, such as:

*   Commission adjustments in base currency (crypto spot markets)
*   Funding payments (perpetual futures)

The adjustment event is stored in the position’s adjustment history for full audit trail.

*   **Parameters:** **adjustment** ([_PositionAdjusted_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionAdjusted)) – The position adjustment event to apply.

#### avg\_px\_close

The average close price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### base\_currency

The position base currency (if applicable).

*   **Returns:** Currency or `None`

#### calculate\_pnl(self, double avg\_px\_open, double avg\_px\_close, Quantity quantity) → [Money](#nautilus_trader.model.Money)

Return a calculated PnL in the instrument’s settlement currency.

*   **Parameters:**
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **avg\_px\_close** (_double_) – The average close price.
    *   **quantity** ([_Quantity_](#nautilus_trader.model.Quantity)) – The quantity for the calculation.
*   **Returns:** Denominated in settlement currency.
*   **Return type:** [Money](#nautilus_trader.model.Money)

#### client\_order\_ids

Return the client order IDs associated with the position.

*   **Return type:** list\[[ClientOrderId](#nautilus_trader.model.ClientOrderId)\]

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

#### closing\_order\_side(self) → OrderSide

Return the closing order side for the position.

If the position is `FLAT` then will return `NO_ORDER_SIDE`.

*   **Return type:** OrderSide

#### commissions(self) → list

Return the total commissions generated by the position.

*   **Return type:** list\[[Money](#nautilus_trader.model.Money)\]

#### duration\_ns

The total open duration in nanoseconds (zero unless closed).

*   **Returns:** uint64\_t

#### entry

The position entry order side.

*   **Returns:** OrderSide

#### event\_count

Return the count of order fill events applied to the position.

*   **Return type:** int

#### events

Return the order fill events for the position.

*   **Return type:** list\[[Event](/docs/latest/api_reference/core#nautilus_trader.core.Event)\]

#### id

The position ID.

*   **Returns:** PositionId

#### info(self) → str

Return a summary description of the position.

*   **Return type:** str

#### instrument\_class

The position instrument class.

*   **Returns:** InstrumentClass

#### instrument\_id

The position instrument ID.

*   **Returns:** InstrumentId

#### is\_closed

Return whether the position side is `FLAT`.

*   **Return type:** bool

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

#### is\_long

Return whether the position side is `LONG`.

*   **Return type:** bool

#### is\_open

Return whether the position side is **not** `FLAT`.

*   **Return type:** bool

#### is\_opposite\_side(self, OrderSide side) → bool

Return a value indicating whether the given order side is opposite to the current position side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`})
*   **Returns:** True if side is opposite, else False.
*   **Return type:** bool

#### is\_short

Return whether the position side is `SHORT`.

*   **Return type:** bool

#### is\_spot\_currency

If the instrument is a spot currency pair.

*   **Returns:** bool

#### last\_event

Return the last order fill event (if any after purging).

*   **Return type:** OrderFilled or `None`

#### last\_trade\_id

Return the last trade match ID for the position (if any after purging).

*   **Return type:** TradeId or `None`

#### multiplier

The multiplier for the positions instrument.

*   **Returns:** Quantity

#### notional\_value(self, Price price) → [Money](#nautilus_trader.model.Money)

Return the current notional value of the position, using a reference price for the calculation (e.g., bid, ask, mid, last, or mark).

*   For a standard (non-inverse) instrument, the notional is returned in the quote currency.
*   For an inverse instrument, the notional is returned in the base currency, with the calculation scaled by 1 / price.

*   **Parameters:** **price** ([_Price_](#nautilus_trader.model.Price)) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** Denominated in quote currency for standard instruments, or base currency if inverse.
*   **Return type:** [Money](#nautilus_trader.model.Money)

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### price\_precision

The price precision for the position.

*   **Returns:** uint8

#### purge\_events\_for\_order(self, ClientOrderId client\_order\_id) → None

Purge all order events for the given client order ID.

After purging, the position is rebuilt from remaining fills. If no fills remain, the position is reset to an empty shell with all history cleared (including timestamps), making it eligible for immediate cache cleanup.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](#nautilus_trader.model.ClientOrderId)) – The client order ID for the events to purge.

#### quantity

The current open quantity.

*   **Returns:** Quantity

#### quote\_currency

The position quote currency.

*   **Returns:** Currency

#### realized\_pnl

The current realized PnL for the position (including commissions).

*   **Returns:** Money or `None`

#### realized\_return

The current realized return for the position.

*   **Returns:** double

#### settlement\_currency

The position settlement currency (for PnL).

*   **Returns:** Currency

#### side

The current position side.

*   **Returns:** PositionSide

### _static_ side\_from\_order\_side(OrderSide side)

Return the position side resulting from the given order side (from `FLAT`).

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The order side
*   **Return type:** PositionSide

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the position quantity.

> *   If the position is LONG, the value is positive (e.g. Decimal(‘10.25’))
> *   If the position is SHORT, the value is negative (e.g. Decimal(‘-10.25’))
> *   If the position is FLAT, the value is zero (e.g. Decimal(‘0’))

*   **Return type:** Decimal

#### signed\_qty

The current signed quantity (positive for position side `LONG`, negative for `SHORT`).

*   **Returns:** double

#### size\_precision

The size precision for the position.

*   **Returns:** uint8

#### strategy\_id

The strategy ID associated with the position.

*   **Returns:** StrategyId

#### symbol

Return the positions ticker symbol.

*   **Return type:** [Symbol](#nautilus_trader.model.Symbol)

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### total\_pnl(self, Price price) → [Money](#nautilus_trader.model.Money)

Return the total PnL for the position, using a reference price for the calculation (e.g., bid, ask, mid, last, or mark).

*   **Parameters:** **price** ([_Price_](#nautilus_trader.model.Price)) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** Denominated in settlement currency.
*   **Return type:** [Money](#nautilus_trader.model.Money)

#### trade\_ids

Return the trade match IDs associated with the position.

*   **Return type:** list\[[TradeId](#nautilus_trader.model.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last event occurred.

*   **Returns:** uint64\_t

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl(self, Price price) → [Money](#nautilus_trader.model.Money)

Return the unrealized PnL for the position, using a reference price for the calculation (e.g., bid, ask, mid, last, or mark).

*   **Parameters:** **price** ([_Price_](#nautilus_trader.model.Price)) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** Denominated in settlement currency.
*   **Return type:** [Money](#nautilus_trader.model.Money)

#### venue

Return the positions trading venue.

*   **Return type:** [Venue](#nautilus_trader.model.Venue)

#### venue\_order\_ids

Return the venue order IDs associated with the position.

*   **Return type:** list\[[VenueOrderId](#nautilus_trader.model.VenueOrderId)\]

## Class: PositionId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

PositionId(str value) -> None

Represents a valid position ID.

*   **Parameters:** **value** (_str_) – The position ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

## Class: Price

Bases: `object`

Price(double value, uint8\_t precision) -> None

Represents a price in a market.

The number of decimal places may vary. For certain asset classes, prices may have negative values. For example, prices for options instruments can be negative under certain conditions.

Handles up to 16 decimals of precision (in high-precision mode).

*   `PRICE_MAX` = 17\_014\_118\_346\_046
*   `PRICE_MIN` = -17\_014\_118\_346\_046

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _string_ _or_ _Decimal_) – The value of the price.
    *   **precision** (_uint8\_t_) – The precision for the price. Use a precision of 0 for whole numbers (no fractional units).
*   **Raises:**
    *   **ValueError** – If value is greater than 17\_014\_118\_346\_046.
    *   **ValueError** – If value is less than -17\_014\_118\_346\_046.
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### as\_decimal(self)

Return the value as a built-in Decimal.

*   **Return type:** Decimal

#### as\_double(self) → double

Return the value as a double.

*   **Return type:** double

### _static_ from\_decimal(value: decimal.Decimal) → [Price](#nautilus_trader.model.Price)

Return a price from the given Decimal value.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_Decimal_) – The Decimal value for the price.
*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[PRICE\_RAW\_MIN, PRICE\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

### _static_ from\_int(int value: int) → [Price](#nautilus_trader.model.Price)

Return a price from the given integer value.

A precision of zero will be inferred.

*   **Parameters:** **value** (_int_) – The value for the price.
*   **Return type:** [Price](#nautilus_trader.model.Price)

### _static_ from\_raw(int raw: int, uint8\_t precision) → [Price](#nautilus_trader.model.Price)

Return a price from the given raw fixed-point integer and precision.

Handles up to 16 decimals of precision (in high-precision mode).

#### WARNING

This method is primarily for **internal use** and advanced scenarios. Most users should use the standard constructor or `from_str()` instead.

The raw value **must** be a valid multiple of the scale factor for the given precision (divisible by 10^(FIXED\_PRECISION - precision)). See the documentation for details: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **raw** (_int_) – The raw fixed-point price value. Must be a valid multiple of the scale factor for the given precision.
    *   **precision** (_uint8\_t_) – The precision for the price. Use a precision of 0 for whole numbers (no fractional units).
*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Raises:**
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### WARNING

Small raw values can produce a zero price depending on the precision.

### _static_ from\_str(str value) → [Price](#nautilus_trader.model.Price)

Return a price parsed from the given string.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_str_) – The value to parse.
*   **Return type:** [Price](#nautilus_trader.model.Price)

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[PRICE\_RAW\_MIN, PRICE\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### precision

int

Return the precision for the price.

*   **Return type:** uint8\_t
*   **Type:** Price.precision

#### raw

PriceRaw

Return the raw memory representation of the price value.

*   **Return type:** int
*   **Type:** Price.raw

#### to\_formatted\_str(self) → str

Return the formatted string representation of the price.

*   **Return type:** str

## Class: Quantity

Bases: `object`

Quantity(double value, uint8\_t precision) -> None

Represents a quantity with a non-negative value.

Capable of storing either a whole number (no decimal places) of ‘contracts’ or ‘shares’ (instruments denominated in whole units) or a decimal value containing decimal places for instruments denominated in fractional units.

Handles up to 16 decimals of precision (in high-precision mode).

*   `QUANTITY_MAX` = 34\_028\_236\_692\_093
*   `QUANTITY_MIN` = 0

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _string_ _,_ _Decimal_) – The value of the quantity.
    *   **precision** (_uint8\_t_) – The precision for the quantity. Use a precision of 0 for whole numbers (no fractional units).
*   **Raises:**
    *   **ValueError** – If value is greater than 34\_028\_236\_692\_093.
    *   **ValueError** – If value is negative (< 0).
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### as\_decimal(self)

Return the value as a built-in Decimal.

*   **Return type:** Decimal

#### as\_double(self) → double

Return the value as a double.

*   **Return type:** double

### _static_ from\_decimal(value: decimal.Decimal) → [Quantity](#nautilus_trader.model.Quantity)

Return a quantity from the given Decimal value.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_Decimal_) – The Decimal value for the quantity.
*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[0, QUANTITY\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

### _static_ from\_int(int value: int) → [Quantity](#nautilus_trader.model.Quantity)

Return a quantity from the given integer value.

A precision of zero will be inferred.

*   **Parameters:** **value** (_int_) – The value for the quantity.
*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)

### _static_ from\_raw(int raw: int, uint8\_t precision) → [Quantity](#nautilus_trader.model.Quantity)

Return a quantity from the given raw fixed-point integer and precision.

Handles up to 16 decimals of precision (in high-precision mode).

#### WARNING

This method is primarily for **internal use** and advanced scenarios. Most users should use the standard constructor, `from_str()`, or `from_int()` instead.

The raw value **must** be a valid multiple of the scale factor for the given precision (divisible by 10^(FIXED\_PRECISION - precision)). See the documentation for details: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **raw** (_int_) – The raw fixed-point quantity value. Must be a valid multiple of the scale factor for the given precision.
    *   **precision** (_uint8\_t_) – The precision for the quantity. Use a precision of 0 for whole numbers (no fractional units).
*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Raises:**
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### WARNING

Small raw values can produce a zero quantity depending on the precision.

### _static_ from\_str(str value) → [Quantity](#nautilus_trader.model.Quantity)

Return a quantity parsed from the given string.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_str_) – The value to parse.
*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[0, QUANTITY\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

#### precision

int

Return the precision for the quantity.

*   **Return type:** uint8\_t
*   **Type:** Quantity.precision

#### raw

QuantityRaw

Return the raw memory representation of the quantity value.

*   **Return type:** int
*   **Type:** Quantity.raw

### _static_ raw\_to\_f64(raw) → float

#### to\_formatted\_str(self) → str

Return the formatted string representation of the quantity.

*   **Return type:** str

### _static_ zero(uint8\_t precision=0) → [Quantity](#nautilus_trader.model.Quantity)

Return a quantity with a value of zero.

precision : The precision for the quantity.

*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Raises:**
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### WARNING

The default precision is zero.

## Class: QuoteTick

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

QuoteTick(InstrumentId instrument\_id, Price bid\_price, Price ask\_price, Quantity bid\_size, Quantity ask\_size, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a single quote tick in a market.

Contains information about the best top-of-book bid and ask.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The quotes instrument ID.
    *   **bid\_price** ([_Price_](#nautilus_trader.model.Price)) – The top-of-book bid price.
    *   **ask\_price** ([_Price_](#nautilus_trader.model.Price)) – The top-of-book ask price.
    *   **bid\_size** ([_Quantity_](#nautilus_trader.model.Quantity)) – The top-of-book bid size.
    *   **ask\_size** ([_Quantity_](#nautilus_trader.model.Quantity)) – The top-of-book ask size.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If bid.precision != ask.precision.
    *   **ValueError** – If bid\_size.precision != ask\_size.precision.

#### ask\_price

Price

Return the top-of-book ask price.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** QuoteTick.ask\_price

#### ask\_size

Quantity

Return the top-of-book ask size.

*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Type:** QuoteTick.ask\_size

#### bid\_price

Price

Return the top-of-book bid price.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** QuoteTick.bid\_price

#### bid\_size

Quantity

Return the top-of-book bid size.

*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Type:** QuoteTick.bid\_size

### _static_ capsule\_from\_list(list items)

#### extract\_price(self, PriceType price\_type) → [Price](#nautilus_trader.model.Price)

Extract the price for the given price type.

*   **Parameters:** **price\_type** (_PriceType_) – The price type to extract.
*   **Return type:** [Price](#nautilus_trader.model.Price)

#### extract\_size(self, PriceType price\_type) → [Quantity](#nautilus_trader.model.Quantity)

Extract the size for the given price type.

*   **Parameters:** **price\_type** (_PriceType_) – The price type to extract.
*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)

### _static_ from\_dict(dict values) → [QuoteTick](#nautilus_trader.model.QuoteTick)

Return a quote tick parsed from the given values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [QuoteTick](#nautilus_trader.model.QuoteTick)

### _static_ from\_pyo3(pyo3\_quote) → [QuoteTick](#nautilus_trader.model.QuoteTick)

Return a legacy Cython quote tick converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_quote** (_nautilus\_pyo3.QuoteTick_) – The pyo3 Rust quote tick to convert from.
*   **Return type:** [QuoteTick](#nautilus_trader.model.QuoteTick)

### _static_ from\_pyo3\_list(list pyo3\_quotes) → list\[[QuoteTick](#nautilus_trader.model.QuoteTick)\]

Return legacy Cython quotes converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_quotes** (_list_ \*\[\*_nautilus\_pyo3.QuoteTick_ _\]_) – The pyo3 Rust quotes to convert from.
*   **Return type:** list\[[QuoteTick](#nautilus_trader.model.QuoteTick)\]

### _static_ from\_raw(InstrumentId instrument\_id, PriceRaw bid\_price\_raw, PriceRaw ask\_price\_raw, uint8\_t bid\_price\_prec, uint8\_t ask\_price\_prec, QuantityRaw bid\_size\_raw, QuantityRaw ask\_size\_raw, uint8\_t bid\_size\_prec, uint8\_t ask\_size\_prec, uint64\_t ts\_event, uint64\_t ts\_init) → [QuoteTick](#nautilus_trader.model.QuoteTick)

Return a quote tick from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use the regular constructor or `from_dict` instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The quotes instrument ID.
    *   **bid\_price\_raw** (_int_) – The raw top-of-book bid price (as a scaled fixed-point integer).
    *   **ask\_price\_raw** (_int_) – The raw top-of-book ask price (as a scaled fixed-point integer).
    *   **bid\_price\_prec** (_uint8\_t_) – The bid price precision.
    *   **ask\_price\_prec** (_uint8\_t_) – The ask price precision.
    *   **bid\_size\_raw** (_int_) – The raw top-of-book bid size (as a scaled fixed-point integer).
    *   **ask\_size\_raw** (_int_) – The raw top-of-book ask size (as a scaled fixed-point integer).
    *   **bid\_size\_prec** (_uint8\_t_) – The bid size precision.
    *   **ask\_size\_prec** (_uint8\_t_) – The ask size precision.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Return type:** [QuoteTick](#nautilus_trader.model.QuoteTick)
*   **Raises:**
    *   **ValueError** – If bid\_price\_prec != ask\_price\_prec.
    *   **ValueError** – If bid\_size\_prec != ask\_size\_prec.
    *   **ValueError** – If any raw price/size value is invalid for the given precision.

### _static_ from\_raw\_arrays\_to\_list(InstrumentId instrument\_id: InstrumentId, int price\_prec: int, int size\_prec: int, bid\_prices\_raw: np.ndarray, ask\_prices\_raw: np.ndarray, bid\_sizes\_raw: np.ndarray, ask\_sizes\_raw: np.ndarray, ts\_events: np.ndarray, ts\_inits: np.ndarray) → list\[[QuoteTick](#nautilus_trader.model.QuoteTick)\]

#### instrument\_id

InstrumentId

Return the tick instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** QuoteTick.instrument\_id

### _static_ list\_from\_capsule(capsule) → list\[[QuoteTick](#nautilus_trader.model.QuoteTick)\]

### _static_ to\_dict(QuoteTick obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.QuoteTick

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.QuoteTick

### _static_ to\_pyo3\_list(list quotes) → list\[nautilus\_pyo3.QuoteTick\]

Return pyo3 Rust quotes converted from the given legacy Cython objects.

*   **Parameters:** **quotes** (_list_ _\[_[_QuoteTick_](#nautilus_trader.model.QuoteTick) _\]_) – The legacy Cython quotes to convert from.
*   **Return type:** list\[nautilus\_pyo3.QuoteTick\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** QuoteTick.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** QuoteTick.ts\_init

## Class: StrategyId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

StrategyId(str value) -> None

Represents a valid strategy ID.

Must be correctly formatted with two valid strings either side of a hyphen. It is expected a strategy ID is the class name of the strategy, with an order ID tag number separated by a hyphen.

Example: “EMACross-001”.

The reason for the numerical component of the ID is so that order and position IDs do not collide with those from another strategy within the node instance.

*   **Parameters:** **value** (_str_) – The strategy ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### WARNING

The name and tag combination must be unique at the trader level.

#### get\_tag(self) → str

Return the order ID tag value for this ID.

*   **Return type:** str

#### is\_external(self) → bool

If the strategy ID is the global ‘external’ strategy. This represents the strategy for all orders interacting with this instance of the system which did not originate from any strategy being managed by the system.

*   **Return type:** bool

## Class: Symbol

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

Symbol(str value) -> None

Represents a valid ticker symbol ID for a tradable instrument.

*   **Parameters:** **value** (_str_) – The ticker symbol ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique for a trading venue.

#### is\_composite(self) → bool

Returns true if the symbol string contains a period (‘.’).

*   **Return type:** str

#### root(self) → str

Return the symbol root.

The symbol root is the substring that appears before the first period (‘.’) in the full symbol string. It typically represents the underlying asset for futures and options contracts. If no period is found, the entire symbol string is considered the root.

*   **Return type:** str

#### topic(self) → str

Return the symbol topic.

The symbol topic is the root symbol with a wildcard ‘\*’ appended if the symbol has a root, otherwise returns the full symbol string.

*   **Return type:** str

## Class: TradeId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

TradeId(str value) -> None

Represents a valid trade match ID (assigned by a trading venue).

Maximum length is 36 characters. Can correspond to the TradeID <1003> field of the FIX protocol.

The unique ID assigned to the trade entity once it is received or matched by the exchange or central counterparty.

*   **Parameters:** **value** (_str_) – The trade match ID value.
*   **Raises:**
    *   **ValueError** – If value is not a valid string.
    *   **ValueError** – If value length exceeds maximum 36 characters.

## Class: TradeTick

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

TradeTick(InstrumentId instrument\_id, Price price, Quantity size, AggressorSide aggressor\_side, TradeId trade\_id, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a single trade tick in a market.

Contains information about a single unique trade which matched buyer and seller counterparties.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The trade instrument ID.
    *   **price** ([_Price_](#nautilus_trader.model.Price)) – The traded price.
    *   **size** ([_Quantity_](#nautilus_trader.model.Quantity)) – The traded size.
    *   **aggressor\_side** (_AggressorSide_) – The trade aggressor side.
    *   **trade\_id** ([_TradeId_](#nautilus_trader.model.TradeId)) – The trade match ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If trade\_id is not a valid string.
    *   **ValueError** – If size is not positive (> 0).

#### aggressor\_side

AggressorSide

Return the ticks aggressor side.

*   **Return type:** AggressorSide
*   **Type:** TradeTick.aggressor\_side

### _static_ capsule\_from\_list(items)

### _static_ from\_dict(dict values) → [TradeTick](#nautilus_trader.model.TradeTick)

Return a trade tick from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [TradeTick](#nautilus_trader.model.TradeTick)

### _static_ from\_pyo3(pyo3\_trade) → [TradeTick](#nautilus_trader.model.TradeTick)

Return a legacy Cython trade tick converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_trade** (_nautilus\_pyo3.TradeTick_) – The pyo3 Rust trade tick to convert from.
*   **Return type:** [TradeTick](#nautilus_trader.model.TradeTick)

### _static_ from\_pyo3\_list(list pyo3\_trades) → list\[[TradeTick](#nautilus_trader.model.TradeTick)\]

Return legacy Cython trades converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_trades** (_list_ \*\[\*_nautilus\_pyo3.TradeTick_ _\]_) – The pyo3 Rust trades to convert from.
*   **Return type:** list\[[TradeTick](#nautilus_trader.model.TradeTick)\]

### _static_ from\_raw(InstrumentId instrument\_id, PriceRaw price\_raw, uint8\_t price\_prec, QuantityRaw size\_raw, uint8\_t size\_prec, AggressorSide aggressor\_side, TradeId trade\_id, uint64\_t ts\_event, uint64\_t ts\_init) → [TradeTick](#nautilus_trader.model.TradeTick)

Return a trade tick from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use the regular constructor or `from_dict` instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.InstrumentId)) – The trade instrument ID.
    *   **price\_raw** (_int_) – The traded raw price (as a scaled fixed-point integer).
    *   **price\_prec** (_uint8\_t_) – The traded price precision.
    *   **size\_raw** (_int_) – The traded raw size (as a scaled fixed-point integer).
    *   **size\_prec** (_uint8\_t_) – The traded size precision.
    *   **aggressor\_side** (_AggressorSide_) – The trade aggressor side.
    *   **trade\_id** ([_TradeId_](#nautilus_trader.model.TradeId)) – The trade match ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Return type:** [TradeTick](#nautilus_trader.model.TradeTick)
*   **Raises:** **ValueError** – If any raw price/size value is invalid for the given precision.

### _static_ from\_raw\_arrays\_to\_list(InstrumentId instrument\_id, uint8\_t price\_prec, uint8\_t size\_prec, double\[:\] prices\_raw, double\[:\] sizes\_raw, uint8\_t\[:\] aggressor\_sides, list trade\_ids, uint64\_t\[:\] ts\_events, uint64\_t\[:\] ts\_inits) → list\[[TradeTick](#nautilus_trader.model.TradeTick)\]

#### instrument\_id

InstrumentId

Return the ticks instrument ID.

*   **Return type:** [InstrumentId](#nautilus_trader.model.InstrumentId)
*   **Type:** TradeTick.instrument\_id

### _static_ list\_from\_capsule(capsule) → list\[[TradeTick](#nautilus_trader.model.TradeTick)\]

#### price

Price

Return the ticks price.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** TradeTick.price

#### size

Quantity

Return the ticks size.

*   **Return type:** [Quantity](#nautilus_trader.model.Quantity)
*   **Type:** TradeTick.size

### _static_ to\_dict(TradeTick obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.TradeTick

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.TradeTick

### _static_ to\_pyo3\_list(list trades) → list\[nautilus\_pyo3.TradeTick\]

Return pyo3 Rust trades converted from the given legacy Cython objects.

*   **Parameters:** **ticks** (_list_ _\[_[_TradeTick_](#nautilus_trader.model.TradeTick) _\]_) – The legacy Cython Rust trades to convert from.
*   **Return type:** list\[nautilus\_pyo3.TradeTick\]

#### trade\_id

InstrumentId

Return the ticks trade match ID.

*   **Return type:** [Price](#nautilus_trader.model.Price)
*   **Type:** TradeTick.trade\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** TradeTick.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** TradeTick.ts\_init

## Class: TraderId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

TraderId(str value) -> None

Represents a valid trader ID.

Must be correctly formatted with two valid strings either side of a hyphen. It is expected a trader ID is the abbreviated name of the trader with an order ID tag number separated by a hyphen.

Example: “TESTER-001”.

The reason for the numerical component of the ID is so that order and position IDs do not collide with those from another node instance.

*   **Parameters:** **value** (_str_) – The trader ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### WARNING

The name and tag combination ID value must be unique at the firm level.

#### get\_tag(self) → str

Return the order ID tag value for this ID.

*   **Return type:** str

## Class: Venue

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

Venue(str name) -> None

Represents a valid trading venue ID.

*   **Parameters:** **name** (_str_) – The venue ID value.
*   **Raises:** **ValueError** – If name is not a valid string.

### _static_ from\_code(str code)

Return the venue with the given code from the built-in internal map (if found).

Currency only supports CME Globex exchange ISO 10383 MIC codes.

*   **Parameters:** **code** (_str_) – The code of the venue.
*   **Return type:** Venue or `None`

#### is\_synthetic(self) → bool

Return whether the venue is synthetic (‘SYNTH’).

*   **Return type:** bool

## Class: VenueOrderId

Bases: [`Identifier`](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier)

VenueOrderId(str value) -> None

Represents a valid venue order ID (assigned by a trading venue).

*   **Parameters:** **value** (_str_) – The venue assigned order ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

---



# Order Book

## Class: BookLevel

Bases: `object`

Represents an order book price level.

A price level on one side of the order book with one or more individual orders.

This class is read-only and cannot be initialized from Python.

*   **Parameters:**
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the level.
    *   **orders** (_list_ _\[_[_BookOrder_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BookOrder) _\]_) – The orders for the level.
*   **Raises:** **ValueError** – If orders is empty.

#### exposure(self) → double

Return the exposure at this level (price \* volume).

*   **Return type:** double

#### orders(self) → list

Return the orders for the level.

*   **Return type:** list\[[BookOrder](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BookOrder)\]

#### price

Price

Return the price for the level.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** BookLevel.price

#### side

OrderSide

Return the side for the level.

*   **Return type:** OrderSide
*   **Type:** BookLevel.side

#### size(self) → double

Return the size at this level.

*   **Return type:** double

## Class: OrderBook

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBook(InstrumentId instrument\_id, BookType book\_type) -> None

Provides an order book which can handle L1/L2/L3 granularity data.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.

#### add(self, BookOrder order, uint64\_t ts\_event, uint8\_t flags=0, uint64\_t sequence=0) → void

Add the given order to the book.

*   **Parameters:**
    *   **order** ([_BookOrder_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BookOrder)) – The order to add.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the book event occurred.
    *   **flags** (_uint8\_t_ _,_ _default 0_) – The record flags bit field, indicating event end and data information.
    *   **sequence** (_uint64\_t_ _,_ _default 0_) – The unique sequence number for the update. If default 0 then will increment the sequence.
*   **Raises:** **RuntimeError** – If the book type is L1\_MBP.

#### apply(self, Data data) → void

Apply the given data to the order book.

*   **Parameters:** **delta** ([_OrderBookDelta_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDelta) _,_ [_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas)) – The data to apply.

#### apply\_delta(self, OrderBookDelta delta) → void

Apply the order book delta.

*   **Parameters:** **delta** ([_OrderBookDelta_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDelta)) – The delta to apply.
*   **Raises:** **ValueError** – If delta.book\_type is not equal to self.type.

#### apply\_deltas(self, OrderBookDeltas deltas) → void

Apply the bulk deltas to the order book.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas)) – The deltas to apply.

#### apply\_depth(self, OrderBookDepth10 depth) → void

Apply the depth update to the order book.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The depth update to apply.

#### asks(self) → list

Return the bid levels for the order book.

*   **Returns:** Sorted in ascending order of price.
*   **Return type:** list\[[BookLevel](#nautilus_trader.model.book.BookLevel)\]

#### best\_ask\_price(self)

Return the best ask price in the book (if no asks then returns `None`).

*   **Return type:** double

#### best\_ask\_size(self)

Return the best ask size in the book (if no asks then returns `None`).

*   **Return type:** double or `None`

#### best\_bid\_price(self)

Return the best bid price in the book (if no bids then returns `None`).

*   **Return type:** double

#### best\_bid\_size(self)

Return the best bid size in the book (if no bids then returns `None`).

*   **Return type:** double

#### bids(self) → list

Return the bid levels for the order book.

*   **Returns:** Sorted in descending order of price.
*   **Return type:** list\[[BookLevel](#nautilus_trader.model.book.BookLevel)\]

#### book\_type

BookType

Return the order book type.

*   **Return type:** BookType
*   **Type:** OrderBook.book\_type

#### check\_integrity(self) → void

Check book integrity.

For all order books:

*   The bid side price should not be greater than the ask side price.

*   **Raises:** **RuntimeError** – If book integrity check fails.

#### clear(self, uint64\_t ts\_event, uint64\_t sequence=0) → void

Clear the entire order book.

#### clear\_asks(self, uint64\_t ts\_event, uint64\_t sequence=0) → void

Clear the asks from the order book.

#### clear\_bids(self, uint64\_t ts\_event, uint64\_t sequence=0) → void

Clear the bids from the order book.

#### delete(self, BookOrder order, uint64\_t ts\_event, uint8\_t flags=0, uint64\_t sequence=0) → void

Cancel the given order in the book.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to delete.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the book event occurred.
    *   **flags** (_uint8\_t_ _,_ _default 0_) – The record flags bit field, indicating event end and data information.
    *   **sequence** (_uint64\_t_ _,_ _default 0_) – The unique sequence number for the update. If default 0 then will increment the sequence.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_all\_crossed\_levels(self, OrderSide order\_side, Price price, uint8\_t size\_prec) → list

Return all price levels that would be crossed by an order at the given price.

Unlike simulate\_fills, this returns ALL crossed levels regardless of order quantity. Used when liquidity consumption tracking needs visibility into all available levels.

*   **Parameters:**
    *   **order\_side** (_OrderSide_) – The order side (BUY or SELL).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The limit price to check against.
    *   **size\_prec** (_uint8\_t_) – The size precision for the quantities.
*   **Return type:** list\[([Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price), [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity))\]

#### get\_avg\_px\_for\_quantity(self, Quantity quantity, OrderSide order\_side) → double

Return the average price expected for the given quantity based on the current state of the order book.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity for the calculation.
    *   **order\_side** (_OrderSide_) – The order side for the calculation.
*   **Return type:** double
*   **Raises:** **ValueError** – If order\_side is equal to `NO_ORDER_SIDE`

#### WARNING

If no average price can be calculated then will return 0.0 (zero).

#### get\_quantity\_for\_price(self, Price price, OrderSide order\_side) → double

Return the current total quantity for the given price based on the current state of the order book.

*   **Parameters:**
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The quantity for the calculation.
    *   **order\_side** (_OrderSide_) – The order side for the calculation.
*   **Return type:** double
*   **Raises:** **ValueError** – If order\_side is equal to `NO_ORDER_SIDE`

#### instrument\_id

InstrumentId

Return the books instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderBook.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### midpoint(self)

Return the mid point (if no market exists then returns `None`).

*   **Return type:** double or `None`

#### pprint(self, int num\_levels=3) → str

Return a string representation of the order book in a human-readable table format.

*   **Parameters:** **num\_levels** (_int_) – The number of levels to include.
*   **Return type:** str

#### reset(self) → void

Reset the order book (clear all stateful values).

#### sequence

int

Return the last sequence number for the book.

*   **Return type:** int
*   **Type:** OrderBook.sequence

#### simulate\_fills(self, Order order, uint8\_t price\_prec, uint8\_t size\_prec, bool is\_aggressive) → list

Simulate filling the book with the given order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to simulate fills for.
    *   **price\_prec** (_uint8\_t_) – The price precision for the fills.
    *   **size\_prec** (_uint8\_t_) – The size precision for the fills (based on the instrument definition).
    *   **is\_aggressive** (_bool_) – If the order is an aggressive liquidity taking order.

#### spread(self)

Return the top-of-book spread (if no bids or asks then returns `None`).

*   **Return type:** double or `None`

#### to\_quote\_tick(self) → [QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)

Return a QuoteTick created from the top of book levels.

Returns `None` when the top-of-book bid or ask is missing or invalid (zero size).

*   **Return type:** QuoteTick or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBook.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBook.ts\_init

#### ts\_last

int

Return the UNIX timestamp (nanoseconds) when the order book was last updated.

*   **Return type:** int
*   **Type:** OrderBook.ts\_last

#### update(self, BookOrder order, uint64\_t ts\_event, uint8\_t flags=0, uint64\_t sequence=0) → void

Update the given order in the book.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the book event occurred.
    *   **flags** (_uint8\_t_ _,_ _default 0_) – The record flags bit field, indicating event end and data information.
    *   **sequence** (_uint64\_t_ _,_ _default 0_) – The unique sequence number for the update. If default 0 then will increment the sequence.

#### update\_count

int

Return the books update count.

*   **Return type:** int
*   **Type:** OrderBook.update\_count

#### update\_quote\_tick(self, QuoteTick tick) → void

Update the order book with the given quote tick.

This operation is only valid for `L1_MBP` books maintaining a top level.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The quote tick to update with.
*   **Raises:** **RuntimeError** – If book\_type is not `L1_MBP`.

#### update\_trade\_tick(self, TradeTick tick) → void

Update the order book with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The trade tick to update with.
*   **Raises:** **RuntimeError** – If book\_type is not `L1_MBP`.

### py\_should\_handle\_own\_book\_order(Order order) → bool

---



# Data

## Class: Bar

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

Bar(BarType bar\_type, Price open, Price high, Price low, Price close, Quantity volume, uint64\_t ts\_event, uint64\_t ts\_init, bool is\_revision=False) -> None

Represents an aggregated bar.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](#nautilus_trader.model.data.BarType)) – The bar type for this bar.
    *   **open** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The bars open price.
    *   **high** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The bars high price.
    *   **low** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The bars low price.
    *   **close** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The bars close price.
    *   **volume** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The bars volume.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **is\_revision** (_bool_ _,_ _default False_) – If this bar is a revision of a previous bar with the same ts\_event.
*   **Raises:**
    *   **ValueError** – If high is not >= low.
    *   **ValueError** – If high is not >= close.
    *   **ValueError** – If low is not <= close.

#### bar\_type

BarType

Return the bar type of bar.

*   **Return type:** [BarType](#nautilus_trader.model.data.BarType)
*   **Type:** Bar.bar\_type

#### close

Price

Return the close price of the bar.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** Bar.close

### _static_ from\_dict(dict values) → [Bar](#nautilus_trader.model.data.Bar)

Return a bar parsed from the given values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [Bar](#nautilus_trader.model.data.Bar)

### _static_ from\_pyo3(pyo3\_bar) → [Bar](#nautilus_trader.model.data.Bar)

Return a legacy Cython bar converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_bar** (_nautilus\_pyo3.Bar_) – The pyo3 Rust bar to convert from.
*   **Return type:** [Bar](#nautilus_trader.model.data.Bar)

### _static_ from\_pyo3\_list(list pyo3\_bars) → list\[[Bar](#nautilus_trader.model.data.Bar)\]

Return legacy Cython bars converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_bars** (_list_ \*\[\*_nautilus\_pyo3.Bar_ _\]_) – The pyo3 Rust bars to convert from.
*   **Return type:** list\[[Bar](#nautilus_trader.model.data.Bar)\]

### _static_ from\_raw(BarType bar\_type, PriceRaw open, PriceRaw high, PriceRaw low, PriceRaw close, uint8\_t price\_prec, QuantityRaw volume, uint8\_t size\_prec, uint64\_t ts\_event, uint64\_t ts\_init) → [Bar](#nautilus_trader.model.data.Bar)

Create a bar from raw fixed-point values.

#### WARNING

This method is primarily for **internal use**. Most users should use `from_dict()` or other higher-level construction methods instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

### _static_ from\_raw\_arrays\_to\_list(BarType bar\_type, uint8\_t price\_prec, uint8\_t size\_prec, double\[:\] opens, double\[:\] highs, double\[:\] lows, double\[:\] closes, double\[:\] volumes, uint64\_t\[:\] ts\_events, uint64\_t\[:\] ts\_inits) → list\[[Bar](#nautilus_trader.model.data.Bar)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### high

Price

Return the high price of the bar.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** Bar.high

#### is\_revision

If this bar is a revision for a previous bar with the same ts\_event.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_single\_price(self) → bool

If the OHLC are all equal to a single price.

*   **Return type:** bool

#### low

Price

Return the low price of the bar.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** Bar.low

#### open

Price

Return the open price of the bar.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** Bar.open

### _static_ to\_dict(Bar obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.Bar

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.Bar

### _static_ to\_pyo3\_list(list bars) → list\[nautilus\_pyo3.Bar\]

Return pyo3 Rust bars converted from the given legacy Cython objects.

*   **Parameters:** **bars** (_list_ _\[_[_Bar_](#nautilus_trader.model.data.Bar) _\]_) – The legacy Cython bars to convert from.
*   **Return type:** list\[nautilus\_pyo3.Bar\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** Bar.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** Bar.ts\_init

#### volume

Quantity

Return the volume of the bar.

*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Type:** Bar.volume

## Class: BarAggregation

Bases: `IntFlag`

#### conjugate()

Returns self, the complex conjugate of any int.

#### bit\_length()

Number of bits necessary to represent self in binary.

```
>>> bin(37)'0b100101'>>> (37).bit_length()6
```

#### bit\_count()

Number of ones in the binary representation of the absolute value of self.

Also known as the population count.

```
>>> bin(13)'0b1101'>>> (13).bit_count()3
```

#### to\_bytes(length=1, byteorder='big', , signed=False)

Return an array of bytes representing an integer.

length : Length of bytes object to use. An OverflowError is raised if the integer is not representable with the given number of bytes. Default is length 1.

byteorder : The byte order used to represent the integer. If byteorder is ‘big’, the most significant byte is at the beginning of the byte array. If byteorder is ‘little’, the most significant byte is at the end of the byte array. To request the native byte order of the host system, use sys.byteorder as the byte order value. Default is to use ‘big’.

signed : Determines whether two’s complement is used to represent the integer. If signed is False and a negative integer is given, an OverflowError is raised.

### _classmethod_ from\_bytes(bytes, byteorder='big', , signed=False)

Return the integer represented by the given array of bytes.

bytes : Holds the array of bytes to convert. The argument must either support the buffer protocol or be an iterable object producing bytes. Bytes and bytearray are examples of built-in objects that support the buffer protocol.

byteorder : The byte order used to represent the integer. If byteorder is ‘big’, the most significant byte is at the beginning of the byte array. If byteorder is ‘little’, the most significant byte is at the end of the byte array. To request the native byte order of the host system, use sys.byteorder as the byte order value. Default is to use ‘big’.

signed : Indicates whether two’s complement is used to represent the integer.

#### as\_integer\_ratio()

Return a pair of integers, whose ratio is equal to the original int.

The ratio is in lowest terms and has a positive denominator.

```
>>> (10).as_integer_ratio()(10, 1)>>> (-10).as_integer_ratio()(-10, 1)>>> (0).as_integer_ratio()(0, 1)
```

#### is\_integer()

Returns True. Exists for duck type compatibility with float.is\_integer.

#### real

the real part of a complex number

#### imag

the imaginary part of a complex number

#### numerator

the numerator of a rational number in lowest terms

#### denominator

the denominator of a rational number in lowest terms

#### TICK _\= 1_

#### TICK\_IMBALANCE _\= 2_

#### TICK\_RUNS _\= 3_

#### VOLUME _\= 4_

#### VOLUME\_IMBALANCE _\= 5_

#### VOLUME\_RUNS _\= 6_

#### VALUE _\= 7_

#### VALUE\_IMBALANCE _\= 8_

#### VALUE\_RUNS _\= 9_

#### MILLISECOND _\= 10_

#### SECOND _\= 11_

#### MINUTE _\= 12_

#### HOUR _\= 13_

#### DAY _\= 14_

#### WEEK _\= 15_

#### MONTH _\= 16_

#### YEAR _\= 17_

#### RENKO _\= 18_

## Class: BarIntervalType

Bases: `IntFlag`

#### conjugate()

Returns self, the complex conjugate of any int.

#### bit\_length()

Number of bits necessary to represent self in binary.

```
>>> bin(37)'0b100101'>>> (37).bit_length()6
```

#### bit\_count()

Number of ones in the binary representation of the absolute value of self.

Also known as the population count.

```
>>> bin(13)'0b1101'>>> (13).bit_count()3
```

#### to\_bytes(length=1, byteorder='big', , signed=False)

Return an array of bytes representing an integer.

length : Length of bytes object to use. An OverflowError is raised if the integer is not representable with the given number of bytes. Default is length 1.

byteorder : The byte order used to represent the integer. If byteorder is ‘big’, the most significant byte is at the beginning of the byte array. If byteorder is ‘little’, the most significant byte is at the end of the byte array. To request the native byte order of the host system, use sys.byteorder as the byte order value. Default is to use ‘big’.

signed : Determines whether two’s complement is used to represent the integer. If signed is False and a negative integer is given, an OverflowError is raised.

### _classmethod_ from\_bytes(bytes, byteorder='big', , signed=False)

Return the integer represented by the given array of bytes.

bytes : Holds the array of bytes to convert. The argument must either support the buffer protocol or be an iterable object producing bytes. Bytes and bytearray are examples of built-in objects that support the buffer protocol.

byteorder : The byte order used to represent the integer. If byteorder is ‘big’, the most significant byte is at the beginning of the byte array. If byteorder is ‘little’, the most significant byte is at the end of the byte array. To request the native byte order of the host system, use sys.byteorder as the byte order value. Default is to use ‘big’.

signed : Indicates whether two’s complement is used to represent the integer.

#### as\_integer\_ratio()

Return a pair of integers, whose ratio is equal to the original int.

The ratio is in lowest terms and has a positive denominator.

```
>>> (10).as_integer_ratio()(10, 1)>>> (-10).as_integer_ratio()(-10, 1)>>> (0).as_integer_ratio()(0, 1)
```

#### is\_integer()

Returns True. Exists for duck type compatibility with float.is\_integer.

#### real

the real part of a complex number

#### imag

the imaginary part of a complex number

#### numerator

the numerator of a rational number in lowest terms

#### denominator

the denominator of a rational number in lowest terms

#### LEFT\_OPEN _\= 0_

#### RIGHT\_OPEN _\= 1_

## Class: BarSpecification

Bases: `object`

BarSpecification(int step, BarAggregation aggregation, PriceType price\_type) -> None

Represents a bar aggregation specification that defines how market data should be aggregated into bars (candlesticks).

A bar specification consists of three main components:

*   **Step**: The quantity or interval for aggregation (e.g., 5 for 5-minute bars)
*   **Aggregation**: The method/rule for aggregation (time, tick, volume, value, etc.)
*   **Price Type**: Which price to use for aggregation (BID, ASK, MID, LAST)

Bar specifications are used to define different types of bars:

**Time-based bars**: Aggregate data over fixed time intervals

*   Examples: 1-MINUTE-LAST, 5-MINUTE-MID, 1-HOUR-BID

**Tick-based bars**: Aggregate data after a certain number of ticks

*   Examples: 100-TICK-LAST, 1000-TICK-MID

**Volume-based bars**: Aggregate data after a certain volume threshold

*   Examples: 1000-VOLUME-LAST, 10000-VOLUME-MID

**Value-based bars**: Aggregate data after a certain dollar value threshold

*   Examples: 100000-VALUE-LAST, 1000000-VALUE-MID

**Information-based bars**: Advanced aggregation based on information flow

*   Examples: 1000-VALUE\_IMBALANCE-MID, 500-VALUE\_RUNS-LAST

The specification determines:

*   What triggers bar creation (aggregation method)
*   How often bars are created (step size)
*   Which price level to use for OHLCV calculation (price type)

*   **Parameters:**
    *   **step** (_int_) – The step size for bar aggregation. Must be positive.
        *   For time bars: interval in time units (1=1min, 5=5min, etc.)
        *   For tick bars: number of ticks per bar
        *   For volume/value bars: threshold amount
    *   **aggregation** ([_BarAggregation_](#nautilus_trader.model.data.BarAggregation)) – The aggregation method (MINUTE, TICK, VOLUME, VALUE, etc.)
    *   **price\_type** (_PriceType_) – The price type to use (BID, ASK, MID, LAST)
*   **Raises:** **ValueError** – If step is not valid or if invalid aggregation/price\_type combinations

#### aggregation

BarAggregation

Return the aggregation for the specification.

*   **Return type:** [BarAggregation](#nautilus_trader.model.data.BarAggregation)
*   **Type:** BarSpecification.aggregation

### _static_ check\_information\_aggregated(BarAggregation aggregation)

Check if the given aggregation is an information-based aggregation type.

Information-based aggregation creates bars based on market microstructure patterns and sequential runs of similar market events. These bars capture information flow and market efficiency patterns by detecting sequences of directionally similar price movements or trading activity.

Information-based aggregation types include:

*   `TICK_RUNS`: Bars created when runs of tick price movements occur
*   `VOLUME_RUNS`: Bars created when runs of volume patterns occur
*   `VALUE_RUNS`: Bars created when runs of value patterns occur

Runs are sequences of consecutive events with the same directional property (e.g., consecutive upticks or downticks). This aggregation method is useful for analyzing market microstructure, information flow, and detecting patterns in high-frequency trading activity.

This differs from time-based aggregation (fixed intervals) and threshold-based aggregation (activity levels), focusing instead on sequential patterns and information content of market events.

*   **Parameters:** **aggregation** ([_BarAggregation_](#nautilus_trader.model.data.BarAggregation)) – The aggregation type to check.
*   **Returns:** True if the aggregation is information-based, else False.
*   **Return type:** bool

### _static_ check\_threshold\_aggregated(BarAggregation aggregation)

Check if the given aggregation is a threshold-based aggregation type.

Threshold-based aggregation creates bars when accumulated market activity reaches predefined thresholds, providing activity-driven sampling rather than time-driven sampling. These bars capture market dynamics based on actual trading patterns and volumes.

Threshold-based aggregation types include:

*   `TICK`: Bars created after N ticks (price changes)
*   `TICK_IMBALANCE`: Bars created when tick imbalance reaches threshold
*   `VOLUME`: Bars created after N units of volume are traded
*   `VOLUME_IMBALANCE`: Bars created when volume imbalance reaches threshold
*   `VALUE`: Bars created after N units of notional value are traded
*   `VALUE_IMBALANCE`: Bars created when value imbalance reaches threshold

This differs from time-based aggregation which creates bars at fixed time intervals, and information-based aggregation which creates bars based on market microstructure patterns and runs.

*   **Parameters:** **aggregation** ([_BarAggregation_](#nautilus_trader.model.data.BarAggregation)) – The aggregation type to check.
*   **Returns:** True if the aggregation is threshold-based, else False.
*   **Return type:** bool

### _static_ check\_time\_aggregated(BarAggregation aggregation)

Check if the given aggregation is a time-based aggregation type.

Time-based aggregation creates bars at fixed time intervals, where each bar represents market data for a specific time period. These bars are emitted when the time interval expires, regardless of trading activity level.

Time-based aggregation types include:

*   `MILLISECOND`: Bars created every N milliseconds
*   `SECOND`: Bars created every N seconds
*   `MINUTE`: Bars created every N minutes
*   `HOUR`: Bars created every N hours
*   `DAY`: Bars created every N days (calendar days)
*   `WEEK`: Bars created every N weeks (calendar weeks)
*   `MONTH`: Bars created every N months (calendar months)
*   `YEAR`: Bars created every N years (calendar years)

This is distinct from threshold-based aggregation (TICK, VOLUME, VALUE) which creates bars when activity thresholds are reached, and information-based aggregation (RUNS) which creates bars based on market microstructure patterns.

*   **Parameters:** **aggregation** ([_BarAggregation_](#nautilus_trader.model.data.BarAggregation)) – The aggregation type to check.
*   **Returns:** True if the aggregation is time-based, else False.
*   **Return type:** bool

### _static_ from\_str(str value) → [BarSpecification](#nautilus_trader.model.data.BarSpecification)

Return a bar specification parsed from the given string.

*   **Parameters:** **value** (_str_) – The bar specification string to parse.
    
*   **Return type:** [BarSpecification](#nautilus_trader.model.data.BarSpecification)
    
*   **Raises:** **ValueError** – If value is not a valid string.
    

### _static_ from\_timedelta(timedelta duration, PriceType price\_type) → [BarSpecification](#nautilus_trader.model.data.BarSpecification)

Return a bar specification parsed from the given timedelta and price\_type.

*   **Parameters:**
    
    *   **duration** (_timedelta_) – The bar specification timedelta to parse.
    *   **price\_type** (_PriceType_) – The bar specification price\_type.
*   **Return type:** [BarSpecification](#nautilus_trader.model.data.BarSpecification)
    
*   **Raises:** **ValueError** – If duration is not rounded step of aggregation.
    

#### get\_interval\_ns(self) → uint64\_t

Return the interval length in nanoseconds for time-based bar specifications.

Converts the bar specification’s time interval to nanoseconds based on its aggregation type and step size. This method is used for time calculations and (TODO: bar alignment).

*   **Returns:** The interval length in nanoseconds.
*   **Return type:** uint64\_t
*   **Raises:** **ValueError** – If the aggregation is not a time-based aggregation.

#### is\_information\_aggregated(self) → bool

Return a value indicating whether the aggregation method is information-driven.

Information-based aggregation creates bars based on market microstructure patterns and sequential runs of similar market events. This aggregation method captures information flow, market efficiency patterns, and the sequential nature of trading activity by detecting directional runs.

Information-based aggregation types supported:

*   `TICK_RUNS`: Bars based on runs of directional tick movements (upticks/downticks)
*   `VOLUME_RUNS`: Bars based on runs of volume patterns and clustering
*   `VALUE_RUNS`: Bars based on runs of notional value patterns

A “run” is a sequence of consecutive market events with the same directional or categorical property. For example, a tick run might be 5 consecutive upticks followed by 3 consecutive downticks.

Information-based bars are ideal for:

*   Market microstructure analysis and information flow studies
*   Detecting patterns in high-frequency trading and market efficiency
*   Analyzing sequential dependencies in market data
*   Capturing information content rather than just time or activity levels
*   Studying market maker behavior and order flow dynamics

This differs from time-based aggregation (fixed time intervals) and threshold-based aggregation (activity levels), focusing instead on the sequential information content and patterns within market events.

*   **Returns:** True if the aggregation method is information-based, else False.
*   **Return type:** bool

#### SEE ALSO

Get timedelta for time-based bars:

```
>>> spec = BarSpecification(30, BarAggregation.SECOND, PriceType.LAST)>>> spec.timedeltadatetime.timedelta(seconds=30)
```

#### is\_threshold\_aggregated(self) → bool

Return a value indicating whether the aggregation method is threshold-based.

Threshold-based aggregation types trigger bar creation when cumulative activity reaches predefined levels, making them ideal for volume and value-driven analysis rather than time-based intervals.

**Threshold-Based Aggregation Types**

Activity threshold types supported:

*   `TICK`: Bars based on tick count thresholds (every N ticks)
*   `VOLUME`: Bars based on volume thresholds (every N units traded)
*   `VALUE`: Bars based on notional value thresholds (every N dollars/currency traded)

Imbalance threshold types supported:

*   `TICK_IMBALANCE`: Bars based on cumulative tick flow imbalances
*   `VOLUME_IMBALANCE`: Bars based on cumulative volume imbalances
*   `VALUE_IMBALANCE`: Bars based on cumulative value flow imbalances

Threshold-based bars are ideal for:

*   Volume and activity-based analysis independent of time
*   Capturing market activity during varying trading intensities
*   Equal-activity sampling for statistical analysis
*   Risk management based on position sizing and exposure levels
*   Algorithmic trading strategies sensitive to market participation

This differs from time-based aggregation (fixed time intervals) and information-based aggregation (information content patterns), focusing instead on measurable activity and participation thresholds.

*   **Returns:** True if the aggregation method is threshold-based, else False.
*   **Return type:** bool

#### SEE ALSO

[`check_threshold_aggregated`](#nautilus_trader.model.data.BarSpecification.check_threshold_aggregated) : Static method for threshold aggregation checking

[`is_time_aggregated`](#nautilus_trader.model.data.BarSpecification.is_time_aggregated) : Check for time-based aggregation

[`is_information_aggregated`](#nautilus_trader.model.data.BarSpecification.is_information_aggregated) : Check for information-based aggregation

#### is\_time\_aggregated(self) → bool

Return a value indicating whether the aggregation method is time-driven.

Time-based aggregation creates bars at fixed time intervals based on calendar or clock time, providing consistent temporal sampling of market data. Each bar covers a specific time period regardless of trading activity level.

Time-based aggregation types supported:

*   `MILLISECOND`: Fixed millisecond intervals (high-frequency sampling)
*   `SECOND`: Fixed second intervals (short-term patterns)
*   `MINUTE`: Fixed minute intervals (most common for retail trading)
*   `HOUR`: Fixed hour intervals (intraday analysis)
*   `DAY`: Fixed daily intervals (daily charts, longer-term analysis)
*   `WEEK`: Fixed weekly intervals (weekly patterns, medium-term trends)
*   `MONTH`: Fixed monthly intervals (long-term analysis, seasonal patterns)
*   `YEAR`: Fixed yearly intervals (annual trends, long-term investment)

Time-based bars are ideal for:

*   Regular time-series analysis and charting
*   Consistent temporal sampling across different market conditions
*   Traditional technical analysis and pattern recognition
*   Comparing market behavior across fixed time periods

This differs from threshold aggregation (volume/tick-based) which creates bars when activity levels are reached, and information aggregation which creates bars based on market microstructure patterns.

*   **Returns:** True if the aggregation method is time-based, else False.
*   **Return type:** bool

#### SEE ALSO

[`is_threshold_aggregated`](#nautilus_trader.model.data.BarSpecification.is_threshold_aggregated) : Check for threshold-based aggregation

[`is_information_aggregated`](#nautilus_trader.model.data.BarSpecification.is_information_aggregated) : Check for information-based aggregation

#### price\_type

PriceType

Return the price type for the specification.

*   **Return type:** PriceType
*   **Type:** BarSpecification.price\_type

#### step

int

Return the step size for the specification.

*   **Return type:** int
*   **Type:** BarSpecification.step

#### timedelta

pd.Timedelta

Return the timedelta for the specification.

*   **Return type:** pandas.Timedelta
*   **Raises:** **ValueError** – If aggregation is not a time aggregation, or is\`\`MONTH\`\` (which is ambiguous).
*   **Type:** BarSpecification.timedelta

## Class: BarType

Bases: `object`

BarType(InstrumentId instrument\_id, BarSpecification bar\_spec, AggregationSource aggregation\_source=AggregationSource.EXTERNAL) -> None

Represents a bar type including the instrument ID, bar specification and aggregation source.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The bar type’s instrument ID.
    *   **bar\_spec** ([_BarSpecification_](#nautilus_trader.model.data.BarSpecification)) – The bar type’s specification.
    *   **aggregation\_source** (_AggregationSource_ _,_ _default EXTERNAL_) – The bar type aggregation source. If `INTERNAL` the DataEngine will subscribe to the necessary ticks and aggregate bars accordingly. Else if `EXTERNAL` then bars will be subscribed to directly from the venue / data provider.

#### aggregation\_source

AggregationSource

Return the aggregation source for the bar type.

*   **Return type:** AggregationSource
*   **Type:** BarType.aggregation\_source

#### composite(self) → [BarType](#nautilus_trader.model.data.BarType)

### _static_ from\_str(str value) → [BarType](#nautilus_trader.model.data.BarType)

Return a bar type parsed from the given string.

*   **Parameters:** **value** (_str_) – The bar type string to parse.
*   **Return type:** [BarType](#nautilus_trader.model.data.BarType)
*   **Raises:** **ValueError** – If value is not a valid string.

#### id\_spec\_key(self) → tuple

Return the instrument ID and bar specification as a tuple key.

Useful as a hashmap key when aggregation source should be ignored, such as for indicator registration where INTERNAL and EXTERNAL bars should trigger the same indicators.

*   **Return type:** tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [BarSpecification](#nautilus_trader.model.data.BarSpecification)\]

#### instrument\_id

InstrumentId

Return the instrument ID for the bar type.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** BarType.instrument\_id

#### is\_composite(self) → bool

Return a value indicating whether the bar type corresponds to BarType::Composite in Rust.

*   **Return type:** bool

#### is\_externally\_aggregated(self) → bool

Return a value indicating whether the bar aggregation source is `EXTERNAL`.

*   **Return type:** bool

#### is\_internally\_aggregated(self) → bool

Return a value indicating whether the bar aggregation source is `INTERNAL`.

*   **Return type:** bool

#### is\_standard(self) → bool

Return a value indicating whether the bar type corresponds to BarType::Standard in Rust.

*   **Return type:** bool

### _static_ new\_composite(InstrumentId instrument\_id, BarSpecification bar\_spec, AggregationSource aggregation\_source, int composite\_step, BarAggregation composite\_aggregation, AggregationSource composite\_aggregation\_source) → [BarType](#nautilus_trader.model.data.BarType)

#### spec

BarSpecification

Return the specification for the bar type.

*   **Return type:** [BarSpecification](#nautilus_trader.model.data.BarSpecification)
*   **Type:** BarType.spec

#### standard(self) → [BarType](#nautilus_trader.model.data.BarType)

## Class: BookOrder

Bases: `object`

BookOrder(OrderSide side, Price price, Quantity size, uint64\_t order\_id) -> None

Represents an order in a book.

*   **Parameters:**
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price.
    *   **size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order size.
    *   **order\_id** (_uint64\_t_) – The order ID.

#### exposure(self) → double

Return the total exposure for this order (price \* size).

*   **Return type:** double

### _static_ from\_dict(dict values) → [BookOrder](#nautilus_trader.model.data.BookOrder)

Return an order from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [BookOrder](#nautilus_trader.model.data.BookOrder)

### _static_ from\_raw(OrderSide side, PriceRaw price\_raw, uint8\_t price\_prec, QuantityRaw size\_raw, uint8\_t size\_prec, uint64\_t order\_id) → [BookOrder](#nautilus_trader.model.data.BookOrder)

Return a book order from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use other higher-level construction methods instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **price\_raw** (_int_) – The order raw price (as a scaled fixed-point integer).
    *   **price\_prec** (_uint8\_t_) – The order price precision.
    *   **size\_raw** (_int_) – The order raw size (as a scaled fixed-point integer).
    *   **size\_prec** (_uint8\_t_) – The order size precision.
    *   **order\_id** (_uint64\_t_) – The order ID.
*   **Return type:** [BookOrder](#nautilus_trader.model.data.BookOrder)

#### order\_id

uint64\_t

Return the book orders side.

*   **Return type:** uint64\_t
*   **Type:** BookOrder.order\_id

#### price

Price

Return the book orders price.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** BookOrder.price

#### side

OrderSide

Return the book orders side.

*   **Return type:** OrderSide
*   **Type:** BookOrder.side

#### signed\_size(self) → double

Return the signed size of the order (negative for `SELL`).

*   **Return type:** double

#### size

Quantity

Return the book orders size.

*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Type:** BookOrder.size

### _static_ to\_dict(BookOrder obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: CustomData

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

CustomData(DataType data\_type, Data data) -> None

Provides a wrapper for custom data which includes data type information.

*   **Parameters:**
    *   **data\_type** ([_DataType_](#nautilus_trader.model.data.DataType)) – The data type.
    *   **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data object to wrap.

#### data

The data.

*   **Returns:** Data

#### data\_type

The data type.

*   **Returns:** DataType

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** CustomData.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** CustomData.ts\_init

## Class: DataType

Bases: `object`

DataType(type type, dict metadata=None) -> None

Represents a data type including metadata.

*   **Parameters:**
    *   **type** (_type_) – The Data type of the data.
    *   **metadata** (_dict_) – The data types metadata.
*   **Raises:**
    *   **ValueError** – If type is not either a subclass of Data or meets the Data contract.
    *   **TypeError** – If metadata contains a key or value which is not hashable.

#### WARNING

This class may be used as a key in hash maps throughout the system, thus the key and value contents of metadata must themselves be hashable.

#### metadata

The data types metadata.

*   **Returns:** dict\[str, object\]

#### topic

The data types topic string.

*   **Returns:** str

#### type

The Data type of the data.

*   **Returns:** type

## Class: FundingRateUpdate

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

FundingRateUpdate(InstrumentId instrument\_id, rate, uint64\_t ts\_event, uint64\_t ts\_init, next\_funding\_ns=None) -> None

Represents a funding rate update for a perpetual swap instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the funding rate.
    *   **rate** (_Decimal_) – The current funding rate.
    *   **next\_funding\_ns** (_int_ _,_ _optional_) – UNIX timestamp (nanoseconds) of the next funding payment (if available).
    *   **ts\_event** (_int_) – UNIX timestamp (nanoseconds) when the update occurred.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the data object was initialized.

### _static_ from\_dict(dict values) → [FundingRateUpdate](#nautilus_trader.model.data.FundingRateUpdate)

Return a funding rate update from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [FundingRateUpdate](#nautilus_trader.model.data.FundingRateUpdate)

### _static_ from\_pyo3(pyo3\_funding\_rate) → [FundingRateUpdate](#nautilus_trader.model.data.FundingRateUpdate)

Return a legacy Cython funding rate update converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_funding\_rate** (_nautilus\_pyo3.FundingRateUpdate_) – The pyo3 Rust funding rate update to convert from.
*   **Return type:** [FundingRateUpdate](#nautilus_trader.model.data.FundingRateUpdate)

### _static_ from\_pyo3\_list(list pyo3\_funding\_rates) → list\[[FundingRateUpdate](#nautilus_trader.model.data.FundingRateUpdate)\]

Return legacy Cython funding rate updates converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_funding\_rates** (_list_ \*\[\*_nautilus\_pyo3.FundingRateUpdate_ _\]_) – The pyo3 Rust funding rate updates to convert from.
*   **Return type:** list\[[FundingRateUpdate](#nautilus_trader.model.data.FundingRateUpdate)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

The instrument ID for the funding rate.

*   **Returns:** InstrumentId

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### next\_funding\_ns

UNIX timestamp (nanoseconds) of the next funding payment (if available, otherwise zero).

*   **Returns:** int or `None`

#### rate

The current funding rate.

*   **Returns:** Decimal

### _static_ to\_dict(FundingRateUpdate obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** FundingRateUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** FundingRateUpdate.ts\_init

## Class: IndexPriceUpdate

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

IndexPriceUpdate(InstrumentId instrument\_id, Price value, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents an index price update.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index price.
    *   **value** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The index price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the update occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.

### _static_ from\_dict(dict values) → [IndexPriceUpdate](#nautilus_trader.model.data.IndexPriceUpdate)

Return an index price from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [IndexPriceUpdate](#nautilus_trader.model.data.IndexPriceUpdate)

### _static_ from\_pyo3(pyo3\_index\_price) → [IndexPriceUpdate](#nautilus_trader.model.data.IndexPriceUpdate)

Return a legacy Cython index price converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_trade** (_nautilus\_pyo3.IndexPriceUpdate_) – The pyo3 Rust index price to convert from.
*   **Return type:** [IndexPriceUpdate](#nautilus_trader.model.data.IndexPriceUpdate)

### _static_ from\_pyo3\_list(list pyo3\_index\_prices) → list\[[IndexPriceUpdate](#nautilus_trader.model.data.IndexPriceUpdate)\]

Return legacy Cython index prices converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_index\_prices** (_list_ \*\[\*_nautilus\_pyo3.IndexPriceUpdate_ _\]_) – The pyo3 Rust index prices to convert from.
*   **Return type:** list\[[IndexPriceUpdate](#nautilus_trader.model.data.IndexPriceUpdate)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** IndexPriceUpdate.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

### _static_ to\_dict(IndexPriceUpdate obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.IndexPriceUpdate

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.IndexPriceUpdate

### _static_ to\_pyo3\_list(list index\_prices) → list\[nautilus\_pyo3.IndexPriceUpdate\]

Return pyo3 Rust index prices converted from the given legacy Cython objects.

*   **Parameters:** **mark\_prices** (_list_ _\[_[_IndexPriceUpdate_](#nautilus_trader.model.data.IndexPriceUpdate) _\]_) – The legacy Cython Rust index prices to convert from.
*   **Return type:** list\[nautilus\_pyo3.IndexPriceUpdate\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** IndexPriceUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** IndexPriceUpdate.ts\_init

#### value

Price

The mark price.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** IndexPriceUpdate.value

## Class: InstrumentClose

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

InstrumentClose(InstrumentId instrument\_id, Price close\_price, InstrumentCloseType close\_type, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents an instrument close at a venue.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **close\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The closing price for the instrument.
    *   **close\_type** (_InstrumentCloseType_) – The type of closing price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the close price event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### close\_price

The instrument close price.

*   **Returns:** Price

#### close\_type

The instrument close type.

*   **Returns:** InstrumentCloseType

### _static_ from\_dict(dict values) → [InstrumentClose](#nautilus_trader.model.data.InstrumentClose)

Return an instrument close price event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [InstrumentClose](#nautilus_trader.model.data.InstrumentClose)

### _static_ from\_pyo3(pyo3\_close) → [InstrumentClose](#nautilus_trader.model.data.InstrumentClose)

Return a legacy Cython instrument close converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_close** (_nautilus\_pyo3InstrumentClose._) – The pyo3 Rust instrument close to convert from.
*   **Return type:** [InstrumentClose](#nautilus_trader.model.data.InstrumentClose)

### _static_ from\_pyo3\_list(list pyo3\_closes) → list\[[InstrumentClose](#nautilus_trader.model.data.InstrumentClose)\]

Return legacy Cython instrument closes converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_closes** (_list_ \*\[\*_nautilus\_pyo3.InstrumentClose_ _\]_) – The pyo3 Rust instrument closes to convert from.
*   **Return type:** list\[[InstrumentClose](#nautilus_trader.model.data.InstrumentClose)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

The event instrument ID.

*   **Returns:** InstrumentId

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

### _static_ to\_dict(InstrumentClose obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.InstrumentClose

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.InstrumentClose

### _static_ to\_pyo3\_list(list closes) → list\[nautilus\_pyo3.InstrumentClose\]

Return pyo3 Rust index prices converted from the given legacy Cython objects.

*   **Parameters:** **closes** (_list_ _\[_[_InstrumentClose_](#nautilus_trader.model.data.InstrumentClose) _\]_) – The legacy Cython Rust instrument closes to convert from.
*   **Return type:** list\[nautilus\_pyo3.InstrumentClose\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the instance was created.

*   **Returns:** uint64\_t

## Class: InstrumentStatus

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

InstrumentStatus(InstrumentId instrument\_id, MarketStatusAction action, uint64\_t ts\_event, uint64\_t ts\_init, str reason=None, str trading\_event=None, bool is\_trading: bool | None = None, bool is\_quoting: bool | None = None, bool is\_short\_sell\_restricted: bool | None = None) -> None

Represents an event that indicates a change in an instrument market status.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the status change.
    *   **action** (_MarketStatusAction_) – The instrument market status action.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the status event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reason** (_str_ _,_ _optional_) – Additional details about the cause of the status change.
    *   **trading\_event** (_str_ _,_ _optional_) – Further information about the status change (if provided).
    *   **is\_trading** (_bool_ _,_ _optional_) – The state of trading in the instrument.
    *   **is\_quoting** (_bool_ _,_ _optional_) – The state of quoting in the instrument.
    *   **is\_short\_sell\_restricted** (_bool_ _,_ _optional_) – The state of short sell restrictions for the instrument (if applicable).

#### action

The instrument market status action.

*   **Returns:** MarketStatusAction

### _static_ from\_dict(dict values) → [InstrumentStatus](#nautilus_trader.model.data.InstrumentStatus)

Return an instrument status update from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [InstrumentStatus](#nautilus_trader.model.data.InstrumentStatus)

### _static_ from\_pyo3(pyo3\_status) → [InstrumentStatus](#nautilus_trader.model.data.InstrumentStatus)

Return a legacy Cython quote tick converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_status** (_nautilus\_pyo3.InstrumentStatus_) – The pyo3 Rust instrument status to convert from.
*   **Return type:** [InstrumentStatus](#nautilus_trader.model.data.InstrumentStatus)

### _static_ from\_pyo3\_list(list pyo3\_status\_list) → list\[[QuoteTick](#nautilus_trader.model.data.QuoteTick)\]

Return legacy Cython instrument status converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_status\_list** (_list_ \*\[\*_nautilus\_pyo3.InstrumentStatus_ _\]_) – The pyo3 Rust instrument status list to convert from.
*   **Return type:** list\[[InstrumentStatus](#nautilus_trader.model.data.InstrumentStatus)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

The instrument ID.

*   **Returns:** InstrumentId

#### is\_quoting

bool | None

Return the state of quoting in the instrument (if known).

*   **Return type:** bool or `None`
*   **Type:** InstrumentStatus.is\_quoting

#### is\_short\_sell\_restricted

bool | None

Return the state of short sell restrictions for the instrument (if known and applicable).

*   **Return type:** bool or `None`
*   **Type:** InstrumentStatus.is\_short\_sell\_restricted

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_trading

bool | None

Return the state of trading in the instrument (if known).

*   **Return type:** bool or `None`
*   **Type:** InstrumentStatus.is\_trading

#### reason

Additional details about the cause of the status change.

*   **Returns:** str or `None`

### _static_ to\_dict(InstrumentStatus obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.InstrumentStatus

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.InstrumentStatus

#### trading\_event

Further information about the status change (if provided).

*   **Returns:** str or `None`

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the instance was created.

*   **Returns:** uint64\_t

## Class: MarkPriceUpdate

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

MarkPriceUpdate(InstrumentId instrument\_id, Price value, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a mark price update.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark price.
    *   **value** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The mark price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the update occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.

### _static_ from\_dict(dict values) → [MarkPriceUpdate](#nautilus_trader.model.data.MarkPriceUpdate)

Return a mark price from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [MarkPriceUpdate](#nautilus_trader.model.data.MarkPriceUpdate)

### _static_ from\_pyo3(pyo3\_mark\_price) → [MarkPriceUpdate](#nautilus_trader.model.data.MarkPriceUpdate)

Return a legacy Cython mark price converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_trade** (_nautilus\_pyo3.MarkPriceUpdate_) – The pyo3 Rust mark price to convert from.
*   **Return type:** [MarkPriceUpdate](#nautilus_trader.model.data.MarkPriceUpdate)

### _static_ from\_pyo3\_list(list pyo3\_mark\_prices) → list\[[MarkPriceUpdate](#nautilus_trader.model.data.MarkPriceUpdate)\]

Return legacy Cython trades converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_mark\_prices** (_list_ \*\[\*_nautilus\_pyo3.MarkPriceUpdate_ _\]_) – The pyo3 Rust mark prices to convert from.
*   **Return type:** list\[[MarkPriceUpdate](#nautilus_trader.model.data.MarkPriceUpdate)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** MarkPriceUpdate.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

### _static_ to\_dict(MarkPriceUpdate obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.MarkPriceUpdate

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.MarkPriceUpdate

### _static_ to\_pyo3\_list(list mark\_prices) → list\[nautilus\_pyo3.MarkPriceUpdate\]

Return pyo3 Rust mark prices converted from the given legacy Cython objects.

*   **Parameters:** **mark\_prices** (_list_ _\[_[_MarkPriceUpdate_](#nautilus_trader.model.data.MarkPriceUpdate) _\]_) – The legacy Cython Rust mark prices to convert from.
*   **Return type:** list\[nautilus\_pyo3.MarkPriceUpdate\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** MarkPriceUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** MarkPriceUpdate.ts\_init

#### value

Price

The mark price.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** MarkPriceUpdate.value

## Class: OrderBookDelta

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBookDelta(InstrumentId instrument\_id, BookAction action, BookOrder order: BookOrder | None, uint8\_t flags, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a single update/difference on an OrderBook.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the book.
    *   **action** (BookAction {`ADD`, `UPDATE`, `DELETE`, `CLEAR`}) – The order book delta action.
    *   **order** (BookOrder or `None`) – The book order for the delta.
    *   **flags** (_uint8\_t_) – The record flags bit field, indicating event end and data information. A value of zero indicates no flags.
    *   **sequence** (_uint64\_t_) – The unique sequence number for the update. If no sequence number provided in the source data then use a value of zero.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:** **ValueError** – If action is ADD or UPDATE and order.size is not positive (> 0).

#### action

BookAction

Return the deltas book action {`ADD`, `UPDATE`, `DELETE`, `CLEAR`}

*   **Return type:** BookAction
*   **Type:** OrderBookDelta.action

### _static_ capsule\_from\_list(list items)

### _static_ clear(InstrumentId instrument\_id, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init)

Return an order book delta which acts as an initial `CLEAR`.

*   **Return type:** [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

#### flags

uint8\_t

Return the flags for the delta.

*   **Return type:** uint8\_t
*   **Type:** OrderBookDelta.flags

### _static_ from\_dict(dict values) → [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

Return an order book delta from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

### _static_ from\_pyo3(pyo3\_delta) → [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

Return a legacy Cython order book delta converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_delta** (_nautilus\_pyo3.OrderBookDelta_) – The pyo3 Rust order book delta to convert from.
*   **Return type:** [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

### _static_ from\_pyo3\_list(list pyo3\_deltas) → list\[[OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)\]

Return legacy Cython order book deltas converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_deltas** (_list_ \*\[\*_nautilus\_pyo3.OrderBookDelta_ _\]_) – The pyo3 Rust order book deltas to convert from.
*   **Return type:** list\[[OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)\]

### _static_ from\_raw(InstrumentId instrument\_id, BookAction action, OrderSide side, PriceRaw price\_raw, uint8\_t price\_prec, QuantityRaw size\_raw, uint8\_t size\_prec, uint64\_t order\_id, uint8\_t flags, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init) → [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

Return an order book delta from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use other higher-level construction methods instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The trade instrument ID.
    *   **action** (BookAction {`ADD`, `UPDATE`, `DELETE`, `CLEAR`}) – The order book delta action.
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **price\_raw** (_int_) – The order raw price (as a scaled fixed-point integer).
    *   **price\_prec** (_uint8\_t_) – The order price precision.
    *   **size\_raw** (_int_) – The order raw size (as a scaled fixed-point integer).
    *   **size\_prec** (_uint8\_t_) – The order size precision.
    *   **order\_id** (_uint64\_t_) – The order ID.
    *   **flags** (_uint8\_t_) – The record flags bit field, indicating event end and data information. A value of zero indicates no flags.
    *   **sequence** (_uint64\_t_) – The unique sequence number for the update. If no sequence number provided in the source data then use a value of zero.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Return type:** [OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the deltas book instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderBookDelta.instrument\_id

#### is\_add

BookAction

If the deltas book action is an `ADD`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_add

#### is\_clear

BookAction

If the deltas book action is a `CLEAR`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_clear

#### is\_delete

BookAction

If the deltas book action is a `DELETE`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_delete

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_update

BookAction

If the deltas book action is an `UPDATE`.

*   **Return type:** bool
*   **Type:** OrderBookDelta.is\_update

### _static_ list\_from\_capsule(capsule) → list\[[OrderBookDelta](#nautilus_trader.model.data.OrderBookDelta)\]

#### order

BookOrder | None

Return the deltas book order for the action.

*   **Return type:** [BookOrder](#nautilus_trader.model.data.BookOrder)
*   **Type:** OrderBookDelta.order

#### sequence

uint64\_t

Return the sequence number for the delta.

*   **Return type:** uint64\_t
*   **Type:** OrderBookDelta.sequence

### _static_ to\_dict(OrderBookDelta obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

### _static_ to\_pyo3\_list(list deltas) → list\[nautilus\_pyo3.OrderBookDelta\]

Return pyo3 Rust order book deltas converted from the given legacy Cython objects.

*   **Parameters:** **pyo3\_deltas** (_list_ _\[_[_OrderBookDelta_](#nautilus_trader.model.data.OrderBookDelta) _\]_) – The pyo3 Rust order book deltas to convert from.
*   **Return type:** list\[nautilus\_pyo3.OrderBookDelta\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBookDelta.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBookDelta.ts\_init

## Class: OrderBookDeltas

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBookDeltas(InstrumentId instrument\_id, list deltas) -> None

Represents a batch of OrderBookDelta updates for an OrderBook.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the book.
    *   **deltas** (_list_ _\[_[_OrderBookDelta_](#nautilus_trader.model.data.OrderBookDelta) _\]_) – The batch of order book changes.
*   **Raises:** **ValueError** – If deltas is an empty list.

### _static_ batch(list data: list\[OrderBookDelta\]) → list\[[OrderBookDeltas](#nautilus_trader.model.data.OrderBookDeltas)\]

Groups the given list of OrderBookDelta records into batches, creating OrderBookDeltas objects when an F\_LAST flag is encountered.

The method iterates through the data list and appends each OrderBookDelta to the current batch. When an F\_LAST flag is found, it indicates the end of a batch. The batch is then appended to the list of completed batches and a new batch is started.

*   **Return type:** list\[[OrderBookDeltas](#nautilus_trader.model.data.OrderBookDeltas)\]
*   **Raises:**
    *   **ValueError** – If data is empty.
    *   **TypeError** – If data is not a list of OrderBookDelta.

#### WARNING

UserWarning : If there are remaining deltas in the final batch after the last F\_LAST flag.

#### deltas

list\[OrderBookDelta\]

Return the contained deltas.

*   **Return type:** list\[[OrderBookDeltas](#nautilus_trader.model.data.OrderBookDeltas)\]
*   **Type:** OrderBookDeltas.deltas

#### flags

uint8\_t

Return the flags for the last delta.

*   **Return type:** uint8\_t
*   **Type:** OrderBookDeltas.flags

### _static_ from\_dict(dict values) → [OrderBookDeltas](#nautilus_trader.model.data.OrderBookDeltas)

Return order book deltas from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderBookDeltas](#nautilus_trader.model.data.OrderBookDeltas)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the deltas book instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderBookDeltas.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_snapshot

bool

If the deltas is a snapshot.

*   **Return type:** bool
*   **Type:** OrderBookDeltas.is\_snapshot

#### sequence

uint64\_t

Return the sequence number for the last delta.

*   **Return type:** uint64\_t
*   **Type:** OrderBookDeltas.sequence

#### to\_capsule(self)

### _static_ to\_dict(OrderBookDeltas obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self)

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.OrderBookDeltas

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBookDeltas.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBookDeltas.ts\_init

## Class: OrderBookDepth10

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

OrderBookDepth10(InstrumentId instrument\_id, list bids, list asks, list bid\_counts, list ask\_counts, uint8\_t flags, uint64\_t sequence, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a self-contained order book update with a fixed depth of 10 levels per side.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the book.
    *   **bids** (_list_ _\[_[_BookOrder_](#nautilus_trader.model.data.BookOrder) _\]_) – The bid side orders for the update.
    *   **asks** (_list_ _\[_[_BookOrder_](#nautilus_trader.model.data.BookOrder) _\]_) – The ask side orders for the update.
    *   **bid\_counts** (_list_ \*\[\*_uint32\_t_ _\]_) – The count of bid orders per level for the update. Can be zeros if data not available.
    *   **ask\_counts** (_list_ \*\[\*_uint32\_t_ _\]_) – The count of ask orders per level for the update. Can be zeros if data not available.
    *   **flags** (_uint8\_t_) – The record flags bit field, indicating event end and data information. A value of zero indicates no flags.
    *   **sequence** (_uint64\_t_) – The unique sequence number for the update. If no sequence number provided in the source data then use a value of zero.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If bids, asks, bid\_counts, ask\_counts lengths are greater than 10.
    *   **ValueError** – If bids, asks, bid\_counts, ask\_counts lengths are not equal.

#### ask\_counts

list\[uint32\_t\]

Return the count of ask orders level for the update.

*   **Return type:** list\[uint32\_t\]
*   **Type:** OrderBookDepth10.ask\_counts

#### asks

list\[BookOrder\]

Return the ask orders for the update.

*   **Return type:** list\[[BookOrder](#nautilus_trader.model.data.BookOrder)\]
*   **Type:** OrderBookDepth10.asks

#### bid\_counts

list\[uint32\_t\]

Return the count of bid orders per level for the update.

*   **Return type:** list\[uint32\_t\]
*   **Type:** OrderBookDepth10.bid\_counts

#### bids

list\[BookOrder\]

Return the bid orders for the update.

*   **Return type:** list\[[BookOrder](#nautilus_trader.model.data.BookOrder)\]
*   **Type:** OrderBookDepth10.bids

### _static_ capsule\_from\_list(list items)

#### flags

uint8\_t

Return the flags for the depth update.

*   **Return type:** uint8\_t
*   **Type:** OrderBookDepth10.flags

### _static_ from\_dict(dict values) → [OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)

Return order book depth from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)

### _static_ from\_pyo3(pyo3\_depth) → [OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)

Return a legacy Cython order book depth converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_depth** (_nautilus\_pyo3.OrderBookDepth10_) – The pyo3 Rust order book depth to convert from.
*   **Return type:** [OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)

### _static_ from\_pyo3\_list(pyo3\_depths) → list\[[OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)\]

Return legacy Cython order book depths converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_depths** (_nautilus\_pyo3.OrderBookDepth10_) – The pyo3 Rust order book depths to convert from.
*   **Return type:** list\[[OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the depth updates book instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderBookDepth10.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

### _static_ list\_from\_capsule(capsule) → list\[[OrderBookDepth10](#nautilus_trader.model.data.OrderBookDepth10)\]

#### sequence

uint64\_t

Return the sequence number for the depth update.

*   **Return type:** uint64\_t
*   **Type:** OrderBookDepth10.sequence

### _static_ to\_dict(OrderBookDepth10 obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_quote\_tick(self) → [QuoteTick](#nautilus_trader.model.data.QuoteTick)

Return a QuoteTick created from the top of book levels.

Returns `None` when the top-of-book bid or ask is missing or invalid (NULL order or zero size).

*   **Return type:** QuoteTick or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** OrderBookDepth10.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderBookDepth10.ts\_init

## Class: QuoteTick

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

QuoteTick(InstrumentId instrument\_id, Price bid\_price, Price ask\_price, Quantity bid\_size, Quantity ask\_size, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a single quote tick in a market.

Contains information about the best top-of-book bid and ask.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The quotes instrument ID.
    *   **bid\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The top-of-book bid price.
    *   **ask\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The top-of-book ask price.
    *   **bid\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The top-of-book bid size.
    *   **ask\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The top-of-book ask size.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If bid.precision != ask.precision.
    *   **ValueError** – If bid\_size.precision != ask\_size.precision.

#### ask\_price

Price

Return the top-of-book ask price.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** QuoteTick.ask\_price

#### ask\_size

Quantity

Return the top-of-book ask size.

*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Type:** QuoteTick.ask\_size

#### bid\_price

Price

Return the top-of-book bid price.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** QuoteTick.bid\_price

#### bid\_size

Quantity

Return the top-of-book bid size.

*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Type:** QuoteTick.bid\_size

### _static_ capsule\_from\_list(list items)

#### extract\_price(self, PriceType price\_type) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Extract the price for the given price type.

*   **Parameters:** **price\_type** (_PriceType_) – The price type to extract.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### extract\_size(self, PriceType price\_type) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Extract the size for the given price type.

*   **Parameters:** **price\_type** (_PriceType_) – The price type to extract.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

### _static_ from\_dict(dict values) → [QuoteTick](#nautilus_trader.model.data.QuoteTick)

Return a quote tick parsed from the given values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [QuoteTick](#nautilus_trader.model.data.QuoteTick)

### _static_ from\_pyo3(pyo3\_quote) → [QuoteTick](#nautilus_trader.model.data.QuoteTick)

Return a legacy Cython quote tick converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_quote** (_nautilus\_pyo3.QuoteTick_) – The pyo3 Rust quote tick to convert from.
*   **Return type:** [QuoteTick](#nautilus_trader.model.data.QuoteTick)

### _static_ from\_pyo3\_list(list pyo3\_quotes) → list\[[QuoteTick](#nautilus_trader.model.data.QuoteTick)\]

Return legacy Cython quotes converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_quotes** (_list_ \*\[\*_nautilus\_pyo3.QuoteTick_ _\]_) – The pyo3 Rust quotes to convert from.
*   **Return type:** list\[[QuoteTick](#nautilus_trader.model.data.QuoteTick)\]

### _static_ from\_raw(InstrumentId instrument\_id, PriceRaw bid\_price\_raw, PriceRaw ask\_price\_raw, uint8\_t bid\_price\_prec, uint8\_t ask\_price\_prec, QuantityRaw bid\_size\_raw, QuantityRaw ask\_size\_raw, uint8\_t bid\_size\_prec, uint8\_t ask\_size\_prec, uint64\_t ts\_event, uint64\_t ts\_init) → [QuoteTick](#nautilus_trader.model.data.QuoteTick)

Return a quote tick from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use the regular constructor or `from_dict` instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The quotes instrument ID.
    *   **bid\_price\_raw** (_int_) – The raw top-of-book bid price (as a scaled fixed-point integer).
    *   **ask\_price\_raw** (_int_) – The raw top-of-book ask price (as a scaled fixed-point integer).
    *   **bid\_price\_prec** (_uint8\_t_) – The bid price precision.
    *   **ask\_price\_prec** (_uint8\_t_) – The ask price precision.
    *   **bid\_size\_raw** (_int_) – The raw top-of-book bid size (as a scaled fixed-point integer).
    *   **ask\_size\_raw** (_int_) – The raw top-of-book ask size (as a scaled fixed-point integer).
    *   **bid\_size\_prec** (_uint8\_t_) – The bid size precision.
    *   **ask\_size\_prec** (_uint8\_t_) – The ask size precision.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Return type:** [QuoteTick](#nautilus_trader.model.data.QuoteTick)
*   **Raises:**
    *   **ValueError** – If bid\_price\_prec != ask\_price\_prec.
    *   **ValueError** – If bid\_size\_prec != ask\_size\_prec.
    *   **ValueError** – If any raw price/size value is invalid for the given precision.

### _static_ from\_raw\_arrays\_to\_list(InstrumentId instrument\_id: InstrumentId, int price\_prec: int, int size\_prec: int, bid\_prices\_raw: np.ndarray, ask\_prices\_raw: np.ndarray, bid\_sizes\_raw: np.ndarray, ask\_sizes\_raw: np.ndarray, ts\_events: np.ndarray, ts\_inits: np.ndarray) → list\[[QuoteTick](#nautilus_trader.model.data.QuoteTick)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the tick instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** QuoteTick.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

### _static_ list\_from\_capsule(capsule) → list\[[QuoteTick](#nautilus_trader.model.data.QuoteTick)\]

### _static_ to\_dict(QuoteTick obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.QuoteTick

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.QuoteTick

### _static_ to\_pyo3\_list(list quotes) → list\[nautilus\_pyo3.QuoteTick\]

Return pyo3 Rust quotes converted from the given legacy Cython objects.

*   **Parameters:** **quotes** (_list_ _\[_[_QuoteTick_](#nautilus_trader.model.data.QuoteTick) _\]_) – The legacy Cython quotes to convert from.
*   **Return type:** list\[nautilus\_pyo3.QuoteTick\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** QuoteTick.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** QuoteTick.ts\_init

## Class: TradeTick

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

TradeTick(InstrumentId instrument\_id, Price price, Quantity size, AggressorSide aggressor\_side, TradeId trade\_id, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a single trade tick in a market.

Contains information about a single unique trade which matched buyer and seller counterparties.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The trade instrument ID.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The traded price.
    *   **size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The traded size.
    *   **aggressor\_side** (_AggressorSide_) – The trade aggressor side.
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The trade match ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If trade\_id is not a valid string.
    *   **ValueError** – If size is not positive (> 0).

#### aggressor\_side

AggressorSide

Return the ticks aggressor side.

*   **Return type:** AggressorSide
*   **Type:** TradeTick.aggressor\_side

### _static_ capsule\_from\_list(items)

### _static_ from\_dict(dict values) → [TradeTick](#nautilus_trader.model.data.TradeTick)

Return a trade tick from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [TradeTick](#nautilus_trader.model.data.TradeTick)

### _static_ from\_pyo3(pyo3\_trade) → [TradeTick](#nautilus_trader.model.data.TradeTick)

Return a legacy Cython trade tick converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_trade** (_nautilus\_pyo3.TradeTick_) – The pyo3 Rust trade tick to convert from.
*   **Return type:** [TradeTick](#nautilus_trader.model.data.TradeTick)

### _static_ from\_pyo3\_list(list pyo3\_trades) → list\[[TradeTick](#nautilus_trader.model.data.TradeTick)\]

Return legacy Cython trades converted from the given pyo3 Rust objects.

*   **Parameters:** **pyo3\_trades** (_list_ \*\[\*_nautilus\_pyo3.TradeTick_ _\]_) – The pyo3 Rust trades to convert from.
*   **Return type:** list\[[TradeTick](#nautilus_trader.model.data.TradeTick)\]

### _static_ from\_raw(InstrumentId instrument\_id, PriceRaw price\_raw, uint8\_t price\_prec, QuantityRaw size\_raw, uint8\_t size\_prec, AggressorSide aggressor\_side, TradeId trade\_id, uint64\_t ts\_event, uint64\_t ts\_init) → [TradeTick](#nautilus_trader.model.data.TradeTick)

Return a trade tick from the given raw values.

#### WARNING

This method is primarily for **internal use**. Most users should use the regular constructor or `from_dict` instead.

All raw price/size values **must** be valid multiples of the scale factor for the given precision. Invalid raw values will raise a `ValueError`. See: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The trade instrument ID.
    *   **price\_raw** (_int_) – The traded raw price (as a scaled fixed-point integer).
    *   **price\_prec** (_uint8\_t_) – The traded price precision.
    *   **size\_raw** (_int_) – The traded raw size (as a scaled fixed-point integer).
    *   **size\_prec** (_uint8\_t_) – The traded size precision.
    *   **aggressor\_side** (_AggressorSide_) – The trade aggressor side.
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The trade match ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the tick event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Return type:** [TradeTick](#nautilus_trader.model.data.TradeTick)
*   **Raises:** **ValueError** – If any raw price/size value is invalid for the given precision.

### _static_ from\_raw\_arrays\_to\_list(InstrumentId instrument\_id, uint8\_t price\_prec, uint8\_t size\_prec, double\[:\] prices\_raw, double\[:\] sizes\_raw, uint8\_t\[:\] aggressor\_sides, list trade\_ids, uint64\_t\[:\] ts\_events, uint64\_t\[:\] ts\_inits) → list\[[TradeTick](#nautilus_trader.model.data.TradeTick)\]

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### instrument\_id

InstrumentId

Return the ticks instrument ID.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** TradeTick.instrument\_id

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

### _static_ list\_from\_capsule(capsule) → list\[[TradeTick](#nautilus_trader.model.data.TradeTick)\]

#### price

Price

Return the ticks price.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** TradeTick.price

#### size

Quantity

Return the ticks size.

*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Type:** TradeTick.size

### _static_ to\_dict(TradeTick obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_pyo3(self) → nautilus\_pyo3.TradeTick

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.TradeTick

### _static_ to\_pyo3\_list(list trades) → list\[nautilus\_pyo3.TradeTick\]

Return pyo3 Rust trades converted from the given legacy Cython objects.

*   **Parameters:** **ticks** (_list_ _\[_[_TradeTick_](#nautilus_trader.model.data.TradeTick) _\]_) – The legacy Cython Rust trades to convert from.
*   **Return type:** list\[nautilus\_pyo3.TradeTick\]

#### trade\_id

InstrumentId

Return the ticks trade match ID.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** TradeTick.trade\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** TradeTick.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** TradeTick.ts\_init

### bar\_aggregation\_not\_implemented\_message(BarAggregation aggregation) → str

### capsule\_to\_data(capsule) → [Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)

### capsule\_to\_list(capsule) → list

### supported\_bar\_aggregations\_str() → str

---



# Events

Defines the fundamental event types represented within the trading domain.

## Class: AccountState

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

AccountState(AccountId account\_id, AccountType account\_type, Currency base\_currency, bool reported, list balances, list margins, dict info, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event which includes information on the state of the account.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **account\_type** (_AccountType_) – The account type for the event.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The account base currency. Use None for multi-currency accounts.
    *   **reported** (_bool_) – If the state is reported from the exchange (otherwise system calculated).
    *   **balances** (_list_ _\[_[_AccountBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance) _\]_) – The account balances.
    *   **margins** (_list_ _\[_[_MarginBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.MarginBalance) _\]_) – The margin balances (can be empty).
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The additional implementation specific account information.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the account state event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Raises:** **ValueError** – If balances is empty.

#### account\_id

The account ID associated with the event.

*   **Returns:** AccountId

#### account\_type

The account type for the event.

*   **Returns:** AccountType

#### balances

The account balances.

*   **Returns:** list\[AccountBalance\]

#### base\_currency

The account type for the event.

*   **Returns:** Currency or `None`

### _static_ from\_dict(dict values) → [AccountState](#nautilus_trader.model.events.AccountState)

Return an account state event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [AccountState](#nautilus_trader.model.events.AccountState)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** AccountState.id

#### info

The additional implementation specific account information.

*   **Returns:** dict\[str, object\]

#### is\_reported

If the state is reported from the exchange (otherwise system calculated).

*   **Returns:** bool

#### margins

The margin balances.

*   **Returns:** list\[MarginBalance\]

### _static_ to\_dict(AccountState obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** AccountState.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** AccountState.ts\_init

## Class: OrderAccepted

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderAccepted(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, AccountId account\_id, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been accepted by the trading venue.

This event often corresponds to a NEW OrdStatus <39> field in FIX execution reports.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order accepted event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderAccepted.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderAccepted.client\_order\_id

### _static_ from\_dict(dict values) → [OrderAccepted](#nautilus_trader.model.events.OrderAccepted)

Return an order accepted event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderAccepted](#nautilus_trader.model.events.OrderAccepted)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderAccepted.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderAccepted.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderAccepted.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderAccepted.strategy\_id

### _static_ to\_dict(OrderAccepted obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderAccepted.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderAccepted.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderAccepted.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderAccepted.venue\_order\_id

## Class: OrderCancelRejected

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderCancelRejected(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, str reason, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where a CancelOrder command has been rejected by the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **reason** (_str_) – The order cancel rejected reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order cancel rejected event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderCancelRejected.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderCancelRejected.client\_order\_id

### _static_ from\_dict(dict values) → [OrderCancelRejected](#nautilus_trader.model.events.OrderCancelRejected)

Return an order cancel rejected event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderCancelRejected](#nautilus_trader.model.events.OrderCancelRejected)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderCancelRejected.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderCancelRejected.instrument\_id

#### reason

str

Return the reason the order was rejected.

*   **Return type:** str
*   **Type:** OrderCancelRejected.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderCancelRejected.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderCancelRejected.strategy\_id

### _static_ to\_dict(OrderCancelRejected obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderCancelRejected.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderCancelRejected.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderCancelRejected.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderCancelRejected.venue\_order\_id

## Class: OrderCanceled

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderCanceled(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been canceled at the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when order canceled event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderCanceled.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderCanceled.client\_order\_id

### _static_ from\_dict(dict values) → [OrderCanceled](#nautilus_trader.model.events.OrderCanceled)

Return an order canceled event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderCanceled](#nautilus_trader.model.events.OrderCanceled)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderCanceled.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderCanceled.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderCanceled.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderCanceled.strategy\_id

### _static_ to\_dict(OrderCanceled obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderCanceled.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderCanceled.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderCanceled.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderCanceled.venue\_order\_id

## Class: OrderDenied

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderDenied(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, str reason, UUID4 event\_id, uint64\_t ts\_init)

Represents an event where an order has been denied by the Nautilus system.

This could be due an unsupported feature, a risk limit exceedance, or for any other reason that an otherwise valid order is not able to be submitted.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **reason** (_str_) – The order denied reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderDenied.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderDenied.client\_order\_id

### _static_ from\_dict(dict values) → [OrderDenied](#nautilus_trader.model.events.OrderDenied)

Return an order denied event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderDenied](#nautilus_trader.model.events.OrderDenied)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderDenied.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderDenied.instrument\_id

#### reason

str

Return the reason the order was denied.

*   **Return type:** str
*   **Type:** OrderDenied.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderDenied.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderDenied.strategy\_id

### _static_ to\_dict(OrderDenied obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderDenied.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderDenied.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderDenied.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderDenied.venue\_order\_id

## Class: OrderEmulated

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderEmulated(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, UUID4 event\_id, uint64\_t ts\_init)

Represents an event where an order has become emulated by the Nautilus system.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderEmulated.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderEmulated.client\_order\_id

### _static_ from\_dict(dict values) → [OrderEmulated](#nautilus_trader.model.events.OrderEmulated)

Return an order emulated event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderEmulated](#nautilus_trader.model.events.OrderEmulated)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderEmulated.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderEmulated.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderEmulated.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderEmulated.strategy\_id

### _static_ to\_dict(OrderEmulated obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderEmulated.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderEmulated.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderEmulated.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderEmulated.venue\_order\_id

## Class: OrderEvent

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

The abstract base class for all order events.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderEvent.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderEvent.client\_order\_id

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderEvent.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderEvent.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderEvent.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderEvent.strategy\_id

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderEvent.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderEvent.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderEvent.venue\_order\_id

## Class: OrderExpired

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderExpired(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has expired at the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order expired event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderExpired.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderExpired.client\_order\_id

### _static_ from\_dict(dict values) → [OrderExpired](#nautilus_trader.model.events.OrderExpired)

Return an order expired event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderExpired](#nautilus_trader.model.events.OrderExpired)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderExpired.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderExpired.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderExpired.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderExpired.strategy\_id

### _static_ to\_dict(OrderExpired obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderExpired.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderExpired.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderExpired.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderExpired.venue\_order\_id

## Class: OrderFilled

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderFilled(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, AccountId account\_id, TradeId trade\_id, PositionId position\_id: PositionId | None, OrderSide order\_side, OrderType order\_type, Quantity last\_qty, Price last\_px, Currency currency, Money commission, LiquiditySide liquidity\_side, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False, dict info=None)

Represents an event where an order has been filled at the exchange.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The trade match ID (assigned by the venue).
    *   **position\_id** (PositionId or `None`) – The position ID associated with the order fill (assigned by the venue).
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The execution order side.
    *   **order\_type** (_OrderType_) – The execution order type.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The fill quantity for this execution.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The fill price for this execution (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency of the price.
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The fill commission.
    *   **liquidity\_side** (LiquiditySide {`NO_LIQUIDITY_SIDE`, `MAKER`, `TAKER`}) – The execution liquidity side.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order filled event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional fill information.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If last\_qty is not positive (> 0).

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderFilled.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderFilled.client\_order\_id

#### commission

The commission generated from the fill.

*   **Returns:** Money

#### currency

The currency of the price.

*   **Returns:** Currency

### _static_ from\_dict(dict values) → [OrderFilled](#nautilus_trader.model.events.OrderFilled)

Return an order filled event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderFilled](#nautilus_trader.model.events.OrderFilled)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderFilled.id

#### info

The additional fill information.

*   **Returns:** dict\[str, object\]

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderFilled.instrument\_id

#### is\_buy

Return whether the fill order side is `BUY`.

*   **Return type:** bool

#### is\_sell

Return whether the fill order side is `SELL`.

*   **Return type:** bool

#### last\_px

The fill price for this execution.

*   **Returns:** Price

#### last\_qty

The fill quantity.

*   **Returns:** Quantity

#### liquidity\_side

The liquidity side of the event {`MAKER`, `TAKER`}.

*   **Returns:** LiquiditySide

#### order\_side

The order side.

*   **Returns:** OrderSide

#### order\_type

The order type.

*   **Returns:** OrderType

#### position\_id

The position ID (assigned by the venue).

*   **Returns:** PositionId or `None`

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderFilled.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderFilled.strategy\_id

### _static_ to\_dict(OrderFilled obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trade\_id

The trade match ID (assigned by the venue).

*   **Returns:** TradeId

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderFilled.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderFilled.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderFilled.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderFilled.venue\_order\_id

## Class: OrderInitialized

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderInitialized(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, OrderType order\_type, Quantity quantity, TimeInForce time\_in\_force, bool post\_only, bool reduce\_only, bool quote\_quantity, dict options, TriggerType emulation\_trigger, InstrumentId trigger\_instrument\_id: InstrumentId | None, ContingencyType contingency\_type, OrderListId order\_list\_id: OrderListId | None, list linked\_order\_ids: list\[ClientOrderId\] | None, ClientOrderId parent\_order\_id: ClientOrderId | None, ExecAlgorithmId exec\_algorithm\_id: ExecAlgorithmId | None, dict exec\_algorithm\_params: dict\[str, object\] | None, ClientOrderId exec\_spawn\_id: ClientOrderId | None, list tags: list\[str\] | None, UUID4 event\_id, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been initialized.

This is a seed event which can instantiate any order through a creation method. This event should contain enough information to be able to send it ‘over the wire’ and have a valid order created with exactly the same properties as if it had been instantiated locally.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **order\_type** (_OrderType_) – The order type.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}) – The order time in force.
    *   **post\_only** (_bool_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **options** (_dict_ \*\[\*_str_ _,_ _str_ _\]_) – The order initialization options. Contains mappings for specific order parameters.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** (InstrumentId or `None`) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (_ContingencyType_) – The order contingency type.
    *   **order\_list\_id** (OrderListId or `None`) – The order list ID associated with the order.
    *   **linked\_order\_ids** (list\[ClientOrderId\] or `None`) – The order linked client order ID(s).
    *   **parent\_order\_id** (ClientOrderId or `None`) – The orders parent client order ID.
    *   **exec\_algorithm\_id** (ExecAlgorithmId or `None`) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** (ClientOrderId or `None`) – The execution algorithm spawning primary client order ID.
    *   **tags** (list\[str\] or `None`) – The custom user tags for the order.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If contingency\_type is not `NO_CONTINGENCY`, and linked\_order\_ids is `None` or empty.
    *   **ValueError** – If exec\_algorithm\_id is not `None`, and exec\_spawn\_id is `None`.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderInitialized.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderInitialized.client\_order\_id

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

### _static_ from\_dict(dict values) → [OrderInitialized](#nautilus_trader.model.events.OrderInitialized)

Return an order initialized event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderInitialized](#nautilus_trader.model.events.OrderInitialized)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderInitialized.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderInitialized.instrument\_id

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### options

The order initialization options.

*   **Returns:** dict

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### parent\_order\_id

The orders parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### quantity

The order quantity.

*   **Returns:** Quantity

#### quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderInitialized.reconciliation

#### reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### side

The order side.

*   **Returns:** OrderSide

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderInitialized.strategy\_id

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

### _static_ to\_dict(OrderInitialized obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderInitialized.trader\_id

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderInitialized.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderInitialized.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderInitialized.venue\_order\_id

## Class: OrderModifyRejected

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderModifyRejected(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, str reason, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where a ModifyOrder command has been rejected by the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **reason** (_str_) – The order update rejected reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order update rejected event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderModifyRejected.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderModifyRejected.client\_order\_id

### _static_ from\_dict(dict values) → [OrderModifyRejected](#nautilus_trader.model.events.OrderModifyRejected)

Return an order update rejected event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderModifyRejected](#nautilus_trader.model.events.OrderModifyRejected)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderModifyRejected.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderModifyRejected.instrument\_id

#### reason

str

Return the reason the order was rejected.

*   **Return type:** str
*   **Type:** OrderModifyRejected.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderModifyRejected.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderModifyRejected.strategy\_id

### _static_ to\_dict(OrderModifyRejected obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderModifyRejected.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderModifyRejected.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderModifyRejected.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderModifyRejected.venue\_order\_id

## Class: OrderPendingCancel

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderPendingCancel(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where a CancelOrder command has been sent to the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order pending cancel event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderPendingCancel.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderPendingCancel.client\_order\_id

### _static_ from\_dict(dict values) → [OrderPendingCancel](#nautilus_trader.model.events.OrderPendingCancel)

Return an order pending cancel event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderPendingCancel](#nautilus_trader.model.events.OrderPendingCancel)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderPendingCancel.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderPendingCancel.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderPendingCancel.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderPendingCancel.strategy\_id

### _static_ to\_dict(OrderPendingCancel obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderPendingCancel.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderPendingCancel.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderPendingCancel.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderPendingCancel.venue\_order\_id

## Class: OrderPendingUpdate

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderPendingUpdate(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an ModifyOrder command has been sent to the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order pending update event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderPendingUpdate.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderPendingUpdate.client\_order\_id

### _static_ from\_dict(dict values) → [OrderPendingUpdate](#nautilus_trader.model.events.OrderPendingUpdate)

Return an order pending update event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderPendingUpdate](#nautilus_trader.model.events.OrderPendingUpdate)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderPendingUpdate.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderPendingUpdate.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderPendingUpdate.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderPendingUpdate.strategy\_id

### _static_ to\_dict(OrderPendingUpdate obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderPendingUpdate.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderPendingUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderPendingUpdate.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderPendingUpdate.venue\_order\_id

## Class: OrderRejected

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderRejected(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, AccountId account\_id, str reason, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False, bool due\_post\_only=False)

Represents an event where an order has been rejected by the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **reason** (_str_) – The order rejected reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order rejected event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
    *   **due\_post\_only** (_bool_ _,_ _default False_) – If the order was rejected because it was post-only and would execute immediately as a taker.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderRejected.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderRejected.client\_order\_id

#### due\_post\_only

bool

If the order was rejected because it was post-only and would execute immediately as a taker.

*   **Return type:** bool
*   **Type:** OrderRejected.due\_post\_only

### _static_ from\_dict(dict values) → [OrderRejected](#nautilus_trader.model.events.OrderRejected)

Return an order rejected event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderRejected](#nautilus_trader.model.events.OrderRejected)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderRejected.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderRejected.instrument\_id

#### reason

str

Return the reason the order was rejected.

*   **Return type:** str
*   **Type:** OrderRejected.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderRejected.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderRejected.strategy\_id

### _static_ to\_dict(OrderRejected obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderRejected.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderRejected.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderRejected.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderRejected.venue\_order\_id

## Class: OrderReleased

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderReleased(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, Price released\_price, UUID4 event\_id, uint64\_t ts\_init)

Represents an event where an order was released from the OrderEmulator by the Nautilus system.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **released\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price which released the order from the emulator.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderReleased.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderReleased.client\_order\_id

### _static_ from\_dict(dict values) → [OrderReleased](#nautilus_trader.model.events.OrderReleased)

Return an order released event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderReleased](#nautilus_trader.model.events.OrderReleased)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderReleased.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderReleased.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderReleased.reconciliation

#### released\_price

Price

The released price for the event.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** OrderReleased.released\_price

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderReleased.strategy\_id

### _static_ to\_dict(OrderReleased obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderReleased.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderReleased.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderReleased.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderReleased.venue\_order\_id

## Class: OrderSubmitted

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderSubmitted(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, AccountId account\_id, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event where an order has been submitted by the system to the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order submitted event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderSubmitted.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderSubmitted.client\_order\_id

### _static_ from\_dict(dict values) → [OrderSubmitted](#nautilus_trader.model.events.OrderSubmitted)

Return an order submitted event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderSubmitted](#nautilus_trader.model.events.OrderSubmitted)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderSubmitted.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderSubmitted.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderSubmitted.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderSubmitted.strategy\_id

### _static_ to\_dict(OrderSubmitted obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderSubmitted.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderSubmitted.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderSubmitted.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderSubmitted.venue\_order\_id

## Class: OrderTriggered

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderTriggered(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has triggered.

Applicable to `StopLimit` orders only.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order triggered event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderTriggered.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderTriggered.client\_order\_id

### _static_ from\_dict(dict values) → [OrderTriggered](#nautilus_trader.model.events.OrderTriggered)

Return an order triggered event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderTriggered](#nautilus_trader.model.events.OrderTriggered)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderTriggered.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderTriggered.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderTriggered.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderTriggered.strategy\_id

### _static_ to\_dict(OrderTriggered obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderTriggered.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderTriggered.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderTriggered.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderTriggered.venue\_order\_id

## Class: OrderUpdated

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderUpdated(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, Quantity quantity, Price price: Price | None, Price trigger\_price: Price | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been updated at the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders current quantity.
    *   **price** (Price or `None`) – The orders current price.
    *   **trigger\_price** (Price or `None`) – The orders current trigger.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order updated event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
*   **Raises:** **ValueError** – If quantity is not positive (> 0).

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderUpdated.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderUpdated.client\_order\_id

### _static_ from\_dict(dict values) → [OrderUpdated](#nautilus_trader.model.events.OrderUpdated)

Return an order updated event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderUpdated](#nautilus_trader.model.events.OrderUpdated)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderUpdated.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderUpdated.instrument\_id

#### price

The orders current price.

*   **Returns:** Price

#### quantity

The orders current quantity.

*   **Returns:** Quantity

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderUpdated.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderUpdated.strategy\_id

### _static_ to\_dict(OrderUpdated obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderUpdated.trader\_id

#### trigger\_price

The orders current trigger price.

*   **Returns:** Price or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderUpdated.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderUpdated.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderUpdated.venue\_order\_id

## Class: PositionAdjusted

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

PositionAdjusted(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, PositionAdjustmentType adjustment\_type, quantity\_change, Money pnl\_change: Money | None, str reason: str | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents an adjustment to a position’s quantity or realized PnL.

This event is used to track changes to positions that occur outside of normal order fills, such as commission adjustments or funding payments.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID.
    *   **adjustment\_type** (_PositionAdjustmentType_) – The type of adjustment.
    *   **quantity\_change** (_Decimal_ _|_ _None_) – The quantity change (positive increases quantity, negative decreases).
    *   **pnl\_change** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _|_ _None_) – The PnL change.
    *   **reason** (_str_ _|_ _None_) – Optional reason or reference for the adjustment.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

The account ID associated with the adjustment.

*   **Returns:** AccountId

#### adjustment\_type

The type of adjustment.

*   **Returns:** PositionAdjustmentType

### _static_ from\_dict(dict values) → [PositionAdjusted](#nautilus_trader.model.events.PositionAdjusted)

Return a position adjustment event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionAdjusted](#nautilus_trader.model.events.PositionAdjusted)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionAdjusted.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### pnl\_change

The PnL change.

*   **Returns:** Money or None

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity\_change

The quantity change (can be negative).

*   **Returns:** Decimal or None

#### reason

Optional reason for the adjustment.

*   **Returns:** str or None

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

### _static_ to\_dict(PositionAdjusted obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionAdjusted.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionAdjusted.ts\_init

## Class: PositionChanged

Bases: [`PositionEvent`](#nautilus_trader.model.events.position.PositionEvent)

PositionChanged(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, double avg\_px\_close, double realized\_return, Money realized\_pnl, Money unrealized\_pnl, UUID4 event\_id, uint64\_t ts\_opened, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event where a position has changed.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **strategy\_id** – The strategy ID associated with the event.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **avg\_px\_close** (_double_) – The average close price.
    *   **realized\_return** (_double_) – The realized return for the position.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The unrealized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_opened** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position changed event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

### _static_ create(Position position, OrderFilled fill, UUID4 event\_id, uint64\_t ts\_init)

Return a position changed event from the given params.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the event.
    *   **fill** ([_OrderFilled_](#nautilus_trader.model.events.OrderFilled)) – The order fill for the event.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Return type:** [PositionChanged](#nautilus_trader.model.events.PositionChanged)

### _static_ from\_dict(dict values) → [PositionChanged](#nautilus_trader.model.events.PositionChanged)

Return a position changed event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionChanged](#nautilus_trader.model.events.PositionChanged)

### _static_ to\_dict(PositionChanged obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: PositionClosed

Bases: [`PositionEvent`](#nautilus_trader.model.events.position.PositionEvent)

PositionClosed(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, ClientOrderId closing\_order\_id, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, double avg\_px\_close, double realized\_return, Money realized\_pnl, UUID4 event\_id, uint64\_t ts\_opened, uint64\_t ts\_closed, uint64\_t duration\_ns, uint64\_t ts\_init)

Represents an event where a position has been closed.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **closing\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which closed the position.
    *   **strategy\_id** – The strategy ID associated with the event.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`FLAT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_Decimal_) – The average open price.
    *   **avg\_px\_close** (_Decimal_) – The average close price.
    *   **realized\_return** (_Decimal_) – The realized return for the position.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_opened** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_closed** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position closed event occurred.
    *   **duration\_ns** (_uint64\_t_) – The total open duration (nanoseconds).
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

### _static_ create(Position position, OrderFilled fill, UUID4 event\_id, uint64\_t ts\_init)

Return a position closed event from the given params.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the event.
    *   **fill** ([_OrderFilled_](#nautilus_trader.model.events.OrderFilled)) – The order fill for the event.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Return type:** [PositionClosed](#nautilus_trader.model.events.PositionClosed)

### _static_ from\_dict(dict values) → [PositionClosed](#nautilus_trader.model.events.PositionClosed)

Return a position closed event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionClosed](#nautilus_trader.model.events.PositionClosed)

### _static_ to\_dict(PositionClosed obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: PositionEvent

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

PositionEvent(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, ClientOrderId closing\_order\_id: ClientOrderId | None, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, double avg\_px\_close, double realized\_return, Money realized\_pnl, Money unrealized\_pnl, UUID4 event\_id, uint64\_t ts\_opened, uint64\_t ts\_closed, uint64\_t duration\_ns, uint64\_t ts\_event, uint64\_t ts\_init)

The base class for all position events.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **closing\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which closed the position.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **avg\_px\_close** (_double_) – The average close price.
    *   **realized\_return** (_double_) – The realized return for the position.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The unrealized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_opened** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_closed** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position closed event occurred.
    *   **duration\_ns** (_uint64\_t_) – The total open duration (nanoseconds), will be 0 if still open.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### avg\_px\_close

The average closing price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

#### currency

The position quote currency.

*   **Returns:** Currency

#### duration\_ns

The total open duration (nanoseconds).

*   **Returns:** uint64\_t

#### entry

The entry direction from open.

*   **Returns:** OrderSide

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionEvent.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### last\_px

The last fill price for the position.

*   **Returns:** Price

#### last\_qty

The last fill quantity for the position.

*   **Returns:** Quantity

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity

The position open quantity.

*   **Returns:** Quantity

#### realized\_pnl

The realized PnL for the position (including commissions).

*   **Returns:** Money

#### realized\_return

The realized return for the position.

*   **Returns:** double

#### side

The position side.

*   **Returns:** PositionSide

#### signed\_qty

The position signed quantity (positive for `LONG`, negative for `SHORT`).

*   **Returns:** double

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed.

*   **Returns:** uint64\_t

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_init

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl

The unrealized PnL for the position (including commissions).

*   **Returns:** Money

## Class: PositionOpened

Bases: [`PositionEvent`](#nautilus_trader.model.events.position.PositionEvent)

PositionOpened(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, Money realized\_pnl, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event where a position has been opened.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **strategy\_id** – The strategy ID associated with the event.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`LONG`, `SHORT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

### _static_ create(Position position, OrderFilled fill, UUID4 event\_id, uint64\_t ts\_init)

Return a position opened event from the given params.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the event.
    *   **fill** ([_OrderFilled_](#nautilus_trader.model.events.OrderFilled)) – The order fill for the event.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Return type:** [PositionOpened](#nautilus_trader.model.events.PositionOpened)

### _static_ from\_dict(dict values) → [PositionOpened](#nautilus_trader.model.events.PositionOpened)

Return a position opened event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionOpened](#nautilus_trader.model.events.PositionOpened)

### _static_ to\_dict(PositionOpened obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: AccountState

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

AccountState(AccountId account\_id, AccountType account\_type, Currency base\_currency, bool reported, list balances, list margins, dict info, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event which includes information on the state of the account.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **account\_type** (_AccountType_) – The account type for the event.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The account base currency. Use None for multi-currency accounts.
    *   **reported** (_bool_) – If the state is reported from the exchange (otherwise system calculated).
    *   **balances** (_list_ _\[_[_AccountBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance) _\]_) – The account balances.
    *   **margins** (_list_ _\[_[_MarginBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.MarginBalance) _\]_) – The margin balances (can be empty).
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The additional implementation specific account information.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the account state event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Raises:** **ValueError** – If balances is empty.

#### account\_id

The account ID associated with the event.

*   **Returns:** AccountId

#### account\_type

The account type for the event.

*   **Returns:** AccountType

#### balances

The account balances.

*   **Returns:** list\[AccountBalance\]

#### base\_currency

The account type for the event.

*   **Returns:** Currency or `None`

### _static_ from\_dict(dict values) → [AccountState](#nautilus_trader.model.events.account.AccountState)

Return an account state event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [AccountState](#nautilus_trader.model.events.account.AccountState)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** AccountState.id

#### info

The additional implementation specific account information.

*   **Returns:** dict\[str, object\]

#### is\_reported

If the state is reported from the exchange (otherwise system calculated).

*   **Returns:** bool

#### margins

The margin balances.

*   **Returns:** list\[MarginBalance\]

### _static_ to\_dict(AccountState obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** AccountState.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** AccountState.ts\_init

## Class: OrderAccepted

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderAccepted(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, AccountId account\_id, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been accepted by the trading venue.

This event often corresponds to a NEW OrdStatus <39> field in FIX execution reports.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order accepted event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderAccepted.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderAccepted.client\_order\_id

### _static_ from\_dict(dict values) → [OrderAccepted](#nautilus_trader.model.events.order.OrderAccepted)

Return an order accepted event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderAccepted](#nautilus_trader.model.events.order.OrderAccepted)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderAccepted.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderAccepted.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderAccepted.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderAccepted.strategy\_id

### _static_ to\_dict(OrderAccepted obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderAccepted.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderAccepted.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderAccepted.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderAccepted.venue\_order\_id

## Class: OrderCancelRejected

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderCancelRejected(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, str reason, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where a CancelOrder command has been rejected by the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **reason** (_str_) – The order cancel rejected reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order cancel rejected event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderCancelRejected.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderCancelRejected.client\_order\_id

### _static_ from\_dict(dict values) → [OrderCancelRejected](#nautilus_trader.model.events.order.OrderCancelRejected)

Return an order cancel rejected event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderCancelRejected](#nautilus_trader.model.events.order.OrderCancelRejected)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderCancelRejected.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderCancelRejected.instrument\_id

#### reason

str

Return the reason the order was rejected.

*   **Return type:** str
*   **Type:** OrderCancelRejected.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderCancelRejected.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderCancelRejected.strategy\_id

### _static_ to\_dict(OrderCancelRejected obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderCancelRejected.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderCancelRejected.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderCancelRejected.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderCancelRejected.venue\_order\_id

## Class: OrderCanceled

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderCanceled(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been canceled at the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when order canceled event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderCanceled.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderCanceled.client\_order\_id

### _static_ from\_dict(dict values) → [OrderCanceled](#nautilus_trader.model.events.order.OrderCanceled)

Return an order canceled event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderCanceled](#nautilus_trader.model.events.order.OrderCanceled)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderCanceled.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderCanceled.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderCanceled.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderCanceled.strategy\_id

### _static_ to\_dict(OrderCanceled obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderCanceled.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderCanceled.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderCanceled.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderCanceled.venue\_order\_id

## Class: OrderDenied

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderDenied(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, str reason, UUID4 event\_id, uint64\_t ts\_init)

Represents an event where an order has been denied by the Nautilus system.

This could be due an unsupported feature, a risk limit exceedance, or for any other reason that an otherwise valid order is not able to be submitted.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **reason** (_str_) – The order denied reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderDenied.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderDenied.client\_order\_id

### _static_ from\_dict(dict values) → [OrderDenied](#nautilus_trader.model.events.order.OrderDenied)

Return an order denied event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderDenied](#nautilus_trader.model.events.order.OrderDenied)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderDenied.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderDenied.instrument\_id

#### reason

str

Return the reason the order was denied.

*   **Return type:** str
*   **Type:** OrderDenied.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderDenied.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderDenied.strategy\_id

### _static_ to\_dict(OrderDenied obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderDenied.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderDenied.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderDenied.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderDenied.venue\_order\_id

## Class: OrderEmulated

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderEmulated(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, UUID4 event\_id, uint64\_t ts\_init)

Represents an event where an order has become emulated by the Nautilus system.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderEmulated.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderEmulated.client\_order\_id

### _static_ from\_dict(dict values) → [OrderEmulated](#nautilus_trader.model.events.order.OrderEmulated)

Return an order emulated event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderEmulated](#nautilus_trader.model.events.order.OrderEmulated)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderEmulated.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderEmulated.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderEmulated.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderEmulated.strategy\_id

### _static_ to\_dict(OrderEmulated obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderEmulated.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderEmulated.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderEmulated.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderEmulated.venue\_order\_id

## Class: OrderEvent

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

The abstract base class for all order events.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderEvent.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderEvent.client\_order\_id

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderEvent.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderEvent.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderEvent.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderEvent.strategy\_id

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderEvent.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderEvent.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderEvent.venue\_order\_id

## Class: OrderExpired

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderExpired(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has expired at the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order expired event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderExpired.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderExpired.client\_order\_id

### _static_ from\_dict(dict values) → [OrderExpired](#nautilus_trader.model.events.order.OrderExpired)

Return an order expired event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderExpired](#nautilus_trader.model.events.order.OrderExpired)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderExpired.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderExpired.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderExpired.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderExpired.strategy\_id

### _static_ to\_dict(OrderExpired obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderExpired.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderExpired.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderExpired.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderExpired.venue\_order\_id

## Class: OrderFilled

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderFilled(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, AccountId account\_id, TradeId trade\_id, PositionId position\_id: PositionId | None, OrderSide order\_side, OrderType order\_type, Quantity last\_qty, Price last\_px, Currency currency, Money commission, LiquiditySide liquidity\_side, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False, dict info=None)

Represents an event where an order has been filled at the exchange.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The trade match ID (assigned by the venue).
    *   **position\_id** (PositionId or `None`) – The position ID associated with the order fill (assigned by the venue).
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The execution order side.
    *   **order\_type** (_OrderType_) – The execution order type.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The fill quantity for this execution.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The fill price for this execution (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency of the price.
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The fill commission.
    *   **liquidity\_side** (LiquiditySide {`NO_LIQUIDITY_SIDE`, `MAKER`, `TAKER`}) – The execution liquidity side.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order filled event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional fill information.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If last\_qty is not positive (> 0).

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderFilled.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderFilled.client\_order\_id

#### commission

The commission generated from the fill.

*   **Returns:** Money

#### currency

The currency of the price.

*   **Returns:** Currency

### _static_ from\_dict(dict values) → [OrderFilled](#nautilus_trader.model.events.order.OrderFilled)

Return an order filled event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderFilled](#nautilus_trader.model.events.order.OrderFilled)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderFilled.id

#### info

The additional fill information.

*   **Returns:** dict\[str, object\]

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderFilled.instrument\_id

#### is\_buy

Return whether the fill order side is `BUY`.

*   **Return type:** bool

#### is\_sell

Return whether the fill order side is `SELL`.

*   **Return type:** bool

#### last\_px

The fill price for this execution.

*   **Returns:** Price

#### last\_qty

The fill quantity.

*   **Returns:** Quantity

#### liquidity\_side

The liquidity side of the event {`MAKER`, `TAKER`}.

*   **Returns:** LiquiditySide

#### order\_side

The order side.

*   **Returns:** OrderSide

#### order\_type

The order type.

*   **Returns:** OrderType

#### position\_id

The position ID (assigned by the venue).

*   **Returns:** PositionId or `None`

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderFilled.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderFilled.strategy\_id

### _static_ to\_dict(OrderFilled obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trade\_id

The trade match ID (assigned by the venue).

*   **Returns:** TradeId

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderFilled.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderFilled.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderFilled.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderFilled.venue\_order\_id

## Class: OrderInitialized

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderInitialized(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, OrderType order\_type, Quantity quantity, TimeInForce time\_in\_force, bool post\_only, bool reduce\_only, bool quote\_quantity, dict options, TriggerType emulation\_trigger, InstrumentId trigger\_instrument\_id: InstrumentId | None, ContingencyType contingency\_type, OrderListId order\_list\_id: OrderListId | None, list linked\_order\_ids: list\[ClientOrderId\] | None, ClientOrderId parent\_order\_id: ClientOrderId | None, ExecAlgorithmId exec\_algorithm\_id: ExecAlgorithmId | None, dict exec\_algorithm\_params: dict\[str, object\] | None, ClientOrderId exec\_spawn\_id: ClientOrderId | None, list tags: list\[str\] | None, UUID4 event\_id, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been initialized.

This is a seed event which can instantiate any order through a creation method. This event should contain enough information to be able to send it ‘over the wire’ and have a valid order created with exactly the same properties as if it had been instantiated locally.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **order\_type** (_OrderType_) – The order type.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}) – The order time in force.
    *   **post\_only** (_bool_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **options** (_dict_ \*\[\*_str_ _,_ _str_ _\]_) – The order initialization options. Contains mappings for specific order parameters.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** (InstrumentId or `None`) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (_ContingencyType_) – The order contingency type.
    *   **order\_list\_id** (OrderListId or `None`) – The order list ID associated with the order.
    *   **linked\_order\_ids** (list\[ClientOrderId\] or `None`) – The order linked client order ID(s).
    *   **parent\_order\_id** (ClientOrderId or `None`) – The orders parent client order ID.
    *   **exec\_algorithm\_id** (ExecAlgorithmId or `None`) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** (ClientOrderId or `None`) – The execution algorithm spawning primary client order ID.
    *   **tags** (list\[str\] or `None`) – The custom user tags for the order.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If contingency\_type is not `NO_CONTINGENCY`, and linked\_order\_ids is `None` or empty.
    *   **ValueError** – If exec\_algorithm\_id is not `None`, and exec\_spawn\_id is `None`.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderInitialized.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderInitialized.client\_order\_id

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

### _static_ from\_dict(dict values) → [OrderInitialized](#nautilus_trader.model.events.order.OrderInitialized)

Return an order initialized event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderInitialized](#nautilus_trader.model.events.order.OrderInitialized)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderInitialized.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderInitialized.instrument\_id

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### options

The order initialization options.

*   **Returns:** dict

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### parent\_order\_id

The orders parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### quantity

The order quantity.

*   **Returns:** Quantity

#### quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderInitialized.reconciliation

#### reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### side

The order side.

*   **Returns:** OrderSide

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderInitialized.strategy\_id

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

### _static_ to\_dict(OrderInitialized obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderInitialized.trader\_id

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderInitialized.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderInitialized.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderInitialized.venue\_order\_id

## Class: OrderModifyRejected

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderModifyRejected(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, str reason, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where a ModifyOrder command has been rejected by the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **reason** (_str_) – The order update rejected reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order update rejected event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderModifyRejected.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderModifyRejected.client\_order\_id

### _static_ from\_dict(dict values) → [OrderModifyRejected](#nautilus_trader.model.events.order.OrderModifyRejected)

Return an order update rejected event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderModifyRejected](#nautilus_trader.model.events.order.OrderModifyRejected)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderModifyRejected.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderModifyRejected.instrument\_id

#### reason

str

Return the reason the order was rejected.

*   **Return type:** str
*   **Type:** OrderModifyRejected.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderModifyRejected.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderModifyRejected.strategy\_id

### _static_ to\_dict(OrderModifyRejected obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderModifyRejected.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderModifyRejected.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderModifyRejected.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderModifyRejected.venue\_order\_id

## Class: OrderPendingCancel

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderPendingCancel(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where a CancelOrder command has been sent to the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order pending cancel event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderPendingCancel.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderPendingCancel.client\_order\_id

### _static_ from\_dict(dict values) → [OrderPendingCancel](#nautilus_trader.model.events.order.OrderPendingCancel)

Return an order pending cancel event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderPendingCancel](#nautilus_trader.model.events.order.OrderPendingCancel)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderPendingCancel.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderPendingCancel.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderPendingCancel.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderPendingCancel.strategy\_id

### _static_ to\_dict(OrderPendingCancel obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderPendingCancel.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderPendingCancel.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderPendingCancel.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderPendingCancel.venue\_order\_id

## Class: OrderPendingUpdate

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderPendingUpdate(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an ModifyOrder command has been sent to the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order pending update event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderPendingUpdate.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderPendingUpdate.client\_order\_id

### _static_ from\_dict(dict values) → [OrderPendingUpdate](#nautilus_trader.model.events.order.OrderPendingUpdate)

Return an order pending update event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderPendingUpdate](#nautilus_trader.model.events.order.OrderPendingUpdate)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderPendingUpdate.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderPendingUpdate.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderPendingUpdate.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderPendingUpdate.strategy\_id

### _static_ to\_dict(OrderPendingUpdate obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderPendingUpdate.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderPendingUpdate.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderPendingUpdate.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderPendingUpdate.venue\_order\_id

## Class: OrderRejected

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderRejected(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, AccountId account\_id, str reason, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False, bool due\_post\_only=False)

Represents an event where an order has been rejected by the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **reason** (_str_) – The order rejected reason.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order rejected event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
    *   **due\_post\_only** (_bool_ _,_ _default False_) – If the order was rejected because it was post-only and would execute immediately as a taker.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderRejected.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderRejected.client\_order\_id

#### due\_post\_only

bool

If the order was rejected because it was post-only and would execute immediately as a taker.

*   **Return type:** bool
*   **Type:** OrderRejected.due\_post\_only

### _static_ from\_dict(dict values) → [OrderRejected](#nautilus_trader.model.events.order.OrderRejected)

Return an order rejected event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderRejected](#nautilus_trader.model.events.order.OrderRejected)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderRejected.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderRejected.instrument\_id

#### reason

str

Return the reason the order was rejected.

*   **Return type:** str
*   **Type:** OrderRejected.reason

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderRejected.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderRejected.strategy\_id

### _static_ to\_dict(OrderRejected obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderRejected.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderRejected.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderRejected.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderRejected.venue\_order\_id

## Class: OrderReleased

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderReleased(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, Price released\_price, UUID4 event\_id, uint64\_t ts\_init)

Represents an event where an order was released from the OrderEmulator by the Nautilus system.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **released\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price which released the order from the emulator.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderReleased.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderReleased.client\_order\_id

### _static_ from\_dict(dict values) → [OrderReleased](#nautilus_trader.model.events.order.OrderReleased)

Return an order released event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderReleased](#nautilus_trader.model.events.order.OrderReleased)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderReleased.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderReleased.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderReleased.reconciliation

#### released\_price

Price

The released price for the event.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** OrderReleased.released\_price

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderReleased.strategy\_id

### _static_ to\_dict(OrderReleased obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderReleased.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderReleased.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderReleased.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderReleased.venue\_order\_id

## Class: OrderSubmitted

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderSubmitted(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, AccountId account\_id, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event where an order has been submitted by the system to the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order submitted event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderSubmitted.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderSubmitted.client\_order\_id

### _static_ from\_dict(dict values) → [OrderSubmitted](#nautilus_trader.model.events.order.OrderSubmitted)

Return an order submitted event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderSubmitted](#nautilus_trader.model.events.order.OrderSubmitted)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderSubmitted.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderSubmitted.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderSubmitted.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderSubmitted.strategy\_id

### _static_ to\_dict(OrderSubmitted obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderSubmitted.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderSubmitted.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderSubmitted.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderSubmitted.venue\_order\_id

## Class: OrderTriggered

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderTriggered(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has triggered.

Applicable to `StopLimit` orders only.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order triggered event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderTriggered.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderTriggered.client\_order\_id

### _static_ from\_dict(dict values) → [OrderTriggered](#nautilus_trader.model.events.order.OrderTriggered)

Return an order triggered event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderTriggered](#nautilus_trader.model.events.order.OrderTriggered)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderTriggered.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderTriggered.instrument\_id

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderTriggered.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderTriggered.strategy\_id

### _static_ to\_dict(OrderTriggered obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderTriggered.trader\_id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderTriggered.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderTriggered.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderTriggered.venue\_order\_id

## Class: OrderUpdated

Bases: [`OrderEvent`](#nautilus_trader.model.events.order.OrderEvent)

OrderUpdated(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, AccountId account\_id: AccountId | None, Quantity quantity, Price price: Price | None, Price trigger\_price: Price | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init, bool reconciliation=False)

Represents an event where an order has been updated at the trading venue.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue).
    *   **account\_id** (AccountId or `None`) – The account ID (with the venue).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders current quantity.
    *   **price** (Price or `None`) – The orders current price.
    *   **trigger\_price** (Price or `None`) – The orders current trigger.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order updated event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **reconciliation** (_bool_ _,_ _default False_) – If the event was generated during reconciliation.
*   **Raises:** **ValueError** – If quantity is not positive (> 0).

#### account\_id

AccountId | None

The account ID associated with the event.

*   **Return type:** AccountId or `None`
*   **Type:** OrderUpdated.account\_id

#### client\_order\_id

ClientOrderId

The client order ID associated with the event.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)
*   **Type:** OrderUpdated.client\_order\_id

### _static_ from\_dict(dict values) → [OrderUpdated](#nautilus_trader.model.events.order.OrderUpdated)

Return an order updated event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [OrderUpdated](#nautilus_trader.model.events.order.OrderUpdated)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** OrderUpdated.id

#### instrument\_id

InstrumentId

The instrument ID associated with the event.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** OrderUpdated.instrument\_id

#### price

The orders current price.

*   **Returns:** Price

#### quantity

The orders current quantity.

*   **Returns:** Quantity

#### reconciliation

bool

If the event was generated during reconciliation.

*   **Return type:** bool
*   **Type:** OrderUpdated.reconciliation

#### set\_client\_order\_id(self, ClientOrderId client\_order\_id)

#### strategy\_id

TraderId

The strategy ID associated with the event.

*   **Return type:** [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)
*   **Type:** OrderUpdated.strategy\_id

### _static_ to\_dict(OrderUpdated obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

TraderId

The trader ID associated with the event.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** OrderUpdated.trader\_id

#### trigger\_price

The orders current trigger price.

*   **Returns:** Price or `None`

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** OrderUpdated.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** OrderUpdated.ts\_init

#### venue\_order\_id

VenueOrderId | None

The venue order ID associated with the event.

*   **Return type:** VenueOrderId or `None`
*   **Type:** OrderUpdated.venue\_order\_id

## Class: PositionAdjusted

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

PositionAdjusted(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, PositionAdjustmentType adjustment\_type, quantity\_change, Money pnl\_change: Money | None, str reason: str | None, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents an adjustment to a position’s quantity or realized PnL.

This event is used to track changes to positions that occur outside of normal order fills, such as commission adjustments or funding payments.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID.
    *   **adjustment\_type** (_PositionAdjustmentType_) – The type of adjustment.
    *   **quantity\_change** (_Decimal_ _|_ _None_) – The quantity change (positive increases quantity, negative decreases).
    *   **pnl\_change** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _|_ _None_) – The PnL change.
    *   **reason** (_str_ _|_ _None_) – Optional reason or reference for the adjustment.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

The account ID associated with the adjustment.

*   **Returns:** AccountId

#### adjustment\_type

The type of adjustment.

*   **Returns:** PositionAdjustmentType

### _static_ from\_dict(dict values) → [PositionAdjusted](#nautilus_trader.model.events.position.PositionAdjusted)

Return a position adjustment event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionAdjusted](#nautilus_trader.model.events.position.PositionAdjusted)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionAdjusted.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### pnl\_change

The PnL change.

*   **Returns:** Money or None

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity\_change

The quantity change (can be negative).

*   **Returns:** Decimal or None

#### reason

Optional reason for the adjustment.

*   **Returns:** str or None

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

### _static_ to\_dict(PositionAdjusted obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionAdjusted.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionAdjusted.ts\_init

## Class: PositionChanged

Bases: [`PositionEvent`](#nautilus_trader.model.events.position.PositionEvent)

PositionChanged(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, double avg\_px\_close, double realized\_return, Money realized\_pnl, Money unrealized\_pnl, UUID4 event\_id, uint64\_t ts\_opened, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event where a position has changed.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **strategy\_id** – The strategy ID associated with the event.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **avg\_px\_close** (_double_) – The average close price.
    *   **realized\_return** (_double_) – The realized return for the position.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The unrealized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_opened** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position changed event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### avg\_px\_close

The average closing price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

### _static_ create(Position position, OrderFilled fill, UUID4 event\_id, uint64\_t ts\_init)

Return a position changed event from the given params.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the event.
    *   **fill** ([_OrderFilled_](#nautilus_trader.model.events.OrderFilled)) – The order fill for the event.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Return type:** [PositionChanged](#nautilus_trader.model.events.position.PositionChanged)

#### currency

The position quote currency.

*   **Returns:** Currency

#### duration\_ns

The total open duration (nanoseconds).

*   **Returns:** uint64\_t

#### entry

The entry direction from open.

*   **Returns:** OrderSide

### _static_ from\_dict(dict values) → [PositionChanged](#nautilus_trader.model.events.position.PositionChanged)

Return a position changed event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionChanged](#nautilus_trader.model.events.position.PositionChanged)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionEvent.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### last\_px

The last fill price for the position.

*   **Returns:** Price

#### last\_qty

The last fill quantity for the position.

*   **Returns:** Quantity

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity

The position open quantity.

*   **Returns:** Quantity

#### realized\_pnl

The realized PnL for the position (including commissions).

*   **Returns:** Money

#### realized\_return

The realized return for the position.

*   **Returns:** double

#### side

The position side.

*   **Returns:** PositionSide

#### signed\_qty

The position signed quantity (positive for `LONG`, negative for `SHORT`).

*   **Returns:** double

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

### _static_ to\_dict(PositionChanged obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed.

*   **Returns:** uint64\_t

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_init

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl

The unrealized PnL for the position (including commissions).

*   **Returns:** Money

## Class: PositionClosed

Bases: [`PositionEvent`](#nautilus_trader.model.events.position.PositionEvent)

PositionClosed(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, ClientOrderId closing\_order\_id, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, double avg\_px\_close, double realized\_return, Money realized\_pnl, UUID4 event\_id, uint64\_t ts\_opened, uint64\_t ts\_closed, uint64\_t duration\_ns, uint64\_t ts\_init)

Represents an event where a position has been closed.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **closing\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which closed the position.
    *   **strategy\_id** – The strategy ID associated with the event.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`FLAT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_Decimal_) – The average open price.
    *   **avg\_px\_close** (_Decimal_) – The average close price.
    *   **realized\_return** (_Decimal_) – The realized return for the position.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_opened** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_closed** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position closed event occurred.
    *   **duration\_ns** (_uint64\_t_) – The total open duration (nanoseconds).
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### avg\_px\_close

The average closing price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

### _static_ create(Position position, OrderFilled fill, UUID4 event\_id, uint64\_t ts\_init)

Return a position closed event from the given params.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the event.
    *   **fill** ([_OrderFilled_](#nautilus_trader.model.events.OrderFilled)) – The order fill for the event.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Return type:** [PositionClosed](#nautilus_trader.model.events.position.PositionClosed)

#### currency

The position quote currency.

*   **Returns:** Currency

#### duration\_ns

The total open duration (nanoseconds).

*   **Returns:** uint64\_t

#### entry

The entry direction from open.

*   **Returns:** OrderSide

### _static_ from\_dict(dict values) → [PositionClosed](#nautilus_trader.model.events.position.PositionClosed)

Return a position closed event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionClosed](#nautilus_trader.model.events.position.PositionClosed)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionEvent.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### last\_px

The last fill price for the position.

*   **Returns:** Price

#### last\_qty

The last fill quantity for the position.

*   **Returns:** Quantity

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity

The position open quantity.

*   **Returns:** Quantity

#### realized\_pnl

The realized PnL for the position (including commissions).

*   **Returns:** Money

#### realized\_return

The realized return for the position.

*   **Returns:** double

#### side

The position side.

*   **Returns:** PositionSide

#### signed\_qty

The position signed quantity (positive for `LONG`, negative for `SHORT`).

*   **Returns:** double

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

### _static_ to\_dict(PositionClosed obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed.

*   **Returns:** uint64\_t

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_init

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl

The unrealized PnL for the position (including commissions).

*   **Returns:** Money

## Class: PositionEvent

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

PositionEvent(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, ClientOrderId closing\_order\_id: ClientOrderId | None, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, double avg\_px\_close, double realized\_return, Money realized\_pnl, Money unrealized\_pnl, UUID4 event\_id, uint64\_t ts\_opened, uint64\_t ts\_closed, uint64\_t duration\_ns, uint64\_t ts\_event, uint64\_t ts\_init)

The base class for all position events.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **closing\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which closed the position.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **avg\_px\_close** (_double_) – The average close price.
    *   **realized\_return** (_double_) – The realized return for the position.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The unrealized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_opened** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_closed** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position closed event occurred.
    *   **duration\_ns** (_uint64\_t_) – The total open duration (nanoseconds), will be 0 if still open.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### avg\_px\_close

The average closing price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

#### currency

The position quote currency.

*   **Returns:** Currency

#### duration\_ns

The total open duration (nanoseconds).

*   **Returns:** uint64\_t

#### entry

The entry direction from open.

*   **Returns:** OrderSide

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionEvent.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### last\_px

The last fill price for the position.

*   **Returns:** Price

#### last\_qty

The last fill quantity for the position.

*   **Returns:** Quantity

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity

The position open quantity.

*   **Returns:** Quantity

#### realized\_pnl

The realized PnL for the position (including commissions).

*   **Returns:** Money

#### realized\_return

The realized return for the position.

*   **Returns:** double

#### side

The position side.

*   **Returns:** PositionSide

#### signed\_qty

The position signed quantity (positive for `LONG`, negative for `SHORT`).

*   **Returns:** double

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed.

*   **Returns:** uint64\_t

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_init

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl

The unrealized PnL for the position (including commissions).

*   **Returns:** Money

## Class: PositionOpened

Bases: [`PositionEvent`](#nautilus_trader.model.events.position.PositionEvent)

PositionOpened(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, PositionId position\_id, AccountId account\_id, ClientOrderId opening\_order\_id, OrderSide entry, PositionSide side, double signed\_qty, Quantity quantity, Quantity peak\_qty, Quantity last\_qty, Price last\_px, Currency currency, double avg\_px\_open, Money realized\_pnl, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents an event where a position has been opened.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position IDt.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The strategy ID.
    *   **opening\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order which opened the position.
    *   **strategy\_id** – The strategy ID associated with the event.
    *   **entry** (OrderSide {`BUY`, `SELL`}) – The position entry order side.
    *   **side** (PositionSide {`LONG`, `SHORT`}) – The current position side.
    *   **signed\_qty** (_double_) – The current signed quantity (positive for `LONG`, negative for `SHORT`).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The current open quantity.
    *   **peak\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The peak directional quantity reached by the position.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The last fill quantity for the position.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last fill price for the position (not average price).
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The position quote currency.
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the position.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the position opened event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### avg\_px\_close

The average closing price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

### _static_ create(Position position, OrderFilled fill, UUID4 event\_id, uint64\_t ts\_init)

Return a position opened event from the given params.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the event.
    *   **fill** ([_OrderFilled_](#nautilus_trader.model.events.OrderFilled)) – The order fill for the event.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Return type:** [PositionOpened](#nautilus_trader.model.events.position.PositionOpened)

#### currency

The position quote currency.

*   **Returns:** Currency

#### duration\_ns

The total open duration (nanoseconds).

*   **Returns:** uint64\_t

#### entry

The entry direction from open.

*   **Returns:** OrderSide

### _static_ from\_dict(dict values) → [PositionOpened](#nautilus_trader.model.events.position.PositionOpened)

Return a position opened event from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [PositionOpened](#nautilus_trader.model.events.position.PositionOpened)

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** PositionEvent.id

#### instrument\_id

The instrument ID associated with the event.

*   **Returns:** InstrumentId

#### last\_px

The last fill price for the position.

*   **Returns:** Price

#### last\_qty

The last fill quantity for the position.

*   **Returns:** Quantity

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### position\_id

The position ID associated with the event.

*   **Returns:** PositionId

#### quantity

The position open quantity.

*   **Returns:** Quantity

#### realized\_pnl

The realized PnL for the position (including commissions).

*   **Returns:** Money

#### realized\_return

The realized return for the position.

*   **Returns:** double

#### side

The position side.

*   **Returns:** PositionSide

#### signed\_qty

The position signed quantity (positive for `LONG`, negative for `SHORT`).

*   **Returns:** double

#### strategy\_id

The strategy ID associated with the event.

*   **Returns:** StrategyId

### _static_ to\_dict(PositionOpened obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the event.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed.

*   **Returns:** uint64\_t

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** PositionEvent.ts\_init

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl

The unrealized PnL for the position (including commissions).

*   **Returns:** Money

---



# Identifiers

## Class: AccountId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

AccountId(str value) -> None

Represents a valid account ID.

Must be correctly formatted with two valid strings either side of a hyphen. It is expected an account ID is the name of the issuer with an account number separated by a hyphen.

Example: “IB-D02851908”.

*   **Parameters:** **value** (_str_) – The account ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### WARNING

The issuer and number ID combination must be unique at the firm level.

#### get\_id(self) → str

Return the account ID without issuer name.

*   **Return type:** str

#### get\_issuer(self) → str

Return the account issuer for this ID.

*   **Return type:** str

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: ClientId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

ClientId(str value) -> None

Represents a system client ID.

*   **Parameters:** **value** (_str_) – The client ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique at the trader level.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: ClientOrderId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

ClientOrderId(str value) -> None

Represents a valid client order ID (assigned by the Nautilus system).

*   **Parameters:** **value** (_str_) – The client order ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique at the firm level.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: ComponentId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

ComponentId(str value) -> None

Represents a valid component ID.

*   **Parameters:** **value** (_str_) – The component ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique at the trader level.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: ExecAlgorithmId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

ExecAlgorithmId(str value) -> None

Represents a valid execution algorithm ID.

*   **Parameters:** **value** (_str_) – The execution algorithm ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: Identifier

Bases: `object`

The abstract base class for all identifiers.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: InstrumentId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

InstrumentId(Symbol symbol, Venue venue) -> None

Represents a valid instrument ID.

The symbol and venue combination should uniquely identify the instrument.

*   **Parameters:**
    *   **symbol** ([_Symbol_](#nautilus_trader.model.identifiers.Symbol)) – The instruments ticker symbol.
    *   **venue** ([_Venue_](#nautilus_trader.model.identifiers.Venue)) – The instruments trading venue.

### _static_ from\_pyo3(pyo3\_instrument\_id) → [InstrumentId](#nautilus_trader.model.identifiers.InstrumentId)

Return an instrument ID from the given PyO3 instance.

*   **Parameters:** **value** (_nautilus\_pyo3.InstrumentId_) – The PyO3 instrument ID instance.
*   **Return type:** [InstrumentId](#nautilus_trader.model.identifiers.InstrumentId)

### _static_ from\_str(str value: str) → [InstrumentId](#nautilus_trader.model.identifiers.InstrumentId)

Return an instrument ID parsed from the given string value. Must be correctly formatted including symbol and venue components either side of a single period.

Examples: ‘AUD/USD.IDEALPRO’, ‘BTCUSDT.BINANCE’

*   **Parameters:** **value** (_str_) – The instrument ID string value to parse.
*   **Return type:** [InstrumentId](#nautilus_trader.model.identifiers.InstrumentId)
*   **Raises:** **ValueError** – If value is not a valid instrument ID string.

#### is\_synthetic(self) → bool

Return whether the instrument ID is a synthetic instrument (with venue of ‘SYNTH’).

*   **Return type:** bool

#### symbol

Symbol

Returns the instrument ticker symbol.

*   **Return type:** [Symbol](#nautilus_trader.model.identifiers.Symbol)
*   **Type:** InstrumentId.symbol

#### to\_pyo3(self)

Return a pyo3 object from this legacy Cython instance.

*   **Return type:** nautilus\_pyo3.InstrumentId

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

#### venue

Venue

Returns the instrument trading venue.

*   **Return type:** [Venue](#nautilus_trader.model.identifiers.Venue)
*   **Type:** InstrumentId.venue

## Class: OrderListId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

OrderListId(str value) -> None

Represents a valid order list ID (assigned by the Nautilus system).

*   **Parameters:** **value** (_str_) – The order list ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: PositionId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

PositionId(str value) -> None

Represents a valid position ID.

*   **Parameters:** **value** (_str_) – The position ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: StrategyId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

StrategyId(str value) -> None

Represents a valid strategy ID.

Must be correctly formatted with two valid strings either side of a hyphen. It is expected a strategy ID is the class name of the strategy, with an order ID tag number separated by a hyphen.

Example: “EMACross-001”.

The reason for the numerical component of the ID is so that order and position IDs do not collide with those from another strategy within the node instance.

*   **Parameters:** **value** (_str_) – The strategy ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### WARNING

The name and tag combination must be unique at the trader level.

#### get\_tag(self) → str

Return the order ID tag value for this ID.

*   **Return type:** str

#### is\_external(self) → bool

If the strategy ID is the global ‘external’ strategy. This represents the strategy for all orders interacting with this instance of the system which did not originate from any strategy being managed by the system.

*   **Return type:** bool

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: Symbol

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

Symbol(str value) -> None

Represents a valid ticker symbol ID for a tradable instrument.

*   **Parameters:** **value** (_str_) – The ticker symbol ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### WARNING

The ID value must be unique for a trading venue.

#### is\_composite(self) → bool

Returns true if the symbol string contains a period (‘.’).

*   **Return type:** str

#### root(self) → str

Return the symbol root.

The symbol root is the substring that appears before the first period (‘.’) in the full symbol string. It typically represents the underlying asset for futures and options contracts. If no period is found, the entire symbol string is considered the root.

*   **Return type:** str

#### topic(self) → str

Return the symbol topic.

The symbol topic is the root symbol with a wildcard ‘\*’ appended if the symbol has a root, otherwise returns the full symbol string.

*   **Return type:** str

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: TradeId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

TradeId(str value) -> None

Represents a valid trade match ID (assigned by a trading venue).

Maximum length is 36 characters. Can correspond to the TradeID <1003> field of the FIX protocol.

The unique ID assigned to the trade entity once it is received or matched by the exchange or central counterparty.

*   **Parameters:** **value** (_str_) – The trade match ID value.
*   **Raises:**
    *   **ValueError** – If value is not a valid string.
    *   **ValueError** – If value length exceeds maximum 36 characters.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: TraderId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

TraderId(str value) -> None

Represents a valid trader ID.

Must be correctly formatted with two valid strings either side of a hyphen. It is expected a trader ID is the abbreviated name of the trader with an order ID tag number separated by a hyphen.

Example: “TESTER-001”.

The reason for the numerical component of the ID is so that order and position IDs do not collide with those from another node instance.

*   **Parameters:** **value** (_str_) – The trader ID value.
*   **Raises:** **ValueError** – If value is not a valid string containing a hyphen.

#### WARNING

The name and tag combination ID value must be unique at the firm level.

#### get\_tag(self) → str

Return the order ID tag value for this ID.

*   **Return type:** str

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: Venue

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

Venue(str name) -> None

Represents a valid trading venue ID.

*   **Parameters:** **name** (_str_) – The venue ID value.
*   **Raises:** **ValueError** – If name is not a valid string.

### _static_ from\_code(str code)

Return the venue with the given code from the built-in internal map (if found).

Currency only supports CME Globex exchange ISO 10383 MIC codes.

*   **Parameters:** **code** (_str_) – The code of the venue.
*   **Return type:** Venue or `None`

#### is\_synthetic(self) → bool

Return whether the venue is synthetic (‘SYNTH’).

*   **Return type:** bool

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

## Class: VenueOrderId

Bases: [`Identifier`](#nautilus_trader.model.identifiers.Identifier)

VenueOrderId(str value) -> None

Represents a valid venue order ID (assigned by a trading venue).

*   **Parameters:** **value** (_str_) – The venue assigned order ID value.
*   **Raises:** **ValueError** – If value is not a valid string.

#### value

str

Return the identifier (ID) value.

*   **Return type:** str
*   **Type:** Identifier.value

### generic\_spread\_id\_n\_legs(InstrumentId instrument\_id) → int

### generic\_spread\_id\_to\_list(InstrumentId instrument\_id) → list

Parse this InstrumentId back into a list of (instrument\_id, ratio) tuples.

This is the inverse operation of new\_generic\_spread\_id(). The symbol must be in the format created by new\_generic\_spread\_id(): (ratio1)symbol1\_\_\_(ratio2)symbol2\_\_\_… The returned list is sorted alphabetically by symbol.

*   **Returns:** List of tuples containing (instrument\_id, ratio), sorted alphabetically by symbol.
*   **Return type:** list\[tuple\[[InstrumentId](#nautilus_trader.model.identifiers.InstrumentId), int\]\]
*   **Raises:** **ValueError** – If the symbol format is not compatible with new\_generic\_spread\_id() format.

### is\_generic\_spread\_id(InstrumentId instrument\_id) → bool

Return whether the instrument ID is a spread instrument (symbol contains ‘\_’ separator).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to check.
*   **Returns:** True if the instrument ID is a spread, False otherwise.
*   **Return type:** bool

### new\_generic\_spread\_id(list instrument\_ratios) → [InstrumentId](#nautilus_trader.model.identifiers.InstrumentId)

Create a spread InstrumentId from a list of (instrument\_id, ratio) tuples.

The resulting symbol will be in the format: (ratio1)symbol1\_(ratio2)symbol2\_… where positive ratios are shown as (ratio) and negative ratios as ((ratio)). All instrument IDs must have the same venue. The instrument IDs are sorted alphabetically by symbol before creating the spread symbol.

*   **Parameters:** **instrument\_ratios** (_list_ \*\[\*_tuple_ _\[_[_InstrumentId_](#nautilus_trader.model.identifiers.InstrumentId) _,_ _int_ _\]_ _\]_) – List of tuples containing (instrument\_id, ratio) where ratio cannot be 0.
*   **Returns:** The spread instrument ID.
*   **Return type:** [InstrumentId](#nautilus_trader.model.identifiers.InstrumentId)
*   **Raises:** **ValueError** – If the list is empty, ratios are zero, or venues don’t match.

---



# Instruments

Defines tradable asset/contract instruments with specific properties dependent on the asset class and instrument class.

## Class: BettingInstrument

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

BettingInstrument(str venue\_name, int event\_type\_id, str event\_type\_name, int competition\_id, str competition\_name, int event\_id, str event\_name, str event\_country\_code, datetime event\_open\_date, str betting\_type, str market\_id, str market\_name, datetime market\_start\_time, str market\_type, int selection\_id, str selection\_name, str currency, float selection\_handicap, int8\_t price\_precision, int8\_t size\_precision, uint64\_t ts\_event, uint64\_t ts\_init, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents an instrument in a betting market.

#### betting\_type

#### competition\_id

#### competition\_name

#### event\_country\_code

#### event\_id

#### event\_name

#### event\_open\_date

#### event\_type\_id

#### event\_type\_name

### _static_ from\_dict(dict values) → [BettingInstrument](#nautilus_trader.model.instruments.BettingInstrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [BettingInstrument](#nautilus_trader.model.instruments.BettingInstrument)

#### market\_id

#### market\_name

#### market\_start\_time

#### market\_type

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### selection\_handicap

#### selection\_id

#### selection\_name

### _static_ to\_dict(BettingInstrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: BinaryOption

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

BinaryOption(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str outcome=None, str description=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic binary option instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The option contract asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The option contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **outcome** (_str_ _,_ _optional_) – The binary outcome of the market.
    *   **description** (_str_ _,_ _optional_) – The market description.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** BinaryOption.activation\_utc

#### description

The market description.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** BinaryOption.expiration\_utc

### _static_ from\_dict(dict values) → [BinaryOption](#nautilus_trader.model.instruments.BinaryOption)

> Return an instrument from the given initialization values.

> values : The values to initialize the instrument with.

BinaryOption

#### outcome

The binary outcome of the market.

*   **Returns:** str or `None`

### _static_ to\_dict(BinaryOption obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: Cfd

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

Cfd(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency quote\_currency, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, Currency base\_currency: Currency | None = None, Quantity lot\_size: Quantity | None = None, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a Contract for Difference (CFD) instrument.

Can represent both Fiat FX and Cryptocurrency pairs.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The CFD contract asset class.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The base currency.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The rounded lot unit size.
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

#### base\_currency

The base currency for the instrument.

*   **Returns:** Currency or `None`

### _static_ from\_dict(dict values) → [Cfd](#nautilus_trader.model.instruments.Cfd)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Cfd](#nautilus_trader.model.instruments.Cfd)

### _static_ from\_pyo3(pyo3\_instrument)

#### isin

The instruments International Securities Identification Number (ISIN).

*   **Returns:** str or `None`

### _static_ to\_dict(Cfd obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: Commodity

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

Commodity(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency quote\_currency, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, Currency base\_currency: Currency | None = None, Quantity lot\_size: Quantity | None = None, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a commodity instrument in a spot/cash market.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The Commodity contract asset class.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The rounded lot unit size.
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

### _static_ from\_dict(dict values) → [Commodity](#nautilus_trader.model.instruments.Commodity)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Commodity](#nautilus_trader.model.instruments.Commodity)

### _static_ from\_pyo3(pyo3\_instrument)

#### isin

The instruments International Securities Identification Number (ISIN).

*   **Returns:** str or `None`

### _static_ to\_dict(Commodity obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: CryptoFuture

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CryptoFuture(InstrumentId instrument\_id, Symbol raw\_symbol, Currency underlying, Currency quote\_currency, Currency settlement\_currency, bool is\_inverse, uint64\_t activation\_ns, uint64\_t expiration\_ns, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, multiplier=Quantity.from\_int\_c(1), lot\_size=Quantity.from\_int\_c(1), Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a deliverable futures contract instrument, with crypto assets as underlying and for settlement.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **underlying** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The underlying asset.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The contract quote currency.
    *   **settlement\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The settlement currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If lot size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** CryptoFuture.activation\_utc

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** CryptoFuture.expiration\_utc

### _static_ from\_dict(dict values) → [CryptoFuture](#nautilus_trader.model.instruments.CryptoFuture)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CryptoFuture](#nautilus_trader.model.instruments.CryptoFuture)

### _static_ from\_pyo3(pyo3\_instrument)

Return legacy Cython crypto future instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.CryptoFuture_) – The pyo3 Rust option contract instrument to convert from.
*   **Return type:** [CryptoFuture](#nautilus_trader.model.instruments.CryptoFuture)

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (underlying).

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = underlying (base currency)
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### is\_quanto

If the instrument is quanto.

*   **Returns:** bool

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, underlying currency for inverse instruments, or settlement currency for quanto instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – For inverse instruments only: if True, treats the quantity as already representing notional value in quote currency and returns it directly without calculation. This is useful when quantity already represents a USD value that doesn’t need conversion (e.g., for display purposes). Has no effect on linear or quanto instruments.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### settlement\_currency

The settlement currency for the contract.

*   **Returns:** Currency

### _static_ to\_dict(CryptoFuture obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### underlying

The underlying asset for the contract.

*   **Returns:** Currency

## Class: CryptoOption

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CryptoOption(InstrumentId instrument\_id, Symbol raw\_symbol, Currency underlying, Currency quote\_currency, Currency settlement\_currency, bool is\_inverse, OptionKind option\_kind, Price strike\_price, uint64\_t activation\_ns, uint64\_t expiration\_ns, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, Quantity multiplier=Quantity.from\_int\_c(1), Quantity lot\_size=Quantity.from\_int\_c(1), Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents an option instrument with crypto assets as underlying and for settlement.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **underlying** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The underlying asset.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The contract quote currency.
    *   **settlement\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The settlement currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **option\_kind** (_OptionKind_) – The kind of option (PUT | CALL).
    *   **strike\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The option strike price.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The rounded lot unit size (standard/board).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If lot size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** CryptoOption.activation\_utc

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** CryptoOption.expiration\_utc

### _static_ from\_dict(dict values) → [CryptoOption](#nautilus_trader.model.instruments.CryptoOption)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CryptoOption](#nautilus_trader.model.instruments.CryptoOption)

### _static_ from\_pyo3(pyo3\_instrument) → [CryptoOption](#nautilus_trader.model.instruments.CryptoOption)

Return legacy Cython option contract instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.CryptoOption_) – The pyo3 Rust option contract instrument to convert from.
*   **Return type:** [CryptoOption](#nautilus_trader.model.instruments.CryptoOption)

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (underlying).

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = underlying (base currency)

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or underlying currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – For inverse instruments only: if True, treats the quantity as already representing notional value in quote currency and returns it directly without calculation. This is useful when quantity already represents a USD value that doesn’t need conversion (e.g., for display purposes). Has no effect on linear instruments.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### option\_kind

The option kind (PUT | CALL) for the contract.

*   **Returns:** OptionKind

#### settlement\_currency

The settlement currency for the instrument.

*   **Returns:** Currency

#### strike\_price

The strike price for the contract.

*   **Returns:** Price

### _static_ to\_dict(CryptoOption obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### underlying

The underlying asset for the contract.

*   **Returns:** str

## Class: CryptoPerpetual

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CryptoPerpetual(InstrumentId instrument\_id, Symbol raw\_symbol, Currency base\_currency, Currency quote\_currency, Currency settlement\_currency, bool is\_inverse, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, multiplier=Quantity.from\_int\_c(1), lot\_size=Quantity.from\_int\_c(1), Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a crypto perpetual futures contract instrument (a.k.a. perpetual swap).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The base currency.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **settlement\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The settlement currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The rounded lot unit size (standard/board).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

#### base\_currency

The base currency for the instrument.

*   **Returns:** Currency

### _static_ from\_dict(dict values) → [CryptoPerpetual](#nautilus_trader.model.instruments.CryptoPerpetual)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CryptoPerpetual](#nautilus_trader.model.instruments.CryptoPerpetual)

### _static_ from\_pyo3(pyo3\_instrument)

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### is\_quanto

If the instrument is quanto.

*   **Returns:** bool

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, base currency for inverse instruments, or settlement currency for quanto instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – For inverse instruments only: if True, treats the quantity as already representing notional value in quote currency and returns it directly without calculation. This is useful when quantity already represents a USD value that doesn’t need conversion (e.g., for display purposes). Has no effect on linear or quanto instruments.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### settlement\_currency

The settlement currency for the instrument.

*   **Returns:** Currency

### _static_ to\_dict(CryptoPerpetual obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: CurrencyPair

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CurrencyPair(InstrumentId instrument\_id, Symbol raw\_symbol, Currency base\_currency, Currency quote\_currency, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, multiplier=Quantity.from\_int\_c(1), Quantity lot\_size: Quantity | None = None, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic currency pair instrument in a spot/cash market.

Can represent both Fiat FX and Cryptocurrency pairs.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The base currency.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The rounded lot unit size.
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

#### base\_currency

The base currency for the instrument.

*   **Returns:** Currency

### _static_ from\_dict(dict values) → [CurrencyPair](#nautilus_trader.model.instruments.CurrencyPair)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CurrencyPair](#nautilus_trader.model.instruments.CurrencyPair)

### _static_ from\_pyo3(pyo3\_instrument)

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

### _static_ to\_dict(CurrencyPair obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: Equity

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

Equity(InstrumentId instrument\_id, Symbol raw\_symbol, Currency currency, int price\_precision, Price price\_increment, Quantity lot\_size, uint64\_t ts\_event, uint64\_t ts\_init, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str isin: str | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic equity instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The futures contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** (_Decimal_) – The minimum price increment (tick size).
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **isin** (_str_ _,_ _optional_) – The instruments International Securities Identification Number (ISIN).
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If isin is not `None` and not a valid string.

### _static_ from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Equity](#nautilus_trader.model.instruments.Equity)

### _static_ from\_pyo3(pyo3\_instrument) → [Equity](#nautilus_trader.model.instruments.Equity)

Return legacy Cython equity instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.Equity_) – The pyo3 Rust equity instrument to convert from.
*   **Return type:** [Equity](#nautilus_trader.model.instruments.Equity)

#### isin

The instruments International Securities Identification Number (ISIN).

*   **Returns:** str or `None`

### _static_ to\_dict(Instrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: FuturesContract

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

FuturesContract(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, Price price\_increment, Quantity multiplier, Quantity lot\_size, str underlying, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str exchange=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic deliverable futures contract instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The futures contract asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The futures contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** (_Decimal_) – The minimum price increment (tick size).
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **underlying** (_str_) – The underlying asset.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **exchange** (_str_ _,_ _optional_) – The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If tick\_size is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If exchange is not `None` and not a valid string.

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** FuturesContract.activation\_utc

#### exchange

The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** FuturesContract.expiration\_utc

### _static_ from\_dict(dict values) → [FuturesContract](#nautilus_trader.model.instruments.FuturesContract)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [FuturesContract](#nautilus_trader.model.instruments.FuturesContract)

### _static_ from\_pyo3(pyo3\_instrument) → [FuturesContract](#nautilus_trader.model.instruments.FuturesContract)

Return legacy Cython futures contract instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.FuturesContract_) – The pyo3 Rust futures contract instrument to convert from.
*   **Return type:** [FuturesContract](#nautilus_trader.model.instruments.FuturesContract)

### _static_ to\_dict(FuturesContract obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### underlying

The underlying asset for the contract.

*   **Returns:** str

## Class: FuturesSpread

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

FuturesSpread(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, Price price\_increment, Quantity multiplier, Quantity lot\_size, str underlying, str strategy\_type, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str exchange=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic deliverable futures spread instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The futures spread asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The futures spread currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** (_Decimal_) – The minimum price increment (tick size).
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **underlying** (_str_) – The underlying asset.
    *   **strategy\_type** (_str_) – The strategy type for the spread.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **exchange** (_str_ _,_ _optional_) – The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If strategy\_type is not a valid string.
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If tick\_size is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If exchange is not `None` and not a valid string.

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** FuturesSpread.activation\_utc

#### exchange

The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** FuturesSpread.expiration\_utc

### _static_ from\_dict(dict values) → [FuturesSpread](#nautilus_trader.model.instruments.FuturesSpread)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [FuturesSpread](#nautilus_trader.model.instruments.FuturesSpread)

### _static_ from\_pyo3(pyo3\_instrument) → [FuturesSpread](#nautilus_trader.model.instruments.FuturesSpread)

Return legacy Cython futures spread instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.FuturesSpread_) – The pyo3 Rust futures spread instrument to convert from.
*   **Return type:** [FuturesSpread](#nautilus_trader.model.instruments.FuturesSpread)

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

If the instrument ID corresponds to a generic spread ID, returns the parsed legs using generic\_spread\_id\_to\_list. Otherwise returns an empty list.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### strategy\_type

The strategy type of the spread.

*   **Returns:** str

### _static_ to\_dict(FuturesSpread obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### underlying

The underlying asset for the spread.

*   **Returns:** str

## Class: IndexInstrument

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

IndexInstrument(InstrumentId instrument\_id, Symbol raw\_symbol, Currency currency, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, str tick\_scheme\_name=None, dict info=None) -> None

Represents a **spot index** instrument (also known as a **cash index**).

A spot index is calculated from its underlying constituents. It is **not directly tradable**. To gain exposure you would typically use index futures, ETFs, or CFDs.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The futures contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.

### _static_ from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [IndexInstrument](#nautilus_trader.model.instruments.IndexInstrument)

### _static_ from\_pyo3(pyo3\_instrument) → [IndexInstrument](#nautilus_trader.model.instruments.IndexInstrument)

Return legacy Cython index instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.IndexInstrument_) – The pyo3 Rust index instrument to convert from.
*   **Return type:** [IndexInstrument](#nautilus_trader.model.instruments.IndexInstrument)

### _static_ to\_dict(Instrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: Instrument

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

Instrument(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, InstrumentClass instrument\_class, Currency quote\_currency, bool is\_inverse, int price\_precision, int size\_precision, Quantity size\_increment, Quantity multiplier, margin\_init: Decimal, margin\_maint: Decimal, maker\_fee: Decimal, taker\_fee: Decimal, uint64\_t ts\_event, uint64\_t ts\_init, Price price\_increment: Price | None = None, Quantity lot\_size: Quantity | None = None, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, str tick\_scheme\_name=None, dict info=None) -> None

The base class for all instruments.

Represents a tradable instrument. This class can be used to define an instrument, or act as a parent class for more specific instruments.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The instrument asset class.
    *   **instrument\_class** (_InstrumentClass_) – The instrument class.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The contract value multiplier (determines tick value).
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The rounded lot unit size (standard/board).
    *   **margin\_init** (_Decimal_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_) – The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).
    *   **taker\_fee** (_Decimal_) – The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum price increment (tick size).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If lot size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).

#### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (if applicable).

*   **Return type:** Currency or `None`

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

#### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: OptionContract

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

OptionContract(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, Price price\_increment, Quantity multiplier, Quantity lot\_size, str underlying, OptionKind option\_kind, Price strike\_price, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str exchange=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic option contract instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The option contract asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The option contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The option multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **underlying** (_str_) – The underlying asset.
    *   **option\_kind** (_OptionKind_) – The kind of option (PUT | CALL).
    *   **strike\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The option strike price.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **exchange** (_str_ _,_ _optional_) – The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If tick\_size is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If exchange is not `None` and not a valid string.

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** OptionContract.activation\_utc

#### exchange

The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** OptionContract.expiration\_utc

### _static_ from\_dict(dict values) → [OptionContract](#nautilus_trader.model.instruments.OptionContract)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [OptionContract](#nautilus_trader.model.instruments.OptionContract)

### _static_ from\_pyo3(pyo3\_instrument) → [OptionContract](#nautilus_trader.model.instruments.OptionContract)

Return legacy Cython option contract instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.OptionContract_) – The pyo3 Rust option contract instrument to convert from.
*   **Return type:** [OptionContract](#nautilus_trader.model.instruments.OptionContract)

#### option\_kind

The option kind (PUT | CALL) for the contract.

*   **Returns:** OptionKind

#### strike\_price

The strike price for the contract.

*   **Returns:** Price

### _static_ to\_dict(OptionContract obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### underlying

The underlying asset for the contract.

*   **Returns:** str

## Class: OptionSpread

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

OptionSpread(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, Price price\_increment, Quantity multiplier, Quantity lot\_size, str underlying, str strategy\_type, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str exchange=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic option spread instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The option spread asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The option spread currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The option multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **underlying** (_str_) – The underlying asset.
    *   **strategy\_type** (_str_) – The strategy type of the spread.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **exchange** (_str_ _,_ _optional_) – The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If strategy\_type is not a valid string.
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If tick\_size is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If exchange is not `None` and not a valid string.

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** OptionSpread.activation\_utc

#### exchange

The exchang ISO 10383 Market Identifier Code (MIC) where the instrument trades.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** OptionSpread.expiration\_utc

### _static_ from\_dict(dict values) → [OptionSpread](#nautilus_trader.model.instruments.OptionSpread)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [OptionSpread](#nautilus_trader.model.instruments.OptionSpread)

### _static_ from\_pyo3(pyo3\_instrument) → [OptionSpread](#nautilus_trader.model.instruments.OptionSpread)

Return legacy Cython option spread instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.OptionSpread_) – The pyo3 Rust option spread instrument to convert from.
*   **Return type:** [OptionSpread](#nautilus_trader.model.instruments.OptionSpread)

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

If the instrument ID corresponds to a generic spread ID, returns the parsed legs using generic\_spread\_id\_to\_list. Otherwise returns an empty list.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### strategy\_type

The strategy type of the spread.

*   **Returns:** str

### _static_ to\_dict(OptionSpread obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### underlying

The underlying asset for the contract.

*   **Returns:** str

## Class: SyntheticInstrument

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

SyntheticInstrument(Symbol symbol, uint8\_t price\_precision, list components, str formula, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a synthetic instrument with prices derived from component instruments using a formula.

The id for the synthetic will become {symbol}.{SYNTH}.

*   **Parameters:**
    *   **symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The symbol for the synthetic instrument.
    *   **price\_precision** (_uint8\_t_) – The price precision for the synthetic instrument.
    *   **components** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_) – The component instruments for the synthetic instrument.
    *   **formula** (_str_) – The derivation formula for the synthetic instrument.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If price\_precision is greater than 9.
    *   **OverflowError** – If price\_precision is negative (< 0).
    *   **ValueError** – If the components list does not contain at least 2 instrument IDs.
    *   **ValueError** – If the formula is not a valid string.
    *   **ValueError** – If the formula is not a valid expression.

#### WARNING

All component instruments should already be defined and exist in the cache prior to defining a new synthetic instrument.

#### calculate(self, list inputs) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Calculate the price of the synthetic instrument from the given inputs.

*   **Parameters:** **inputs** (_list_ \*\[\*_double_ _\]_)
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:**
    *   **ValueError** – If inputs is empty, contains a NaN value, or length is different from components count.
    *   **RuntimeError** – If an internal error occurs when calculating the price.

#### change\_formula(self, str formula) → void

Change the internal derivation formula for the synthetic instrument.

*   **Parameters:** **formula** (_str_) – The derivation formula to change to.
*   **Raises:**
    *   **ValueError** – If the formula is not a valid string.
    *   **ValueError** – If the formula is not a valid expression.

#### components

list\[InstrumentId\]

Return the components of the synthetic instrument.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]
*   **Type:** SyntheticInstrument.components

#### formula

str

Return the synthetic instrument internal derivation formula.

*   **Return type:** str
*   **Type:** SyntheticInstrument.formula

### _static_ from\_dict(dict values) → [SyntheticInstrument](#nautilus_trader.model.instruments.SyntheticInstrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [SyntheticInstrument](#nautilus_trader.model.instruments.SyntheticInstrument)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### price\_increment

Price

Return the minimum price increment (tick size) for the synthetic instrument.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** SyntheticInstrument.price\_increment

#### price\_precision

int

Return the precision for the synthetic instrument.

*   **Return type:** int
*   **Type:** SyntheticInstrument.price\_precision

### _static_ to\_dict(SyntheticInstrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** SyntheticInstrument.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** SyntheticInstrument.ts\_init

### instruments\_from\_pyo3(list pyo3\_instruments) → list

## Class: BettingInstrument

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

BettingInstrument(str venue\_name, int event\_type\_id, str event\_type\_name, int competition\_id, str competition\_name, int event\_id, str event\_name, str event\_country\_code, datetime event\_open\_date, str betting\_type, str market\_id, str market\_name, datetime market\_start\_time, str market\_type, int selection\_id, str selection\_name, str currency, float selection\_handicap, int8\_t price\_precision, int8\_t size\_precision, uint64\_t ts\_event, uint64\_t ts\_init, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents an instrument in a betting market.

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### betting\_type

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

#### competition\_id

#### competition\_name

#### event\_country\_code

#### event\_id

#### event\_name

#### event\_open\_date

#### event\_type\_id

#### event\_type\_name

### _static_ from\_dict(dict values) → [BettingInstrument](#nautilus_trader.model.instruments.betting.BettingInstrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [BettingInstrument](#nautilus_trader.model.instruments.betting.BettingInstrument)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (if applicable).

*   **Return type:** Currency or `None`

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### market\_id

#### market\_name

#### market\_start\_time

#### market\_type

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### selection\_handicap

#### selection\_id

#### selection\_name

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(BettingInstrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

### make\_symbol(str market\_id, int selection\_id, float selection\_handicap) → [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

Make symbol.

```
>>> make_symbol(market_id="1.201070830", selection_id=123456, selection_handicap=null_handicap())Symbol('1-201070830-123456-None')
```

### null\_handicap() → double

### order\_side\_to\_bet\_side(OrderSide order\_side)

## Class: CryptoPerpetual

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CryptoPerpetual(InstrumentId instrument\_id, Symbol raw\_symbol, Currency base\_currency, Currency quote\_currency, Currency settlement\_currency, bool is\_inverse, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, multiplier=Quantity.from\_int\_c(1), lot\_size=Quantity.from\_int\_c(1), Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a crypto perpetual futures contract instrument (a.k.a. perpetual swap).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The base currency.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **settlement\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The settlement currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The rounded lot unit size (standard/board).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

#### base\_currency

The base currency for the instrument.

*   **Returns:** Currency

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

### _static_ from\_dict(dict values) → [CryptoPerpetual](#nautilus_trader.model.instruments.crypto_perpetual.CryptoPerpetual)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CryptoPerpetual](#nautilus_trader.model.instruments.crypto_perpetual.CryptoPerpetual)

### _static_ from\_pyo3(pyo3\_instrument)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

#### is\_quanto

If the instrument is quanto.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, base currency for inverse instruments, or settlement currency for quanto instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – For inverse instruments only: if True, treats the quantity as already representing notional value in quote currency and returns it directly without calculation. This is useful when quantity already represents a USD value that doesn’t need conversion (e.g., for display purposes). Has no effect on linear or quanto instruments.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### settlement\_currency

The settlement currency for the instrument.

*   **Returns:** Currency

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(CryptoPerpetual obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: CryptoFuture

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CryptoFuture(InstrumentId instrument\_id, Symbol raw\_symbol, Currency underlying, Currency quote\_currency, Currency settlement\_currency, bool is\_inverse, uint64\_t activation\_ns, uint64\_t expiration\_ns, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, multiplier=Quantity.from\_int\_c(1), lot\_size=Quantity.from\_int\_c(1), Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a deliverable futures contract instrument, with crypto assets as underlying and for settlement.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **underlying** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The underlying asset.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The contract quote currency.
    *   **settlement\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The settlement currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If lot size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** CryptoFuture.activation\_utc

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** CryptoFuture.expiration\_utc

### _static_ from\_dict(dict values) → [CryptoFuture](#nautilus_trader.model.instruments.crypto_future.CryptoFuture)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CryptoFuture](#nautilus_trader.model.instruments.crypto_future.CryptoFuture)

### _static_ from\_pyo3(pyo3\_instrument)

Return legacy Cython crypto future instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.CryptoFuture_) – The pyo3 Rust option contract instrument to convert from.
*   **Return type:** [CryptoFuture](#nautilus_trader.model.instruments.crypto_future.CryptoFuture)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (underlying).

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = underlying (base currency)
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

#### is\_quanto

If the instrument is quanto.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, underlying currency for inverse instruments, or settlement currency for quanto instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – For inverse instruments only: if True, treats the quantity as already representing notional value in quote currency and returns it directly without calculation. This is useful when quantity already represents a USD value that doesn’t need conversion (e.g., for display purposes). Has no effect on linear or quanto instruments.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### settlement\_currency

The settlement currency for the contract.

*   **Returns:** Currency

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(CryptoFuture obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### underlying

The underlying asset for the contract.

*   **Returns:** Currency

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: CurrencyPair

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

CurrencyPair(InstrumentId instrument\_id, Symbol raw\_symbol, Currency base\_currency, Currency quote\_currency, int price\_precision, int size\_precision, Price price\_increment, Quantity size\_increment, uint64\_t ts\_event, uint64\_t ts\_init, multiplier=Quantity.from\_int\_c(1), Quantity lot\_size: Quantity | None = None, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic currency pair instrument in a spot/cash market.

Can represent both Fiat FX and Cryptocurrency pairs.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The base currency.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _default 1_) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The rounded lot unit size.
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

#### base\_currency

The base currency for the instrument.

*   **Returns:** Currency

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

### _static_ from\_dict(dict values) → [CurrencyPair](#nautilus_trader.model.instruments.currency_pair.CurrencyPair)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [CurrencyPair](#nautilus_trader.model.instruments.currency_pair.CurrencyPair)

### _static_ from\_pyo3(pyo3\_instrument)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency.

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(CurrencyPair obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: Equity

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

Equity(InstrumentId instrument\_id, Symbol raw\_symbol, Currency currency, int price\_precision, Price price\_increment, Quantity lot\_size, uint64\_t ts\_event, uint64\_t ts\_init, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str isin: str | None = None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic equity instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The futures contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** (_Decimal_) – The minimum price increment (tick size).
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **isin** (_str_ _,_ _optional_) – The instruments International Securities Identification Number (ISIN).
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If isin is not `None` and not a valid string.

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

### _static_ from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Equity](#nautilus_trader.model.instruments.equity.Equity)

### _static_ from\_pyo3(pyo3\_instrument) → [Equity](#nautilus_trader.model.instruments.equity.Equity)

Return legacy Cython equity instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.Equity_) – The pyo3 Rust equity instrument to convert from.
*   **Return type:** [Equity](#nautilus_trader.model.instruments.equity.Equity)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (if applicable).

*   **Return type:** Currency or `None`

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### isin

The instruments International Securities Identification Number (ISIN).

*   **Returns:** str or `None`

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(Instrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: FuturesContract

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

FuturesContract(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, Price price\_increment, Quantity multiplier, Quantity lot\_size, str underlying, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str exchange=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic deliverable futures contract instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The futures contract asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The futures contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** (_Decimal_) – The minimum price increment (tick size).
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The contract multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **underlying** (_str_) – The underlying asset.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **exchange** (_str_ _,_ _optional_) – The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If tick\_size is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If exchange is not `None` and not a valid string.

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** FuturesContract.activation\_utc

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

#### exchange

The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** FuturesContract.expiration\_utc

### _static_ from\_dict(dict values) → [FuturesContract](#nautilus_trader.model.instruments.futures_contract.FuturesContract)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [FuturesContract](#nautilus_trader.model.instruments.futures_contract.FuturesContract)

### _static_ from\_pyo3(pyo3\_instrument) → [FuturesContract](#nautilus_trader.model.instruments.futures_contract.FuturesContract)

Return legacy Cython futures contract instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.FuturesContract_) – The pyo3 Rust futures contract instrument to convert from.
*   **Return type:** [FuturesContract](#nautilus_trader.model.instruments.futures_contract.FuturesContract)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (if applicable).

*   **Return type:** Currency or `None`

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(FuturesContract obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### underlying

The underlying asset for the contract.

*   **Returns:** str

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: OptionContract

Bases: [`Instrument`](#nautilus_trader.model.instruments.base.Instrument)

OptionContract(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, Currency currency, int price\_precision, Price price\_increment, Quantity multiplier, Quantity lot\_size, str underlying, OptionKind option\_kind, Price strike\_price, uint64\_t activation\_ns, uint64\_t expiration\_ns, uint64\_t ts\_event, uint64\_t ts\_init, margin\_init: Decimal | None = None, margin\_maint: Decimal | None = None, maker\_fee: Decimal | None = None, taker\_fee: Decimal | None = None, str exchange=None, str tick\_scheme\_name=None, dict info=None) -> None

Represents a generic option contract instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The option contract asset class.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The option contract currency.
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size).
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The option multiplier.
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The rounded lot unit size (standard/board).
    *   **underlying** (_str_) – The underlying asset.
    *   **option\_kind** (_OptionKind_) – The kind of option (PUT | CALL).
    *   **strike\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The option strike price.
    *   **activation\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract activation.
    *   **expiration\_ns** (_uint64\_t_) – UNIX timestamp (nanoseconds) for contract expiration.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **margin\_init** (_Decimal_ _,_ _optional_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_ _,_ _optional_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity makers as a percentage of order value.
    *   **taker\_fee** (_Decimal_ _,_ _optional_) – The fee rate for liquidity takers as a percentage of order value.
    *   **exchange** (_str_ _,_ _optional_) – The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If tick\_size is not positive (> 0).
    *   **ValueError** – If lot\_size is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If exchange is not `None` and not a valid string.

#### activation\_ns

UNIX timestamp (nanoseconds) for contract activation.

*   **Returns:** unit64\_t

#### activation\_utc

pd.Timestamp

Return the contract activation timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** OptionContract.activation\_utc

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

#### exchange

The exchange ISO 10383 Market Identifier Code (MIC) where the instrument trades.

*   **Returns:** str or `None`

#### expiration\_ns

UNIX timestamp (nanoseconds) for contract expiration.

*   **Returns:** unit64\_t

#### expiration\_utc

pd.Timestamp

Return the contract expiration timestamp (UTC).

*   **Returns:** tz-aware UTC.
*   **Return type:** pd.Timestamp
*   **Type:** OptionContract.expiration\_utc

### _static_ from\_dict(dict values) → [OptionContract](#nautilus_trader.model.instruments.option_contract.OptionContract)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [OptionContract](#nautilus_trader.model.instruments.option_contract.OptionContract)

### _static_ from\_pyo3(pyo3\_instrument) → [OptionContract](#nautilus_trader.model.instruments.option_contract.OptionContract)

Return legacy Cython option contract instrument converted from the given pyo3 Rust object.

*   **Parameters:** **pyo3\_instrument** (_nautilus\_pyo3.OptionContract_) – The pyo3 Rust option contract instrument to convert from.
*   **Return type:** [OptionContract](#nautilus_trader.model.instruments.option_contract.OptionContract)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (if applicable).

*   **Return type:** Currency or `None`

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### option\_kind

The option kind (PUT | CALL) for the contract.

*   **Returns:** OptionKind

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### strike\_price

The strike price for the contract.

*   **Returns:** Price

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

### _static_ to\_dict(OptionContract obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### underlying

The underlying asset for the contract.

*   **Returns:** str

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

## Class: SyntheticInstrument

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

SyntheticInstrument(Symbol symbol, uint8\_t price\_precision, list components, str formula, uint64\_t ts\_event, uint64\_t ts\_init) -> None

Represents a synthetic instrument with prices derived from component instruments using a formula.

The id for the synthetic will become {symbol}.{SYNTH}.

*   **Parameters:**
    *   **symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The symbol for the synthetic instrument.
    *   **price\_precision** (_uint8\_t_) – The price precision for the synthetic instrument.
    *   **components** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_) – The component instruments for the synthetic instrument.
    *   **formula** (_str_) – The derivation formula for the synthetic instrument.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
*   **Raises:**
    *   **ValueError** – If price\_precision is greater than 9.
    *   **OverflowError** – If price\_precision is negative (< 0).
    *   **ValueError** – If the components list does not contain at least 2 instrument IDs.
    *   **ValueError** – If the formula is not a valid string.
    *   **ValueError** – If the formula is not a valid expression.

#### WARNING

All component instruments should already be defined and exist in the cache prior to defining a new synthetic instrument.

#### calculate(self, list inputs) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Calculate the price of the synthetic instrument from the given inputs.

*   **Parameters:** **inputs** (_list_ \*\[\*_double_ _\]_)
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:**
    *   **ValueError** – If inputs is empty, contains a NaN value, or length is different from components count.
    *   **RuntimeError** – If an internal error occurs when calculating the price.

#### change\_formula(self, str formula) → void

Change the internal derivation formula for the synthetic instrument.

*   **Parameters:** **formula** (_str_) – The derivation formula to change to.
*   **Raises:**
    *   **ValueError** – If the formula is not a valid string.
    *   **ValueError** – If the formula is not a valid expression.

#### components

list\[InstrumentId\]

Return the components of the synthetic instrument.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]
*   **Type:** SyntheticInstrument.components

#### formula

str

Return the synthetic instrument internal derivation formula.

*   **Return type:** str
*   **Type:** SyntheticInstrument.formula

### _static_ from\_dict(dict values) → [SyntheticInstrument](#nautilus_trader.model.instruments.synthetic.SyntheticInstrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [SyntheticInstrument](#nautilus_trader.model.instruments.synthetic.SyntheticInstrument)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### id

The instrument ID.

*   **Returns:** InstrumentId

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### price\_increment

Price

Return the minimum price increment (tick size) for the synthetic instrument.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** SyntheticInstrument.price\_increment

#### price\_precision

int

Return the precision for the synthetic instrument.

*   **Return type:** int
*   **Type:** SyntheticInstrument.price\_precision

### _static_ to\_dict(SyntheticInstrument obj) → dict\[str, object\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** SyntheticInstrument.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** SyntheticInstrument.ts\_init

## Class: Instrument

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

Instrument(InstrumentId instrument\_id, Symbol raw\_symbol, AssetClass asset\_class, InstrumentClass instrument\_class, Currency quote\_currency, bool is\_inverse, int price\_precision, int size\_precision, Quantity size\_increment, Quantity multiplier, margin\_init: Decimal, margin\_maint: Decimal, maker\_fee: Decimal, taker\_fee: Decimal, uint64\_t ts\_event, uint64\_t ts\_init, Price price\_increment: Price | None = None, Quantity lot\_size: Quantity | None = None, Quantity max\_quantity: Quantity | None = None, Quantity min\_quantity: Quantity | None = None, Money max\_notional: Money | None = None, Money min\_notional: Money | None = None, Price max\_price: Price | None = None, Price min\_price: Price | None = None, str tick\_scheme\_name=None, dict info=None) -> None

The base class for all instruments.

Represents a tradable instrument. This class can be used to define an instrument, or act as a parent class for more specific instruments.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the instrument.
    *   **raw\_symbol** ([_Symbol_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)) – The raw/local/native symbol for the instrument, assigned by the venue.
    *   **asset\_class** (_AssetClass_) – The instrument asset class.
    *   **instrument\_class** (_InstrumentClass_) – The instrument class.
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency.
    *   **is\_inverse** (_bool_) – If the instrument costing is inverse (quantity expressed in quote currency units).
    *   **price\_precision** (_int_) – The price decimal precision.
    *   **size\_precision** (_int_) – The trading size decimal precision.
    *   **size\_increment** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The minimum size increment.
    *   **multiplier** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The contract value multiplier (determines tick value).
    *   **lot\_size** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The rounded lot unit size (standard/board).
    *   **margin\_init** (_Decimal_) – The initial (order) margin requirement in percentage of order value.
    *   **margin\_maint** (_Decimal_) – The maintenance (position) margin in percentage of position value.
    *   **maker\_fee** (_Decimal_) – The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).
    *   **taker\_fee** (_Decimal_) – The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the data object was initialized.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum price increment (tick size).
    *   **max\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The maximum allowable order quantity.
    *   **min\_quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The minimum allowable order quantity.
    *   **max\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The maximum allowable order notional value.
    *   **min\_notional** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The minimum allowable order notional value.
    *   **max\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The maximum allowable quoted price.
    *   **min\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The minimum allowable quoted price.
    *   **tick\_scheme\_name** (_str_ _,_ _optional_) – The name of the tick scheme.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional instrument information.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If price\_precision is negative (< 0).
    *   **ValueError** – If size\_precision is negative (< 0).
    *   **ValueError** – If price\_increment is not positive (> 0).
    *   **ValueError** – If size\_increment is not positive (> 0).
    *   **ValueError** – If price\_precision is not equal to price\_increment.precision.
    *   **ValueError** – If size\_increment is not equal to size\_increment.precision.
    *   **ValueError** – If multiplier is not positive (> 0).
    *   **ValueError** – If margin\_init is negative (< 0).
    *   **ValueError** – If margin\_maint is negative (< 0).
    *   **ValueError** – If lot size is not positive (> 0).
    *   **ValueError** – If max\_quantity is not positive (> 0).
    *   **ValueError** – If min\_quantity is negative (< 0).
    *   **ValueError** – If max\_notional is not positive (> 0).
    *   **ValueError** – If min\_notional is negative (< 0).
    *   **ValueError** – If max\_price is not positive (> 0).
    *   **ValueError** – If min\_price is negative (< 0).

### asset\_class

The asset class of the instrument.

*   **Returns:** AssetClass

### _static_ base\_from\_dict(dict values) → [Instrument](#nautilus_trader.model.instruments.base.Instrument)

Return an instrument from the given initialization values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values to initialize the instrument with.
*   **Return type:** [Instrument](#nautilus_trader.model.instruments.base.Instrument)

### _static_ base\_to\_dict(Instrument obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### calculate\_base\_quantity(self, Quantity quantity, Price last\_px) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the base asset quantity from the given quote asset quantity and last price.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity to convert from.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The last price for the instrument.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

#### get\_base\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the instruments base currency (if applicable).

*   **Return type:** Currency or `None`

#### get\_cost\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used for PnL calculations for the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments TBD

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### get\_settlement\_currency(self) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Return the currency used to settle a trade of the instrument.

*   Standard linear instruments = quote\_currency
*   Inverse instruments = base\_currency
*   Quanto instruments = settlement\_currency

*   **Return type:** [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

#### id

The instrument ID.

*   **Returns:** InstrumentId

#### info

The raw info for the instrument.

*   **Returns:** dict\[str, object\]

### instrument\_class

The class of the instrument.

*   **Returns:** InstrumentClass

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### is\_spread(self) → bool

Return whether the instrument is a spread instrument.

*   **Return type:** bool

#### legs(self) → list

Return the list of leg tuples (instrument\_id, ratio) for this spread.

Base implementation returns an empty list. Override in spread instrument classes to return the actual legs.

*   **Returns:** List of tuples containing (instrument\_id, ratio) for each leg.
*   **Return type:** list\[tuple\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), int\]\]

#### lot\_size

The rounded lot unit size (standard/board) for the instrument.

*   **Returns:** Quantity or `None`

#### make\_price(self, value) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return a new price from the given value using the instruments price precision.

*   **Parameters:** **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the price.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### make\_qty(self, value, bool round\_down=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return a new quantity from the given value using the instruments size precision.

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _str_ _or_ _Decimal_) – The value of the quantity.
    *   **round\_down** (_bool_ _,_ _default False_) – If True, always rounds down to the nearest valid increment. If False, uses the round function (banker’s rounding) which rounds to the nearest even digit when exactly halfway between two values.
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)
*   **Raises:** **ValueError** – If a non zero value is rounded to zero due to the instruments size increment or size precision.

#### maker\_fee

The fee rate for liquidity makers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### margin\_init

The initial (order) margin rate for the instrument.

*   **Returns:** Decimal

#### margin\_maint

The maintenance (position) margin rate for the instrument.

*   **Returns:** Decimal

#### max\_notional

The maximum notional order value for the instrument.

*   **Returns:** Money or `None`

#### max\_price

The maximum printable price for the instrument.

*   **Returns:** Price or `None`

#### max\_quantity

The maximum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### min\_notional

The minimum notional order value for the instrument.

*   **Returns:** Money or `None`

#### min\_price

The minimum printable price for the instrument.

*   **Returns:** Price or `None`

#### min\_quantity

The minimum order quantity for the instrument.

*   **Returns:** Quantity or `None`

#### multiplier

The contract multiplier for the instrument (determines tick value).

*   **Returns:** Quantity

#### next\_ask\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_ask\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks ask ticks away from value.

If a given price is between two ticks, the first price will be the nearest ask tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of ask prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_price(self, double value, int num\_ticks=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### next\_bid\_prices(self, double value, int num\_ticks=100) → list

Return a list of prices up to num\_ticks bid ticks away from value.

If a given price is between two ticks, the first price will be the nearest bid tick. Returns as many valid ticks as possible up to num\_ticks. Will return an empty list if no valid ticks can be generated.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **num\_ticks** (_int_ _,_ _default 100_) – The number of ticks to return.
*   **Returns:** A list of bid prices as Decimal values.
*   **Return type:** list\[Decimal\]
*   **Raises:** **ValueError** – If a tick scheme is not initialized.

#### notional\_value(self, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the notional value.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The total quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The price for the calculation.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### price\_increment

The minimum price increment or tick size for the instrument.

*   **Returns:** Price

#### price\_precision

The price precision of the instrument.

*   **Returns:** int

#### quote\_currency

The quote currency for the instrument.

*   **Returns:** Currency

#### raw\_symbol

The raw/local/native symbol for the instrument, assigned by the venue.

*   **Returns:** Symbol

#### set\_tick\_scheme(self, str tick\_scheme\_name) → void

Set the tick scheme for the instrument.

Sets both the tick\_scheme\_name and the corresponding tick scheme implementation used for price rounding and tick calculations.

This will override any previously set tick scheme, including the tick\_scheme\_name field.

*   **Parameters:** **tick\_scheme\_name** (_str_) – The name of the registered tick scheme.
*   **Raises:**
    *   **ValueError** – If tick\_scheme\_name is not a valid string.
    *   **ValueError** – If tick\_scheme\_name is not a registered tick scheme.

#### size\_increment

The minimum size increment for the instrument.

*   **Returns:** Quantity

#### size\_precision

The size precision of the instrument.

*   **Returns:** int

#### symbol

Return the instruments ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### taker\_fee

The fee rate for liquidity takers as a percentage of order value (where 1.0 is 100%).

*   **Returns:** Decimal

#### tick\_scheme\_name

The tick scheme name.

*   **Returns:** str or `None`

#### ts\_event

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

Return the instruments trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

### instruments\_from\_pyo3(list pyo3\_instruments) → list

---



# Objects

Defines fundamental value objects for the trading domain.

## Class: AccountBalance

Bases: `object`

AccountBalance(Money total, Money locked, Money free) -> None

Represents an account balance denominated in a particular currency.

*   **Parameters:**
    *   **total** ([_Money_](#nautilus_trader.model.objects.Money)) – The total account balance.
    *   **locked** ([_Money_](#nautilus_trader.model.objects.Money)) – The account balance locked (assigned to pending orders).
    *   **free** ([_Money_](#nautilus_trader.model.objects.Money)) – The account balance free for trading.
*   **Raises:**
    *   **ValueError** – If money currencies are not equal.
    *   **ValueError** – If total - locked != free.

#### copy(self) → [AccountBalance](#nautilus_trader.model.objects.AccountBalance)

Return a copy of this account balance.

*   **Return type:** [AccountBalance](#nautilus_trader.model.objects.AccountBalance)

#### currency

The currency of the account.

*   **Returns:** Currency

#### free

The account balance free for trading.

*   **Returns:** Money

### _static_ from\_dict(dict values) → [AccountBalance](#nautilus_trader.model.objects.AccountBalance)

Return an account balance from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [AccountBalance](#nautilus_trader.model.objects.AccountBalance)

#### locked

The account balance locked (assigned to pending orders).

*   **Returns:** Money

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### total

The total account balance.

*   **Returns:** Money

## Class: Currency

Bases: `object`

Currency(str code, uint8\_t precision, uint16\_t iso4217, str name, CurrencyType currency\_type) -> None

Represents a medium of exchange in a specified denomination with a fixed decimal precision.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:**
    *   **code** (_str_) – The currency code.
    *   **precision** (_uint8\_t_) – The currency decimal precision.
    *   **iso4217** (_uint16_) – The currency ISO 4217 code.
    *   **name** (_str_) – The currency name.
    *   **currency\_type** (_CurrencyType_) – The currency type.
*   **Raises:**
    *   **ValueError** – If code is not a valid string.
    *   **OverflowError** – If precision is negative (< 0).
    *   **ValueError** – If precision greater than 16.
    *   **ValueError** – If name is not a valid string.

#### code

str

Return the currency code.

*   **Return type:** str
*   **Type:** Currency.code

#### currency\_type

CurrencyType

Return the currency type.

*   **Return type:** CurrencyType
*   **Type:** Currency.currency\_type

### _static_ from\_internal\_map(str code)

Return the currency with the given code from the built-in internal map (if found).

*   **Parameters:** **code** (_str_) – The code of the currency.
*   **Return type:** Currency or `None`

### _static_ from\_str(str code, bool strict=False)

Parse a currency from the given string (if found).

*   **Parameters:**
    *   **code** (_str_) – The code of the currency.
    *   **strict** (_bool_ _,_ _default False_) – If not strict mode then an unknown currency will very likely be a Cryptocurrency, so for robustness will then return a new Currency object using the given code with a default precision of 8.
*   **Return type:** Currency or `None`

### _static_ is\_crypto(str code)

Return whether a currency with the given code is `CRYPTO`.

*   **Parameters:** **code** (_str_) – The code of the currency.
*   **Returns:** True if `CRYPTO`, else False.
*   **Return type:** bool
*   **Raises:** **ValueError** – If code is not a valid string.

### _static_ is\_fiat(str code)

Return whether a currency with the given code is `FIAT`.

*   **Parameters:** **code** (_str_) – The code of the currency.
*   **Returns:** True if `FIAT`, else False.
*   **Return type:** bool
*   **Raises:** **ValueError** – If code is not a valid string.

#### iso4217

int

Return the currency ISO 4217 code.

*   **Return type:** str
*   **Type:** Currency.iso4217

#### name

str

Return the currency name.

*   **Return type:** str
*   **Type:** Currency.name

#### precision

int

Return the currency decimal precision.

*   **Return type:** uint8
*   **Type:** Currency.precision

### _static_ register(Currency currency, bool overwrite=False)

Register the given currency.

Will override the internal currency map.

*   **Parameters:**
    *   **currency** ([_Currency_](#nautilus_trader.model.objects.Currency)) – The currency to register
    *   **overwrite** (_bool_) – If the currency in the internal currency map should be overwritten.

## Class: MarginBalance

Bases: `object`

MarginBalance(Money initial, Money maintenance, InstrumentId instrument\_id=None) -> None

Represents a margin balance optionally associated with a particular instrument.

*   **Parameters:**
    *   **initial** ([_Money_](#nautilus_trader.model.objects.Money)) – The initial (order) margin requirement for the instrument.
    *   **maintenance** ([_Money_](#nautilus_trader.model.objects.Money)) – The maintenance (position) margin requirement for the instrument.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID associated with the margin.
*   **Raises:**
    *   **ValueError** – If margin\_init currency does not equal currency.
    *   **ValueError** – If margin\_maint currency does not equal currency.
    *   **ValueError** – If any margin is negative (< 0).

#### copy(self) → [MarginBalance](#nautilus_trader.model.objects.MarginBalance)

Return a copy of this margin balance.

*   **Return type:** [MarginBalance](#nautilus_trader.model.objects.MarginBalance)

#### currency

The currency of the margin.

*   **Returns:** Currency

### _static_ from\_dict(dict values) → [MarginBalance](#nautilus_trader.model.objects.MarginBalance)

Return a margin balance from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** MarginAccountBalance

#### initial

The initial margin requirement.

*   **Returns:** Money

#### instrument\_id

The instrument ID associated with the margin.

*   **Returns:** InstrumentId or `None`

#### maintenance

The maintenance margin requirement.

*   **Returns:** Money

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: Money

Bases: `object`

Money(value, Currency currency) -> None

Represents an amount of money in a specified currency denomination.

*   `MONEY_MAX` = 17\_014\_118\_346\_046
*   `MONEY_MIN` = -17\_014\_118\_346\_046

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _string_ _or_ _Decimal_) – The amount of money in the currency denomination.
    *   **currency** ([_Currency_](#nautilus_trader.model.objects.Currency)) – The currency of the money.
*   **Raises:**
    *   **ValueError** – If value is greater than 17\_014\_118\_346\_046.
    *   **ValueError** – If value is less than -17\_014\_118\_346\_046.

#### as\_decimal(self)

Return the value as a built-in Decimal.

*   **Return type:** Decimal

#### as\_double(self) → double

Return the value as a double.

*   **Return type:** double

#### currency

Currency

Return the currency for the money.

*   **Return type:** [Currency](#nautilus_trader.model.objects.Currency)
*   **Type:** Money.currency

### _static_ from\_decimal(amount: decimal.Decimal, Currency currency) → [Money](#nautilus_trader.model.objects.Money)

Return money from the given Decimal amount and currency.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:**
    *   **amount** (_Decimal_) – The Decimal amount for the money.
    *   **currency** ([_Currency_](#nautilus_trader.model.objects.Currency)) – The currency of the money.
*   **Return type:** [Money](#nautilus_trader.model.objects.Money)
*   **Raises:**
    *   **ValueError** – If inferred currency precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[MONEY\_RAW\_MIN, MONEY\_RAW\_MAX\].
    *   **OverflowError** – If inferred currency precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

### _static_ from\_raw(int raw: int, Currency currency) → [Money](#nautilus_trader.model.objects.Money)

Return money from the given raw fixed-point integer and currency.

*   **Parameters:**
    *   **raw** (_int_) – The raw fixed-point money amount.
    *   **currency** ([_Currency_](#nautilus_trader.model.objects.Currency)) – The currency of the money.
*   **Return type:** [Money](#nautilus_trader.model.objects.Money)

#### WARNING

Small raw values can produce a zero money amount depending on the precision of the currency.

### _static_ from\_str(str value) → [Money](#nautilus_trader.model.objects.Money)

Return money parsed from the given string.

Must be correctly formatted with a value and currency separated by a whitespace delimiter.

Example: “1000000.00 USD”.

*   **Parameters:** **value** (_str_) – The value to parse.
*   **Return type:** [Money](#nautilus_trader.model.objects.Money)
*   **Raises:**
    *   **ValueError** – If inferred currency precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[MONEY\_RAW\_MIN, MONEY\_RAW\_MAX\].
    *   **OverflowError** – If inferred currency precision is negative (< 0).

#### raw

MoneyRaw

Return the raw memory representation of the money amount.

*   **Return type:** int
*   **Type:** Money.raw

#### to\_formatted\_str(self) → str

Return the formatted string representation of the money.

*   **Return type:** str

## Class: Price

Bases: `object`

Price(double value, uint8\_t precision) -> None

Represents a price in a market.

The number of decimal places may vary. For certain asset classes, prices may have negative values. For example, prices for options instruments can be negative under certain conditions.

Handles up to 16 decimals of precision (in high-precision mode).

*   `PRICE_MAX` = 17\_014\_118\_346\_046
*   `PRICE_MIN` = -17\_014\_118\_346\_046

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _string_ _or_ _Decimal_) – The value of the price.
    *   **precision** (_uint8\_t_) – The precision for the price. Use a precision of 0 for whole numbers (no fractional units).
*   **Raises:**
    *   **ValueError** – If value is greater than 17\_014\_118\_346\_046.
    *   **ValueError** – If value is less than -17\_014\_118\_346\_046.
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### as\_decimal(self)

Return the value as a built-in Decimal.

*   **Return type:** Decimal

#### as\_double(self) → double

Return the value as a double.

*   **Return type:** double

### _static_ from\_decimal(value: decimal.Decimal) → [Price](#nautilus_trader.model.objects.Price)

Return a price from the given Decimal value.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_Decimal_) – The Decimal value for the price.
*   **Return type:** [Price](#nautilus_trader.model.objects.Price)
*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[PRICE\_RAW\_MIN, PRICE\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

### _static_ from\_int(int value: int) → [Price](#nautilus_trader.model.objects.Price)

Return a price from the given integer value.

A precision of zero will be inferred.

*   **Parameters:** **value** (_int_) – The value for the price.
*   **Return type:** [Price](#nautilus_trader.model.objects.Price)

### _static_ from\_raw(int raw: int, uint8\_t precision) → [Price](#nautilus_trader.model.objects.Price)

Return a price from the given raw fixed-point integer and precision.

Handles up to 16 decimals of precision (in high-precision mode).

#### WARNING

This method is primarily for **internal use** and advanced scenarios. Most users should use the standard constructor or `from_str()` instead.

The raw value **must** be a valid multiple of the scale factor for the given precision (divisible by 10^(FIXED\_PRECISION - precision)). See the documentation for details: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **raw** (_int_) – The raw fixed-point price value. Must be a valid multiple of the scale factor for the given precision.
    *   **precision** (_uint8\_t_) – The precision for the price. Use a precision of 0 for whole numbers (no fractional units).
*   **Return type:** [Price](#nautilus_trader.model.objects.Price)
*   **Raises:**
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### WARNING

Small raw values can produce a zero price depending on the precision.

### _static_ from\_str(str value) → [Price](#nautilus_trader.model.objects.Price)

Return a price parsed from the given string.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_str_) – The value to parse.
*   **Return type:** [Price](#nautilus_trader.model.objects.Price)

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[PRICE\_RAW\_MIN, PRICE\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### precision

int

Return the precision for the price.

*   **Return type:** uint8\_t
*   **Type:** Price.precision

#### raw

PriceRaw

Return the raw memory representation of the price value.

*   **Return type:** int
*   **Type:** Price.raw

#### to\_formatted\_str(self) → str

Return the formatted string representation of the price.

*   **Return type:** str

## Class: Quantity

Bases: `object`

Quantity(double value, uint8\_t precision) -> None

Represents a quantity with a non-negative value.

Capable of storing either a whole number (no decimal places) of ‘contracts’ or ‘shares’ (instruments denominated in whole units) or a decimal value containing decimal places for instruments denominated in fractional units.

Handles up to 16 decimals of precision (in high-precision mode).

*   `QUANTITY_MAX` = 34\_028\_236\_692\_093
*   `QUANTITY_MIN` = 0

*   **Parameters:**
    *   **value** (_integer_ _,_ _float_ _,_ _string_ _,_ _Decimal_) – The value of the quantity.
    *   **precision** (_uint8\_t_) – The precision for the quantity. Use a precision of 0 for whole numbers (no fractional units).
*   **Raises:**
    *   **ValueError** – If value is greater than 34\_028\_236\_692\_093.
    *   **ValueError** – If value is negative (< 0).
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### as\_decimal(self)

Return the value as a built-in Decimal.

*   **Return type:** Decimal

#### as\_double(self) → double

Return the value as a double.

*   **Return type:** double

### _static_ from\_decimal(value: decimal.Decimal) → [Quantity](#nautilus_trader.model.objects.Quantity)

Return a quantity from the given Decimal value.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_Decimal_) – The Decimal value for the quantity.
*   **Return type:** [Quantity](#nautilus_trader.model.objects.Quantity)
*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[0, QUANTITY\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

### _static_ from\_int(int value: int) → [Quantity](#nautilus_trader.model.objects.Quantity)

Return a quantity from the given integer value.

A precision of zero will be inferred.

*   **Parameters:** **value** (_int_) – The value for the quantity.
*   **Return type:** [Quantity](#nautilus_trader.model.objects.Quantity)

### _static_ from\_raw(int raw: int, uint8\_t precision) → [Quantity](#nautilus_trader.model.objects.Quantity)

Return a quantity from the given raw fixed-point integer and precision.

Handles up to 16 decimals of precision (in high-precision mode).

#### WARNING

This method is primarily for **internal use** and advanced scenarios. Most users should use the standard constructor, `from_str()`, or `from_int()` instead.

The raw value **must** be a valid multiple of the scale factor for the given precision (divisible by 10^(FIXED\_PRECISION - precision)). See the documentation for details: [https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values](https://nautilustrader.io/docs/nightly/concepts/data#fixed-point-precision-and-raw-values)

*   **Parameters:**
    *   **raw** (_int_) – The raw fixed-point quantity value. Must be a valid multiple of the scale factor for the given precision.
    *   **precision** (_uint8\_t_) – The precision for the quantity. Use a precision of 0 for whole numbers (no fractional units).
*   **Return type:** [Quantity](#nautilus_trader.model.objects.Quantity)
*   **Raises:**
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### WARNING

Small raw values can produce a zero quantity depending on the precision.

### _static_ from\_str(str value) → [Quantity](#nautilus_trader.model.objects.Quantity)

Return a quantity parsed from the given string.

Handles up to 16 decimals of precision (in high-precision mode).

*   **Parameters:** **value** (_str_) – The value to parse.
*   **Return type:** [Quantity](#nautilus_trader.model.objects.Quantity)
*   **Raises:**
    *   **ValueError** – If inferred precision is greater than 16.
    *   **ValueError** – If raw value is outside the valid representable range \[0, QUANTITY\_RAW\_MAX\].
    *   **OverflowError** – If inferred precision is negative (< 0).

#### WARNING

The decimal precision will be inferred from the number of digits following the ‘.’ point (if no point then precision zero).

#### precision

int

Return the precision for the quantity.

*   **Return type:** uint8\_t
*   **Type:** Quantity.precision

#### raw

QuantityRaw

Return the raw memory representation of the quantity value.

*   **Return type:** int
*   **Type:** Quantity.raw

### _static_ raw\_to\_f64(raw) → float

#### to\_formatted\_str(self) → str

Return the formatted string representation of the quantity.

*   **Return type:** str

### _static_ zero(uint8\_t precision=0) → [Quantity](#nautilus_trader.model.objects.Quantity)

Return a quantity with a value of zero.

precision : The precision for the quantity.

*   **Return type:** [Quantity](#nautilus_trader.model.objects.Quantity)
*   **Raises:**
    *   **ValueError** – If precision is greater than 16.
    *   **OverflowError** – If precision is negative (< 0).

#### WARNING

The default precision is zero.

---



# Orders

Provides a full range of standard order types, as well as more advanced types and order lists.

## Class: LimitIfTouchedOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

LimitIfTouchedOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Limit-If-Touched (LIT) conditional order.

A Limit-If-Touched (LIT) is an order to BUY (or SELL) an instrument at a specified price or better, below (or above) the market. This order is held in the system until the trigger price is touched. A LIT order is similar to a Stop-Limit order, except that a LIT SELL order is placed above the current market price, and a Stop-Limit SELL order is placed below.

Using a LIT order helps to ensure that, if the order does execute, the order will not execute at a price less favorable than the limit price.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price (LIMIT).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order will only provide liquidity (once triggered).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the `LIMIT` order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

### _static_ create(init)

#### display\_qty

The quantity of the `LIMIT` order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### is\_triggered

If the order has been triggered.

*   **Returns:** bool

#### price

The order price (LIMIT).

*   **Returns:** Price

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_triggered

UNIX timestamp (nanoseconds) when the order was triggered (0 if not triggered).

*   **Returns:** uint64\_t

## Class: LimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

LimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Limit order.

A Limit order is an order to BUY (or SELL) at a specified price or better. The Limit order ensures that if the order fills, it will not fill at a price less favorable than your limit price, but it does not guarantee a fill.

*   A Limit-On-Open (LOO) order can be represented using a time in force of `AT_THE_OPEN`.
*   A Limit-On-Close (LOC) order can be represented using a time in force of `AT_THE_CLOSE`.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order limit price.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

### _static_ create(OrderInitialized init)

#### display\_qty

The quantity of the order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

### _static_ from\_pyo3(pyo3\_order)

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### price

The order price (LIMIT).

*   **Returns:** Price

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

### _static_ transform\_py(Order order, uint64\_t ts\_init, Price price=None) → [LimitOrder](#nautilus_trader.model.orders.LimitOrder)

## Class: MarketIfTouchedOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

MarketIfTouchedOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Market-If-Touched (MIT) conditional order.

A Market-If-Touched (MIT) is an order to BUY (or SELL) an instrument below (or above) the market. This order is held in the system until the trigger price is touched, and is then submitted as a market order. An MIT order is similar to a Stop-Order, except that an MIT SELL order is placed above the current market price, and a stop SELL order is placed below.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.

### _static_ create(init)

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

## Class: MarketOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

MarketOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=False, bool quote\_quantity=False, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Market order.

A Market order is an order to BUY (or SELL) at the market bid or offer price. A market order may increase the likelihood of a fill and the speed of execution, but unlike the Limit order - a Market order provides no price protection and may fill at a price far lower/higher than the top-of-book bid/ask.

*   A Market-On-Open (MOO) order can be represented using a time in force of `AT_THE_OPEN`.
*   A Market-On-Close (MOC) order can be represented using a time in force of `AT_THE_CLOSE`.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The order time in force.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD`.

### _static_ create(init)

### _static_ from\_pyo3(pyo3\_order)

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

### _static_ transform\_py(Order order, uint64\_t ts\_init) → [MarketOrder](#nautilus_trader.model.orders.MarketOrder)

## Class: MarketToLimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

MarketToLimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Market-To-Limit (MTL) order.

A Market-to-Limit (MTL) order is submitted as a market order to execute at the current best market price. If the order is only partially filled, the remainder of the order is canceled and re-submitted as a Limit order with the limit price equal to the price at which the filled portion of the order executed.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the limit order to display on the public book (iceberg).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.

### _static_ create(init)

#### display\_qty

The quantity of the limit order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### price

The order price (LIMIT).

*   **Returns:** Price or `None`

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

## Class: Order

Bases: `object`

Order(OrderInitialized init)

The base class for all orders.

*   **Parameters:** **init** ([_OrderInitialized_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)) – The order initialized event.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: OrderList

Bases: `object`

OrderList(OrderListId order\_list\_id, list orders) -> None

Represents a list of bulk or related contingent orders.

All orders must be for the same instrument ID.

*   **Parameters:**
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)) – The order list ID.
    *   **orders** (_list_ _\[_[_Order_](#nautilus_trader.model.orders.Order) _\]_) – The contained orders list.
*   **Raises:**
    *   **ValueError** – If orders is empty.
    *   **ValueError** – If orders contains a type other than Order.
    *   **ValueError** – If orders contain different instrument IDs (must all be the same instrument).

#### first

The first order in the list (typically the parent).

*   **Returns:** list\[Order\]

#### id

The order list ID.

*   **Returns:** OrderListId

#### instrument\_id

The instrument ID associated with the list.

*   **Returns:** InstrumentId

#### orders

The contained orders list.

*   **Returns:** list\[Order\]

#### strategy\_id

The strategy ID associated with the list.

*   **Returns:** StrategyId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: OrderUnpacker

Bases: `object`

Provides a means of unpacking orders from value dictionaries.

### _static_ from\_init(OrderInitialized init) → [Order](#nautilus_trader.model.orders.Order)

Return an order initialized from the given event.

*   **Parameters:** **init** ([_OrderInitialized_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)) – The event to initialize with.
*   **Return type:** [Order](#nautilus_trader.model.orders.Order)

### _static_ unpack(dict values) → [Order](#nautilus_trader.model.orders.Order)

Return an order unpacked from the given values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_)
*   **Return type:** [Order](#nautilus_trader.model.orders.Order)

## Class: StopLimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

StopLimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Stop-Limit conditional order.

A Stop-Limit order is an instruction to submit a BUY (or SELL) limit order when the specified stop trigger price is attained or penetrated. The order has two basic components: the stop price and the limit price. When a trade has occurred at or through the stop price, the order becomes executable and enters the market as a limit order, which is an order to BUY (or SELL) at a specified price or better.

A Stop-Limit eliminates the price risk associated with a stop order where the execution price cannot be guaranteed, but exposes the trader to the risk that the order may never fill, even if the stop price is reached.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price (LIMIT).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order will only provide liquidity (once triggered).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the `LIMIT` order to display on the public book (iceberg).
    *   **emulation\_trigger** (EmulationTrigger, default `NO_TRIGGER`) – The emulation trigger for the order.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

### _static_ create(init)

#### display\_qty

The quantity of the `LIMIT` order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

### _static_ from\_pyo3(pyo3\_order)

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### is\_triggered

If the order has been triggered.

*   **Returns:** bool

#### price

The order price (LIMIT).

*   **Returns:** Price

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_triggered

UNIX timestamp (nanoseconds) when the order was triggered (0 if not triggered).

*   **Returns:** uint64\_t

## Class: StopMarketOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

StopMarketOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Stop-Market conditional order.

A Stop-Market order is an instruction to submit a BUY (or SELL) market order if and when the specified stop trigger price is attained or penetrated. A Stop-Market order is not guaranteed a specific execution price and may execute significantly away from its stop price.

A SELL Stop-Market order is always placed below the current market price, and is typically used to limit a loss or protect a profit on a long position.

A BUY Stop-Market order is always placed above the current market price, and is typically used to limit a loss or protect a profit on a short position.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.

### _static_ create(init)

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

## Class: TrailingStopLimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

TrailingStopLimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price: Price | None, Price trigger\_price: Price | None, TriggerType trigger\_type, limit\_offset: Decimal, trailing\_offset: Decimal, TrailingOffsetType trailing\_offset\_type, UUID4 init\_id, uint64\_t ts\_init, Price activation\_price: Price | None = None, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Trailing-Stop-Limit conditional order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** (Price or `None`) – The order price (LIMIT). If `None` then will typically default to the delta of market price and limit\_offset.
    *   **trigger\_price** (Price or `None`) – The order trigger price (STOP). If `None` then will typically default to the delta of market price and trailing\_offset.
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **limit\_offset** (_Decimal_) – The trailing offset for the order price (LIMIT).
    *   **trailing\_offset** (_Decimal_) – The trailing offset for the order trigger price (STOP).
    *   **trailing\_offset\_type** (_TrailingOffsetType_) – The order trailing offset type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the order to become active. If `None` then the order will be activated right after the order is accepted.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order will only provide liquidity (once triggered).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the `LIMIT` order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If trailing\_offset\_type is `NO_TRAILING_OFFSET`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### activation\_price

The order activation price (STOP).

*   **Returns:** Price or `None`

### _static_ create(init)

#### display\_qty

The quantity of the `LIMIT` order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### is\_activated

If the order has been activated.

*   **Returns:** bool

#### is\_triggered

If the order has been triggered.

*   **Returns:** bool

#### limit\_offset

The trailing offset for the orders limit price.

*   **Returns:** Decimal

#### price

The order price (LIMIT).

*   **Returns:** Price or `None`

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trailing\_offset

The trailing offset for the orders trigger price (STOP).

*   **Returns:** Decimal

#### trailing\_offset\_type

The trailing offset type.

*   **Returns:** TrailingOffsetType

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price or `None`

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_triggered

UNIX timestamp (nanoseconds) when the order was triggered (0 if not triggered).

*   **Returns:** uint64\_t

## Class: TrailingStopMarketOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

TrailingStopMarketOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price: Price | None, TriggerType trigger\_type, trailing\_offset: Decimal, TrailingOffsetType trailing\_offset\_type, UUID4 init\_id, uint64\_t ts\_init, Price activation\_price: Price | None = None, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Trailing-Stop-Market conditional order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **trigger\_price** (Price or `None`) – The order trigger price (STOP). If `None` then will typically default to the delta of market price and trailing\_offset.
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **trailing\_offset** (_Decimal_) – The trailing offset for the trigger price (STOP).
    *   **trailing\_offset\_type** (_TrailingOffsetType_) – The order trailing offset type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the order to become active. If `None` then the order will be activated right after the order is accepted.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If trailing\_offset\_type is `NO_TRAILING_OFFSET`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.

#### activation\_price

The order activation price (STOP).

*   **Returns:** Price or `None`

### _static_ create(init)

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### is\_activated

If the order has been activated.

*   **Returns:** bool

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trailing\_offset

The trailing offset for the orders trigger price (STOP).

*   **Returns:** Decimal

#### trailing\_offset\_type

The trailing offset type.

*   **Returns:** TrailingOffsetType

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price or `None`

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

## Class: MarketOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

MarketOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=False, bool quote\_quantity=False, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Market order.

A Market order is an order to BUY (or SELL) at the market bid or offer price. A market order may increase the likelihood of a fill and the speed of execution, but unlike the Limit order - a Market order provides no price protection and may fill at a price far lower/higher than the top-of-book bid/ask.

*   A Market-On-Open (MOO) order can be represented using a time in force of `AT_THE_OPEN`.
*   A Market-On-Close (MOC) order can be represented using a time in force of `AT_THE_CLOSE`.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The order time in force.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD`.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

### _static_ from\_pyo3(pyo3\_order)

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

### _static_ transform\_py(Order order, uint64\_t ts\_init) → [MarketOrder](#nautilus_trader.model.orders.market.MarketOrder)

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: LimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

LimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Limit order.

A Limit order is an order to BUY (or SELL) at a specified price or better. The Limit order ensures that if the order fills, it will not fill at a price less favorable than your limit price, but it does not guarantee a fill.

*   A Limit-On-Open (LOO) order can be represented using a time in force of `AT_THE_OPEN`.
*   A Limit-On-Close (LOC) order can be represented using a time in force of `AT_THE_CLOSE`.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order limit price.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(OrderInitialized init)

#### display\_qty

The quantity of the order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

### _static_ from\_pyo3(pyo3\_order)

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### price

The order price (LIMIT).

*   **Returns:** Price

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

### _static_ transform\_py(Order order, uint64\_t ts\_init, Price price=None) → [LimitOrder](#nautilus_trader.model.orders.limit.LimitOrder)

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: StopMarketOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

StopMarketOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Stop-Market conditional order.

A Stop-Market order is an instruction to submit a BUY (or SELL) market order if and when the specified stop trigger price is attained or penetrated. A Stop-Market order is not guaranteed a specific execution price and may execute significantly away from its stop price.

A SELL Stop-Market order is always placed below the current market price, and is typically used to limit a loss or protect a profit on a long position.

A BUY Stop-Market order is always placed above the current market price, and is typically used to limit a loss or protect a profit on a short position.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: StopLimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

StopLimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Stop-Limit conditional order.

A Stop-Limit order is an instruction to submit a BUY (or SELL) limit order when the specified stop trigger price is attained or penetrated. The order has two basic components: the stop price and the limit price. When a trade has occurred at or through the stop price, the order becomes executable and enters the market as a limit order, which is an order to BUY (or SELL) at a specified price or better.

A Stop-Limit eliminates the price risk associated with a stop order where the execution price cannot be guaranteed, but exposes the trader to the risk that the order may never fill, even if the stop price is reached.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price (LIMIT).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order will only provide liquidity (once triggered).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the `LIMIT` order to display on the public book (iceberg).
    *   **emulation\_trigger** (EmulationTrigger, default `NO_TRIGGER`) – The emulation trigger for the order.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### display\_qty

The quantity of the `LIMIT` order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

### _static_ from\_pyo3(pyo3\_order)

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### is\_triggered

If the order has been triggered.

*   **Returns:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### price

The order price (LIMIT).

*   **Returns:** Price

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### ts\_triggered

UNIX timestamp (nanoseconds) when the order was triggered (0 if not triggered).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: MarketToLimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

MarketToLimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Market-To-Limit (MTL) order.

A Market-to-Limit (MTL) order is submitted as a market order to execute at the current best market price. If the order is only partially filled, the remainder of the order is canceled and re-submitted as a Limit order with the limit price equal to the price at which the filled portion of the order executed.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the limit order to display on the public book (iceberg).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### display\_qty

The quantity of the limit order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### price

The order price (LIMIT).

*   **Returns:** Price or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: MarketIfTouchedOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

MarketIfTouchedOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Market-If-Touched (MIT) conditional order.

A Market-If-Touched (MIT) is an order to BUY (or SELL) an instrument below (or above) the market. This order is held in the system until the trigger price is touched, and is then submitted as a market order. An MIT order is similar to a Stop-Order, except that an MIT SELL order is placed above the current market price, and a stop SELL order is placed below.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: LimitIfTouchedOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

LimitIfTouchedOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price, Price trigger\_price, TriggerType trigger\_type, UUID4 init\_id, uint64\_t ts\_init, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Limit-If-Touched (LIT) conditional order.

A Limit-If-Touched (LIT) is an order to BUY (or SELL) an instrument at a specified price or better, below (or above) the market. This order is held in the system until the trigger price is touched. A LIT order is similar to a Stop-Limit order, except that a LIT SELL order is placed above the current market price, and a Stop-Limit SELL order is placed below.

Using a LIT order helps to ensure that, if the order does execute, the order will not execute at a price less favorable than the limit price.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price (LIMIT).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order trigger price (STOP).
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order will only provide liquidity (once triggered).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the `LIMIT` order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### display\_qty

The quantity of the `LIMIT` order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### is\_triggered

If the order has been triggered.

*   **Returns:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### price

The order price (LIMIT).

*   **Returns:** Price

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### ts\_triggered

UNIX timestamp (nanoseconds) when the order was triggered (0 if not triggered).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: TrailingStopMarketOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

TrailingStopMarketOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price: Price | None, TriggerType trigger\_type, trailing\_offset: Decimal, TrailingOffsetType trailing\_offset\_type, UUID4 init\_id, uint64\_t ts\_init, Price activation\_price: Price | None = None, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Trailing-Stop-Market conditional order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **trigger\_price** (Price or `None`) – The order trigger price (STOP). If `None` then will typically default to the delta of market price and trailing\_offset.
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **trailing\_offset** (_Decimal_) – The trailing offset for the trigger price (STOP).
    *   **trailing\_offset\_type** (_TrailingOffsetType_) – The order trailing offset type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the order to become active. If `None` then the order will be activated right after the order is accepted.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If trailing\_offset\_type is `NO_TRAILING_OFFSET`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### activation\_price

The order activation price (STOP).

*   **Returns:** Price or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_activated

If the order has been activated.

*   **Returns:** bool

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trailing\_offset

The trailing offset for the orders trigger price (STOP).

*   **Returns:** Decimal

#### trailing\_offset\_type

The trailing offset type.

*   **Returns:** TrailingOffsetType

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price or `None`

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: TrailingStopLimitOrder

Bases: [`Order`](#nautilus_trader.model.orders.base.Order)

TrailingStopLimitOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, OrderSide order\_side, Quantity quantity, Price price: Price | None, Price trigger\_price: Price | None, TriggerType trigger\_type, limit\_offset: Decimal, trailing\_offset: Decimal, TrailingOffsetType trailing\_offset\_type, UUID4 init\_id, uint64\_t ts\_init, Price activation\_price: Price | None = None, TimeInForce time\_in\_force=TimeInForce.GTC, uint64\_t expire\_time\_ns=0, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.NO\_CONTINGENCY, OrderListId order\_list\_id=None, list linked\_order\_ids=None, ClientOrderId parent\_order\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, ClientOrderId exec\_spawn\_id=None, list tags=None)

Represents a Trailing-Stop-Limit conditional order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the order.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the order.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity (> 0).
    *   **price** (Price or `None`) – The order price (LIMIT). If `None` then will typically default to the delta of market price and limit\_offset.
    *   **trigger\_price** (Price or `None`) – The order trigger price (STOP). If `None` then will typically default to the delta of market price and trailing\_offset.
    *   **trigger\_type** (_TriggerType_) – The order trigger type.
    *   **limit\_offset** (_Decimal_) – The trailing offset for the order price (LIMIT).
    *   **trailing\_offset** (_Decimal_) – The trailing offset for the order trigger price (STOP).
    *   **trailing\_offset\_type** (_TrailingOffsetType_) – The order trailing offset type.
    *   **init\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The order initialization event ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the order to become active. If `None` then the order will be activated right after the order is accepted.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The order time in force.
    *   **expire\_time\_ns** (_uint64\_t_ _,_ _default 0_ \*(\*_no expiry_ _)_) – UNIX timestamp (nanoseconds) when the order will expire.
    *   **post\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order will only provide liquidity (once triggered).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the `LIMIT` order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the `LIMIT` order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The order contingency type.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The order list ID associated with the order.
    *   **linked\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – The order linked client order ID(s).
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The order parent client order ID.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The execution algorithm spawning primary client order ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
*   **Raises:**
    *   **ValueError** – If order\_side is `NO_ORDER_SIDE`.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If trailing\_offset\_type is `NO_TRAILING_OFFSET`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time\_ns <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### activation\_price

The order activation price (STOP).

*   **Returns:** Price or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

### _static_ create(init)

#### display\_qty

The quantity of the `LIMIT` order to display on the public book (iceberg).

*   **Returns:** Quantity or `None`

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### expire\_time

Return the expire time for the order (UTC).

*   **Return type:** datetime or `None`

#### expire\_time\_ns

The order expiration (UNIX epoch nanoseconds), zero for no expiration.

*   **Returns:** uint64\_t

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_activated

If the order has been activated.

*   **Returns:** bool

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### is\_triggered

If the order has been triggered.

*   **Returns:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### limit\_offset

The trailing offset for the orders limit price.

*   **Returns:** Decimal

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### price

The order price (LIMIT).

*   **Returns:** Price or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trailing\_offset

The trailing offset for the orders trigger price (STOP).

*   **Returns:** Decimal

#### trailing\_offset\_type

The trailing offset type.

*   **Returns:** TrailingOffsetType

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### trigger\_price

The order trigger price (STOP).

*   **Returns:** Price or `None`

#### trigger\_type

The trigger type for the order.

*   **Returns:** TriggerType

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### ts\_triggered

UNIX timestamp (nanoseconds) when the order was triggered (0 if not triggered).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

## Class: OrderList

Bases: `object`

OrderList(OrderListId order\_list\_id, list orders) -> None

Represents a list of bulk or related contingent orders.

All orders must be for the same instrument ID.

*   **Parameters:**
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)) – The order list ID.
    *   **orders** (_list_ _\[_[_Order_](#nautilus_trader.model.orders.Order) _\]_) – The contained orders list.
*   **Raises:**
    *   **ValueError** – If orders is empty.
    *   **ValueError** – If orders contains a type other than Order.
    *   **ValueError** – If orders contain different instrument IDs (must all be the same instrument).

#### first

The first order in the list (typically the parent).

*   **Returns:** list\[Order\]

#### id

The order list ID.

*   **Returns:** OrderListId

#### instrument\_id

The instrument ID associated with the list.

*   **Returns:** InstrumentId

#### orders

The contained orders list.

*   **Returns:** list\[Order\]

#### strategy\_id

The strategy ID associated with the list.

*   **Returns:** StrategyId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Order

Bases: `object`

Order(OrderInitialized init)

The base class for all orders.

*   **Parameters:** **init** ([_OrderInitialized_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)) – The order initialized event.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

The account ID associated with the order.

*   **Returns:** AccountId or `None`

#### apply(self, OrderEvent event) → void

Apply the given order event to the order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to apply.
*   **Raises:**
    *   **ValueError** – If self.client\_order\_id is not equal to event.client\_order\_id.
    *   **ValueError** – If self.venue\_order\_id and event.venue\_order\_id are both not `None`, and are not equal.
    *   [**InvalidStateTrigger**](/docs/latest/api_reference/core#nautilus_trader.core.fsm.InvalidStateTrigger) – If event is not a valid trigger from the current order.status.
    *   **KeyError** – If event is OrderFilled and event.trade\_id already applied to the order.

#### avg\_px

The order average fill price.

*   **Returns:** double

#### client\_order\_id

The client order ID.

*   **Returns:** ClientOrderId

### _static_ closing\_side(PositionSide position\_side) → OrderSide

Return the order side needed to close a position with the given side.

*   **Parameters:** **position\_side** (PositionSide {`LONG`, `SHORT`}) – The side of the position to close.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If position\_side is `FLAT` or invalid.

#### commissions(self) → list

Return the total commissions generated by the order.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### contingency\_type

The orders contingency type.

*   **Returns:** ContingencyType

#### emulation\_trigger

The order emulation trigger type.

*   **Returns:** TriggerType

#### event\_count

Return the count of events applied to the order.

*   **Return type:** int

#### events

Return the order events.

*   **Return type:** list\[[OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)\]

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

#### exec\_algorithm\_params

The execution algorithm parameters for the order.

*   **Returns:** dict\[str, Any\] or `None`

#### exec\_spawn\_id

The execution algorithm spawning client order ID.

*   **Returns:** ClientOrderId or `None`

#### filled\_qty

The order total filled quantity.

*   **Returns:** Quantity

#### has\_activation\_price

Return whether the order has a activation\_price property.

*   **Return type:** bool

#### has\_price

Return whether the order has a price property.

*   **Return type:** bool

#### has\_trigger\_price

Return whether the order has a trigger\_price property.

*   **Return type:** bool

#### info(self) → str

Return a summary description of the order.

*   **Return type:** str

#### init\_event

Return the initialization event for the order.

*   **Return type:** [OrderInitialized](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)

#### init\_id

The event ID of the OrderInitialized event.

*   **Returns:** UUID4

#### instrument\_id

The order instrument ID.

*   **Returns:** InstrumentId

#### is\_active\_local

Return whether the order is active and held in the local system.

An order is considered active local when its status is any of:

*   `INITIALIZED`
*   `EMULATED`
*   `RELEASED`

*   **Return type:** bool

#### is\_aggressive

Return whether the order is aggressive (order\_type is `MARKET`).

*   **Return type:** bool

#### is\_buy

Return whether the order side is `BUY`.

*   **Return type:** bool

#### is\_canceled

Return whether current status is `CANCELED`.

*   **Return type:** bool

#### is\_child\_order

Return whether the order has a parent order.

*   **Return type:** bool

#### is\_closed

Return whether the order is closed (lifecycle completed).

An order is considered closed when its status can no longer change. The possible statuses of closed orders include;

*   `DENIED`
*   `REJECTED`
*   `CANCELED`
*   `EXPIRED`
*   `FILLED`

*   **Return type:** bool

#### is\_contingency

Return whether the order has a contingency (contingency\_type is not `NO_CONTINGENCY`).

*   **Return type:** bool

#### is\_duplicate\_fill(self, OrderFilled fill) → bool

Return whether a fill with matching trade\_id, side, qty, and price already exists.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill event to check.
*   **Return type:** bool

#### is\_emulated

Return whether the order is emulated and held in the local system.

*   **Return type:** bool

#### is\_inflight

Return whether the order is in-flight (order request sent to the trading venue).

An order is considered in-flight when its status is any of:

*   `SUBMITTED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`

*   **Return type:** bool

#### WARNING

An emulated order is never considered in-flight.

#### is\_open

Return whether the order is open at the trading venue.

An order is considered open when its status is any of:

*   `ACCEPTED`
*   `TRIGGERED`
*   `PENDING_UPDATE`
*   `PENDING_CANCEL`
*   `PARTIALLY_FILLED`

*   **Return type:** bool

#### WARNING

An emulated order is never considered open.

#### is\_parent\_order

Return whether the order has **at least** one child order.

*   **Return type:** bool

#### is\_passive

Return whether the order is passive (order\_type **not** `MARKET`).

*   **Return type:** bool

#### is\_pending\_cancel

Return whether the current status is `PENDING_CANCEL`.

*   **Return type:** bool

#### is\_pending\_update

Return whether the current status is `PENDING_UPDATE`.

*   **Return type:** bool

#### is\_post\_only

If the order will only provide liquidity (make a market).

*   **Returns:** bool

#### is\_primary

Return whether the order is the primary for an execution algorithm sequence.

*   **Return type:** bool

#### is\_quote\_quantity

If the order quantity is denominated in the quote currency.

*   **Returns:** bool

#### is\_reduce\_only

If the order carries the ‘reduce-only’ execution instruction.

*   **Returns:** bool

#### is\_sell

Return whether the order side is `SELL`.

*   **Return type:** bool

#### is\_spawned

Return whether the order was spawned as part of an execution algorithm sequence.

*   **Return type:** bool

#### last\_event

Return the last event applied to the order.

*   **Return type:** [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)

#### last\_trade\_id

The orders last trade match ID.

*   **Returns:** TradeId or `None`

#### leaves\_qty

The order total leaves quantity.

*   **Returns:** Quantity

#### linked\_order\_ids

The orders linked client order ID(s).

*   **Returns:** list\[ClientOrderId\] or `None`

#### liquidity\_side

The order liquidity side.

*   **Returns:** LiquiditySide

### _static_ opposite\_side(OrderSide side) → OrderSide

Return the opposite order side from the given side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The original order side.
*   **Return type:** OrderSide
*   **Raises:** **ValueError** – If side is invalid.

#### order\_list\_id

The order list ID associated with the order.

*   **Returns:** OrderListId or `None`

#### order\_type

The order type.

*   **Returns:** OrderType

#### overfill\_qty

The order total overfill quantity (filled beyond original quantity).

*   **Returns:** Quantity

#### parent\_order\_id

The parent client order ID.

*   **Returns:** ClientOrderId or `None`

#### position\_id

The position ID associated with the order.

*   **Returns:** PositionId or `None`

#### quantity

The order quantity.

*   **Returns:** Quantity

#### set\_quote\_quantity(self, bool value) → void

#### side

The order side.

*   **Returns:** OrderSide

#### side\_string(self) → str

Return the orders side as a string.

*   **Return type:** str

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the remaining quantity.

> *   If the order is a BUY, the value is positive (e.g. Decimal(‘10.25’))
> *   If the order is a SELL, the value is negative (e.g. Decimal(‘-10.25’))

*   **Return type:** Decimal

#### slippage

The order total price slippage.

*   **Returns:** double

#### status

Return the orders current status.

*   **Return type:** OrderStatus

#### status\_string(self) → str

Return the orders current status as a string.

*   **Return type:** str

#### strategy\_id

The strategy ID associated with the order.

*   **Returns:** StrategyId

#### symbol

Return the orders ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### tags

The order custom user tags.

*   **Returns:** list\[str\] or `None`

#### tif\_string(self) → str

Return the orders time in force as a string.

*   **Return type:** str

#### time\_in\_force

The order time in force.

*   **Returns:** TimeInForce

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### to\_own\_book\_order(self) → nautilus\_pyo3.OwnBookOrder

Returns an own/user order representation of this order.

*   **Return type:** nautilus\_pyo3.OwnBookOrder

#### trade\_ids

Return the trade match IDs.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### trigger\_instrument\_id

The order emulation trigger instrument ID (will be instrument\_id if `None`).

*   **Returns:** InstrumentId or `None`

#### ts\_accepted

UNIX timestamp (nanoseconds) when the order was accepted or first filled (zero unless accepted or filled).

*   **Returns:** uint64\_t

#### ts\_closed

UNIX timestamp (nanoseconds) when the order closed / lifecycle completed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the order was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last order event occurred.

*   **Returns:** uint64\_t

#### ts\_submitted

UNIX timestamp (nanoseconds) when the order was submitted (zero unless submitted).

*   **Returns:** uint64\_t

#### type\_string(self) → str

Return the orders type as a string.

*   **Return type:** str

#### venue

Return the orders trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_id

The venue assigned order ID.

*   **Returns:** VenueOrderId or `None`

#### venue\_order\_ids

Return the venue order IDs.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

#### would\_reduce\_only(self, PositionSide position\_side, Quantity position\_qty) → bool

Whether the current order would only reduce the given position if applied in full.

*   **Parameters:**
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The side of the position to check against.
    *   **position\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity of the position to check against.
*   **Return type:** bool

---



# Position

## Class: Position

Bases: `object`

Position(Instrument instrument, OrderFilled fill) -> None

Represents a position in a market.

The position ID may be assigned at the trading venue, or can be system generated depending on a strategies OMS (Order Management System) settings.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The trading instrument for the position.
    *   **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The order fill event which opened the position.
*   **Raises:**
    *   **ValueError** – If instrument.id is not equal to fill.instrument\_id.
    *   **ValueError** – If fill.position\_id is `None`.

#### account\_id

The account ID associated with the position.

*   **Returns:** AccountId

#### adjustments

Return the position adjustment events.

*   **Return type:** list\[[PositionAdjusted](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionAdjusted)\]

#### apply(self, OrderFilled fill) → void

Applies the given order fill event to the position.

If the position is FLAT prior to applying fill, the position state is reset (clearing existing events, commissions, etc.) before processing the new fill.

*   **Parameters:** **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The order fill event to apply.
*   **Raises:** **KeyError** – If fill.trade\_id already applied to the position.

#### apply\_adjustment(self, PositionAdjusted adjustment) → void

Applies a position adjustment event.

This method handles adjustments to position quantity or realized PnL that occur outside of normal order fills, such as:

*   Commission adjustments in base currency (crypto spot markets)
*   Funding payments (perpetual futures)

The adjustment event is stored in the position’s adjustment history for full audit trail.

*   **Parameters:** **adjustment** ([_PositionAdjusted_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionAdjusted)) – The position adjustment event to apply.

#### avg\_px\_close

The average close price.

*   **Returns:** double

#### avg\_px\_open

The average open price.

*   **Returns:** double

#### base\_currency

The position base currency (if applicable).

*   **Returns:** Currency or `None`

#### calculate\_pnl(self, double avg\_px\_open, double avg\_px\_close, Quantity quantity) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return a calculated PnL in the instrument’s settlement currency.

*   **Parameters:**
    *   **avg\_px\_open** (_double_) – The average open price.
    *   **avg\_px\_close** (_double_) – The average close price.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The quantity for the calculation.
*   **Returns:** Denominated in settlement currency.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### client\_order\_ids

Return the client order IDs associated with the position.

*   **Return type:** list\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### closing\_order\_id

The client order ID for the order which closed the position.

*   **Returns:** ClientOrderId or `None`

#### closing\_order\_side(self) → OrderSide

Return the closing order side for the position.

If the position is `FLAT` then will return `NO_ORDER_SIDE`.

*   **Return type:** OrderSide

#### commissions(self) → list

Return the total commissions generated by the position.

*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### duration\_ns

The total open duration in nanoseconds (zero unless closed).

*   **Returns:** uint64\_t

#### entry

The position entry order side.

*   **Returns:** OrderSide

#### event\_count

Return the count of order fill events applied to the position.

*   **Return type:** int

#### events

Return the order fill events for the position.

*   **Return type:** list\[[Event](/docs/latest/api_reference/core#nautilus_trader.core.Event)\]

#### id

The position ID.

*   **Returns:** PositionId

#### info(self) → str

Return a summary description of the position.

*   **Return type:** str

#### instrument\_class

The position instrument class.

*   **Returns:** InstrumentClass

#### instrument\_id

The position instrument ID.

*   **Returns:** InstrumentId

#### is\_closed

Return whether the position side is `FLAT`.

*   **Return type:** bool

#### is\_inverse

If the quantity is expressed in quote currency.

*   **Returns:** bool

#### is\_long

Return whether the position side is `LONG`.

*   **Return type:** bool

#### is\_open

Return whether the position side is **not** `FLAT`.

*   **Return type:** bool

#### is\_opposite\_side(self, OrderSide side) → bool

Return a value indicating whether the given order side is opposite to the current position side.

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`})
*   **Returns:** True if side is opposite, else False.
*   **Return type:** bool

#### is\_short

Return whether the position side is `SHORT`.

*   **Return type:** bool

#### is\_spot\_currency

If the instrument is a spot currency pair.

*   **Returns:** bool

#### last\_event

Return the last order fill event (if any after purging).

*   **Return type:** OrderFilled or `None`

#### last\_trade\_id

Return the last trade match ID for the position (if any after purging).

*   **Return type:** TradeId or `None`

#### multiplier

The multiplier for the positions instrument.

*   **Returns:** Quantity

#### notional\_value(self, Price price) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the current notional value of the position, using a reference price for the calculation (e.g., bid, ask, mid, last, or mark).

*   For a standard (non-inverse) instrument, the notional is returned in the quote currency.
*   For an inverse instrument, the notional is returned in the base currency, with the calculation scaled by 1 / price.

*   **Parameters:** **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** Denominated in quote currency for standard instruments, or base currency if inverse.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### opening\_order\_id

The client order ID for the order which opened the position.

*   **Returns:** ClientOrderId

#### peak\_qty

The peak directional quantity reached by the position.

*   **Returns:** Quantity

#### price\_precision

The price precision for the position.

*   **Returns:** uint8

#### purge\_events\_for\_order(self, ClientOrderId client\_order\_id) → None

Purge all order events for the given client order ID.

After purging, the position is rebuilt from remaining fills. If no fills remain, the position is reset to an empty shell with all history cleared (including timestamps), making it eligible for immediate cache cleanup.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the events to purge.

#### quantity

The current open quantity.

*   **Returns:** Quantity

#### quote\_currency

The position quote currency.

*   **Returns:** Currency

#### realized\_pnl

The current realized PnL for the position (including commissions).

*   **Returns:** Money or `None`

#### realized\_return

The current realized return for the position.

*   **Returns:** double

#### settlement\_currency

The position settlement currency (for PnL).

*   **Returns:** Currency

#### side

The current position side.

*   **Returns:** PositionSide

### _static_ side\_from\_order\_side(OrderSide side)

Return the position side resulting from the given order side (from `FLAT`).

*   **Parameters:** **side** (OrderSide {`BUY`, `SELL`}) – The order side
*   **Return type:** PositionSide

#### signed\_decimal\_qty(self)

Return a signed decimal representation of the position quantity.

> *   If the position is LONG, the value is positive (e.g. Decimal(‘10.25’))
> *   If the position is SHORT, the value is negative (e.g. Decimal(‘-10.25’))
> *   If the position is FLAT, the value is zero (e.g. Decimal(‘0’))

*   **Return type:** Decimal

#### signed\_qty

The current signed quantity (positive for position side `LONG`, negative for `SHORT`).

*   **Returns:** double

#### size\_precision

The size precision for the position.

*   **Returns:** uint8

#### strategy\_id

The strategy ID associated with the position.

*   **Returns:** StrategyId

#### symbol

Return the positions ticker symbol.

*   **Return type:** [Symbol](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Symbol)

#### to\_dict(self) → dict

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### total\_pnl(self, Price price) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the total PnL for the position, using a reference price for the calculation (e.g., bid, ask, mid, last, or mark).

*   **Parameters:** **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** Denominated in settlement currency.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### trade\_ids

Return the trade match IDs associated with the position.

*   **Return type:** list\[[TradeId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)\]

#### trader\_id

The trader ID associated with the position.

*   **Returns:** TraderId

#### ts\_closed

UNIX timestamp (nanoseconds) when the position was closed (zero unless closed).

*   **Returns:** uint64\_t

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### ts\_last

UNIX timestamp (nanoseconds) when the last event occurred.

*   **Returns:** uint64\_t

#### ts\_opened

UNIX timestamp (nanoseconds) when the position was opened.

*   **Returns:** uint64\_t

#### unrealized\_pnl(self, Price price) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the unrealized PnL for the position, using a reference price for the calculation (e.g., bid, ask, mid, last, or mark).

*   **Parameters:** **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** Denominated in settlement currency.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### venue

Return the positions trading venue.

*   **Return type:** [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)

#### venue\_order\_ids

Return the venue order IDs associated with the position.

*   **Return type:** list\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)\]

---



# Tick Scheme

Defines a scheme for modeling the tick space for various instruments.

## Class: FixedTickScheme

Bases: [`TickScheme`](#nautilus_trader.model.tick_scheme.base.TickScheme)

FixedTickScheme(str name, int price\_precision, Price min\_tick, Price max\_tick, float increment: float | None = None)

Represents a fixed precision tick scheme such as for Forex or Crypto.

*   **Parameters:**
    *   **name** (_str_) – The name of the tick scheme.
    *   **price\_precision** (_int_) – The instrument price precision.
    *   **min\_tick** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum possible tick Price.
    *   **max\_tick** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The maximum possible tick Price.
    *   **increment** (_float_ _,_ _optional_) – The tick increment.
*   **Raises:** **ValueError** – If name is not a valid string.

#### increment

The tick scheme price increment.

*   **Returns:** Price

#### next\_ask\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### next\_bid\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### price\_precision

The tick scheme price precision.

*   **Returns:** int

## Class: TieredTickScheme

Bases: [`TickScheme`](#nautilus_trader.model.tick_scheme.base.TickScheme)

TieredTickScheme(str name, list tiers, int price\_precision, int max\_ticks\_per\_tier=100)

Represents a tick scheme where tick levels change based on price level, such as various financial exchanges.

*   **Parameters:**
    *   **name** (_str_) – The name of the tick scheme.
    *   **tiers** (_list_ \*\[\*_tuple_ \*(\*_start_ _,_ _stop_ _,_ _step_ _)_ _\]_) – The tiers for the tick scheme. Should be a list of (start, stop, step) tuples.
    *   **max\_ticks\_per\_tier** (_int_ _,_ _default 100_) – The maximum number of ticks per tier.
*   **Raises:** **ValueError** – If name is not a valid string.

#### find\_tick\_index(self, double value) → int

#### next\_ask\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### next\_bid\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### ticks

### get\_tick\_scheme(str name) → [TickScheme](#nautilus_trader.model.tick_scheme.base.TickScheme)

### register\_tick\_scheme(TickScheme tick\_scheme) → void

## Class: FixedTickScheme

Bases: [`TickScheme`](#nautilus_trader.model.tick_scheme.base.TickScheme)

FixedTickScheme(str name, int price\_precision, Price min\_tick, Price max\_tick, float increment: float | None = None)

Represents a fixed precision tick scheme such as for Forex or Crypto.

*   **Parameters:**
    *   **name** (_str_) – The name of the tick scheme.
    *   **price\_precision** (_int_) – The instrument price precision.
    *   **min\_tick** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum possible tick Price.
    *   **max\_tick** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The maximum possible tick Price.
    *   **increment** (_float_ _,_ _optional_) – The tick increment.
*   **Raises:** **ValueError** – If name is not a valid string.

#### increment

The tick scheme price increment.

*   **Returns:** Price

#### max\_price

The maximum valid price for the scheme.

*   **Returns:** Price

#### min\_price

The minimum valid price for the scheme.

*   **Returns:** Price

#### name

The name of the scheme.

*   **Returns:** str

#### next\_ask\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### next\_bid\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### price\_precision

The tick scheme price precision.

*   **Returns:** int

## Class: TieredTickScheme

Bases: [`TickScheme`](#nautilus_trader.model.tick_scheme.base.TickScheme)

TieredTickScheme(str name, list tiers, int price\_precision, int max\_ticks\_per\_tier=100)

Represents a tick scheme where tick levels change based on price level, such as various financial exchanges.

*   **Parameters:**
    *   **name** (_str_) – The name of the tick scheme.
    *   **tiers** (_list_ \*\[\*_tuple_ \*(\*_start_ _,_ _stop_ _,_ _step_ _)_ _\]_) – The tiers for the tick scheme. Should be a list of (start, stop, step) tuples.
    *   **max\_ticks\_per\_tier** (_int_ _,_ _default 100_) – The maximum number of ticks per tier.
*   **Raises:** **ValueError** – If name is not a valid string.

#### find\_tick\_index(self, double value) → int

#### max\_price

The maximum valid price for the scheme.

*   **Returns:** Price

#### min\_price

The minimum valid price for the scheme.

*   **Returns:** Price

#### name

The name of the scheme.

*   **Returns:** str

#### next\_ask\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### next\_bid\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick.

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### ticks

## Class: TickScheme

Bases: `object`

TickScheme(str name, Price min\_tick, Price max\_tick)

Represents an instrument tick scheme.

Maps the valid prices available for an instrument.

*   **Parameters:**
    *   **name** (_str_) – The name of the tick scheme.
    *   **min\_tick** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum possible tick Price.
    *   **max\_tick** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The maximum possible tick Price.
*   **Raises:** **ValueError** – If name is not a valid string.

#### max\_price

The maximum valid price for the scheme.

*   **Returns:** Price

#### min\_price

The minimum valid price for the scheme.

*   **Returns:** Price

#### name

The name of the scheme.

*   **Returns:** str

#### next\_ask\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n ask ticks away from value.

If a given price is between two ticks, n=0 will find the nearest ask tick (inclusive).

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

#### next\_bid\_price(self, double value, int n=0) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price n bid ticks away from value.

If a given price is between two ticks, n=0 will find the nearest bid tick (inclusive).

*   **Parameters:**
    *   **value** (_double_) – The reference value.
    *   **n** (_int_ _,_ _default 0_) – The number of ticks to move.
*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

### get\_tick\_scheme(str name) → [TickScheme](#nautilus_trader.model.tick_scheme.base.TickScheme)

### list\_tick\_schemes() → list

### register\_tick\_scheme(TickScheme tick\_scheme) → void

### round\_down(double value, double base) → double

Returns a value rounded down to a specific number of decimal places.

If value is already on the boundary, returns the same value (price-inclusive).

### round\_up(double value, double base) → double

Returns a value rounded up to a specific number of decimal places.

If value is already on the boundary, returns the same value (price-inclusive).

---

