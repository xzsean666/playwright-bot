

# Indicators

The indicator subpackage provides a set of efficient indicators and analyzers.

These are classes which can be used for signal discovery and filtering. The idea is to use the provided indicators as is, or as inspiration for a trader to implement their own proprietary indicator algorithms with the platform.

## Class: AdaptiveMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

AdaptiveMovingAverage(int period\_er, int period\_alpha\_fast, int period\_alpha\_slow, PriceType price\_type=PriceType.LAST)

An indicator which calculates an adaptive moving average (AMA) across a rolling window. Developed by Perry Kaufman, the AMA is a moving average designed to account for market noise and volatility. The AMA will closely follow prices when the price swings are relatively small and the noise is low. The AMA will increase lag when the price swings increase.

*   **Parameters:**
    *   **period\_er** (_int_) – The period for the internal EfficiencyRatio indicator (> 0).
    *   **period\_alpha\_fast** (_int_) – The period for the fast smoothing constant (> 0).
    *   **period\_alpha\_slow** (_int_) – The period for the slow smoothing constant (> 0 < alpha\_fast).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.

#### alpha\_diff

The alpha difference value.

*   **Returns:** double

#### alpha\_fast

The alpha fast value.

*   **Returns:** double

#### alpha\_slow

The alpha slow value.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### period\_alpha\_fast

The period of the fast smoothing constant.

*   **Returns:** double

#### period\_alpha\_slow

The period of the slow smoothing constant.

*   **Returns:** double

#### period\_er

The period of the internal EfficiencyRatio indicator.

*   **Returns:** double

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: ArcherMovingAveragesTrends

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

ArcherMovingAveragesTrends(int fast\_period, int slow\_period, int signal\_period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL)

Archer Moving Averages Trends indicator.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast moving average (> 0).
    *   **slow\_period** (_int_) – The period for the slow moving average (> 0 & > fast\_sma).
    *   **signal\_period** (_int_) – The period for lookback price array (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### long\_run

#### short\_run

#### signal\_period

#### slow\_period

#### update\_raw(self, double close) → void

Update the indicator with the given close price value.

*   **Parameters:** **close** (_double_) – The close price.

## Class: AroonOscillator

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

AroonOscillator(int period)

The Aroon (AR) indicator developed by Tushar Chande attempts to determine whether an instrument is trending, and how strong the trend is. AroonUp and AroonDown lines make up the indicator with their formulas below.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (> 0).

#### aroon\_down

The current aroon down value.

*   **Returns:** double

#### aroon\_up

The current aroon up value.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double high, double low) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.

#### value

The current value.

*   **Returns:** double

## Class: AverageTrueRange

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

AverageTrueRange(int period, MovingAverageType ma\_type=MovingAverageType.SIMPLE, bool use\_previous=True, double value\_floor=0)

An indicator which calculates the average true range across a rolling window. Different moving average types can be selected for the inner calculation.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used. (note: only applicable for update(). update\_mid() will need to use previous price.
    *   **value\_floor** (_double_) – The floor (minimum) output value for the indicator (>= 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

The current value.

*   **Returns:** double

## Class: Bias

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Bias(int period, MovingAverageType ma\_type=MovingAverageType.SIMPLE)

Rate of change between the source and a moving average.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### update\_raw(self, double close) → void

Update the indicator with the given raw values.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: BollingerBands

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

BollingerBands(int period, double k, MovingAverageType ma\_type=MovingAverageType.SIMPLE)

A Bollinger Band® is a technical analysis tool defined by a set of trend lines plotted two standard deviations (positively and negatively) away from a simple moving average (SMA) of an instruments price, which can be adjusted to user preferences.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **k** (_double_) – The standard deviation multiple for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator.
*   **Raises:**
    *   **ValueError** – If period is not positive (> 0).
    *   **ValueError** – If k is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### k

The standard deviation multiple.

*   **Returns:** double

#### lower

The current value of the lower band.

*   **Returns:** double

#### middle

The current value of the middle band.

*   **Returns:** double

#### period

The period for the moving average.

*   **Returns:** int

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given prices.

*   **Parameters:**
    *   **high** (_double_) – The high price for calculations.
    *   **low** (_double_) – The low price for calculations.
    *   **close** (_double_) – The closing price for calculations

#### upper

The current value of the upper band.

*   **Returns:** double

## Class: CandleBodySize

Bases: `IntFlag`

#### BODY\_NONE _\= 0_

#### BODY\_SMALL _\= 1_

#### BODY\_MEDIUM _\= 2_

#### BODY\_LARGE _\= 3_

#### BODY\_TREND _\= 4_

## Class: CandleDirection

Bases: `IntFlag`

#### DIRECTION\_BEAR _\= -1_

#### DIRECTION\_NONE _\= 0_

#### DIRECTION\_BULL _\= 1_

## Class: CandleSize

Bases: `IntFlag`

#### SIZE\_NONE _\= 0_

#### SIZE\_VERY\_SMALL _\= 1_

#### SIZE\_SMALL _\= 2_

#### SIZE\_MEDIUM _\= 3_

#### SIZE\_LARGE _\= 4_

#### SIZE\_VERY\_LARGE _\= 5_

#### SIZE\_EXTREMELY\_LARGE _\= 6_

## Class: CandleWickSize

Bases: `IntFlag`

#### WICK\_NONE _\= 0_

#### WICK\_SMALL _\= 1_

#### WICK\_MEDIUM _\= 2_

#### WICK\_LARGE _\= 3_

## Class: ChandeMomentumOscillator

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

ChandeMomentumOscillator(int period, ma\_type=None)

Attempts to capture the momentum of an asset with overbought at 50 and oversold at -50.

*   **Parameters:**
    *   **ma\_type** (_int_) – The moving average type for average gain/loss.
    *   **period** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The rolling window period for the indicator.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double close) → void

Update the indicator with the given value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current value.

*   **Returns:** double

## Class: CommodityChannelIndex

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

CommodityChannelIndex(int period, double scalar=0.015, ma\_type=None)

Commodity Channel Index is a momentum oscillator used to primarily identify overbought and oversold levels relative to a mean.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **scalar** (_double_) – A positive float to scale the bands
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for prices.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### scalar

The positive float to scale the bands.

*   **Returns:** double

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

The current value.

*   **Returns:** double

## Class: DirectionalMovement

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

DirectionalMovement(int period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL)

Two oscillators that capture positive and negative trend movement.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### neg

#### period

#### pos

#### update\_raw(self, double high, double low) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.

#### value

## Class: DonchianChannel

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

DonchianChannel(int period)

Donchian Channels are three lines generated by moving average calculations that comprise an indicator formed by upper and lower bands around a mid-range or median band. The upper band marks the highest price of a instrument\_id over N periods while the lower band marks the lowest price of a instrument\_id over N periods. The area between the upper and lower bands represents the Donchian Channel.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (> 0).
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given ticks high and low prices.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given ticks price.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### lower

#### middle

#### period

#### update\_raw(self, double high, double low) → void

Update the indicator with the given prices.

*   **Parameters:**
    *   **high** (_double_) – The price for the upper channel.
    *   **low** (_double_) – The price for the lower channel.

#### upper

## Class: DoubleExponentialMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

DoubleExponentialMovingAverage(int period, PriceType price\_type=PriceType.LAST)

The Double Exponential Moving Average attempts to a smoother average with less lag than the normal Exponential Moving Average (EMA).

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: EfficiencyRatio

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

EfficiencyRatio(int period)

An indicator which calculates the efficiency ratio across a rolling window. The Kaufman Efficiency measures the ratio of the relative market speed in relation to the volatility, this could be thought of as a proxy for noise.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (>= 2).
*   **Raises:** **ValueError** – If period is not >= 2.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double price) → void

Update the indicator with the given price.

*   **Parameters:** **price** (_double_) – The update price.

#### value

The current value.

*   **Returns:** double

## Class: ExponentialMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

ExponentialMovingAverage(int period, PriceType price\_type=PriceType.LAST)

An indicator which calculates an exponential moving average across a rolling window.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### alpha

The moving average alpha value.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: FuzzyCandle

Bases: `object`

FuzzyCandle(CandleDirection direction, CandleSize size, CandleBodySize body\_size, CandleWickSize upper\_wick\_size, CandleWickSize lower\_wick\_size)

Represents a fuzzy candle.

*   **Parameters:**
    *   **direction** ([_CandleDirection_](#nautilus_trader.indicators.CandleDirection)) – The candle direction.
    *   **size** ([_CandleSize_](#nautilus_trader.indicators.CandleSize)) – The candle fuzzy size.
    *   **body\_size** ([_CandleBodySize_](#nautilus_trader.indicators.CandleBodySize)) – The candle fuzzy body size.
    *   **upper\_wick\_size** ([_CandleWickSize_](#nautilus_trader.indicators.CandleWickSize)) – The candle fuzzy upper wick size.
    *   **lower\_wick\_size** ([_CandleWickSize_](#nautilus_trader.indicators.CandleWickSize)) – The candle fuzzy lower wick size.

#### body\_size

The candles fuzzy body size.

*   **Returns:** CandleBodySize

#### direction

The candles close direction.

*   **Returns:** CandleDirection

#### lower\_wick\_size

The candles fuzzy lower wick size.

*   **Returns:** CandleWickSize

#### size

The candles fuzzy overall size.

*   **Returns:** CandleSize

#### upper\_wick\_size

The candles fuzzy upper wick size.

*   **Returns:** CandleWickSize

## Class: FuzzyCandlesticks

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

FuzzyCandlesticks(int period, double threshold1=0.5, double threshold2=1.0, double threshold3=2.0, double threshold4=3.0)

An indicator which fuzzifies bar data to produce fuzzy candlesticks. Bar data is dimensionally reduced via fuzzy feature extraction.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **threshold1** (_float_) – The membership function x threshold1 (>= 0).
    *   **threshold2** (_float_) – The membership function x threshold2 (> threshold1).
    *   **threshold3** (_float_) – The membership function x threshold3 (> threshold2).
    *   **threshold4** (_float_) – The membership function x threshold4 (> threshold3).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar.** (_The update_)

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double open, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **open** (_double_) – The open price.
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

The last fuzzy candle.

*   **Returns:** FuzzyCandle

#### vector

The fuzzy candle represented as a vector of ints.

*   **Returns:** list\[int\]

## Class: HullMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

HullMovingAverage(int period, PriceType price\_type=PriceType.LAST)

An indicator which calculates a Hull Moving Average (HMA) across a rolling window. The HMA, developed by Alan Hull, is an extremely fast and smooth moving average.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: Indicator

Bases: `object`

Indicator(list params)

The base class for all indicators.

*   **Parameters:** **params** (_list_) – The initialization parameters for the indicator.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### handle\_bar(self, Bar bar) → void

Abstract method (implement in subclass).

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

## Class: KeltnerChannel

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

KeltnerChannel(int period, double k\_multiplier, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, MovingAverageType ma\_type\_atr=MovingAverageType.SIMPLE, bool use\_previous=True, double atr\_floor=0)

The Keltner channel is a volatility based envelope set above and below a central moving average. Traditionally the middle band is an EMA based on the typical price (high + low + close) / 3, the upper band is the middle band plus the ATR. The lower band is the middle band minus the ATR.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **k\_multiplier** (_double_) – The multiplier for the ATR (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the middle band (cannot be None).
    *   **ma\_type\_atr** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the internal ATR (cannot be None).
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used.
    *   **atr\_floor** (_double_) – The ATR floor (minimum) output value for the indicator (>= 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### k\_multiplier

#### lower

#### middle

#### period

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### upper

## Class: KeltnerPosition

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

KeltnerPosition(int period, double k\_multiplier, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, MovingAverageType ma\_type\_atr=MovingAverageType.SIMPLE, bool use\_previous=True, double atr\_floor=0)

An indicator which calculates the relative position of the given price within a defined Keltner channel. This provides a measure of the relative ‘extension’ of a market from the mean, as a multiple of volatility.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **k\_multiplier** (_double_) – The multiplier for the ATR (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the middle band (cannot be None).
    *   **ma\_type\_atr** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the internal ATR (cannot be None).
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used.
    *   **atr\_floor** (_double_) – The ATR floor (minimum) output value for the indicator (>= 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### k\_multiplier

#### period

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw value.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

## Class: KlingerVolumeOscillator

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

KlingerVolumeOscillator(int fast\_period, int slow\_period, int signal\_period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL)

This indicator was developed by Stephen J. Klinger. It is designed to predict price reversals in a market by comparing volume to price.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast moving average (> 0).
    *   **slow\_period** (_int_) – The period for the slow moving average (> 0 & > fast\_sma).
    *   **signal\_period** (_int_) – The period for the moving average difference’s moving average (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### signal\_period

#### slow\_period

#### update\_raw(self, double high, double low, double close, double volume) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.
    *   **volume** (_double_) – The volume.

#### value

## Class: LinearRegression

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

LinearRegression(int period=0)

An indicator that calculates a simple linear regression.

*   **Parameters:** **period** (_int_) – The period for the indicator.
*   **Raises:** **ValueError** – If period is not greater than zero.

#### R2

#### cfo

#### degree

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### intercept

#### period

#### slope

#### update\_raw(self, double close) → void

Update the indicator with the given raw values.

*   **Parameters:** **close\_price** (_double_) – The close price.

#### value

## Class: MovingAverage

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

MovingAverage(int period, list params, PriceType price\_type)

The base class for all moving average type indicators.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **params** (_list_) – The initialization parameters for the indicator.
    *   **price\_type** (_PriceType_ _,_ _optional_) – The specified price type for extracting values from quotes.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: MovingAverageConvergenceDivergence

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

MovingAverageConvergenceDivergence(int fast\_period, int slow\_period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, PriceType price\_type=PriceType.LAST)

An indicator which calculates the difference between two moving averages. Different moving average types can be selected for the inner calculation.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast moving average (> 0).
    *   **slow\_period** (_int_) – The period for the slow moving average (> 0 & > fast\_sma).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:**
    *   **ValueError** – If fast\_period is not positive (> 0).
    *   **ValueError** – If slow\_period is not positive (> 0).
    *   **ValueError** – If fast\_period is not < slow\_period.

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### slow\_period

#### update\_raw(self, double close) → void

Update the indicator with the given close price.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: MovingAverageFactory

Bases: `object`

Provides a factory to construct different moving average indicators.

### _static_ create(int period, MovingAverageType ma\_type: MovingAverageType, \*\*kwargs) → [MovingAverage](#nautilus_trader.indicators.MovingAverage)

Create a moving average indicator corresponding to the given ma\_type.

*   **Parameters:**
    *   **period** (_int_) – The period of the moving average (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type.
*   **Return type:** [MovingAverage](#nautilus_trader.indicators.MovingAverage)
*   **Raises:** **ValueError** – If period is not positive (> 0).

## Class: MovingAverageType

Bases: `IntFlag`

#### SIMPLE _\= 0_

#### EXPONENTIAL _\= 1_

#### DOUBLE\_EXPONENTIAL _\= 2_

#### WILDER _\= 3_

#### HULL _\= 4_

#### ADAPTIVE _\= 5_

#### WEIGHTED _\= 6_

#### VARIABLE\_INDEX\_DYNAMIC _\= 7_

## Class: OnBalanceVolume

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

OnBalanceVolume(int period=0)

An indicator which calculates the momentum of relative positive or negative volume.

*   **Parameters:** **period** (_int_) – The period for the indicator, zero indicates no window (>= 0).
*   **Raises:** **ValueError** – If period is negative (< 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### update\_raw(self, double open, double close, double volume) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **open** (_double_) – The high price.
    *   **close** (_double_) – The low price.
    *   **volume** (_double_) – The close price.

#### value

## Class: Pressure

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Pressure(int period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, double atr\_floor=0)

An indicator which calculates the relative volume (multiple of average volume) to move the market across a relative range (multiple of ATR).

*   **Parameters:**
    *   **period** (_int_) – The period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.
    *   **atr\_floor** (_double_) – The ATR floor (minimum) output value for the indicator (>= 0.).
*   **Raises:**
    *   **ValueError** – If period is not positive (> 0).
    *   **ValueError** – If atr\_floor is negative (< 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### update\_raw(self, double high, double low, double close, double volume) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.
    *   **volume** (_double_) – The volume.

#### value

#### value\_cumulative

## Class: PsychologicalLine

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

PsychologicalLine(int period, ma\_type=None)

The Psychological Line is an oscillator-type indicator that compares the number of the rising periods to the total number of periods. In other words, it is the percentage of bars that close above the previous bar over a given period.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### update\_raw(self, double close) → void

Update the indicator with the given raw value.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: RateOfChange

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

RateOfChange(int period, bool use\_log=False)

An indicator which calculates the rate of change of price over a defined period. The return output can be simple or log.

*   **Parameters:**
    *   **period** (_int_) – The period for the indicator.
    *   **use\_log** (_bool_) – Use log returns for value calculation.
*   **Raises:** **ValueError** – If period is not > 1.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double price) → void

Update the indicator with the given price.

*   **Parameters:** **price** (_double_) – The update price.

#### value

The current value.

*   **Returns:** double

## Class: RelativeStrengthIndex

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

RelativeStrengthIndex(int period, ma\_type=None)

An indicator which calculates a relative strength index (RSI) across a rolling window.

*   **Parameters:**
    *   **ma\_type** (_int_) – The moving average type for average gain/loss.
    *   **period** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The rolling window period for the indicator.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

The window period.

*   **Returns:** int

#### update\_raw(self, double value) → void

Update the indicator with the given value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current value.

*   **Returns:** double

## Class: RelativeVolatilityIndex

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

RelativeVolatilityIndex(int period, double scalar=100.0, ma\_type=None)

The Relative Volatility Index (RVI) was created in 1993 and revised in 1995. Instead of adding up price changes like RSI based on price direction, the RVI adds up standard deviations based on price direction.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **scalar** (_double_) – A positive float to scale the bands.
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the vip and vim (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### scalar

#### update\_raw(self, double close) → void

Update the indicator with the given raw values.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: SimpleMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

SimpleMovingAverage(int period, PriceType price\_type=PriceType.LAST)

An indicator which calculates a simple moving average across a rolling window.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: SpreadAnalyzer

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

SpreadAnalyzer(InstrumentId instrument\_id, int capacity) -> None

Provides various spread analysis metrics.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the tick updates.
    *   **capacity** (_int_) – The max length for the internal QuoteTick deque (determines averages).
*   **Raises:** **ValueError** – If capacity is not positive (> 0).

#### average

The current average spread.

*   **Returns:** double

#### capacity

The indicators spread capacity.

*   **Returns:** int

#### current

The current spread.

*   **Returns:** double

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the analyzer with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.
*   **Raises:** **ValueError** – If tick.instrument\_id does not equal the analyzers instrument ID.

#### instrument\_id

The indicators instrument ID.

*   **Returns:** InstrumentId

## Class: Stochastics

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Stochastics(int period\_k, int period\_d, int slowing=1, ma\_type=None, str d\_method=’ratio’)

An oscillator which can indicate when an asset may be over bought or over sold.

*   **Parameters:**
    *   **period\_k** (_int_) – The period for the K line (highest high / lowest low lookback).
    *   **period\_d** (_int_) – The period for the D line (smoothing period).
    *   **slowing** (_int_ _,_ _optional_) – The slowing period for %K smoothing (1 = no slowing, > 1 = MA smoothed). Default is 1 for backward compatibility.
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType) _,_ _optional_) – The MA type for slowing and MA-based %D. Default is EXPONENTIAL.
    *   **d\_method** (_str_ _,_ _optional_) – The %D calculation method: “ratio” (Nautilus native) or “moving\_average” (cTrader-like). Default is “ratio” for backward compatibility.
*   **Raises:**
    *   **ValueError** – If period\_k is not positive (> 0).
    *   **ValueError** – If period\_d is not positive (> 0).
    *   **ValueError** – If slowing is not positive (> 0).

#### d\_method

The %D calculation method (‘ratio’ or ‘moving\_average’).

*   **Returns:** str

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### ma\_type

The MA type for slowing and MA-based %D.

*   **Returns:** MovingAverageType

#### period\_d

The d period.

*   **Returns:** int

#### period\_k

The k period.

*   **Returns:** int

#### slowing

The slowing period for %K smoothing.

*   **Returns:** int

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value\_d

The d value.

*   **Returns:** double

#### value\_k

The k value.

*   **Returns:** double

## Class: StochasticsDMethod

Bases: `object`

Method for calculating %D in the Stochastics indicator.

The %D line is the smoothed version of %K and provides trading signals. Two calculation methods are supported:

*   **RATIO**: Nautilus original method using 100 \* SUM(close-LL) / SUM(HH-LL) over period\_d. This is range-weighted and has less lag than MA-based methods.
*   **MOVING\_AVERAGE**: Standard method using MA of slowed %K values, compatible with cTrader/MetaTrader implementations.

#### MOVING\_AVERAGE _\= 'moving\_average'_

#### RATIO _\= 'ratio'_

## Class: Swings

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Swings(int period)

A swing indicator which calculates and stores various swing metrics.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (> 0).

#### changed

#### direction

#### duration

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### high\_datetime

#### high\_price

#### length

#### low\_datetime

#### low\_price

#### period

#### since\_high

#### since\_low

#### update\_raw(self, double high, double low, datetime timestamp) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **timestamp** (_datetime_) – The current timestamp.

## Class: VariableIndexDynamicAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

VariableIndexDynamicAverage(int period, PriceType price\_type=PriceType.LAST, MovingAverageType cmo\_ma\_type=MovingAverageType.SIMPLE)

Variable Index Dynamic Average (VIDYA) was developed by Tushar Chande. It is similar to an Exponential Moving Average, but it has a dynamically adjusted lookback period dependent on relative price volatility as measured by Chande Momentum Oscillator (CMO). When volatility is high, VIDYA reacts faster to price changes. It is often used as moving average or trend identifier.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
    *   **cmo\_ma\_type** (_int_) – The moving average type for CMO indicator.
*   **Raises:** **ValueError** – If period is not positive (> 0). If cmo\_ma\_type is `VARIABLE_INDEX_DYNAMIC`.

#### alpha

The moving average alpha value.

*   **Returns:** double

#### cmo\_pct

The normal cmo value.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: VerticalHorizontalFilter

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

VerticalHorizontalFilter(int period, MovingAverageType ma\_type=MovingAverageType.SIMPLE)

The Vertical Horizon Filter (VHF) was created by Adam White to identify trending and ranging markets.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### period

#### update\_raw(self, double close) → void

Update the indicator with the given raw value.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: VolatilityRatio

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

VolatilityRatio(int fast\_period, int slow\_period, MovingAverageType ma\_type=MovingAverageType.SIMPLE, bool use\_previous=True, double value\_floor=0)

An indicator which calculates the ratio of different ranges of volatility. Different moving average types can be selected for the inner ATR calculations.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast ATR (> 0).
    *   **slow\_period** (_int_) – The period for the slow ATR (> 0 & > fast\_period).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the ATR calculations.
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used.
    *   **value\_floor** (_double_) – The floor (minimum) output value for the indicator (>= 0).
*   **Raises:**
    *   **ValueError** – If fast\_period is not positive (> 0).
    *   **ValueError** – If slow\_period is not positive (> 0).
    *   **ValueError** – If fast\_period is not < slow\_period.
    *   **ValueError** – If value\_floor is negative (< 0).

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### slow\_period

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw value.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

## Class: VolumeWeightedAveragePrice

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

VolumeWeightedAveragePrice()

An indicator which calculates the volume weighted average price for the day.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### update\_raw(self, double price, double volume, datetime timestamp) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **price** (_double_) – The update price.
    *   **volume** (_double_) – The update volume.
    *   **timestamp** (_datetime_) – The current timestamp.

#### value

## Class: WeightedMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

WeightedMovingAverage(int period, weights=None, PriceType price\_type=PriceType.LAST)

An indicator which calculates a weighted moving average across a rolling window.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **weights** (_iterable_) – The weights for the moving average calculation (if not `None` then = period).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### weights

## Class: WilderMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

WilderMovingAverage(int period, PriceType price\_type=PriceType.LAST)

The Wilder’s Moving Average is simply an Exponential Moving Average (EMA) with a modified alpha = 1 / period.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### alpha

The moving average alpha value.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

## Class: AdaptiveMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

AdaptiveMovingAverage(int period\_er, int period\_alpha\_fast, int period\_alpha\_slow, PriceType price\_type=PriceType.LAST)

An indicator which calculates an adaptive moving average (AMA) across a rolling window. Developed by Perry Kaufman, the AMA is a moving average designed to account for market noise and volatility. The AMA will closely follow prices when the price swings are relatively small and the noise is low. The AMA will increase lag when the price swings increase.

*   **Parameters:**
    *   **period\_er** (_int_) – The period for the internal EfficiencyRatio indicator (> 0).
    *   **period\_alpha\_fast** (_int_) – The period for the fast smoothing constant (> 0).
    *   **period\_alpha\_slow** (_int_) – The period for the slow smoothing constant (> 0 < alpha\_fast).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.

#### alpha\_diff

The alpha difference value.

*   **Returns:** double

#### alpha\_fast

The alpha fast value.

*   **Returns:** double

#### alpha\_slow

The alpha slow value.

*   **Returns:** double

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### period\_alpha\_fast

The period of the fast smoothing constant.

*   **Returns:** double

#### period\_alpha\_slow

The period of the slow smoothing constant.

*   **Returns:** double

#### period\_er

The period of the internal EfficiencyRatio indicator.

*   **Returns:** double

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: DoubleExponentialMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

DoubleExponentialMovingAverage(int period, PriceType price\_type=PriceType.LAST)

The Double Exponential Moving Average attempts to a smoother average with less lag than the normal Exponential Moving Average (EMA).

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: ExponentialMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

ExponentialMovingAverage(int period, PriceType price\_type=PriceType.LAST)

An indicator which calculates an exponential moving average across a rolling window.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### alpha

The moving average alpha value.

*   **Returns:** double

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: HullMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

HullMovingAverage(int period, PriceType price\_type=PriceType.LAST)

An indicator which calculates a Hull Moving Average (HMA) across a rolling window. The HMA, developed by Alan Hull, is an extremely fast and smooth moving average.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: MovingAverage

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

MovingAverage(int period, list params, PriceType price\_type)

The base class for all moving average type indicators.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **params** (_list_) – The initialization parameters for the indicator.
    *   **price\_type** (_PriceType_ _,_ _optional_) – The specified price type for extracting values from quotes.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Abstract method (implement in subclass).

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: MovingAverageFactory

Bases: `object`

Provides a factory to construct different moving average indicators.

### _static_ create(int period, MovingAverageType ma\_type: MovingAverageType, \*\*kwargs) → [MovingAverage](#nautilus_trader.indicators.averages.MovingAverage)

Create a moving average indicator corresponding to the given ma\_type.

*   **Parameters:**
    *   **period** (_int_) – The period of the moving average (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.averages.MovingAverageType)) – The moving average type.
*   **Return type:** [MovingAverage](#nautilus_trader.indicators.averages.MovingAverage)
*   **Raises:** **ValueError** – If period is not positive (> 0).

## Class: MovingAverageType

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

#### SIMPLE _\= 0_

#### EXPONENTIAL _\= 1_

#### DOUBLE\_EXPONENTIAL _\= 2_

#### WILDER _\= 3_

#### HULL _\= 4_

#### ADAPTIVE _\= 5_

#### WEIGHTED _\= 6_

#### VARIABLE\_INDEX\_DYNAMIC _\= 7_

## Class: SimpleMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

SimpleMovingAverage(int period, PriceType price\_type=PriceType.LAST)

An indicator which calculates a simple moving average across a rolling window.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: VariableIndexDynamicAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

VariableIndexDynamicAverage(int period, PriceType price\_type=PriceType.LAST, MovingAverageType cmo\_ma\_type=MovingAverageType.SIMPLE)

Variable Index Dynamic Average (VIDYA) was developed by Tushar Chande. It is similar to an Exponential Moving Average, but it has a dynamically adjusted lookback period dependent on relative price volatility as measured by Chande Momentum Oscillator (CMO). When volatility is high, VIDYA reacts faster to price changes. It is often used as moving average or trend identifier.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
    *   **cmo\_ma\_type** (_int_) – The moving average type for CMO indicator.
*   **Raises:** **ValueError** – If period is not positive (> 0). If cmo\_ma\_type is `VARIABLE_INDEX_DYNAMIC`.

#### alpha

The moving average alpha value.

*   **Returns:** double

#### cmo\_pct

The normal cmo value.

*   **Returns:** double

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: WeightedMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

WeightedMovingAverage(int period, weights=None, PriceType price\_type=PriceType.LAST)

An indicator which calculates a weighted moving average across a rolling window.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **weights** (_iterable_) – The weights for the moving average calculation (if not `None` then = period).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

#### weights

## Class: WilderMovingAverage

Bases: [`MovingAverage`](#nautilus_trader.indicators.averages.MovingAverage)

WilderMovingAverage(int period, PriceType price\_type=PriceType.LAST)

The Wilder’s Moving Average is simply an Exponential Moving Average (EMA) with a modified alpha = 1 / period.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### alpha

The moving average alpha value.

*   **Returns:** double

#### count

The count of inputs received by the indicator.

*   **Returns:** int

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar to handle.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The moving average period.

*   **Returns:** PriceType

#### price\_type

The specified price type for extracting values from quotes.

*   **Returns:** PriceType

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given raw value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current output value.

*   **Returns:** double

## Class: FuzzyCandle

Bases: `object`

FuzzyCandle(CandleDirection direction, CandleSize size, CandleBodySize body\_size, CandleWickSize upper\_wick\_size, CandleWickSize lower\_wick\_size)

Represents a fuzzy candle.

*   **Parameters:**
    *   **direction** ([_CandleDirection_](#nautilus_trader.indicators.CandleDirection)) – The candle direction.
    *   **size** ([_CandleSize_](#nautilus_trader.indicators.CandleSize)) – The candle fuzzy size.
    *   **body\_size** ([_CandleBodySize_](#nautilus_trader.indicators.CandleBodySize)) – The candle fuzzy body size.
    *   **upper\_wick\_size** ([_CandleWickSize_](#nautilus_trader.indicators.CandleWickSize)) – The candle fuzzy upper wick size.
    *   **lower\_wick\_size** ([_CandleWickSize_](#nautilus_trader.indicators.CandleWickSize)) – The candle fuzzy lower wick size.

#### body\_size

The candles fuzzy body size.

*   **Returns:** CandleBodySize

#### direction

The candles close direction.

*   **Returns:** CandleDirection

#### lower\_wick\_size

The candles fuzzy lower wick size.

*   **Returns:** CandleWickSize

#### size

The candles fuzzy overall size.

*   **Returns:** CandleSize

#### upper\_wick\_size

The candles fuzzy upper wick size.

*   **Returns:** CandleWickSize

## Class: FuzzyCandlesticks

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

FuzzyCandlesticks(int period, double threshold1=0.5, double threshold2=1.0, double threshold3=2.0, double threshold4=3.0)

An indicator which fuzzifies bar data to produce fuzzy candlesticks. Bar data is dimensionally reduced via fuzzy feature extraction.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **threshold1** (_float_) – The membership function x threshold1 (>= 0).
    *   **threshold2** (_float_) – The membership function x threshold2 (> threshold1).
    *   **threshold3** (_float_) – The membership function x threshold3 (> threshold2).
    *   **threshold4** (_float_) – The membership function x threshold4 (> threshold3).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar.** (_The update_)

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double open, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **open** (_double_) – The open price.
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

The last fuzzy candle.

*   **Returns:** FuzzyCandle

#### vector

The fuzzy candle represented as a vector of ints.

*   **Returns:** list\[int\]

## Class: ChandeMomentumOscillator

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

ChandeMomentumOscillator(int period, ma\_type=None)

Attempts to capture the momentum of an asset with overbought at 50 and oversold at -50.

*   **Parameters:**
    *   **ma\_type** (_int_) – The moving average type for average gain/loss.
    *   **period** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The rolling window period for the indicator.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double close) → void

Update the indicator with the given value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current value.

*   **Returns:** double

## Class: CommodityChannelIndex

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

CommodityChannelIndex(int period, double scalar=0.015, ma\_type=None)

Commodity Channel Index is a momentum oscillator used to primarily identify overbought and oversold levels relative to a mean.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **scalar** (_double_) – A positive float to scale the bands
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for prices.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### scalar

The positive float to scale the bands.

*   **Returns:** double

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

The current value.

*   **Returns:** double

## Class: EfficiencyRatio

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

EfficiencyRatio(int period)

An indicator which calculates the efficiency ratio across a rolling window. The Kaufman Efficiency measures the ratio of the relative market speed in relation to the volatility, this could be thought of as a proxy for noise.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (>= 2).
*   **Raises:** **ValueError** – If period is not >= 2.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double price) → void

Update the indicator with the given price.

*   **Parameters:** **price** (_double_) – The update price.

#### value

The current value.

*   **Returns:** double

## Class: PsychologicalLine

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

PsychologicalLine(int period, ma\_type=None)

The Psychological Line is an oscillator-type indicator that compares the number of the rising periods to the total number of periods. In other words, it is the percentage of bars that close above the previous bar over a given period.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double close) → void

Update the indicator with the given raw value.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: RateOfChange

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

RateOfChange(int period, bool use\_log=False)

An indicator which calculates the rate of change of price over a defined period. The return output can be simple or log.

*   **Parameters:**
    *   **period** (_int_) – The period for the indicator.
    *   **use\_log** (_bool_) – Use log returns for value calculation.
*   **Raises:** **ValueError** – If period is not > 1.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double price) → void

Update the indicator with the given price.

*   **Parameters:** **price** (_double_) – The update price.

#### value

The current value.

*   **Returns:** double

## Class: RelativeStrengthIndex

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

RelativeStrengthIndex(int period, ma\_type=None)

An indicator which calculates a relative strength index (RSI) across a rolling window.

*   **Parameters:**
    *   **ma\_type** (_int_) – The moving average type for average gain/loss.
    *   **period** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The rolling window period for the indicator.
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double value) → void

Update the indicator with the given value.

*   **Parameters:** **value** (_double_) – The update value.

#### value

The current value.

*   **Returns:** double

## Class: RelativeVolatilityIndex

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

RelativeVolatilityIndex(int period, double scalar=100.0, ma\_type=None)

The Relative Volatility Index (RVI) was created in 1993 and revised in 1995. Instead of adding up price changes like RSI based on price direction, the RVI adds up standard deviations based on price direction.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **scalar** (_double_) – A positive float to scale the bands.
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the vip and vim (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### scalar

#### update\_raw(self, double close) → void

Update the indicator with the given raw values.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: Stochastics

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Stochastics(int period\_k, int period\_d, int slowing=1, ma\_type=None, str d\_method=’ratio’)

An oscillator which can indicate when an asset may be over bought or over sold.

*   **Parameters:**
    *   **period\_k** (_int_) – The period for the K line (highest high / lowest low lookback).
    *   **period\_d** (_int_) – The period for the D line (smoothing period).
    *   **slowing** (_int_ _,_ _optional_) – The slowing period for %K smoothing (1 = no slowing, > 1 = MA smoothed). Default is 1 for backward compatibility.
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType) _,_ _optional_) – The MA type for slowing and MA-based %D. Default is EXPONENTIAL.
    *   **d\_method** (_str_ _,_ _optional_) – The %D calculation method: “ratio” (Nautilus native) or “moving\_average” (cTrader-like). Default is “ratio” for backward compatibility.
*   **Raises:**
    *   **ValueError** – If period\_k is not positive (> 0).
    *   **ValueError** – If period\_d is not positive (> 0).
    *   **ValueError** – If slowing is not positive (> 0).

### d\_method

The %D calculation method (‘ratio’ or ‘moving\_average’).

*   **Returns:** str

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### ma\_type

The MA type for slowing and MA-based %D.

*   **Returns:** MovingAverageType

#### name

The name of the indicator.

*   **Returns:** str

#### period\_d

The d period.

*   **Returns:** int

#### period\_k

The k period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### slowing

The slowing period for %K smoothing.

*   **Returns:** int

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value\_d

The d value.

*   **Returns:** double

#### value\_k

The k value.

*   **Returns:** double

## Class: StochasticsDMethod

Bases: `object`

Method for calculating %D in the Stochastics indicator.

The %D line is the smoothed version of %K and provides trading signals. Two calculation methods are supported:

*   **RATIO**: Nautilus original method using 100 \* SUM(close-LL) / SUM(HH-LL) over period\_d. This is range-weighted and has less lag than MA-based methods.
*   **MOVING\_AVERAGE**: Standard method using MA of slowed %K values, compatible with cTrader/MetaTrader implementations.

#### MOVING\_AVERAGE _\= 'moving\_average'_

#### RATIO _\= 'ratio'_

## Class: SpreadAnalyzer

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

SpreadAnalyzer(InstrumentId instrument\_id, int capacity) -> None

Provides various spread analysis metrics.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the tick updates.
    *   **capacity** (_int_) – The max length for the internal QuoteTick deque (determines averages).
*   **Raises:** **ValueError** – If capacity is not positive (> 0).

#### average

The current average spread.

*   **Returns:** double

#### capacity

The indicators spread capacity.

*   **Returns:** int

#### current

The current spread.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Abstract method (implement in subclass).

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the analyzer with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick for the update.
*   **Raises:** **ValueError** – If tick.instrument\_id does not equal the analyzers instrument ID.

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### instrument\_id

The indicators instrument ID.

*   **Returns:** InstrumentId

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

## Class: ArcherMovingAveragesTrends

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

ArcherMovingAveragesTrends(int fast\_period, int slow\_period, int signal\_period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL)

Archer Moving Averages Trends indicator.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast moving average (> 0).
    *   **slow\_period** (_int_) – The period for the slow moving average (> 0 & > fast\_sma).
    *   **signal\_period** (_int_) – The period for lookback price array (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### long\_run

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### short\_run

#### signal\_period

#### slow\_period

#### update\_raw(self, double close) → void

Update the indicator with the given close price value.

*   **Parameters:** **close** (_double_) – The close price.

## Class: AroonOscillator

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

AroonOscillator(int period)

The Aroon (AR) indicator developed by Tushar Chande attempts to determine whether an instrument is trending, and how strong the trend is. AroonUp and AroonDown lines make up the indicator with their formulas below.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (> 0).

#### aroon\_down

The current aroon down value.

*   **Returns:** double

#### aroon\_up

The current aroon up value.

*   **Returns:** double

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.

#### value

The current value.

*   **Returns:** double

## Class: Bias

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Bias(int period, MovingAverageType ma\_type=MovingAverageType.SIMPLE)

Rate of change between the source and a moving average.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double close) → void

Update the indicator with the given raw values.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: DirectionalMovement

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

DirectionalMovement(int period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL)

Two oscillators that capture positive and negative trend movement.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### neg

#### period

#### pos

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.

#### value

## Class: LinearRegression

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

LinearRegression(int period=0)

An indicator that calculates a simple linear regression.

*   **Parameters:** **period** (_int_) – The period for the indicator.
*   **Raises:** **ValueError** – If period is not greater than zero.

#### R2

#### cfo

#### degree

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### intercept

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### slope

#### update\_raw(self, double close) → void

Update the indicator with the given raw values.

*   **Parameters:** **close\_price** (_double_) – The close price.

#### value

## Class: MovingAverageConvergenceDivergence

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

MovingAverageConvergenceDivergence(int fast\_period, int slow\_period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, PriceType price\_type=PriceType.LAST)

An indicator which calculates the difference between two moving averages. Different moving average types can be selected for the inner calculation.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast moving average (> 0).
    *   **slow\_period** (_int_) – The period for the slow moving average (> 0 & > fast\_sma).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.
    *   **price\_type** (_PriceType_) – The specified price type for extracting values from quotes.
*   **Raises:**
    *   **ValueError** – If fast\_period is not positive (> 0).
    *   **ValueError** – If slow\_period is not positive (> 0).
    *   **ValueError** – If fast\_period is not < slow\_period.

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The update tick to handle.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The update tick to handle.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### slow\_period

#### update\_raw(self, double close) → void

Update the indicator with the given close price.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: Swings

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Swings(int period)

A swing indicator which calculates and stores various swing metrics.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (> 0).

#### changed

#### direction

#### duration

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### high\_datetime

#### high\_price

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### length

#### low\_datetime

#### low\_price

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### since\_high

#### since\_low

#### update\_raw(self, double high, double low, datetime timestamp) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **timestamp** (_datetime_) – The current timestamp.

## Class: AverageTrueRange

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

AverageTrueRange(int period, MovingAverageType ma\_type=MovingAverageType.SIMPLE, bool use\_previous=True, double value\_floor=0)

An indicator which calculates the average true range across a rolling window. Different moving average types can be selected for the inner calculation.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used. (note: only applicable for update(). update\_mid() will need to use previous price.
    *   **value\_floor** (_double_) – The floor (minimum) output value for the indicator (>= 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

The window period.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

The current value.

*   **Returns:** double

## Class: BollingerBands

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

BollingerBands(int period, double k, MovingAverageType ma\_type=MovingAverageType.SIMPLE)

A Bollinger Band® is a technical analysis tool defined by a set of trend lines plotted two standard deviations (positively and negatively) away from a simple moving average (SMA) of an instruments price, which can be adjusted to user preferences.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **k** (_double_) – The standard deviation multiple for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator.
*   **Raises:**
    *   **ValueError** – If period is not positive (> 0).
    *   **ValueError** – If k is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### k

The standard deviation multiple.

*   **Returns:** double

#### lower

The current value of the lower band.

*   **Returns:** double

#### middle

The current value of the middle band.

*   **Returns:** double

#### name

The name of the indicator.

*   **Returns:** str

#### period

The period for the moving average.

*   **Returns:** int

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given prices.

*   **Parameters:**
    *   **high** (_double_) – The high price for calculations.
    *   **low** (_double_) – The low price for calculations.
    *   **close** (_double_) – The closing price for calculations

#### upper

The current value of the upper band.

*   **Returns:** double

## Class: DonchianChannel

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

DonchianChannel(int period)

Donchian Channels are three lines generated by moving average calculations that comprise an indicator formed by upper and lower bands around a mid-range or median band. The upper band marks the highest price of a instrument\_id over N periods while the lower band marks the lowest price of a instrument\_id over N periods. The area between the upper and lower bands represents the Donchian Channel.

*   **Parameters:** **period** (_int_) – The rolling window period for the indicator (> 0).
*   **Raises:** **ValueError** – If period is not positive (> 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Update the indicator with the given ticks high and low prices.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### handle\_trade\_tick(self, TradeTick tick) → void

Update the indicator with the given ticks price.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick for the update.

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### lower

#### middle

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low) → void

Update the indicator with the given prices.

*   **Parameters:**
    *   **high** (_double_) – The price for the upper channel.
    *   **low** (_double_) – The price for the lower channel.

#### upper

## Class: KeltnerChannel

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

KeltnerChannel(int period, double k\_multiplier, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, MovingAverageType ma\_type\_atr=MovingAverageType.SIMPLE, bool use\_previous=True, double atr\_floor=0)

The Keltner channel is a volatility based envelope set above and below a central moving average. Traditionally the middle band is an EMA based on the typical price (high + low + close) / 3, the upper band is the middle band plus the ATR. The lower band is the middle band minus the ATR.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **k\_multiplier** (_double_) – The multiplier for the ATR (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the middle band (cannot be None).
    *   **ma\_type\_atr** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the internal ATR (cannot be None).
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used.
    *   **atr\_floor** (_double_) – The ATR floor (minimum) output value for the indicator (>= 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### k\_multiplier

#### lower

#### middle

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### upper

## Class: KeltnerPosition

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

KeltnerPosition(int period, double k\_multiplier, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, MovingAverageType ma\_type\_atr=MovingAverageType.SIMPLE, bool use\_previous=True, double atr\_floor=0)

An indicator which calculates the relative position of the given price within a defined Keltner channel. This provides a measure of the relative ‘extension’ of a market from the mean, as a multiple of volatility.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **k\_multiplier** (_double_) – The multiplier for the ATR (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the middle band (cannot be None).
    *   **ma\_type\_atr** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the internal ATR (cannot be None).
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used.
    *   **atr\_floor** (_double_) – The ATR floor (minimum) output value for the indicator (>= 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### k\_multiplier

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw value.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

## Class: VerticalHorizontalFilter

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

VerticalHorizontalFilter(int period, MovingAverageType ma\_type=MovingAverageType.SIMPLE)

The Vertical Horizon Filter (VHF) was created by Adam White to identify trending and ranging markets.

*   **Parameters:**
    *   **period** (_int_) – The rolling window period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the indicator (cannot be None).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double close) → void

Update the indicator with the given raw value.

*   **Parameters:** **close** (_double_) – The close price.

#### value

## Class: VolatilityRatio

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

VolatilityRatio(int fast\_period, int slow\_period, MovingAverageType ma\_type=MovingAverageType.SIMPLE, bool use\_previous=True, double value\_floor=0)

An indicator which calculates the ratio of different ranges of volatility. Different moving average types can be selected for the inner ATR calculations.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast ATR (> 0).
    *   **slow\_period** (_int_) – The period for the slow ATR (> 0 & > fast\_period).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the ATR calculations.
    *   **use\_previous** (_bool_) – The boolean flag indicating whether previous price values should be used.
    *   **value\_floor** (_double_) – The floor (minimum) output value for the indicator (>= 0).
*   **Raises:**
    *   **ValueError** – If fast\_period is not positive (> 0).
    *   **ValueError** – If slow\_period is not positive (> 0).
    *   **ValueError** – If fast\_period is not < slow\_period.
    *   **ValueError** – If value\_floor is negative (< 0).

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### slow\_period

#### update\_raw(self, double high, double low, double close) → void

Update the indicator with the given raw value.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.

#### value

## Class: KlingerVolumeOscillator

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

KlingerVolumeOscillator(int fast\_period, int slow\_period, int signal\_period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL)

This indicator was developed by Stephen J. Klinger. It is designed to predict price reversals in a market by comparing volume to price.

*   **Parameters:**
    *   **fast\_period** (_int_) – The period for the fast moving average (> 0).
    *   **slow\_period** (_int_) – The period for the slow moving average (> 0 & > fast\_sma).
    *   **signal\_period** (_int_) – The period for the moving average difference’s moving average (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.

#### fast\_period

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### signal\_period

#### slow\_period

#### update\_raw(self, double high, double low, double close, double volume) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.
    *   **volume** (_double_) – The volume.

#### value

## Class: OnBalanceVolume

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

OnBalanceVolume(int period=0)

An indicator which calculates the momentum of relative positive or negative volume.

*   **Parameters:** **period** (_int_) – The period for the indicator, zero indicates no window (>= 0).
*   **Raises:** **ValueError** – If period is negative (< 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double open, double close, double volume) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **open** (_double_) – The high price.
    *   **close** (_double_) – The low price.
    *   **volume** (_double_) – The close price.

#### value

## Class: Pressure

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

Pressure(int period, MovingAverageType ma\_type=MovingAverageType.EXPONENTIAL, double atr\_floor=0)

An indicator which calculates the relative volume (multiple of average volume) to move the market across a relative range (multiple of ATR).

*   **Parameters:**
    *   **period** (_int_) – The period for the indicator (> 0).
    *   **ma\_type** ([_MovingAverageType_](#nautilus_trader.indicators.MovingAverageType)) – The moving average type for the calculations.
    *   **atr\_floor** (_double_) – The ATR floor (minimum) output value for the indicator (>= 0.).
*   **Raises:**
    *   **ValueError** – If period is not positive (> 0).
    *   **ValueError** – If atr\_floor is negative (< 0).

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### period

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double high, double low, double close, double volume) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **high** (_double_) – The high price.
    *   **low** (_double_) – The low price.
    *   **close** (_double_) – The close price.
    *   **volume** (_double_) – The volume.

#### value

#### value\_cumulative

## Class: VolumeWeightedAveragePrice

Bases: [`Indicator`](#nautilus_trader.indicators.Indicator)

VolumeWeightedAveragePrice()

An indicator which calculates the volume weighted average price for the day.

#### handle\_bar(self, Bar bar) → void

Update the indicator with the given bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The update bar.

#### handle\_quote\_tick(self, QuoteTick tick) → void

Abstract method (implement in subclass).

#### handle\_trade\_tick(self, TradeTick tick) → void

Abstract method (implement in subclass).

#### has\_inputs

If the indicator has received inputs.

*   **Returns:** bool

#### initialized

If the indicator is warmed up and initialized.

*   **Returns:** bool

#### name

The name of the indicator.

*   **Returns:** str

#### reset(self) → void

Reset the indicator.

All stateful fields are reset to their initial value.

#### update\_raw(self, double price, double volume, datetime timestamp) → void

Update the indicator with the given raw values.

*   **Parameters:**
    *   **price** (_double_) – The update price.
    *   **volume** (_double_) – The update volume.
    *   **timestamp** (_datetime_) – The current timestamp.

#### value

---

