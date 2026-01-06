

# Analysis

The analysis subpackage groups components relating to trading performance statistics and analysis.

## Class: CAGR

Bases: `object`

Calculates the Compound Annual Growth Rate (CAGR) for returns.

CAGR represents the mean annual growth rate of an investment over a specified period, assuming the profits were reinvested at the end of each period.

Formula: CAGR = (Ending Value / Beginning Value)^(Period/Days) - 1

For returns: CAGR = ((1 + Total Return)^(Period/Days)) - 1

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: AvgLoser

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: AvgWinner

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: CalmarRatio

Bases: `object`

Calculates the Calmar Ratio for returns.

The Calmar Ratio is a function of the fund’s average compounded annual rate of return versus its maximum drawdown. The higher the Calmar ratio, the better it performed on a risk-adjusted basis during the given time frame.

Formula: Calmar Ratio = CAGR /

```
|Max Drawdown|
```

Reference: Young, T. W. (1991). “Calmar Ratio: A Smoother Tool”. Futures, 20(1).

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: Expectancy

Bases: `object`

Calculates the expectancy of a trading strategy based on realized PnLs.

Expectancy is defined as: (Average Win × Win Rate) + (Average Loss × Loss Rate) This metric provides insight into the expected profitability per trade and helps evaluate the overall edge of a trading strategy.

A positive expectancy indicates a profitable system over time, while a negative expectancy suggests losses.

# References

*   Tharp, V. K. (1998). _Trade Your Way to Financial Freedom_. McGraw-Hill.
*   Elder, A. (1993). _Trading for a Living_. John Wiley & Sons.
*   Vince, R. (1992). _The Mathematics of Money Management_. John Wiley & Sons.

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: GridLayout

Bases: `Struct`

Grid layout specification for tearsheet subplots.

*   **Parameters:**
    *   **rows** (_int_ _,_ _default 4_) – Number of rows in the grid.
    *   **cols** (_int_ _,_ _default 2_) – Number of columns in the grid.
    *   **heights** (_list_ \*\[\*_float_ _\]_ _,_ _default_ \*\[\*_0.50_ _,_ _0.22_ _,_ _0.16_ _,_ _0.12_ _\]_) – Relative heights for each row (must sum to 1.0 or be proportional).
    *   **vertical\_spacing** (_float_ _,_ _default 0.10_) – Vertical spacing between subplots (0.0 to 1.0).
    *   **horizontal\_spacing** (_float_ _,_ _default 0.10_) – Horizontal spacing between subplots (0.0 to 1.0).

#### cols _: int_

#### heights _: list\[float\]_

#### horizontal\_spacing _: float_

#### rows _: int_

#### vertical\_spacing _: float_

## Class: LongRatio

Bases: `object`

#### calculate\_from\_positions(positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: MaxDrawdown

Bases: `object`

Calculates the Maximum Drawdown for returns.

Maximum Drawdown is the maximum observed loss from a peak to a trough, before a new peak is attained. It is an indicator of downside risk over a specified time period.

Formula: Max((Peak - Trough) / Peak) for all peak-trough sequences

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: MaxLoser

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: MaxWinner

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(returns)

#### name

## Class: MinLoser

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: MinWinner

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

## Class: PortfolioAnalyzer

Bases: `object`

Provides a portfolio performance analyzer for tracking and generating performance metrics and statistics.

#### add\_positions(positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\]) → None

Add positions data to the analyzer.

*   **Parameters:** **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions for analysis.

#### add\_return(timestamp: datetime, value: float) → None

Add return data to the analyzer.

*   **Parameters:**
    *   **timestamp** (_datetime_) – The timestamp for the returns entry.
    *   **value** (_double_) – The return value to add.

#### add\_trade(position\_id: [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId), realized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money)) → None

Add trade data to the analyzer.

*   **Parameters:**
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID for the trade.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the trade.

#### calculate\_statistics(account: Account, positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\]) → None

Calculate performance metrics from the given data.

*   **Parameters:**
    *   **account** (_Account_) – The account for the calculations.
    *   **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions for the calculations.

### _property_ currencies _: list\[[Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency)\]_

Return the analyzed currencies.

*   **Return type:** list\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### deregister\_statistic(statistic: [PortfolioStatistic](#nautilus_trader.analysis.statistic.PortfolioStatistic)) → None

Deregister a statistic from the analyzer.

#### deregister\_statistics() → None

Deregister all statistics from the analyzer.

#### get\_performance\_stats\_general() → dict\[str, Any\]

Return the general performance statistics.

*   **Return type:** dict\[str, Any\]

#### get\_performance\_stats\_pnls(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → dict\[str, float\]

Return the ‘PnL’ (profit and loss) performance statistics, optionally includes the unrealized PnL.

Money objects are converted to floats.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency for the performance.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the performance.
*   **Return type:** dict\[str, Any\]

#### get\_performance\_stats\_returns() → dict\[str, Any\]

Return the return performance statistics values.

*   **Return type:** dict\[str, Any\]

#### get\_stats\_general\_formatted() → list\[str\]

Return the performance statistics for returns from the last backtest run formatted for printing in the backtest run footer.

*   **Return type:** list\[str\]

#### get\_stats\_pnls\_formatted(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → list\[str\]

Return the performance statistics from the last backtest run formatted for printing in the backtest run footer.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency for the performance.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the performance.
*   **Return type:** list\[str\]

#### get\_stats\_returns\_formatted() → list\[str\]

Return the performance statistics for returns from the last backtest run formatted for printing in the backtest run footer.

*   **Return type:** list\[str\]

#### realized\_pnls(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None) → Series | None

Return the realized PnL for the portfolio.

For multi-currency portfolios, specify the currency for the result.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the result.
*   **Return type:** pd.Series or `None`
*   **Raises:** **ValueError** – If currency is `None` when analyzing multi-currency portfolios.

#### register\_statistic(statistic: [PortfolioStatistic](#nautilus_trader.analysis.statistic.PortfolioStatistic)) → None

Register the given statistic with the analyzer.

*   **Parameters:** **statistic** ([_PortfolioStatistic_](#nautilus_trader.analysis.PortfolioStatistic)) – The statistic to register.

#### reset() → None

Reset the analyzer.

All stateful fields are reset to their initial value.

#### returns() → Series

Return raw the returns data.

*   **Return type:** pd.Series

#### statistic(name: str) → [PortfolioStatistic](#nautilus_trader.analysis.statistic.PortfolioStatistic) | None

Return the statistic with the given name (if found).

*   **Return type:** PortfolioStatistic or `None`

#### total\_pnl(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → float

Return the total PnL for the portfolio.

For multi-currency portfolios, specify the currency for the result.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the result.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the given currency.
*   **Return type:** float
*   **Raises:**
    *   **ValueError** – If currency is `None` when analyzing multi-currency portfolios.
    *   **ValueError** – If currency is not contained in the tracked account balances.
    *   **ValueError** – If unrealized\_pnl is not `None` and currency is not equal to the given currency.

#### total\_pnl\_percentage(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → float

Return the percentage change of the total PnL for the portfolio.

For multi-currency accounts, specify the currency for the result.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the result.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the given currency.
*   **Return type:** float
*   **Raises:**
    *   **ValueError** – If currency is `None` when analyzing multi-currency portfolios.
    *   **ValueError** – If currency is not contained in the tracked account balances.
    *   **ValueError** – If unrealized\_pnl is not `None` and currency is not equal to the given currency.

## Class: PortfolioStatistic

Bases: `object`

The base class for all portfolio performance statistics.

#### calculate\_from\_orders(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → Any | None

Calculate the statistic value from the given orders.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The positions to use for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

#### calculate\_from\_positions(positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\]) → Any | None

Calculate the statistic value from the given positions.

*   **Parameters:** **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions to use for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

#### calculate\_from\_realized\_pnls(realized\_pnls: Series) → Any | None

Calculate the statistic value from the given raw realized PnLs.

*   **Parameters:** **realized\_pnls** (_pd.Series_) – The raw PnLs for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

#### calculate\_from\_returns(returns: Series) → Any | None

Calculate the statistic value from the given raw returns.

*   **Parameters:** **returns** (_pd.Series_) – The returns to use for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the PortfolioStatistic class.

*   **Return type:** str

### _property_ name _: str_

Return the name for the statistic.

*   **Return type:** str

## Class: ProfitFactor

Bases: `object`

Calculates the profit factor based on portfolio returns.

Profit factor is defined as the ratio of gross profits to gross losses: Sum(Positive Returns) / Abs(Sum(Negative Returns))

A profit factor greater than 1.0 indicates a profitable strategy, while a factor less than 1.0 indicates losses exceed gains.

Generally:

*   1.0-1.5: Modest profitability
*   1.5-2.0: Good profitability
*   > 2.0: Excellent profitability
    

# References

*   Tharp, V. K. (1998). _Trade Your Way to Financial Freedom_. McGraw-Hill.
*   Kaufman, P. J. (2013). _Trading Systems and Methods_ (5th ed.). Wiley.

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: ReportProvider

Bases: `object`

Provides various portfolio analysis reports.

### _static_ generate\_account\_report(account: Account) → DataFrame

Generate an account report for the given optional time range.

*   **Parameters:** **account** (_Account_) – The account for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_fills\_report(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → DataFrame

Generate a fills report.

This report provides a row per individual fill event.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_order\_fills\_report(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → DataFrame

Generate an order fills report.

This report provides a row per order.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_orders\_report(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → DataFrame

Generate an orders report.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_positions\_report(positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\], snapshots: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\] | None = None) → DataFrame

Generate a positions report.

*   **Parameters:**
    *   **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions for the report.
    *   **snapshots** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_ _,_ _optional_) – The position snapshots to include in the report. These will be marked with an ‘is\_snapshot’ column.
*   **Returns:** The positions report.
*   **Return type:** pd.DataFrame

## Class: ReturnsAverage

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: ReturnsAverageLoss

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: ReturnsAverageWin

Bases: `object`

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: ReturnsVolatility

Bases: `object`

Calculates the annualized volatility (standard deviation) of portfolio returns.

Volatility is calculated as the standard deviation of returns, annualized by multiplying the daily standard deviation by the square root of the period: Standard Deviation \* sqrt(period)

Uses Bessel’s correction (ddof=1) for sample standard deviation. This provides a measure of the portfolio’s risk or uncertainty of returns.

# References

*   CFA Institute Level I Curriculum: Quantitative Methods
*   Hull, J. C. (2018). _Options, Futures, and Other Derivatives_ (10th ed.). Pearson.
*   Fabozzi, F. J., et al. (2002). _The Handbook of Financial Instruments_. Wiley.

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: RiskReturnRatio

Bases: `object`

Calculates the risk-return ratio (mean/std) for portfolio returns.

This is a non-annualized ratio of mean return to standard deviation. For an annualized version, use SharpeRatio.

Downsamples high-frequency returns to daily bins before calculation for consistency with other ratio-based statistics.

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: SharpeRatio

Bases: `object`

Calculates the Sharpe ratio for portfolio returns.

The Sharpe ratio measures risk-adjusted return and is calculated as: (Mean Return - Risk-free Rate) / Standard Deviation of Returns \* sqrt(period)

This implementation assumes a risk-free rate of 0 and annualizes the ratio using the square root of the specified period (default: 252 trading days).

# References

*   Sharpe, W. F. (1966). “Mutual Fund Performance”. _Journal of Business_, 39(1), 119-138.
*   Sharpe, W. F. (1994). “The Sharpe Ratio”. _Journal of Portfolio Management_, 21(1), 49-58.
*   CFA Institute Investment Foundations, 3rd Edition

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: SortinoRatio

Bases: `object`

Calculates the Sortino ratio for portfolio returns.

The Sortino ratio is a variation of the Sharpe ratio that only penalizes downside volatility, making it more appropriate for strategies with asymmetric return distributions.

Formula: Mean Return / Downside Deviation \* sqrt(period)

Where downside deviation is calculated as: sqrt(sum(negative\_returns^2) / total\_observations)

Note: Uses total observations count (not just negative returns) as per Sortino’s methodology.

# References

*   Sortino, F. A., & van der Meer, R. (1991). “Downside Risk”. _Journal of Portfolio Management_, 17(4), 27-31.
*   Sortino, F. A., & Price, L. N. (1994). “Performance Measurement in a Downside Risk Framework”. _Journal of Investing_, 3(3), 59-64.

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(\_realized\_pnls)

#### calculate\_from\_returns(raw\_returns)

#### name

## Class: TearsheetConfig

Bases: [`NautilusConfig`](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig)

Configuration for tearsheet generation.

*   **Parameters:**
    *   **charts** (_list_ \*\[\*_str_ _\]_ _,_ _default_ _\[_ _"stats\_table"_ _,_ _"equity"_ _,_ _"drawdown"_ _,_ _"monthly\_returns"_ _,_ _"distribution"_ _,_ _"rolling\_sharpe"_ _,_ _"yearly\_returns"_ _\]_) – List of chart names to include in the tearsheet. Available charts: “stats\_table”, “equity”, “drawdown”, “monthly\_returns”, “distribution”, “rolling\_sharpe”, “yearly\_returns”, “bars\_with\_fills”.
    *   **theme** (_str_ _,_ _default "plotly\_white"_) – Theme name for visualization styling. Built-in themes: “plotly\_white”, “plotly\_dark”, “nautilus”.
    *   **layout** ([_GridLayout_](#nautilus_trader.analysis.GridLayout) _|_ _None_ _,_ _default None_) – Custom grid layout specification. If None, auto-calculated based on charts.
    *   **title** (_str_ _,_ _default "NautilusTrader Backtest Results"_) – Title for the tearsheet.
    *   **include\_benchmark** (_bool_ _,_ _default True_) – Whether to include benchmark comparison in visualizations. Only applies when benchmark\_returns data is provided.
    *   **benchmark\_name** (_str_ _,_ _default "Benchmark"_) – Display name for the benchmark in visualizations.
    *   **height** (_PositiveInt_ _,_ _default 1500_) – Total height of the tearsheet in pixels.
    *   **show\_logo** (_bool_ _,_ _default True_) – Whether to display NautilusTrader logo in the tearsheet.
    *   **chart\_args** (_dict_ \*\[\*_str_ _,_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _\]_ _|_ _None_ _,_ _default None_) – Optional arguments to pass to specific charts. Keys are chart names, values are dictionaries of arguments for that chart. Example: {“bars\_with\_fills”: {“bar\_type”: “ESM4.XCME-1-MINUTE-LAST-EXTERNAL”}}

#### benchmark\_name _: str_

#### chart\_args _: dict\[str, dict\[str, Any\]\] | None_

#### charts _: list\[str\]_

#### height _: Annotated\[int, msgspec.Meta(gt=0)\]_

#### include\_benchmark _: bool_

#### layout _: [GridLayout](#nautilus_trader.analysis.GridLayout) | None_

#### show\_logo _: bool_

#### theme _: str_

#### title _: str_

## Class: WinRate

Bases: `object`

Calculates the win rate of a trading strategy based on realized PnLs.

Win rate is the percentage of profitable trades out of total trades: Count(Trades with PnL > 0) / Total Trades

Returns a value between 0.0 and 1.0, where 1.0 represents 100% winning trades.

Note: While a high win rate is desirable, it should be considered alongside average win/loss sizes and profit factor for complete system evaluation.

# References

*   Standard trading performance metric across the industry
*   Tharp, V. K. (1998). _Trade Your Way to Financial Freedom_. McGraw-Hill.
*   Kaufman, P. J. (2013). _Trading Systems and Methods_ (5th ed.). Wiley.

#### calculate\_from\_positions(\_positions)

#### calculate\_from\_realized\_pnls(realized\_pnls)

#### calculate\_from\_returns(\_returns)

#### name

### create\_drawdown\_chart(returns: Series, output\_path: str | None = None, title: str = 'Drawdown', theme: str = 'plotly\_white') → Figure

Create an interactive drawdown chart.

*   **Parameters:**
    *   **returns** (_pd.Series_) – Returns series from portfolio analyzer.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML plot. If None, plot is not saved.
    *   **title** (_str_ _,_ _default "Drawdown"_) – Plot title.
    *   **theme** (_str_ _,_ _default "plotly\_white"_) – Theme name for styling.
*   **Returns:** Plotly figure object.
*   **Return type:** go.Figure
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_equity\_curve(returns: Series, output\_path: str | None = None, title: str = 'Equity Curve', benchmark\_returns: Series | None = None, benchmark\_name: str = 'Benchmark') → Figure

Create an interactive equity curve plot with optional benchmark overlay.

*   **Parameters:**
    *   **returns** (_pd.Series_) – Returns series from portfolio analyzer.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML plot. If None, plot is not saved.
    *   **title** (_str_ _,_ _default "Equity Curve"_) – Plot title.
    *   **benchmark\_returns** (_pd.Series_ _,_ _optional_) – Benchmark returns series for comparison. If provided, benchmark equity curve will be overlaid on the chart.
    *   **benchmark\_name** (_str_ _,_ _default "Benchmark"_) – Display name for the benchmark in the legend.
*   **Returns:** Plotly figure object.
*   **Return type:** go.Figure
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_monthly\_returns\_heatmap(returns: Series, output\_path: str | None = None, title: str = 'Monthly Returns (%)') → Figure

Create an interactive monthly returns heatmap.

*   **Parameters:**
    *   **returns** (_pd.Series_) – Returns series from portfolio analyzer.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML plot. If None, plot is not saved.
    *   **title** (_str_ _,_ _default "Monthly Returns_ _(_ _%_ _)_ _"_) – Plot title.
*   **Returns:** Plotly figure object.
*   **Return type:** go.Figure
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_returns\_distribution(returns: Series, output\_path: str | None = None, title: str = 'Returns Distribution') → Figure

Create an interactive returns distribution histogram.

*   **Parameters:**
    *   **returns** (_pd.Series_) – Returns series from portfolio analyzer.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML plot. If None, plot is not saved.
    *   **title** (_str_ _,_ _default "Returns Distribution"_) – Plot title.
*   **Returns:** Plotly figure object.
*   **Return type:** go.Figure
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_rolling\_sharpe(returns: Series, window: int = 60, output\_path: str | None = None, title: str = 'Rolling Sharpe Ratio (60-day)') → Figure

Create an interactive rolling Sharpe ratio chart.

*   **Parameters:**
    *   **returns** (_pd.Series_) – Returns series from portfolio analyzer.
    *   **window** (_int_ _,_ _default 60_) – Rolling window size in days.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML plot. If None, plot is not saved.
    *   **title** (_str_ _,_ _default "Rolling Sharpe Ratio_ \*(\*_60-day_ _)_ _"_) – Plot title.
*   **Returns:** Plotly figure object.
*   **Return type:** go.Figure
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_tearsheet(engine: [BacktestEngine](/docs/latest/api_reference/backtest#nautilus_trader.backtest.engine.BacktestEngine), output\_path: str | None = 'tearsheet.html', title: str = 'NautilusTrader Backtest Results', currency=None, config=None, benchmark\_returns: pd.Series | None = None, benchmark\_name: str = 'Benchmark') → str | None

Generate an interactive HTML tearsheet from backtest results.

*   **Parameters:**
    *   **engine** ([_BacktestEngine_](/docs/latest/api_reference/backtest#nautilus_trader.backtest.engine.BacktestEngine)) – The backtest engine with completed run.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML tearsheet. If None, returns HTML string.
    *   **title** (_str_ _,_ _default "NautilusTrader Backtest Results"_) – Title for the tearsheet.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – Currency for PnL statistics. If None, uses first available currency.
    *   **config** ([_TearsheetConfig_](#nautilus_trader.analysis.TearsheetConfig) _,_ _optional_) – Configuration for tearsheet customization. If None, uses default configuration.
    *   **benchmark\_returns** (_pd.Series_ _,_ _optional_) – Benchmark returns series for comparison. If provided, benchmark will be overlaid on visualizations.
    *   **benchmark\_name** (_str_ _,_ _default "Benchmark"_) – Display name for the benchmark.
*   **Returns:** HTML string if output\_path is None, otherwise None.
*   **Return type:** str or None
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_tearsheet\_from\_stats(stats\_pnls: dict\[str, Any\] | dict\[str, dict\[str, Any\]\], stats\_returns: dict\[str, Any\], stats\_general: dict\[str, Any\], returns: Series, output\_path: str | None = 'tearsheet.html', title: str = 'NautilusTrader Backtest Results', config=None, benchmark\_returns: Series | None = None, benchmark\_name: str = 'Benchmark', run\_info: dict\[str, Any\] | None = None, account\_info: dict\[str, Any\] | None = None, engine=None) → str | None

Generate an interactive HTML tearsheet from precomputed statistics.

This lower-level API is useful for offline analysis when you have precomputed statistics and don’t want to pass an engine.

*   **Parameters:**
    *   **stats\_pnls** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – PnL-based statistics from analyzer.
    *   **stats\_returns** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – Returns-based statistics from analyzer.
    *   **stats\_general** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – General statistics from analyzer.
    *   **returns** (_pd.Series_) – Returns series from analyzer.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML tearsheet. If None, returns HTML string.
    *   **title** (_str_ _,_ _default "NautilusTrader Backtest Results"_) – Title for the tearsheet.
    *   **config** ([_TearsheetConfig_](#nautilus_trader.analysis.TearsheetConfig) _,_ _optional_) – Configuration for tearsheet customization. If None, uses default configuration.
    *   **benchmark\_returns** (_pd.Series_ _,_ _optional_) – Benchmark returns series for comparison. If provided, benchmark will be overlaid on visualizations.
    *   **benchmark\_name** (_str_ _,_ _default "Benchmark"_) – Display name for the benchmark.
    *   **run\_info** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Run metadata (run ID, timestamps, backtest period, event counts).
    *   **account\_info** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Account information (starting/ending balances per currency).
    *   **engine** ([_BacktestEngine_](/docs/latest/api_reference/backtest#nautilus_trader.backtest.engine.BacktestEngine) _,_ _optional_) – The backtest engine. Required for charts that need engine access (e.g., bars\_with\_fills).
*   **Returns:** HTML string if output\_path is None, otherwise None.
*   **Return type:** str or None
*   **Raises:** **ImportError** – If plotly is not installed.

### create\_yearly\_returns(returns: Series, output\_path: str | None = None, title: str = 'Yearly Returns') → Figure

Create an interactive yearly returns bar chart.

*   **Parameters:**
    *   **returns** (_pd.Series_) – Returns series from portfolio analyzer.
    *   **output\_path** (_str_ _,_ _optional_) – Path to save HTML plot. If None, plot is not saved.
    *   **title** (_str_ _,_ _default "Yearly Returns"_) – Plot title.
*   **Returns:** Plotly figure object.
*   **Return type:** go.Figure
*   **Raises:** **ImportError** – If plotly is not installed.

### get\_chart(name: str) → Callable

Get registered chart function by name.

*   **Parameters:** **name** (_str_) – The chart name.
*   **Returns:** The chart function.
*   **Return type:** Callable
*   **Raises:** **KeyError** – If the chart name is not registered.

### get\_theme(name: str) → dict\[str, Any\]

Get theme configuration by name.

*   **Parameters:** **name** (_str_) – The theme name. Built-in themes: “plotly\_white”, “plotly\_dark”, “nautilus”.
*   **Returns:** Theme configuration dictionary with “template” and “colors” keys.
*   **Return type:** dict\[str, Any\]
*   **Raises:** **KeyError** – If the theme name is not registered.

### list\_charts() → list\[str\]

List all registered chart names.

*   **Returns:** List of available chart names.
*   **Return type:** list\[str\]

### list\_themes() → list\[str\]

List all registered theme names.

*   **Returns:** List of available theme names.
*   **Return type:** list\[str\]

### register\_chart(name: str, func: Callable | None = None) → Callable | None

Register a custom chart function for use in tearsheets.

Can be used as a decorator or called directly.

*   **Parameters:**
    *   **name** (_str_) – The chart name for reference in TearsheetConfig.charts list.
        
    *   **func** (_Callable_ _,_ _optional_) – Chart function that returns a plotly Figure. Should accept (returns: pd.Series,
        
        ```
        **
        ```
        
        kwargs) as parameters. If None, returns a decorator.
        
*   **Returns:** The decorated function if used as a decorator, otherwise None.
*   **Return type:** Callable or None
*   **Raises:** **ValueError** – If name is empty or func is not callable.

### register\_theme(name: str, template: str, colors: dict\[str, str\]) → None

Register a custom theme.

*   **Parameters:**
    *   **name** (_str_) – The theme name for future reference.
    *   **template** (_str_) – Plotly template name (e.g., “plotly\_white”, “plotly\_dark”, “ggplot2”).
    *   **colors** (_dict_ \*\[\*_str_ _,_ _str_ _\]_) – Color palette dictionary. Expected keys: “primary”, “positive”, “negative”, “neutral”, “background”, “grid”. All values should be hex color codes.
*   **Raises:** **ValueError** – If name is empty or colors dict is missing required keys.

## Class: PortfolioAnalyzer

Bases: `object`

Provides a portfolio performance analyzer for tracking and generating performance metrics and statistics.

#### register\_statistic(statistic: [PortfolioStatistic](#nautilus_trader.analysis.statistic.PortfolioStatistic)) → None

Register the given statistic with the analyzer.

*   **Parameters:** **statistic** ([_PortfolioStatistic_](#nautilus_trader.analysis.PortfolioStatistic)) – The statistic to register.

#### deregister\_statistic(statistic: [PortfolioStatistic](#nautilus_trader.analysis.statistic.PortfolioStatistic)) → None

Deregister a statistic from the analyzer.

#### deregister\_statistics() → None

Deregister all statistics from the analyzer.

#### reset() → None

Reset the analyzer.

All stateful fields are reset to their initial value.

### _property_ currencies _: list\[[Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency)\]_

Return the analyzed currencies.

*   **Return type:** list\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### statistic(name: str) → [PortfolioStatistic](#nautilus_trader.analysis.statistic.PortfolioStatistic) | None

Return the statistic with the given name (if found).

*   **Return type:** PortfolioStatistic or `None`

#### returns() → Series

Return raw the returns data.

*   **Return type:** pd.Series

#### calculate\_statistics(account: Account, positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\]) → None

Calculate performance metrics from the given data.

*   **Parameters:**
    *   **account** (_Account_) – The account for the calculations.
    *   **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions for the calculations.

#### add\_positions(positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\]) → None

Add positions data to the analyzer.

*   **Parameters:** **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions for analysis.

#### add\_trade(position\_id: [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId), realized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money)) → None

Add trade data to the analyzer.

*   **Parameters:**
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID for the trade.
    *   **realized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The realized PnL for the trade.

#### add\_return(timestamp: datetime, value: float) → None

Add return data to the analyzer.

*   **Parameters:**
    *   **timestamp** (_datetime_) – The timestamp for the returns entry.
    *   **value** (_double_) – The return value to add.

#### realized\_pnls(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None) → Series | None

Return the realized PnL for the portfolio.

For multi-currency portfolios, specify the currency for the result.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the result.
*   **Return type:** pd.Series or `None`
*   **Raises:** **ValueError** – If currency is `None` when analyzing multi-currency portfolios.

#### total\_pnl(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → float

Return the total PnL for the portfolio.

For multi-currency portfolios, specify the currency for the result.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the result.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the given currency.
*   **Return type:** float
*   **Raises:**
    *   **ValueError** – If currency is `None` when analyzing multi-currency portfolios.
    *   **ValueError** – If currency is not contained in the tracked account balances.
    *   **ValueError** – If unrealized\_pnl is not `None` and currency is not equal to the given currency.

#### total\_pnl\_percentage(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → float

Return the percentage change of the total PnL for the portfolio.

For multi-currency accounts, specify the currency for the result.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the result.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the given currency.
*   **Return type:** float
*   **Raises:**
    *   **ValueError** – If currency is `None` when analyzing multi-currency portfolios.
    *   **ValueError** – If currency is not contained in the tracked account balances.
    *   **ValueError** – If unrealized\_pnl is not `None` and currency is not equal to the given currency.

#### get\_performance\_stats\_pnls(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → dict\[str, float\]

Return the ‘PnL’ (profit and loss) performance statistics, optionally includes the unrealized PnL.

Money objects are converted to floats.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency for the performance.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the performance.
*   **Return type:** dict\[str, Any\]

#### get\_performance\_stats\_returns() → dict\[str, Any\]

Return the return performance statistics values.

*   **Return type:** dict\[str, Any\]

#### get\_performance\_stats\_general() → dict\[str, Any\]

Return the general performance statistics.

*   **Return type:** dict\[str, Any\]

#### get\_stats\_pnls\_formatted(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None = None, unrealized\_pnl: [Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money) | None = None) → list\[str\]

Return the performance statistics from the last backtest run formatted for printing in the backtest run footer.

*   **Parameters:**
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency for the performance.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the performance.
*   **Return type:** list\[str\]

#### get\_stats\_returns\_formatted() → list\[str\]

Return the performance statistics for returns from the last backtest run formatted for printing in the backtest run footer.

*   **Return type:** list\[str\]

#### get\_stats\_general\_formatted() → list\[str\]

Return the performance statistics for returns from the last backtest run formatted for printing in the backtest run footer.

*   **Return type:** list\[str\]

## Class: ReportProvider

Bases: `object`

Provides various portfolio analysis reports.

### _static_ generate\_orders\_report(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → DataFrame

Generate an orders report.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_order\_fills\_report(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → DataFrame

Generate an order fills report.

This report provides a row per order.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_fills\_report(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → DataFrame

Generate a fills report.

This report provides a row per individual fill event.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the report.
*   **Return type:** pd.DataFrame

### _static_ generate\_positions\_report(positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\], snapshots: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\] | None = None) → DataFrame

Generate a positions report.

*   **Parameters:**
    *   **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions for the report.
    *   **snapshots** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_ _,_ _optional_) – The position snapshots to include in the report. These will be marked with an ‘is\_snapshot’ column.
*   **Returns:** The positions report.
*   **Return type:** pd.DataFrame

### _static_ generate\_account\_report(account: Account) → DataFrame

Generate an account report for the given optional time range.

*   **Parameters:** **account** (_Account_) – The account for the report.
*   **Return type:** pd.DataFrame

## Class: PortfolioStatistic

Bases: `object`

The base class for all portfolio performance statistics.

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the PortfolioStatistic class.

*   **Return type:** str

### _property_ name _: str_

Return the name for the statistic.

*   **Return type:** str

#### calculate\_from\_returns(returns: Series) → Any | None

Calculate the statistic value from the given raw returns.

*   **Parameters:** **returns** (_pd.Series_) – The returns to use for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

#### calculate\_from\_realized\_pnls(realized\_pnls: Series) → Any | None

Calculate the statistic value from the given raw realized PnLs.

*   **Parameters:** **realized\_pnls** (_pd.Series_) – The raw PnLs for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

#### calculate\_from\_orders(orders: list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)\]) → Any | None

Calculate the statistic value from the given orders.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The positions to use for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

#### calculate\_from\_positions(positions: list\[[Position](/docs/latest/api_reference/model/position#nautilus_trader.model.position.Position)\]) → Any | None

Calculate the statistic value from the given positions.

*   **Parameters:** **positions** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The positions to use for the calculation.
*   **Returns:** A JSON serializable primitive.
*   **Return type:** Any or `None`

---

