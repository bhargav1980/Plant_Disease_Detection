import torch
import torch.nn as nn
import torch.nn.functional as F

class SEBlock(nn.Module):
    """
    Squeeze-and-Excitation block.
    Learns a per-channel weight to amplify useful feature maps
    and suppress noisy ones.
    """
    def __init__(self, channels: int, reduction: int = 16):
        super().__init__()
        self.pool = nn.AdaptiveAvgPool2d(1)
        self.fc   = nn.Sequential(
            nn.Linear(channels, channels // reduction, bias=False),
            nn.ReLU(inplace=True),
            nn.Linear(channels // reduction, channels, bias=False),
            nn.Sigmoid(),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        b, c  = x.shape[:2]
        scale = self.fc(self.pool(x).view(b, c)).view(b, c, 1, 1)
        return x * scale

class MultiScaleAtrousBlock(nn.Module):
    """
    Multi-Scale Atrous Convolution Block.
    Four parallel dilated conv branches (DR = 4, 8, 16, 32) capture
    disease patterns at different spatial scales.
    """
    DILATION_RATES = (4, 8, 16, 32)

    def __init__(self, in_ch: int, out_ch: int, se_reduction: int = 16):
        super().__init__()
        branch_ch = out_ch // len(self.DILATION_RATES)

        self.branches = nn.ModuleList([
            nn.Sequential(
                nn.Conv2d(in_ch, branch_ch, kernel_size=3,
                          padding=dr, dilation=dr, bias=False),
                nn.BatchNorm2d(branch_ch),
                nn.ReLU(inplace=True),
            )
            for dr in self.DILATION_RATES
        ])

        self.fuse = nn.Sequential(
            nn.Conv2d(branch_ch * len(self.DILATION_RATES), out_ch, kernel_size=1, bias=False),
            nn.BatchNorm2d(out_ch),
            nn.ReLU(inplace=True),
        )

        self.se = SEBlock(out_ch, reduction=se_reduction)

        self.shortcut = (
            nn.Identity() if in_ch == out_ch
            else nn.Sequential(
                nn.Conv2d(in_ch, out_ch, kernel_size=1, bias=False),
                nn.BatchNorm2d(out_ch),
            )
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        identity = self.shortcut(x)
        out      = torch.cat([b(x) for b in self.branches], dim=1)
        out      = self.se(self.fuse(out))
        return F.relu(out + identity, inplace=True)

class PlantDiseaseNet(nn.Module):
    """
    Backbone : 3 conv layers  (3 -> 32 -> 64 -> 128 channels)
    Neck     : 3 Multi-Scale Atrous blocks (SE + residual)
    Head     : Global avg pool -> dropout -> linear classifier
    """
    def __init__(self, num_classes: int = 10):
        super().__init__()

        self.backbone = nn.Sequential(
            self._conv_block(3,   32),
            self._conv_block(32,  64),
            self._conv_block(64, 128),
        )

        self.neck = nn.Sequential(
            MultiScaleAtrousBlock(128, 128),
            MultiScaleAtrousBlock(128, 128),
            MultiScaleAtrousBlock(128, 128),
        )

        self.head = nn.Sequential(
            nn.AdaptiveAvgPool2d(1),
            nn.Flatten(),
            nn.Dropout(0.3),
            nn.Linear(128, num_classes),
        )

        self._init_weights()

    @staticmethod
    def _conv_block(in_ch: int, out_ch: int) -> nn.Sequential:
        return nn.Sequential(
            nn.Conv2d(in_ch, out_ch, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(out_ch),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(2, 2),
        )

    def _init_weights(self) -> None:
        for m in self.modules():
            if isinstance(m, nn.Conv2d):
                nn.init.kaiming_normal_(m.weight, mode="fan_out", nonlinearity="relu")
            elif isinstance(m, nn.BatchNorm2d):
                nn.init.ones_(m.weight)
                nn.init.zeros_(m.bias)
            elif isinstance(m, nn.Linear):
                nn.init.xavier_uniform_(m.weight)
                if m.bias is not None:
                    nn.init.zeros_(m.bias)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.head(self.neck(self.backbone(x)))
