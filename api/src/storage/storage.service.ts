import { Injectable, ServiceUnavailableException } from '@nestjs/common'
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

@Injectable()
export class StorageService {
  private readonly bucket = 'uploads'
  private readonly client = new S3Client({ forcePathStyle: true })

  async status() {
    await this.client.send(new HeadBucketCommand({ Bucket: this.bucket }))
    return {
      bucket: this.bucket,
      configured: true,
      region: process.env.AWS_REGION,
      branch: process.env.NEON_BRANCH,
    }
  }

  async putVerificationObject() {
    const key = `verification/straitlearn-${Date.now()}.txt`
    const content = 'StraitLearn Neon Object Storage verification'
    await this.client.send(new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: content,
      ContentType: 'text/plain',
    }))

    const downloaded = await this.download(key)
    await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }))

    return { uploaded: true, downloaded, deleted: true, key }
  }

  async download(key: string) {
    try {
      const response = await this.client.send(new GetObjectCommand({
        Bucket: this.bucket,
        Key: key,
      }))
      return await response.Body?.transformToString()
    } catch (error) {
      throw new ServiceUnavailableException('Object Storage download failed')
    }
  }

  async signedUrl(key: string) {
    return getSignedUrl(
      this.client,
      new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      { expiresIn: 3600 },
    )
  }
}
