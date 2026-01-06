

# Data

The data subpackage groups components relating to the data stack and data tooling for the platform.

The layered architecture of the data stack somewhat mirrors the execution stack with a central engine, cache layer beneath, database layer beneath, with alternative implementations able to be written on top.

Due to the high-performance, the core components are reusable between both backtest and live implementations - helping to ensure consistent logic for trading operations.

## Aggregation

## Class: BarAggregator

Bases: `object`

BarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of aggregating specified bars and sending to a registered handler.

The aggregator maintains two state flags exposed as properties:

*   historical\_mode: Indicates the aggregator is processing historical data.
*   is\_running: Indicates the aggregator is receiving data from the message bus.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: BarBuilder

Bases: `object`

BarBuilder(Instrument instrument, BarType bar\_type) -> None

Provides a generic bar builder for aggregation.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the builder.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the builder.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### build(self, uint64\_t ts\_event, uint64\_t ts\_init) → [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

Return the aggregated bar with the given closing timestamp, and reset.

*   **Parameters:**
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) for the bar event.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) for the bar initialization.
*   **Return type:** [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

#### build\_now(self) → [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

Return the aggregated bar and reset.

*   **Return type:** [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

#### count

The builders current update count.

*   **Returns:** int

#### initialized

If the builder is initialized.

*   **Returns:** bool

#### price\_precision

The price precision for the builders instrument.

*   **Returns:** uint8

#### reset(self) → void

Reset the bar builder.

All stateful fields are reset to their initial value.

#### size\_precision

The size precision for the builders instrument.

*   **Returns:** uint8

#### ts\_last

UNIX timestamp (nanoseconds) when the builder last updated.

*   **Returns:** uint64\_t

#### update(self, Price price, Quantity size, uint64\_t ts\_init) → void

Update the bar builder.

*   **Parameters:**
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The update price.
    *   **size** (_Decimal_) – The update size.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) of the update.

#### update\_bar(self, Bar bar, Quantity volume, uint64\_t ts\_init) → void

Update the bar builder.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update Bar.

## Class: RenkoBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

RenkoBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building Renko bars from ticks.

Renko bars are created when the price moves by a fixed amount (brick size) regardless of time or volume. Each bar represents a price movement equal to the step size in the bar specification.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### brick\_size

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: SpreadQuoteAggregator

Bases: `object`

SpreadQuoteAggregator(Instrument spread\_instrument, handler: Callable\[\[QuoteTick\], None\], GreeksCalculator greeks\_calculator, Clock clock, bool historical, update\_interval\_seconds=None, int quote\_build\_delay=0)

Provides a spread quote generator for creating synthetic quotes from leg instruments.

The generator receives quote ticks from leg instruments via handler callbacks and generates synthetic quotes for the spread instrument. Pricing logic differs by instrument type:

*   **Futures spreads**: Calculates weighted bid/ask prices based on leg ratios (positive ratios use bid/ask directly, negative ratios invert bid/ask).
*   **Option spreads**: Uses vega-weighted spread calculation to determine bid/ask spreads, then applies to the weighted mid-price based on leg ratios.

The aggregator requires quotes from all legs before building a spread quote. It can operate in two modes:

1.  **Quote-driven mode** (update\_interval\_seconds=None): Receives quote tick updates via handler and builds spread quotes immediately when all legs have received quotes. This is the default and recommended mode for most use cases.
2.  **Timer-driven mode** (update\_interval\_seconds=int): Uses a periodic timer to read quotes from internal state and build spread quotes at regular intervals. In historical mode, timer events are processed when quotes arrive, ensuring all quotes for a given timestamp are received before processing timer events for that timestamp.

In historical mode, the aggregator advances the provided clock independently with incoming data timestamps, similar to TimeBarAggregator. Timer events are generated by advancing the clock and are processed only when all legs have received quotes for the corresponding timestamp.

*   **Parameters:**
    *   **spread\_instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The spread instrument to generate quotes for.
    *   **handler** (_Callable_ _\[_ _\[_[_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick) _\]_ _,_ _None_ _\]_) – The quote handler callback that receives generated spread quotes.
    *   **greeks\_calculator** (_GreeksCalculator_) – The greeks calculator for calculating option greeks (required for option spreads).
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for timing operations and timer management.
    *   **historical** (_bool_) – Whether the aggregator is processing historical data. When True, the clock is advanced independently with incoming data timestamps.
    *   **update\_interval\_seconds** (_int_ _|_ _None_ _,_ _default None_) – The interval in seconds for timer-driven quote building. If None, uses quote-driven mode (builds immediately when all legs have quotes). If an integer, uses timer-driven mode (reads from internal state at the specified interval).
    *   **quote\_build\_delay** (_int_ _,_ _default 0_) – The time delay (microseconds) before building and emitting a quote.
*   **Raises:** **ValueError** – If spread\_instrument has one or fewer legs.

#### handle\_quote\_tick(self, QuoteTick tick) → void

#### historical\_mode

‘bool’

*   **Type:** historical\_mode

#### is\_running

‘bool’

*   **Type:** is\_running

#### set\_clock(self, Clock clock) → void

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[QuoteTick\], None\], GreeksCalculator greeks\_calculator) → void

#### set\_running(self, bool is\_running) → void

#### start\_timer(self) → void

#### stop\_timer(self) → void

## Class: TickBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

TickBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building tick bars from ticks.

When received tick count reaches the step threshold of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: TickImbalanceBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

TickImbalanceBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building tick imbalance bars from ticks.

When the absolute difference between buy and sell ticks reaches the step threshold of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: TickRunsBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

TickRunsBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building tick runs bars from ticks.

When consecutive ticks of the same aggressor side reach the step threshold of the bar specification, then a bar is created and sent to the handler. The run resets when the aggressor side changes.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: TimeBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

TimeBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\], Clock clock, str interval\_type=’left-open’, bool timestamp\_on\_close=True, bool skip\_first\_non\_full\_bar=False, bool build\_with\_no\_updates=True, time\_bars\_origin\_offset: pd.Timedelta | pd.DateOffset = None, int bar\_build\_delay=0) -> None

Provides a means of building time bars from ticks with an internal timer.

When the time reaches the next time interval of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the aggregator.
    *   **interval\_type** (_str_ _,_ _default 'left-open'_) – Determines the type of interval used for time aggregation.
        *   ‘left-open’: start time is excluded and end time is included (default).
        *   ‘right-open’: start time is included and end time is excluded.
    *   **timestamp\_on\_close** (_bool_ _,_ _default True_) – If True, then timestamp will be the bar close time. If False, then timestamp will be the bar open time.
    *   **skip\_first\_non\_full\_bar** (_bool_ _,_ _default False_) – If will skip emitting a bar if the aggregation starts mid-interval.
    *   **build\_with\_no\_updates** (_bool_ _,_ _default True_) – If build and emit bars with no new market updates.
    *   **time\_bars\_origin\_offset** (_pd.Timedelta_ _or_ _pd.DateOffset_ _,_ _optional_) – The origin time offset.
    *   **bar\_build\_delay** (_int_ _,_ _default 0_) – The time delay (microseconds) before building and emitting a composite bar type.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### get\_start\_time(self, datetime now: datetime) → datetime

Return the start time for the aggregator’s next bar.

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### interval

#### interval\_ns

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### next\_close\_ns

#### set\_clock(self, Clock clock) → void

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

#### start\_timer(self) → void

#### stop\_timer(self) → void

#### stored\_open\_ns

## Class: ValueBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

ValueBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building value bars from ticks.

When received value reaches the step threshold of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### get\_cumulative\_value(self)

Return the current cumulative value of the aggregator.

*   **Return type:** Decimal

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: ValueImbalanceBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

ValueImbalanceBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building value imbalance bars from ticks.

When the absolute difference between buy and sell notional value reaches the step threshold of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: ValueRunsBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

ValueRunsBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building value runs bars from ticks.

When consecutive notional value of the same aggressor side reaches the step threshold of the bar specification, then a bar is created and sent to the handler. The run resets when the aggressor side changes.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: VolumeBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

VolumeBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building volume bars from ticks.

When received volume reaches the step threshold of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: VolumeImbalanceBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

VolumeImbalanceBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building volume imbalance bars from ticks.

When the absolute difference between buy and sell volume reaches the step threshold of the bar specification, then a bar is created and sent to the handler.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

## Class: VolumeRunsBarAggregator

Bases: [`BarAggregator`](#nautilus_trader.data.aggregation.BarAggregator)

VolumeRunsBarAggregator(Instrument instrument, BarType bar\_type, handler: Callable\[\[Bar\], None\]) -> None

Provides a means of building volume runs bars from ticks.

When consecutive volume of the same aggressor side reaches the step threshold of the bar specification, then a bar is created and sent to the handler. The run resets when the aggressor side changes.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the aggregator.
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the aggregator.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler for the aggregator.
*   **Raises:** **ValueError** – If instrument.id != bar\_type.instrument\_id.

#### bar\_type

The aggregators bar type.

*   **Returns:** BarType

#### handle\_bar(self, Bar bar) → void

Update the aggregator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar for the update.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the aggregator with the given tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

#### historical\_mode

If the aggregator is processing historical data.

*   **Returns:** bool

#### is\_running

If the aggregator is receiving data from the message bus.

*   **Returns:** bool

#### set\_historical\_mode(self, bool historical\_mode, handler: Callable\[\[Bar\], None\]) → void

Set the historical mode state of the aggregator.

*   **Parameters:**
    *   **historical\_mode** (_bool_) – Whether the aggregator is processing historical data.
    *   **handler** (_Callable_ _\[_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_ _,_ _None_ _\]_) – The bar handler to use in this mode.
*   **Raises:** **TypeError** – If handler is `None` or not callable.

#### set\_running(self, bool is\_running) → void

Set the running state of the aggregator.

*   **Parameters:** **is\_running** (_bool_) – Whether the aggregator is running (receiving data from message bus).

### find\_closest\_smaller\_time(now: pd.Timestamp, daily\_time\_origin: pd.Timedelta, period: pd.Timedelta) → pd.Timestamp

Find the closest bar start\_time <= now

## Client

## Class: DataClient

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

DataClient(ClientId client\_id, MessageBus msgbus, Cache cache, Clock clock, Venue venue: Venue | None = None, config: NautilusConfig | None = None)

The base class for all data clients.

*   **Parameters:**
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the client.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The client venue. If multi-venue then can be `None`.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_connected

If the client is connected.

*   **Returns:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### request(self, RequestData request) → void

Request data for the given data type.

*   **Parameters:** **request** ([_RequestData_](#nautilus_trader.data.messages.RequestData)) – The message for the data request.

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe(self, SubscribeData command) → void

Subscribe to data for the given data type.

*   **Parameters:** **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.

#### subscribed\_custom\_data(self) → list

Return the custom data types subscribed to.

*   **Return type:** list\[[DataType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)\]

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe(self, UnsubscribeData command) → void

Unsubscribe from data for the given data type.

*   **Parameters:** **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.

#### venue

The clients venue ID (if applicable).

*   **Returns:** Venue or `None`

## Class: MarketDataClient

Bases: [`DataClient`](#nautilus_trader.data.client.DataClient)

MarketDataClient(ClientId client\_id, MessageBus msgbus, Cache cache, Clock clock, Venue venue: Venue | None = None, config: NautilusConfig | None = None)

The base class for all market data clients.

*   **Parameters:**
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the client.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The client venue. If multi-venue then can be `None`.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_connected

If the client is connected.

*   **Returns:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### request(self, RequestData request) → void

Request data for the given data type.

*   **Parameters:** **request** ([_RequestData_](#nautilus_trader.data.messages.RequestData)) – The message for the data request.

#### request\_bars(self, RequestBars request) → void

Request historical Bar data. To load historical data from a catalog, you can pass a list\[DataCatalogConfig\] to the TradingNodeConfig or the BacktestEngineConfig.

*   **Parameters:** **request** ([_RequestBars_](#nautilus_trader.data.messages.RequestBars)) – The message for the data request.

#### request\_instrument(self, RequestInstrument request) → void

Request Instrument data for the given instrument ID.

*   **Parameters:** **request** ([_RequestInstrument_](#nautilus_trader.data.messages.RequestInstrument)) – The message for the data request.

#### request\_instruments(self, RequestInstruments request) → void

Request all Instrument data for the given venue.

*   **Parameters:** **request** ([_RequestInstruments_](#nautilus_trader.data.messages.RequestInstruments)) – The message for the data request.

#### request\_order\_book\_snapshot(self, RequestOrderBookSnapshot request) → void

Request order book snapshot data.

*   **Parameters:** **request** ([_RequestOrderBookSnapshot_](#nautilus_trader.data.messages.RequestOrderBookSnapshot)) – The message for the data request.

#### request\_quote\_ticks(self, RequestQuoteTicks request) → void

Request historical QuoteTick data.

*   **Parameters:** **request** ([_RequestQuoteTicks_](#nautilus_trader.data.messages.RequestQuoteTicks)) – The message for the data request.

#### request\_trade\_ticks(self, RequestTradeTicks request) → void

Request historical TradeTick data.

*   **Parameters:** **request** ([_RequestTradeTicks_](#nautilus_trader.data.messages.RequestTradeTicks)) – The message for the data request.

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe(self, SubscribeData command) → void

Subscribe to data for the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_bars(self, SubscribeBars command) → void

Subscribe to Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_funding\_rates(self, SubscribeFundingRates command) → void

Subscribe to FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_index\_prices(self, SubscribeIndexPrices command) → void

Subscribe to IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instrument(self, SubscribeInstrument command) → void

Subscribe to the Instrument with the given instrument ID.

*   **Parameters:** **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instrument\_close(self, SubscribeInstrumentClose command) → void

Subscribe to InstrumentClose updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instrument\_status(self, SubscribeInstrumentStatus command) → void

Subscribe to InstrumentStatus data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instruments(self, SubscribeInstruments command) → void

Subscribe to all Instrument data.

*   **Parameters:** **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_mark\_prices(self, SubscribeMarkPrices command) → void

Subscribe to MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_order\_book\_deltas(self, SubscribeOrderBook command) → void

Subscribe to OrderBookDeltas data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_ _,_ _default None_) – The maximum depth for the subscription.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_order\_book\_depth(self, SubscribeOrderBook command) → void

Subscribe to OrderBookDepth10 data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book (defaults to 10).
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_order\_book\_snapshots(self, SubscribeOrderBook command) → void

Subscribe to OrderBook snapshots data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book level.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_quote\_ticks(self, SubscribeQuoteTicks command) → void

Subscribe to QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_trade\_ticks(self, SubscribeTradeTicks command) → void

Subscribe to TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribed\_bars(self) → list

Return the bar types subscribed to.

*   **Return type:** list\[[BarType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)\]

#### subscribed\_custom\_data(self) → list

Return the custom data types subscribed to.

*   **Return type:** list\[[DataType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)\]

#### subscribed\_funding\_rates(self) → list

Return the funding rate update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_index\_prices(self) → list

Return the index price update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instrument\_close(self) → list

Return the instrument closes subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instrument\_status(self) → list

Return the status update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instruments(self) → list

Return the instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_mark\_prices(self) → list

Return the mark price update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_order\_book\_deltas(self) → list

Return the order book delta instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_order\_book\_snapshots(self) → list

Return the order book snapshot instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_quote\_ticks(self) → list

Return the quote tick instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_trade\_ticks(self) → list

Return the trade tick instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe(self, UnsubscribeData command) → void

Unsubscribe from data for the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_bars(self, UnsubscribeBars command) → void

Unsubscribe from Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_funding\_rates(self, UnsubscribeFundingRates command) → void

Unsubscribe from FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_index\_prices(self, UnsubscribeIndexPrices command) → void

Unsubscribe from IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instrument(self, UnsubscribeInstrument command) → void

Unsubscribe from Instrument data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instrument\_close(self, UnsubscribeInstrumentClose command) → void

Unsubscribe from InstrumentClose data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instrument\_status(self, UnsubscribeInstrumentStatus command) → void

Unsubscribe from InstrumentStatus data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument status updates to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instruments(self, UnsubscribeInstruments command) → void

Unsubscribe from all Instrument data.

*   **Parameters:** **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_mark\_prices(self, UnsubscribeMarkPrices command) → void

Unsubscribe from MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_order\_book\_deltas(self, UnsubscribeOrderBook command) → void

Unsubscribe from OrderBookDeltas data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_order\_book\_depth(self, UnsubscribeOrderBook command) → void

Unsubscribe from OrderBookDepth10 data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_order\_book\_snapshots(self, UnsubscribeOrderBook command) → void

Unsubscribe from OrderBook snapshots data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_quote\_ticks(self, UnsubscribeQuoteTicks command) → void

Unsubscribe from QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_trade\_ticks(self, UnsubscribeTradeTicks command) → void

Unsubscribe from TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### venue

The clients venue ID (if applicable).

*   **Returns:** Venue or `None`

## Engine

The DataEngine is the central component of the entire data stack.

The data engines primary responsibility is to orchestrate interactions between the DataClient instances, and the rest of the platform. This includes sending requests to, and receiving responses from, data endpoints via its registered data clients.

The engine employs a simple fan-in fan-out messaging pattern to execute DataCommand type messages, and process DataResponse messages or market data objects.

Alternative implementations can be written on top of the generic engine - which just need to override the execute, process, send and receive methods.

## Class: DataEngine

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

DataEngine(MessageBus msgbus, Cache cache, Clock clock, config: DataEngineConfig | None = None) -> None

Provides a high-performance data engine for managing many DataClient instances, for the asynchronous ingest of data.

*   **Parameters:**
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the engine.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the engine.
    *   **config** ([_DataEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.data.config.DataEngineConfig) _,_ _optional_) – The configuration for the instance.

#### check\_connected(self) → bool

Check all of the engines clients are connected.

*   **Returns:** True if all clients connected, else False.
*   **Return type:** bool

#### check\_disconnected(self) → bool

Check all of the engines clients are disconnected.

*   **Returns:** True if all clients disconnected, else False.
*   **Return type:** bool

#### command\_count

The total count of data commands received by the engine.

*   **Returns:** int

#### connect(self) → None

Connect the engine by calling connect on all registered clients.

#### data\_count

The total count of data stream objects received by the engine.

*   **Returns:** int

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

#### default\_client

ClientId | None

Return the default data client registered with the engine.

*   **Return type:** ClientId or `None`
*   **Type:** DataEngine.default\_client

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_client(self, DataClient client) → void

Deregister the given data client from the data engine.

*   **Parameters:** **client** ([_DataClient_](#nautilus_trader.data.client.DataClient)) – The data client to deregister.

#### disconnect(self) → None

Disconnect the engine by calling disconnect on all registered clients.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### execute(self, DataCommand command) → void

Execute the given data command.

*   **Parameters:** **command** ([_DataCommand_](#nautilus_trader.data.messages.DataCommand)) – The command to execute.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### get\_external\_client\_ids(self) → set

Returns the configured external client order IDs.

*   **Return type:** set\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### process(self, Data data, bool historical=False) → void

Process the given data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data to process.

#### process\_historical(self, Data data) → void

Process historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data to process.

#### register\_catalog(self, catalog: ParquetDataCatalog, str name: str = 'catalog\_0') → None

Register the given data catalog with the engine.

*   **Parameters:**
    *   **catalog** ([_ParquetDataCatalog_](/docs/latest/api_reference/persistence#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)) – The data catalog to register.
    *   **name** (_str_ _,_ _default 'catalog\_0'_) – The name of the catalog to register.

#### register\_client(self, DataClient client) → void

Register the given data client with the data engine.

*   **Parameters:** **client** ([_DataClient_](#nautilus_trader.data.client.DataClient)) – The client to register.
*   **Raises:** **ValueError** – If client is already registered.

#### register\_default\_client(self, DataClient client) → void

Register the given client as the default routing client (when a specific venue routing cannot be found).

Any existing default routing client will be overwritten.

*   **Parameters:** **client** ([_DataClient_](#nautilus_trader.data.client.DataClient)) – The client to register.

#### register\_venue\_routing(self, DataClient client, Venue venue) → void

Register the given client to route messages to the given venue.

Any existing client in the routing map for the given venue will be overwritten.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue to route messages to.
    *   **client** ([_DataClient_](#nautilus_trader.data.client.DataClient)) – The client for the venue routing.

#### registered\_clients

list\[ClientId\]

Return the execution clients registered with the engine.

*   **Return type:** list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]
*   **Type:** DataEngine.registered\_clients

#### request(self, RequestData request) → void

Handle the given request.

*   **Parameters:** **request** ([_RequestData_](#nautilus_trader.data.messages.RequestData)) – The request to handle.

#### request\_count

The total count of data requests received by the engine.

*   **Returns:** int

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### response(self, DataResponse response) → void

Handle the given response.

*   **Parameters:** **response** ([_DataResponse_](#nautilus_trader.data.messages.DataResponse)) – The response to handle.

#### response\_count

The total count of data responses received by the engine.

*   **Returns:** int

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### routing\_map

dict\[Venue, DataClient\]

Return the default data client registered with the engine.

*   **Return type:** ClientId or `None`
*   **Type:** DataEngine.routing\_map

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### stop\_clients(self) → void

Stop the registered clients.

#### subscribed\_bars(self) → list

Return the bar types subscribed to.

*   **Return type:** list\[[BarType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)\]

#### subscribed\_custom\_data(self) → list

Return the custom data types subscribed to.

*   **Return type:** list\[[DataType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)\]

#### subscribed\_funding\_rates(self) → list

Return the funding rate update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_index\_prices(self) → list

Return the index price update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instrument\_close(self) → list

Return the close price instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instrument\_status(self) → list

Return the status update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instruments(self) → list

Return the instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_mark\_prices(self) → list

Return the mark price update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_order\_book\_deltas(self) → list

Return the order book delta instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_order\_book\_snapshots(self) → list

Return the order book snapshot instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_quote\_ticks(self) → list

Return the quote tick instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_synthetic\_quotes(self) → list

Return the synthetic instrument quotes subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_synthetic\_trades(self) → list

Return the synthetic instrument trades subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_trade\_ticks(self) → list

Return the trade tick instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

## Class: SnapshotInfo

Bases: `object`

### default\_time\_range\_generator(RequestData request)

Generator that yields (request\_start\_ns, request\_end\_ns) tuples for subrequests.

This generator handles the duration logic and receives data\_received feedback via .send().

### get\_time\_range\_generator(str name: str)

### register\_time\_range\_generator(str name: str, function: TimeRangeGenerator)

## Messages

## Class: DataCommand

Bases: [`Command`](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)

DataCommand(DataType data\_type, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

The base class for all data commands.

*   **Parameters:**
    *   **data\_type** (_type_) – The data type for the command.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: DataResponse

Bases: [`Response`](/docs/latest/api_reference/core#nautilus_trader.core.message.Response)

DataResponse(ClientId client\_id: ClientId | None, Venue venue: Venue | None, DataType data\_type, data, UUID4 correlation\_id, UUID4 response\_id, uint64\_t ts\_init, datetime start, datetime end, dict params: dict | None = None) -> None

Represents a response with data.

*   **Parameters:**
    *   **client\_id** (ClientId or `None`) – The data client ID of the response.
    *   **venue** (Venue or `None`) – The venue for the response.
    *   **data\_type** (_type_) – The data type of the response.
    *   **data** (_object_) – The data of the response.
    *   **correlation\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The correlation ID.
    *   **response\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The response ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **start** (_datetime_) – The start datetime (UTC) of response time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of response time range (inclusive).
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the response.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the response.

*   **Returns:** ClientId or `None`

#### correlation\_id

The response correlation ID.

*   **Returns:** UUID4

#### data

The response data.

*   **Returns:** object

#### data\_type

The response data type.

*   **Returns:** type

#### end

The end datetime (UTC) of response time range.

#### id

The response message ID.

*   **Returns:** UUID4

#### params

Additional specific parameters for the response.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of response time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the response.

*   **Returns:** Venue or `None`

## Class: RequestBars

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestBars(BarType bar\_type, datetime start: datetime | None, datetime end: datetime | None, int limit, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for bars.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_) – The limit on the amount of bars received.
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### bar\_type

The bar type for the request.

*   **Returns:** BarType

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestData

Bases: [`Request`](/docs/latest/api_reference/core#nautilus_trader.core.message.Request)

RequestData(DataType data\_type, InstrumentId instrument\_id: InstrumentId | None, datetime start: datetime | None, datetime end: datetime | None, int limit, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for data.

*   **Parameters:**
    *   **data\_type** (_type_) – The data type for the request.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_) – The limit on the amount of data to return for the request.
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestInstrument

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestInstrument(InstrumentId instrument\_id, datetime start: datetime | None, datetime end: datetime | None, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestInstruments

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestInstruments(datetime start: datetime | None, datetime end: datetime | None, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for instruments.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestJoin

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestJoin(tuple request\_ids, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request to join multiple data requests.

*   **Parameters:**
    *   **request\_ids** (_tuple_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_) – The tuple of sub-request IDs to join.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### request\_ids

The tuple of sub-request IDs.

*   **Returns:** tuple\[UUID4\]

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestOrderBookDepth

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestOrderBookDepth(InstrumentId instrument\_id, datetime start: datetime | None, datetime end: datetime | None, int limit, int depth, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for historical OrderBookDepth10 data.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_) – The limit on the amount of depth snapshots received.
    *   **depth** (_int_) – The maximum depth for the order book depth data (default is 10).
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### depth

The maximum depth for the order book depths.

*   **Returns:** int

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestOrderBookSnapshot

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestOrderBookSnapshot(InstrumentId instrument\_id, int limit, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for an order book snapshot.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **limit** (_int_) – The limit on the depth of the order book snapshot (default is None).
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestQuoteTicks

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestQuoteTicks(InstrumentId instrument\_id, datetime start: datetime | None, datetime end: datetime | None, int limit, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for quote ticks.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_) – The limit on the amount of quote ticks received.
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: RequestTradeTicks

Bases: [`RequestData`](#nautilus_trader.data.messages.RequestData)

RequestTradeTicks(InstrumentId instrument\_id, datetime start: datetime | None, datetime end: datetime | None, int limit, ClientId client\_id: ClientId | None, Venue venue: Venue | None, callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, dict params: dict | None, UUID4 correlation\_id=None) -> None

Represents a request for trade ticks.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_) – The limit on the amount of trade ticks received.
    *   **client\_id** (ClientId or `None`) – The data client ID for the request.
    *   **venue** (Venue or `None`) – The venue for the request.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – Additional parameters for the request.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### callback

The callback for the response.

*   **Returns:** Callable

#### client\_id

The data client ID for the request.

*   **Returns:** ClientId or `None`

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The request data type.

*   **Returns:** type

#### end

The end datetime (UTC) of request time range.

#### id

The request message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the request.

*   **Returns:** InstrumentId

#### limit

The limit on the amount of data to return for the request.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the request.

*   **Returns:** Venue or `None`

#### with\_dates(self, datetime start, datetime end, uint64\_t ts\_init, callback: Callable\[\[Any\], None\] | None = None)

## Class: SubscribeBars

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeBars(BarType bar\_type, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to bars for an instrument.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### bar\_type

The bar type for the subscription.

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestBars](#nautilus_trader.data.messages.RequestBars)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestBars](#nautilus_trader.data.messages.RequestBars)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeData

Bases: [`DataCommand`](#nautilus_trader.data.messages.DataCommand)

SubscribeData(DataType data\_type, InstrumentId instrument\_id: InstrumentId | None, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to data.

*   **Parameters:**
    *   **data\_type** (_type_) – The data type for the subscription.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeFundingRates

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeFundingRates(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to funding rates.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeIndexPrices

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeIndexPrices(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to index prices.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeInstrument

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeInstrument(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeInstrumentClose

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeInstrumentClose(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to the close of an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeInstrumentStatus

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeInstrumentStatus(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to the status of an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeInstruments

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeInstruments(ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to all instruments of a venue.

*   **Parameters:**
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestInstruments](#nautilus_trader.data.messages.RequestInstruments)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestInstruments](#nautilus_trader.data.messages.RequestInstruments)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeMarkPrices

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeMarkPrices(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to mark prices.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestData](#nautilus_trader.data.messages.RequestData)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeOrderBook

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeOrderBook(InstrumentId instrument\_id, type book\_data\_type, BookType book\_type, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, int depth=0, bool managed=True, int interval\_ms=0, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to order book deltas for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **data\_type** (DataType, {`OrderBookDeltas`, `OrderBookDepth10`}) – The data type for book updates.
    *   **book\_type** (_BookType_) – The order book type.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **depth** (_int_ _,_ _optional_ _,_ _default 0_) – The maximum depth for the subscription.
    *   **managed** (_bool_ _,_ _optional_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **interval\_ms** (_int_ _,_ _default 0_ \*(\*_no interval snapshots_ _)_) – The interval (milliseconds) between snapshots.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:**
    *   **ValueError** – If both client\_id and venue are both `None` (not enough routing info).
    *   **ValueError** – If interval\_ms is negative (< 0).

#### book\_type

The order book type.

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### depth

The maximum depth for the subscription.

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### interval\_ms

The order book snapshot interval in milliseconds (must be positive for snapshots).

#### managed

If an order book should be managed by the data engine based on the subscribed feed.

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestOrderBookDepth](#nautilus_trader.data.messages.RequestOrderBookDepth)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestOrderBookDepth](#nautilus_trader.data.messages.RequestOrderBookDepth)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeQuoteTicks

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeQuoteTicks(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to quote ticks.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestQuoteTicks](#nautilus_trader.data.messages.RequestQuoteTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: SubscribeTradeTicks

Bases: [`SubscribeData`](#nautilus_trader.data.messages.SubscribeData)

SubscribeTradeTicks(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to subscribe to trade ticks.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### to\_request(self, datetime start: datetime | None, datetime end: datetime | None, callback: Callable\[\[Any\], None\] | None) → [RequestTradeTicks](#nautilus_trader.data.messages.RequestTradeTicks)

Convert this subscribe message to a request message.

*   **Parameters:**
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the data.
*   **Returns:** The converted request message.
*   **Return type:** [RequestTradeTicks](#nautilus_trader.data.messages.RequestTradeTicks)

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeBars

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeBars(BarType bar\_type, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from bars for an instrument.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### bar\_type

The bar type for the subscription.

*   **Returns:** BarType

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeData

Bases: [`DataCommand`](#nautilus_trader.data.messages.DataCommand)

UnsubscribeData(DataType data\_type, InstrumentId instrument\_id: InstrumentId | None, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe to data.

*   **Parameters:**
    *   **data\_type** (_type_) – The data type for the subscription.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeFundingRates

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeFundingRates(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from funding rates for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeIndexPrices

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeIndexPrices(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from index prices for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeInstrument

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeInstrument(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe to an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeInstrumentClose

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeInstrumentClose(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from instrument close for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeInstrumentStatus

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeInstrumentStatus(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from instrument status.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeInstruments

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeInstruments(ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe to all instruments.

*   **Parameters:**
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeMarkPrices

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeMarkPrices(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from mark prices for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeOrderBook

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeOrderBook(InstrumentId instrument\_id, type book\_data\_type, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from order book updates for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **book\_data\_type** (type, {`OrderBookDelta`, `OrderBookDepth10`}) – The data type for book updates.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeQuoteTicks

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeQuoteTicks(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from quote ticks for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

## Class: UnsubscribeTradeTicks

Bases: [`UnsubscribeData`](#nautilus_trader.data.messages.UnsubscribeData)

UnsubscribeTradeTicks(InstrumentId instrument\_id, ClientId client\_id: ClientId | None, Venue venue: Venue | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to unsubscribe from trade ticks for an instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** (ClientId or `None`) – The data client ID for the command.
    *   **venue** (Venue or `None`) – The venue for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the subscription.
*   **Raises:** **ValueError** – If both client\_id and venue are both `None` (not enough routing info).

#### client\_id

The data client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### data\_type

The command data type.

*   **Returns:** type

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID for the subscription.

*   **Returns:** InstrumentId or `None`

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue for the command.

*   **Returns:** Venue or `None`

---

